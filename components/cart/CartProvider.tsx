'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { CartLine } from '@/lib/types';
import { track } from '@/lib/meta-pixel';

/**
 * Identity of a cart line.
 *
 * The variant alone is not enough: the same product bought once and bought on
 * a subscription are two different things at two different prices, and they
 * have to sit on separate lines. Keying by variant alone silently merged them
 * and dropped one of the two plans.
 */
export function lineKey(line: { variantId: string; sellingPlanId: string | null }): string {
  return `${line.variantId}::${line.sellingPlanId ?? 'once'}`;
}

const STORAGE_KEY = 'aurae.cart.v1';
const DISCOUNT_KEY = 'aurae.discount.v1';

type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  isCheckingOut: boolean;
  hydrated: boolean;
  /** The discount code currently applied, if any, and what it takes off. */
  discountCode: string | null;
  discountAmount: number;
  discountPending: boolean;
  discountError: string;
  applyDiscount: (code: string) => Promise<boolean>;
  removeDiscount: () => void;
  open: () => void;
  close: () => void;
  add: (line: Omit<CartLine, 'quantity'>, quantity?: number) => void;
  setQuantity: (key: string, quantity: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  checkout: () => Promise<void>;
};

const CartContext = createContext<CartContextValue | null>(null);

function readStorage(): CartLine[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartLine[];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((line) => line?.variantId && line.quantity > 0)
      // Carts saved before subscriptions existed have no sellingPlanId.
      .map((line) => ({ ...line, sellingPlanId: line.sellingPlanId ?? null }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [discountCode, setDiscountCode] = useState<string | null>(null);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [discountPending, setDiscountPending] = useState(false);
  const [discountError, setDiscountError] = useState('');

  // Hydrate from localStorage after mount so SSR markup stays stable.
  useEffect(() => {
    setLines(readStorage());
    try {
      const saved = window.localStorage.getItem(DISCOUNT_KEY);
      if (saved) setDiscountCode(saved);
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  // Remember the code between visits.
  useEffect(() => {
    if (!hydrated) return;
    try {
      if (discountCode) window.localStorage.setItem(DISCOUNT_KEY, discountCode);
      else window.localStorage.removeItem(DISCOUNT_KEY);
    } catch {
      /* ignore */
    }
  }, [discountCode, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* storage can be unavailable (private mode) — the cart still works in memory */
    }
  }, [lines, hydrated]);

  // Lock scroll while the drawer is open.
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = isOpen ? 'hidden' : previous || '';
    return () => {
      document.body.style.overflow = previous || '';
    };
  }, [isOpen]);

  // Escape closes the drawer.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const add = useCallback((line: Omit<CartLine, 'quantity'>, quantity = 1) => {
    setLines((current) => {
      const key = lineKey(line);
      const existing = current.find((item) => lineKey(item) === key);
      if (existing) {
        return current.map((item) =>
          lineKey(item) === key ? { ...item, quantity: item.quantity + quantity } : item,
        );
      }
      return [...current, { ...line, quantity }];
    });
    track('AddToCart', {
      content_ids: [line.numericVariantId],
      content_name: line.title,
      content_type: 'product',
      value: line.price * quantity,
      currency: 'USD',
    });
    setIsOpen(true);
  }, []);

  const setQuantity = useCallback((key: string, quantity: number) => {
    setLines((current) =>
      quantity <= 0
        ? current.filter((item) => lineKey(item) !== key)
        : current.map((item) => (lineKey(item) === key ? { ...item, quantity } : item)),
    );
  }, []);

  const remove = useCallback((key: string) => {
    setLines((current) => current.filter((item) => lineKey(item) !== key));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  /** Asks the server what a code takes off these lines. */
  const priceDiscount = useCallback(
    async (code: string, current: CartLine[]) => {
      const res = await fetch('/api/discount', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code,
          lines: current.map((line) => ({
            variantId: line.variantId,
            quantity: line.quantity,
            sellingPlanId: line.sellingPlanId,
          })),
        }),
      });
      return (await res.json().catch(() => null)) as
        | { ok: true; code: string; amount: number }
        | { ok: false; error: string }
        | null;
    },
    [],
  );

  const applyDiscount = useCallback(
    async (rawCode: string) => {
      const code = rawCode.trim();
      if (!code || !lines.length) return false;
      setDiscountPending(true);
      setDiscountError('');
      try {
        const data = await priceDiscount(code, lines);
        if (data?.ok) {
          setDiscountCode(data.code);
          setDiscountAmount(data.amount);
          return true;
        }
        setDiscountError(data && !data.ok ? data.error : 'Something went wrong. Please try again.');
        return false;
      } catch {
        setDiscountError('Could not reach the server. Please try again.');
        return false;
      } finally {
        setDiscountPending(false);
      }
    },
    [lines, priceDiscount],
  );

  const removeDiscount = useCallback(() => {
    setDiscountCode(null);
    setDiscountAmount(0);
    setDiscountError('');
  }, []);

  // Re-price the code whenever the cart changes (and when a saved code loads).
  useEffect(() => {
    if (!hydrated || !discountCode) return;
    if (!lines.length) {
      setDiscountAmount(0);
      return;
    }
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      try {
        const data = await priceDiscount(discountCode, lines);
        if (cancelled) return;
        if (data?.ok) {
          setDiscountAmount(data.amount);
        } else if (data && !data.ok && data.error.includes('isn’t valid')) {
          // The code stopped applying (e.g. the cart changed): drop it quietly.
          setDiscountCode(null);
          setDiscountAmount(0);
        }
      } catch {
        /* keep what we had; checkout still applies the code */
      }
    }, 400);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [lines, discountCode, hydrated, priceDiscount]);

  const checkout = useCallback(async () => {
    if (!lines.length) return;
    setIsCheckingOut(true);
    track('InitiateCheckout', {
      content_ids: lines.map((line) => line.numericVariantId),
      content_type: 'product',
      num_items: lines.reduce((total, line) => total + line.quantity, 0),
      value: lines.reduce((total, line) => total + line.price * line.quantity, 0),
      currency: 'USD',
    });
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lines: lines.map((line) => ({
            variantId: line.variantId,
            numericVariantId: line.numericVariantId,
            quantity: line.quantity,
            sellingPlanId: line.sellingPlanId,
          })),
          discountCode,
        }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (data.url) {
        window.location.href = data.url;
        return;
      }
      console.error('[cart] checkout failed:', data.error);
      setIsCheckingOut(false);
    } catch (error) {
      console.error('[cart] checkout failed:', error);
      setIsCheckingOut(false);
    }
  }, [lines, discountCode]);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      count: lines.reduce((total, line) => total + line.quantity, 0),
      subtotal: lines.reduce((total, line) => total + line.price * line.quantity, 0),
      isOpen,
      isCheckingOut,
      hydrated,
      discountCode,
      discountAmount,
      discountPending,
      discountError,
      applyDiscount,
      removeDiscount,
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
      add,
      setQuantity,
      remove,
      clear,
      checkout,
    }),
    [
      lines,
      isOpen,
      isCheckingOut,
      hydrated,
      discountCode,
      discountAmount,
      discountPending,
      discountError,
      applyDiscount,
      removeDiscount,
      add,
      setQuantity,
      remove,
      clear,
      checkout,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside <CartProvider>');
  return context;
}

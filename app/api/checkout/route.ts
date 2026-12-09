import { NextResponse } from 'next/server';
import { cartPermalink, createCheckout } from '@/lib/shopify';

type Line = {
  variantId: string;
  numericVariantId: string;
  quantity: number;
  sellingPlanId?: string | null;
};

/** Same shape the discount route accepts. */
const CODE_PATTERN = /^[A-Za-z0-9_-]{1,40}$/;

/**
 * Turns the client cart into a Shopify checkout URL.
 *
 *  1. With a Storefront token: `cartCreate` → cart.checkoutUrl (keeps discount
 *     codes, selling plans and analytics intact).
 *  2. Without one: a /cart/{variantId}:{qty} permalink, which works on any
 *     Shopify store with no credentials at all.
 */
export async function POST(request: Request) {
  let lines: Line[] = [];
  let discountCode: string | null = null;

  try {
    const body = (await request.json()) as { lines?: Line[]; discountCode?: unknown };
    if (typeof body.discountCode === 'string' && CODE_PATTERN.test(body.discountCode.trim())) {
      discountCode = body.discountCode.trim();
    }
    lines = (body.lines ?? []).filter(
      (line) => line?.numericVariantId && Number(line.quantity) > 0,
    );
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  if (!lines.length) {
    return NextResponse.json({ error: 'Cart is empty' }, { status: 400 });
  }

  const checkoutUrl = await createCheckout(
    lines.map((line) => ({
      variantId: line.variantId,
      quantity: line.quantity,
      sellingPlanId: line.sellingPlanId ?? null,
    })),
    discountCode,
  );

  if (checkoutUrl) {
    return NextResponse.json({ url: checkoutUrl, via: 'storefront-api' });
  }

  // The permalink cannot carry a selling plan. Falling through with one would
  // charge full price for a line the shopper chose as a subscription, and set
  // up no recurring delivery - a quiet overcharge. Fail loudly instead.
  if (lines.some((line) => line.sellingPlanId)) {
    return NextResponse.json(
      { error: 'Subscriptions need the Storefront API; no token is configured.' },
      { status: 503 },
    );
  }

  return NextResponse.json({
    url: cartPermalink(
      lines.map((line) => ({
        numericVariantId: line.numericVariantId,
        quantity: line.quantity,
      })),
      discountCode,
    ),
    via: 'cart-permalink',
  });
}

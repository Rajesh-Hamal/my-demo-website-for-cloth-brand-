import { NextResponse } from "next/server";
import { getStripe, isStripeConfigured } from "@/lib/stripe";
import { generateOrderNumber } from "@/lib/utils";
import type { CartItem } from "@/types";

export async function POST(request: Request) {
  const body = await request.json();
  const items: CartItem[] = body.items ?? [];
  const email: string = body.email ?? "";

  if (items.length === 0) {
    return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  }

  const orderNumber = generateOrderNumber();
  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const total = subtotal + 15;

  if (!isStripeConfigured()) {
    return NextResponse.json({
      demo: true,
      orderNumber,
      message: "Stripe not configured — demo checkout completed",
    });
  }

  const stripe = getStripe()!;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: email,
    line_items: items.map((item) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.name,
          images: item.image ? [item.image] : undefined,
          description: item.size ? `Size: ${item.size}` : undefined,
        },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    })),
    shipping_options: [
      {
        shipping_rate_data: {
          type: "fixed_amount",
          fixed_amount: { amount: 1500, currency: "usd" },
          display_name: "Standard Shipping",
          delivery_estimate: {
            minimum: { unit: "business_day", value: 5 },
            maximum: { unit: "business_day", value: 10 },
          },
        },
      },
    ],
    success_url: `${appUrl}/checkout/success?order=${orderNumber}`,
    cancel_url: `${appUrl}/cart`,
    metadata: { orderNumber },
  });

  return NextResponse.json({ url: session.url, orderNumber });
}

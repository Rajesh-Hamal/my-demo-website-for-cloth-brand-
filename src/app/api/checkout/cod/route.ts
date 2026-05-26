import { NextResponse } from "next/server";
import { generateOrderNumber } from "@/lib/utils";
import { getOrdersStore } from "@/lib/orders-store";
import type { CartItem } from "@/types";

export async function POST(request: Request) {
  const body = await request.json();
  const items: CartItem[] = body.items ?? [];
  const email: string = body.email ?? "";
  const shipping = body.shipping ?? {};
  const paymentMethod = body.paymentMethod ?? "cod";

  if (items.length === 0) {
    return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  }

  const orderNumber = generateOrderNumber();
  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const total = subtotal + 15;

  const order = {
    orderNumber,
    email,
    items,
    shipping,
    paymentMethod,
    status: "pending",
    paymentStatus: paymentMethod === "cod" ? "pending_cod" : "pending",
    total,
    trackingNumber: null,
    estimatedDelivery: new Date(Date.now() + 7 * 86400000).toISOString(),
    createdAt: new Date().toISOString(),
  };

  getOrdersStore().set(orderNumber, order);

  return NextResponse.json({
    success: true,
    orderNumber,
    message: "Order placed — pay on delivery",
  });
}

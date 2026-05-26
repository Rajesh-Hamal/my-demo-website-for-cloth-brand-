import { NextResponse } from "next/server";
import { getOrdersStore } from "@/lib/orders-store";

const DEMO_STATUSES = [
  { status: "pending", label: "Order Placed", date: 0 },
  { status: "paid", label: "Payment Confirmed", date: 1 },
  { status: "processing", label: "In Production", date: 2 },
  { status: "shipped", label: "Shipped", date: 4 },
  { status: "delivered", label: "Delivered", date: 7 },
];

export async function GET(request: Request) {
  const orderNumber = new URL(request.url).searchParams.get("order");

  if (!orderNumber) {
    return NextResponse.json({ error: "Order number required" }, { status: 400 });
  }

  const stored = getOrdersStore().get(orderNumber);

  if (stored) {
    return NextResponse.json({ order: stored, timeline: buildTimeline(stored) });
  }

  return NextResponse.json({
    order: {
      orderNumber,
      status: "processing",
      estimatedDelivery: new Date(Date.now() + 5 * 86400000).toISOString(),
      trackingNumber: `TRK${orderNumber.replace(/-/g, "").slice(0, 12)}`,
    },
    timeline: DEMO_STATUSES.map((s) => ({
      ...s,
      completed: s.date <= 2,
      date: new Date(Date.now() - (7 - s.date) * 86400000).toISOString(),
    })),
  });
}

function buildTimeline(order: object) {
  const o = order as { createdAt?: string; status?: string };
  const created = o.createdAt ? new Date(o.createdAt) : new Date();
  return DEMO_STATUSES.map((s, i) => ({
    ...s,
    completed: i <= 2,
    date: new Date(created.getTime() + s.date * 86400000).toISOString(),
  }));
}

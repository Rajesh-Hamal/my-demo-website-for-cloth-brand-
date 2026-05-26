interface StoredOrder {
  orderNumber: string;
  email: string;
  items: unknown[];
  shipping: unknown;
  paymentMethod: string;
  status: string;
  paymentStatus: string;
  total: number;
  trackingNumber: string | null;
  estimatedDelivery: string;
  createdAt: string;
}

const g = globalThis as unknown as { __sakuraOrders?: Map<string, StoredOrder> };

export function getOrdersStore(): Map<string, StoredOrder> {
  if (!g.__sakuraOrders) {
    g.__sakuraOrders = new Map();
  }
  return g.__sakuraOrders;
}

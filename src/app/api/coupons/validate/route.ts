import { NextResponse } from "next/server";

const COUPONS: Record<string, { discount: number; minOrder: number }> = {
  SAKURA10: { discount: 10, minOrder: 50 },
  NEON25: { discount: 25, minOrder: 200 },
};

export async function POST(request: Request) {
  const { code } = await request.json();
  const coupon = COUPONS[code?.toUpperCase()];

  if (!coupon) {
    return NextResponse.json({ valid: false, message: "Invalid coupon code" });
  }

  return NextResponse.json({
    valid: true,
    code: code.toUpperCase(),
    discount: coupon.discount,
    minOrder: coupon.minOrder,
  });
}

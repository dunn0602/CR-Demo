import { applyPercentDiscount } from "./discount.js";

export type Coupon =
  | { kind: "percent"; code: string; percent: number }
  | { kind: "fixed"; code: string; amountCents: number };

function assertCents(value: number, name: string): void {
  if (!Number.isInteger(value) || value < 0) {
    throw new RangeError(`${name} must be a non-negative integer`);
  }
}

/**
 * Returns the total in cents after applying a coupon.
 * The result is never negative: a fixed coupon larger than the total yields 0.
 */
export function applyCoupon(totalCents: number, coupon: Coupon): number {
  assertCents(totalCents, "totalCents");

  switch (coupon.kind) {
    case "percent":
      return applyPercentDiscount(totalCents, coupon.percent);
    case "fixed":
      assertCents(coupon.amountCents, "amountCents");
      return Math.max(0, totalCents - coupon.amountCents);
  }
}

/** Looks up a coupon by code, ignoring case and surrounding whitespace. */
export function findCoupon(code: string, coupons: readonly Coupon[]): Coupon | undefined {
  const normalized = code.trim().toLowerCase();
  return coupons.find((c) => c.code.toLowerCase() === normalized);
}

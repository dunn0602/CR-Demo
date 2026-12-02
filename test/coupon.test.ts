import { describe, expect, it } from "vitest";
import { applyCoupon, findCoupon, type Coupon } from "../src/coupon.js";

const tenPercent: Coupon = { kind: "percent", code: "SAVE10", percent: 10 };
const fiveOff: Coupon = { kind: "fixed", code: "FIVE", amountCents: 500 };

describe("applyCoupon", () => {
  it("applies a percent coupon", () => {
    expect(applyCoupon(1000, tenPercent)).toBe(900);
  });

  it("applies a fixed coupon", () => {
    expect(applyCoupon(1000, fiveOff)).toBe(500);
  });

  it("never returns a negative total", () => {
    expect(applyCoupon(300, fiveOff)).toBe(0);
  });

  it("handles an empty cart", () => {
    expect(applyCoupon(0, tenPercent)).toBe(0);
  });

  it("rejects a negative or fractional total", () => {
    expect(() => applyCoupon(-1, fiveOff)).toThrow(RangeError);
    expect(() => applyCoupon(10.5, fiveOff)).toThrow(RangeError);
  });

  it("rejects an invalid fixed amount", () => {
    expect(() => applyCoupon(1000, { kind: "fixed", code: "BAD", amountCents: -5 })).toThrow(RangeError);
  });

  it("rejects an out-of-range percent", () => {
    expect(() => applyCoupon(1000, { kind: "percent", code: "BAD", percent: 120 })).toThrow(RangeError);
  });
});

describe("findCoupon", () => {
  const coupons = [tenPercent, fiveOff];

  it("finds a coupon ignoring case and whitespace", () => {
    expect(findCoupon("  save10 ", coupons)).toBe(tenPercent);
  });

  it("returns undefined for an unknown code", () => {
    expect(findCoupon("NOPE", coupons)).toBeUndefined();
  });
});

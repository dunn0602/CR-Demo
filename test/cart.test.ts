import { describe, expect, it } from "vitest";
import { Cart } from "../src/cart.js";
import { applyPercentDiscount } from "../src/discount.js";

describe("Cart", () => {
  it("sums line items", () => {
    const cart = new Cart();
    cart.add({ sku: "A", name: "A", priceCents: 100, quantity: 2 });
    cart.add({ sku: "B", name: "B", priceCents: 50, quantity: 1 });
    expect(cart.subtotalCents()).toBe(250);
  });

  it("merges quantities for the same sku", () => {
    const cart = new Cart();
    cart.add({ sku: "A", name: "A", priceCents: 100, quantity: 1 });
    cart.add({ sku: "A", name: "A", priceCents: 100, quantity: 2 });
    expect(cart.list()[0]?.quantity).toBe(3);
  });

  it("rejects invalid quantity", () => {
    const cart = new Cart();
    expect(() => cart.add({ sku: "A", name: "A", priceCents: 100, quantity: 0 })).toThrow(RangeError);
  });
});

describe("applyPercentDiscount", () => {
  it("applies a discount", () => {
    expect(applyPercentDiscount(1000, 10)).toBe(900);
  });

  it("rejects out-of-range percent", () => {
    expect(() => applyPercentDiscount(1000, 150)).toThrow(RangeError);
  });
});

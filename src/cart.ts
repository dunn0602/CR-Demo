export interface Item {
  sku: string;
  name: string;
  priceCents: number;
  quantity: number;
}

export class Cart {
  private items = new Map<string, Item>();

  add(item: Item): void {
    if (item.quantity <= 0 || !Number.isInteger(item.quantity)) {
      throw new RangeError("quantity must be a positive integer");
    }
    if (item.priceCents < 0 || !Number.isInteger(item.priceCents)) {
      throw new RangeError("priceCents must be a non-negative integer");
    }
    const existing = this.items.get(item.sku);
    if (existing) {
      existing.quantity += item.quantity;
    } else {
      this.items.set(item.sku, { ...item });
    }
  }

  remove(sku: string): boolean {
    return this.items.delete(sku);
  }

  /** Total in cents, before discounts. */
  subtotalCents(): number {
    let total = 0;
    for (const item of this.items.values()) {
      total += item.priceCents * item.quantity;
    }
    return total;
  }

  list(): Item[] {
    return [...this.items.values()].map((i) => ({ ...i }));
  }
}

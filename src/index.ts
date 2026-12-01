import { Cart } from "./cart.js";
import { applyPercentDiscount } from "./discount.js";
import { formatCents } from "./format.js";

const cart = new Cart();
cart.add({ sku: "A1", name: "Notebook", priceCents: 499, quantity: 3 });
cart.add({ sku: "B2", name: "Pen", priceCents: 150, quantity: 10 });

const subtotal = cart.subtotalCents();
const total = applyPercentDiscount(subtotal, 10);

console.log(`Subtotal: ${formatCents(subtotal)}`);
console.log(`Total after 10% off: ${formatCents(total)}`);

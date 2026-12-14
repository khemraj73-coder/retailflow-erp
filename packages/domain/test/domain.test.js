import test from "node:test";
import assert from "node:assert/strict";
import { RetailStore } from "../src/index.js";

function setup() {
  const store = new RetailStore();
  const product = store.createProduct({ name: "Rice 5kg", sku: "RICE-5", currency: "QAR", priceMinor: 2500 });
  store.receiveStock({ productId: product.id, quantity: 10, reference: "OPENING" });
  return { store, product };
}

test("creates products and rejects duplicate SKU", () => {
  const { store } = setup();
  assert.throws(() => store.createProduct({ name: "Other", sku: "rice-5", priceMinor: 2000 }), /SKU already exists/);
});

test("receives stock and completes a sale using integer minor units", () => {
  const { store, product } = setup();
  const sale = store.completeSale({ idempotencyKey: "sale-001", currency: "QAR", items: [{ productId: product.id, quantity: 2 }] });
  assert.equal(sale.totalMinor, 5000);
  assert.equal(store.listProducts()[0].stockQuantity, 8);
  assert.equal(store.getMovements().at(-1).type, "SALE");
});

test("sale retry with same idempotency key does not deduct stock twice", () => {
  const { store, product } = setup();
  const input = { idempotencyKey: "retry-001", currency: "QAR", items: [{ productId: product.id, quantity: 2 }] };
  store.completeSale(input);
  const replay = store.completeSale(input);
  assert.equal(replay.replayed, true);
  assert.equal(store.listProducts()[0].stockQuantity, 8);
});

test("insufficient stock rejects sale without partial deduction", () => {
  const { store, product } = setup();
  const before = store.listProducts()[0].stockQuantity;
  assert.throws(() => store.completeSale({ idempotencyKey: "short-001", currency: "QAR", items: [{ productId: product.id, quantity: 20 }] }), /Insufficient stock/);
  assert.equal(store.listProducts()[0].stockQuantity, before);
});

test("rejects unsafe money and invalid currency", () => {
  const store = new RetailStore();
  assert.throws(() => store.createProduct({ name: "Bad", sku: "BAD", priceMinor: 0 }), /positive integer/);
  assert.throws(() => store.createProduct({ name: "Bad", sku: "BAD", currency: "RIAL", priceMinor: 100 }), /3-letter ISO/);
});

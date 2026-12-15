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

test("idempotency key cannot be reused for a different sale payload", () => {
  const { store, product } = setup();
  store.completeSale({ idempotencyKey: "same-key", currency: "QAR", items: [{ productId: product.id, quantity: 1 }] });
  assert.throws(() => store.completeSale({ idempotencyKey: "same-key", currency: "QAR", items: [{ productId: product.id, quantity: 2 }] }), /different sale/);
  assert.equal(store.listProducts()[0].stockQuantity, 9);
});

test("rejects stock and aggregated sale quantity overflow", () => {
  const store = new RetailStore();
  const product = store.createProduct({ name: "Bulk", sku: "BULK", currency: "QAR", priceMinor: 1 });
  store.receiveStock({ productId: product.id, quantity: Number.MAX_SAFE_INTEGER });
  assert.throws(() => store.receiveStock({ productId: product.id, quantity: 1 }), /Stock quantity exceeds/);
  assert.throws(() => store.completeSale({ idempotencyKey: "overflow", currency: "QAR", items: [{ productId: product.id, quantity: Number.MAX_SAFE_INTEGER }, { productId: product.id, quantity: 1 }] }), /Sale quantity exceeds/);
});

test("SKU lookup is normalized and rejects duplicates without scanning product rows", () => {
  const store = new RetailStore();
  store.createProduct({ name: "Rice", sku: "rice-5", currency: "QAR", priceMinor: 100 });
  assert.throws(
    () => store.createProduct({ name: "Rice duplicate", sku: " RICE-5 ", currency: "QAR", priceMinor: 200 }),
    /SKU already exists/,
  );
});

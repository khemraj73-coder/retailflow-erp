import test from "node:test";
import assert from "node:assert/strict";
import { UsedGoodsStore } from "../src/index.js";

test("tracks acquisition, repairs, sale and realized profit", () => {
  const store = new UsedGoodsStore();
  const bike = store.acquireItem({ title: "Honda Shine 125", category: "motorcycle", acquisitionCostMinor: 18000000, currency: "NPR", chassisNumber: "ME4JC12345" });
  store.addRepairCost({ itemId: bike.id, amountMinor: 150000, note: "Brake and servicing" });
  const sale = store.sellItem({ itemId: bike.id, salePriceMinor: 19500000, customerName: "Buyer", idempotencyKey: "bike-sale-001" });
  assert.equal(sale.totalCostMinor, 18150000);
  assert.equal(sale.profitMinor, 1350000);
  assert.equal(store.getItem(bike.id).status, "SOLD");
  assert.deepEqual(store.getLedger(bike.id).map(x => x.type), ["ACQUISITION", "REPAIR_COST", "SALE"]);
});

test("prevents duplicate chassis, IMEI and serial identifiers", () => {
  const store = new UsedGoodsStore();
  store.acquireItem({ title: "Used scooter", category: "scooter", acquisitionCostMinor: 5000000, chassisNumber: "CHASSIS-1" });
  assert.throws(() => store.acquireItem({ title: "Another scooter", category: "scooter", acquisitionCostMinor: 4000000, chassisNumber: "chassis-1" }), /already exists/);
});

test("prevents a sold asset from being sold twice", () => {
  const store = new UsedGoodsStore();
  const phone = store.acquireItem({ title: "iPhone", category: "mobile", acquisitionCostMinor: 2000000, imei: "123456789012345" });
  store.sellItem({ itemId: phone.id, salePriceMinor: 2500000, idempotencyKey: "phone-sale-1" });
  assert.throws(() => store.sellItem({ itemId: phone.id, salePriceMinor: 2600000, idempotencyKey: "phone-sale-2" }), /already been sold/);
});

test("sale retry is idempotent and does not create another ledger entry", () => {
  const store = new UsedGoodsStore();
  const laptop = store.acquireItem({ title: "Laptop", category: "electronics", acquisitionCostMinor: 4000000 });
  const input = { itemId: laptop.id, salePriceMinor: 4500000, idempotencyKey: "laptop-sale-1" };
  store.sellItem(input);
  const retry = store.sellItem(input);
  assert.equal(retry.replayed, true);
  assert.equal(store.getLedger(laptop.id).filter(x => x.type === "SALE").length, 1);
});

test("rejects repair cost after sale and unsafe money", () => {
  const store = new UsedGoodsStore();
  const chair = store.acquireItem({ title: "Office chair", category: "furniture", acquisitionCostMinor: 10000 });
  store.sellItem({ itemId: chair.id, salePriceMinor: 12000, idempotencyKey: "chair-sale" });
  assert.throws(() => store.addRepairCost({ itemId: chair.id, amountMinor: 100 }), /only be added while item is in stock/);
  assert.throws(() => store.acquireItem({ title: "Invalid", category: "misc", acquisitionCostMinor: Number.MAX_SAFE_INTEGER + 1 }), /safe integer/);
});

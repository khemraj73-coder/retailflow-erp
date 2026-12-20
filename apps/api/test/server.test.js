import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";

test("API supports the product, receiving and idempotent sale vertical slice", async (t) => {
  const port = 3300 + Math.floor(Math.random() * 500);
  const base = `http://127.0.0.1:${port}`;
  const child = spawn(process.execPath, ["apps/api/src/server.js"], { env: { ...process.env, PORT: String(port) }, stdio: "ignore" });
  t.after(() => child.kill());
  let ready = false;
  for (let i = 0; i < 40; i++) {
    try { const r = await fetch(`${base}/health`); if (r.ok) { ready = true; break; } } catch {}
    await new Promise(resolve => setTimeout(resolve, 50));
  }
  assert.equal(ready, true, "server should start");

  const health = await fetch(`${base}/health`).then(r => r.json());
  assert.equal(health.status, "ok");

  const cors = await fetch(`${base}/health`, { headers: { origin: "http://127.0.0.1:4173" } });
  assert.equal(cors.headers.get("access-control-allow-origin"), "http://127.0.0.1:4173");

  const invalid = await fetch(`${base}/api/products`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name: "" }) });
  assert.equal(invalid.status, 422);

  const createdResponse = await fetch(`${base}/api/products`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name: "Rice 5kg", sku: "RICE-5", currency: "QAR", priceMinor: 2500 }) });
  assert.equal(createdResponse.status, 201);
  const { product } = await createdResponse.json();
  assert.equal(product.stockQuantity, 0);

  const receive = await fetch(`${base}/api/stock/receive`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ productId: product.id, quantity: 5 }) });
  assert.equal((await receive.json()).movement.resultingStock, 5);

  const saleBody = JSON.stringify({ currency: "QAR", items: [{ productId: product.id, quantity: 2 }] });
  const headers = { "content-type": "application/json", "idempotency-key": "api-sale-001" };
  const firstSale = await fetch(`${base}/api/sales`, { method: "POST", headers, body: saleBody }).then(r => r.json());
  const retrySale = await fetch(`${base}/api/sales`, { method: "POST", headers, body: saleBody }).then(r => r.json());
  assert.equal(firstSale.sale.totalMinor, 5000);
  assert.equal(retrySale.sale.id, firstSale.sale.id);
  assert.equal(retrySale.sale.replayed, true);

  const products = await fetch(`${base}/api/products`).then(r => r.json());
  assert.equal(products.products[0].stockQuantity, 3);
});

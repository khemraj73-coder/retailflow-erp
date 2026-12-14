import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";

test("API serves health and validates product creation", async (t) => {
  const port = 3300 + Math.floor(Math.random() * 500);
  const child = spawn(process.execPath, ["apps/api/src/server.js"], { env: { ...process.env, PORT: String(port) }, stdio: "ignore" });
  t.after(() => child.kill());
  let ready = false;
  for (let i = 0; i < 40; i++) {
    try { const r = await fetch(`http://127.0.0.1:${port}/health`); if (r.ok) { ready = true; break; } } catch {}
    await new Promise(resolve => setTimeout(resolve, 50));
  }
  assert.equal(ready, true, "server should start");
  const health = await fetch(`http://127.0.0.1:${port}/health`).then(r => r.json());
  assert.equal(health.status, "ok");
  const invalid = await fetch(`http://127.0.0.1:${port}/api/products`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name: "" }) });
  assert.equal(invalid.status, 422);
});

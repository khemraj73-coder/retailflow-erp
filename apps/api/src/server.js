import { createServer } from "node:http";
import { RetailStore } from "@retailflow/domain";

const store = new RetailStore();
const port = Number(process.env.PORT || 3000);

const allowedOrigins = new Set(["http://localhost:4173", "http://127.0.0.1:4173"]);
function send(res, status, body) {
  const origin = res.req?.headers.origin;
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", "access-control-allow-origin": allowedOrigins.has(origin) ? origin : "http://127.0.0.1:4173", "access-control-allow-headers": "content-type, idempotency-key", "access-control-allow-methods": "GET,POST,OPTIONS" });
  res.end(JSON.stringify(body));
}
async function readBody(req) {
  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 1_000_000) throw new Error("Request body too large");
  }
  return raw ? JSON.parse(raw) : {};
}

const server = createServer(async (req, res) => {
  if (req.method === "OPTIONS") return send(res, 204, {});
  try {
    const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
    if (req.method === "GET" && url.pathname === "/health") return send(res, 200, { status: "ok", service: "retailflow-api", version: "0.2.0", mode: "development-in-memory" });
    if (req.method === "GET" && url.pathname === "/api/products") return send(res, 200, { products: store.listProducts() });
    if (req.method === "POST" && url.pathname === "/api/products") return send(res, 201, { product: store.createProduct(await readBody(req)) });
    if (req.method === "POST" && url.pathname === "/api/stock/receive") return send(res, 201, { movement: store.receiveStock(await readBody(req)) });
    if (req.method === "POST" && url.pathname === "/api/sales") {
      const body = await readBody(req);
      const key = req.headers["idempotency-key"] || body.idempotencyKey;
      return send(res, 201, { sale: store.completeSale({ ...body, idempotencyKey: key }) });
    }
    return send(res, 404, { error: "NOT_FOUND", message: "Route not found" });
  } catch (error) {
    const status = error.statusCode || (error instanceof SyntaxError ? 400 : 422);
    return send(res, status, { error: error.code || "REQUEST_FAILED", message: error.message || "Request failed" });
  }
});
server.listen(port, "127.0.0.1", () => console.log(`RetailFlow API listening on http://127.0.0.1:${port}`));

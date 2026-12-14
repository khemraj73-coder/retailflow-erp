import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join, normalize } from "node:path";
const root = new URL("./public/", import.meta.url);
const server = createServer(async (req, res) => {
  try {
    const pathname = new URL(req.url || "/", "http://localhost").pathname;
    const path = pathname === "/" ? "index.html" : normalize(pathname).replace(/^([/\\]|\.\.(?:[/\\]|$))+/, "");
    const body = await readFile(new URL(path, root));
    res.writeHead(200, { "content-type": path.endsWith(".html") ? "text/html; charset=utf-8" : "text/plain; charset=utf-8" });
    res.end(body);
  } catch {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    res.end("Not found");
  }
});
server.listen(4173, "127.0.0.1", () => console.log("RetailFlow demo: http://127.0.0.1:4173"));

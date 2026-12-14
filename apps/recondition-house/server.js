import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { normalize } from "node:path";
const root = new URL("./public/", import.meta.url);
const server = createServer(async (req, res) => {
  try {
    const pathname = new URL(req.url || "/", "http://localhost").pathname;
    const path = pathname === "/" ? "index.html" : normalize(pathname).replace(/^([/\\]|\\.\\.(?:[/\\]|$))+/, "");
    const body = await readFile(new URL(path, root));
    const type = path.endsWith(".html") ? "text/html; charset=utf-8" : path.endsWith(".css") ? "text/css; charset=utf-8" : "text/javascript; charset=utf-8";
    res.writeHead(200, { "content-type": type, "x-content-type-options": "nosniff" });
    res.end(body);
  } catch {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    res.end("Not found");
  }
});
server.listen(4180, "127.0.0.1", () => console.log("Recondition House demo: http://127.0.0.1:4180"));

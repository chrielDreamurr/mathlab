/* jsdom 端到端测试：内置静态服务器加载 selftest.html */
const http = require("http"), fs = require("fs"), path = require("path");
const { JSDOM } = require("jsdom");
const ROOT = path.resolve(__dirname, "..");
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".json": "application/json" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p === "/") p = "/selftest.html";
  const fp = path.join(ROOT, p);
  if (!fp.startsWith(ROOT) || !fs.existsSync(fp) || !fs.statSync(fp).isFile()) { res.writeHead(404); res.end("nf"); return; }
  res.writeHead(200, { "Content-Type": MIME[path.extname(fp)] || "application/octet-stream" });
  fs.createReadStream(fp).pipe(res);
});
server.listen(0, "127.0.0.1", async () => {
  const port = server.address().port;
  const url = "http://127.0.0.1:" + port + "/selftest.html";
  try {
    const dom = await JSDOM.fromURL(url, { resources: "usable", runScripts: "dangerously", pretendToBeVisual: true });
    const t0 = Date.now();
    while (Date.now() - t0 < 40000) {
      const title = dom.window.document.title;
      if (title.startsWith("selftest-ALL-PASS") || title.startsWith("selftest-FAIL")) break;
      await new Promise(r => setTimeout(r, 200));
    }
    const out = dom.window.document.getElementById("test-output");
    console.log(out ? out.textContent : "(no test output)");
    console.log("TITLE:", dom.window.document.title);
    const ok = dom.window.document.title === "selftest-ALL-PASS";
    dom.window.close(); server.close();
    process.exit(ok ? 0 : 1);
  } catch (e) {
    console.error("RUNNER ERROR:", e);
    server.close(); process.exit(2);
  }
});
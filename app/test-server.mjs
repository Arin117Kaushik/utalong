// Opens app/www in a normal browser as if it were the phone app: a stand-in for Capacitor's native HTTP goes through a local proxy.
import http from "http"; import fs from "fs"; import path from "path";
const www = path.join(import.meta.dirname, "www"), types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".gz": "application/octet-stream" };
const shim = `<script>{const mm=matchMedia.bind(window);window.matchMedia=q=>/reduced-motion/.test(q)?{matches:false,addEventListener(){},addListener(){}}:mm(q)}window.Capacitor={isNativePlatform:()=>true,Plugins:{CapacitorHttp:{get:async({url,params})=>{const r=await fetch('/proxy?'+new URLSearchParams({url,...params}));return{status:r.status,data:await r.text()}}}}}</script>`;
http.createServer(async (req, res) => {
  const u = new URL(req.url, "http://x");
  if (u.pathname === "/proxy") {
    const target = new URL(u.searchParams.get("url")); u.searchParams.delete("url");
    for (const [k, v] of u.searchParams) target.searchParams.set(k, v);
    try { const r = await fetch(target, { headers: { "User-Agent": "Mozilla/5.0" } }); res.writeHead(r.status); res.end(Buffer.from(await r.arrayBuffer())); }
    catch (e) { res.writeHead(502); res.end(String(e)); }
    return;
  }
  let f = path.join(www, u.pathname === "/" ? "index.html" : decodeURIComponent(u.pathname));
  if (!f.startsWith(www) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  let body = fs.readFileSync(f);
  if (f.endsWith("index.html")) body = body.toString().replace("<head>", "<head>" + shim);
  res.writeHead(200, { "Content-Type": types[path.extname(f)] || "text/plain" }); res.end(body);
}).listen(8600, () => console.log("app preview on http://localhost:8600"));

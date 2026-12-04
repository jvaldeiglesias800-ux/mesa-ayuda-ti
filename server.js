import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = dirname(fileURLToPath(import.meta.url));
const mime = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8' };
http.createServer(async (req,res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    const path = resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
    if (!path.startsWith(root + sep) || !mime[extname(path)]) { res.writeHead(404).end(); return; }
    res.writeHead(200, {'Content-Type':mime[extname(path)],'Cache-Control':'no-store'}).end(await readFile(path));
  } catch { res.writeHead(404).end('No encontrado'); }
}).listen(5501,'127.0.0.1',()=>console.log('http://127.0.0.1:5501'));

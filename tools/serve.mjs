// Dependency-free static preview. Student pages do not depend on this file.
import http from 'node:http';
import { readFile, realpath, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = await realpath(fileURLToPath(new URL('../', import.meta.url)));
const port = Number(process.env.PORT || 5500);
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.gif':'image/gif','.webp':'image/webp','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf','.ico':'image/x-icon','.json':'application/json','.txt':'text/plain; charset=utf-8'};
const server = http.createServer(async (req, res) => {
  if (!['GET', 'HEAD'].includes(req.method)) { res.writeHead(405); res.end(); return; }
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (pathname.split('/').some(part => part.startsWith('.'))) { res.writeHead(404); res.end(); return; }
    let filename = path.resolve(root, '.' + pathname);
    if ((await stat(filename)).isDirectory()) filename = path.join(filename, 'index.html');
    filename = await realpath(filename);
    if (!filename.startsWith(root + path.sep)) { res.writeHead(403); res.end(); return; }
    const body = await readFile(filename);
    res.writeHead(200, {'Content-Type': types[path.extname(filename).toLowerCase()] || 'application/octet-stream', 'Cache-Control':'no-store', 'Content-Length':body.length});
    res.end(req.method === 'HEAD' ? undefined : body);
  } catch { res.writeHead(404); res.end('File not found'); }
});
server.on('error', error => { console.error(error.code === 'EADDRINUSE' ? `Port ${port} is already in use. Stop the other preview with Ctrl+C, or run PORT=5501 npm start.` : error.message); process.exitCode = 1; });
server.listen(port, '0.0.0.0', () => console.log(`Preview: http://localhost:${port} — save files and refresh the browser. Ctrl+C stops the server.`));

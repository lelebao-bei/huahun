// 本地预览服务：只在本机 127.0.0.1 上提供花魂测试页面，方便直接点开
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = 'C:/Users/ASUS/Desktop/花魂测试';
const PORT = 8137;
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.png': 'image/png',
  '.js': 'text/javascript; charset=utf-8'
};

http.createServer((req, res) => {
  let p = decodeURIComponent((req.url || '/').split('?')[0]);
  if (p === '/') p = '/花魂测试.html';
  const file = path.join(ROOT, p);
  if (!file.startsWith(path.resolve(ROOT))) {
    res.writeHead(403); res.end('forbidden'); return;
  }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); res.end('not found'); return; }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  });
}).listen(PORT, '0.0.0.0', () => {
  console.log('http://127.0.0.1:' + PORT + '/');
  console.log('LAN: http://<本机IP>:' + PORT + '/');
});

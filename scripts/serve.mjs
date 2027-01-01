import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
const page = readFileSync('site/index.html');
const port = Number(process.env.PORT || 4173);
createServer((req, res) => {
  if (req.url !== '/' && req.url !== '/index.html') return res.writeHead(404).end();
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end(page);
}).listen(port, '127.0.0.1', () => console.log(`http://127.0.0.1:${port}/`));

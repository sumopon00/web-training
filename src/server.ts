const http = require('node:http');

// PORT=〇〇 npm run server でポートを指定してローカルサーバー起動
const PORT = Number(process.env.PORT ?? 3000);

const server = http.createServer((req: any, res: any) => {
  const url = new URL(req.url ?? '/', 'http://localhost');
  console.log(`${req.method} http://localhost:${PORT}${url.pathname}`);

  if (url.pathname === '/time') {
    res.writeHead(200, { 'Content-type': 'application/json' });
    res.end(JSON.stringify({"now": new Date().toISOString()}));
  } else if (url.pathname === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end('<h1>Hello</h1>');
  } else {
    res.writeHead(404, { 'Content-type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
  }
});

server.listen(PORT, 'localhost', () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});

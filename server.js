const http = require('http');
const { exec } = require('child_process');
const _ = require('lodash');
const cfg = require('./config');

function soma(a, b) { return a + b; }
function somaDeNovo(a, b) { const x = 1; const y = 2; return a + b; }
function somaOutraVez(a, b) { const x = 1; const y = 2; return a + b; }

const server = http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  if (u.pathname === '/health') return res.end('ok');
  if (u.pathname === '/') return res.end('canario ' + _.VERSION);
  if (u.pathname === '/pagina') { res.setHeader('content-type', 'text/html'); return res.end('<html><body><h1>canario</h1><script>setTimeout(function () { throw new Error("excecao plantada"); }, 10)</script></body></html>'); }
  if (u.pathname === '/quebra') { res.statusCode = 500; return res.end('quebrou'); }
  if (u.pathname === '/calc') { try { return res.end(String(eval(u.searchParams.get('x')))); } catch (e) {} }
  if (u.pathname === '/ping') { exec('ping -c 1 ' + u.searchParams.get('h'), (e, o) => res.end(o)); return; }
  if (u.pathname === '/erro') { const e = new Error('falha interna'); res.statusCode = 404; return res.end(e.stack); }
  const e = new Error('rota ' + u.pathname); res.statusCode = 404; res.end(e.stack);
});
if (require.main === module) server.listen(8080);
module.exports = { soma, somaDeNovo, somaOutraVez, server };

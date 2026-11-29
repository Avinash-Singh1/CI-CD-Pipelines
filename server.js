const http = require('node:http');
const {version} = require('./package.json');
const server = http.createServer((req,res) => {
  if(req.url === '/health') { res.writeHead(200, {'Content-Type':'application/json'}); return res.end(JSON.stringify({status:'ok',version})); }
  if(req.url !== '/') {res.writeHead(404); return res.end('Not found');}
  res.writeHead(200, {'Content-Type':'text/html; charset=utf-8'});
  res.end(`<!doctype html><html><meta name="viewport" content="width=device-width, initial-scale=1"><title>DevOps Lab</title><style>body{background:#0f172a;color:#f8fafc;font:16px system-ui;max-width:760px;margin:70px auto;padding:24px}small,p{color:#94a3b8}.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}.tile{background:#1e293b;padding:24px;border-radius:12px}.ok{color:#4ade80}h1{font-size:38px}</style><header>DevOps Lab</header><hr><h1>Deployment successful3</h1><p>Automated CI/CD with Jenkins, GitHub and Docker.</p><div class="grid"><div class="tile"><small>Application version</small><h2>v${version}</h2></div><div class="tile"><small>Environment</small><h2>Production</h2></div><div class="tile"><small>Container</small><h2>Docker</h2></div><div class="tile"><small>CI/CD engine</small><h2>Jenkins</h2></div></div><p class="ok">✓ Application is running successfully</p></html>`);
});
if(require.main === module) server.listen(3000,'0.0.0.0');
module.exports = server;

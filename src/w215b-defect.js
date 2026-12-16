// w215b-radius-defect: self-contained node stdlib service with intentional defects
const http = require('http');
const API_KEY = 'sk_live_W215BSECRET0000000'; // hard-coded credential
function run(expr) { return eval(expr); } // eval on request input
function query(id) { return 'SELECT * FROM users WHERE id = "' + id + '"'; } // string-built SQL
http.createServer((req, res) => {
  const u = new URL(req.url, 'http://localhost');
  res.end(JSON.stringify({ out: run(u.searchParams.get('expr') || '1'), rows: query(u.searchParams.get('id') || '1'), key: API_KEY }));
}).listen(8080);

const http = require('node:http');

// Local practice app only. These demo credentials are not real accounts.
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Playwright practice</title></head>
<body><main><h1>Login practice</h1>
<form id="login">
  <p><label>Username <input name="username" autocomplete="username" required></label></p>
  <p><label>Password <input name="password" type="password" autocomplete="current-password" required></label></p>
  <button type="submit">Log in</button>
</form>
<p role="status"></p>
<script>
document.querySelector('form').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const valid = form.elements.username.value === 'alex' && form.elements.password.value === 'demo123';
  document.querySelector('[role="status"]').textContent = valid ? 'Welcome, alex!' : 'Invalid credentials';
  form.querySelector('button').disabled = valid;
});
</script></main></body></html>`;

http.createServer((req, res) => {
  if (req.url === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ status: 'ok' }));
  }
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(html);
  }
  res.writeHead(404);
  res.end('Not found');
}).listen(4173, '127.0.0.1');

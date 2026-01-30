const http = require('http');

http.createServer((req, res) => {
  res.end("Hello from Kubernetes via Jenkins 🚀");
}).listen(3000);

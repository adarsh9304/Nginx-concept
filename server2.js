const http = require('http');
http.createServer((req, res) => {
    res.writeHead(200);
    res.end('<h1>Response from: SERVER 2 (Port 3002)</h1>');
}).listen(3002, () => console.log('Server 2 running on 3002'));
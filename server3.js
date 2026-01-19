const http = require('http');
http.createServer((req, res) => {
    res.writeHead(200);
    res.end('<h1>Response from: SERVER 3 (Port 3003)</h1>');
}).listen(3003, () => console.log('Server 3 running on 3003'));
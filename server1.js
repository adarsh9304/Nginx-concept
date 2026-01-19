const http = require('http');
http.createServer((req, res) => {
    res.writeHead(200);
    res.end('<h1>Response from: SERVER 1 (Port 3001)</h1>');
}).listen(3001, () => console.log('Server 1 running on 3001'));
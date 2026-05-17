const http = require('http')
http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ mensaje: 'Hola desde NortDeploy', status: 'online' }))
}).listen(3000)
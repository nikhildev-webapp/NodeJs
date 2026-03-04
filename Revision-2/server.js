// Creating the Http Server and Serve the Html file
const fs = require('fs');;
const http = require('http');
const path = require('path');

const server = http.createServer((req, res) => {
    if (req.url === '/' || req.url === '/index.html') {
        const filePath = path.join(__dirname, 'index.html');

        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(500, { 'content-type': 'text/plain' });
                res.end('Error loading the page')
            } else {
                res.writeHead(200, { 'content-type': 'text/html' });
                res.end(data)
            }
        })
    } else {
        res.writeHead(404, { 'content-type': 'text/plain' });
        res.end('404 Not found');
    }
})

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000')
})


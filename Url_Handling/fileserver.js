//creating the Node js server and serve the url and file

const http = require('http');
const url = require('url');
const fs = require('fs');

http.createServer((req, res)=>{
    const q = url.parse(req.url, true);
    const fileName = "." + q.pathname;

    fs.readFile(fileName, (err,data) => {
        if (err) {
            res.writeHead(404, { "content-type": "text/html" });
            return res.end("404 Not found");

        }
        res.writeHead(200, { "content-type": "text/html" });
        res.write(data);
        return res.end()
    })
}).listen(8080)

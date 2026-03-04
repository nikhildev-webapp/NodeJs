//Handling the URL in node js

const url = require('url');
const adr = 'http://localhost:8080/default.html?year=2017&month=february';

const q = url.parse(adr, true);

console.log(q.host);
console.log(q.pathname);
console.log(q.search);

const qdata = q.query;
console.log(qdata.month);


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

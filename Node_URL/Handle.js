const http = require('http');
const url = require('url');

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);

    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.write(`Pathname: ${parsedUrl.pathname}\n`);
    res.write(`Query Parameters: ${JSON.stringify(parsedUrl.query)}\n`);
    res.end();
});

server.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});

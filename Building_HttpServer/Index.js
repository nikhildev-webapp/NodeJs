//Creating the Basic Http Server

const http = require("http");

const PORT = 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, { "content-type": "text/plain" });

    //send response to the client
    res.end("Hello Node.js Http Server");
})

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})
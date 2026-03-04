//create the Http server and Display html
const http = require("http");

const PORT = 5000;

const server = http.createServer((req, res) => {
    res.writeHead(200, { "content-type": "text/html" });
    res.end("<h1>Welcome to my Node.js Server</h1><p>This is the HTML response</p>")
})

server.listen(PORT, () => {
    console.log(`Server is runing on http://localhost:${PORT}`)
})
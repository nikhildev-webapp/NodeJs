//create the Http server and Handle Multiple route

const http = require("http");
const PORT = 5000;

const myServer = http.createServer((req, res) => {
    res.writeHead(200, {
        "content-type": "text/html"
    });

    if (req.url === "/") {
        res.end("<h1>Home Page</h1><p>Welcome to the HomePage</p>")
    } else if (req.url==="/about") {
        res.end("<h1>About Page</h1><p>Learn more About us</p>")
    } else {
        res.writeHead(404, { "content-type": "text/html" })
        res.end("<h1>404 Not Found</h1><p>Page Not Found</p>")
    }
})

myServer.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})
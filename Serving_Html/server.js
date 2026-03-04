const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;


const server = http.createServer((req, res) => {
    let filePath = path.join(__dirname, "views", req.url === "/" ? "index.html" : req.url + ".html");

    // Check if the file exists
    fs.readFile(filePath, (err, content) => {
        if (err) {
            fs.readFile(path.join(__dirname, "views", "404.html"), (err, errorPage) => {
                res.writeHead(404, { "Content-Type": "text/html" });
                res.end(errorPage);
            });
        } else {
            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(content);
        }
    });
});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

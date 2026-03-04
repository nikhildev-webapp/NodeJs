//Create the Hello world programm

//import the 'http' module
const http = require('http');

//create the server
const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader = ('content-Type', 'text/plain');
    res.end('Hello, world!\n')
})

//define the port number
const PORT = 3000;

//start the server
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`)
})
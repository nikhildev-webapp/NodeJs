//Url handling in Node

const { log } = require('console');
const url = require('url');

const myUrl = 'https://example.com:8080/pathname?name=jhon&age=18';

const parsedUrl = url.parse(myUrl, true);

console.log("Protocol:", parsedUrl.protocol);
console.log("Host:", parsedUrl.host);
console.log("Port:", parsedUrl.port);
console.log("Pathname:", parsedUrl.pathname);
console.log("Search Query:", parsedUrl.search);
console.log("Query Parameters:", parsedUrl.query); 
const fs = require("fs");

//writing the file
fs.writeFile('example.txt', 'Hello world', () => {
    console.log('File has been created')
})

//reading the file
fs.readFile('example.txt', 'utf-8', (err, data) => {
    if (err) throw err;
    console.log('File content:',data)
})

//append data to a file
fs.appendFile('example.txt', '\nThis is appended text.', (err) => {
    if (err) throw err;
    console.log('Content added to file!');
});

//deleting the file
fs.unlink('example.txt', (err) => {
    if (err) throw err;
    console.log('File deleted successfully')
})
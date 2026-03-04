//creating the file and write the content inside the File
const fs = require('fs');

fs.writeFile('example.txt', 'Hello, this is Node.js', (err) => {
    if (err) throw err;
    console.log('File is created')
})


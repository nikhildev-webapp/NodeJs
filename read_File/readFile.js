//program to learn how to read txt file  in Node

//create the variable to require for the filesystem
const fs = require('fs');

//write the function for read file
fs.readFile('sample.txt', 'utf-8', (err,data) => {
  if (err) {
        console.error('Error reading the file:',err)
        return;
    }
    console.log('File content:',data)

})
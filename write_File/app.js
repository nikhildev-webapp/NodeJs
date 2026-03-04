// create the program who create the newFile with the content

const fs = require('fs');

//write the function -create the new file named with content
fs.writeFile('myText.txt', 'Hello world this the example of the how to write the file', (err) => {
    if (err) {
        console.error(err);
    } else {
        console.log('File created successfully!')
    }
})

//write the function-read the created file 
fs.readFile('myText.txt', 'utf-8', (err,data) => {
    if (err) {
        console.error('Error reading the file:', err)
        return;
    }
    console.log('File Content:',data)
})
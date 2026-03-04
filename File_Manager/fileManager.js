const fs = require('fs');
const folderName = 'myFiles';
const fileName = `${folderName}/notes.txt`;

// 1️⃣ Create a folder if it doesn't exist
if (!fs.existsSync(folderName)) {
    fs.mkdir(folderName, (err) => {
        if (err) throw err;
        console.log('Folder created!');
    });
}

// 2️⃣ Create a file inside the folder
fs.writeFile(fileName, 'Hello, this is your first note!', (err) => {
    if (err) throw err;
    console.log('File created successfully!');
});

// 3️⃣ Append new content to the file
fs.appendFile(fileName, '\nAppending a new line...', (err) => {
    if (err) throw err;
    console.log('New content added to file!');
});

// 4️⃣ Read the file content
fs.readFile(fileName, 'utf8', (err, data) => {
    if (err) throw err;
    console.log('File content:\n', data);
});

// 5️⃣ List all files in the folder
fs.readdir(folderName, (err, files) => {
    if (err) throw err;
    console.log('Files in folder:', files);
});

// * 6️⃣ Delete the file
// fs.unlink(fileName, (err) => {
//     if (err) throw err;
//     console.log('File deleted!');
// });


// *7️⃣ Delete the folder after a delay
// setTimeout(() => {
//     fs.rmdir(folderName, (err) => {
//         if (err) throw err;
//         console.log('Folder deleted!');
//     });
// }, 3000);  // Deletes folder after 3 seconds

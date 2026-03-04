// in this we create the folder dir in node
const fs = require('fs');
fs.mkdir('myFolder', (err) => {
    if (err) throw err;
    console.log('Folder created successfully')
})

//checking the folder exist
if (!fs.existsSync('myFolder')) {
    fs.mkdir('myFolder', (err) => {
        if (err) throw err;
        console.log('Folder created!');
    });
} else {
    console.log('Folder already exists.');
}

const fs = require('fs');
const path = require('path');

const dirPath = path.join(__dirname, 'test-folder');
if (!fs.existsSync(dirPath)) {
  fs.mkdirSync(dirPath);
  console.log('Folder created.');
}

const filePath = path.join(dirPath, 'sample.txt');
fs.writeFileSync(filePath, 'Hello, Node.js FS module!\n');
console.log('File created and written.');

fs.appendFileSync(filePath, 'Appending more data.\n');
console.log('Data appended.');

const content = fs.readFileSync(filePath, 'utf-8');
console.log('File content:\n', content);

const stats = fs.statSync(filePath);
console.log('File Stats:', stats);

const newFilePath = path.join(dirPath, 'renamed.txt');
fs.renameSync(filePath, newFilePath);
console.log('File renamed.');

const files = fs.readdirSync(dirPath);
console.log('Files in directory:', files);

fs.unlinkSync(newFilePath);
console.log('File deleted.');

fs.rmdirSync(dirPath);
console.log('Folder deleted.');
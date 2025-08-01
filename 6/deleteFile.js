const fs = require('fs');
const { promisify } = require('util');

const unlinkAsync = promisify(fs.unlink);

const filePath = './sample.txt';

async function deleteFile() {
    try {
        await unlinkAsync(filePath);
        console.log(`✅ File '${filePath}' deleted successfully.`);
    } catch (error) {
        console.error(`❌ Error deleting file:`, error.message);
    }
}

deleteFile();
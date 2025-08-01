const AdmZip = require('adm-zip');
const readline = require('readline-sync');
const path = require('path');
const fs = require('fs');

function extractZip(zipPath, outputPath) {
    try {
        const zip = new AdmZip(zipPath);
        zip.extractAllTo(outputPath, true);
        console.log(`✅ ZIP file extracted to: ${outputPath}`);
    } catch (error) {
        console.error('❌ Error extracting ZIP file:', error.message);
    }
}

function mainMenu() {
    console.log("===== ZIP File Extractor =====");
    const zipPath = readline.question("Enter full path to ZIP file: ").trim();
    const outputPath = readline.question("Enter destination folder to extract to: ").trim();

    if (!fs.existsSync(zipPath)) {
        console.error("❌ ZIP file does not exist.");
        return;
    }

    if (!fs.existsSync(outputPath)) {
        fs.mkdirSync(outputPath, { recursive: true });
    }

    extractZip(zipPath, outputPath);
}

mainMenu();
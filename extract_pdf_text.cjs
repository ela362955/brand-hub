
const fs = require('fs');
let pdfparse = require('pdf-parse');

// Handle default export if necessary
if (typeof pdfparse !== 'function' && pdfparse.default) {
    pdfparse = pdfparse.default;
}

const files = [
    "/Users/liuyingtong/Library/CloudStorage/GoogleDrive-ela362955@gmail.com/我的雲端硬碟/antigravity/scratch/brand-hub/參考架構/冠軍生醫_系統彙整/冠軍生醫事業手冊-完整版.pdf",
    "/Users/liuyingtong/Library/CloudStorage/GoogleDrive-ela362955@gmail.com/我的雲端硬碟/antigravity/scratch/brand-hub/參考架構/冠軍生醫_系統彙整/冠軍生醫品牌大使契約書.pdf"
];

const outputFile = '/Users/liuyingtong/Library/CloudStorage/GoogleDrive-ela362955@gmail.com/我的雲端硬碟/antigravity/scratch/brand-hub/extracted_text.txt';

// Clear output file
try {
    fs.writeFileSync(outputFile, '', 'utf8');
} catch (e) {
    console.error('Error clearing file:', e);
}

async function readPdf(path) {
    console.log(`Processing: ${path}`);
    try {
        if (!fs.existsSync(path)) {
            console.error(`File not found: ${path}`);
            return;
        }
        const dataBuffer = fs.readFileSync(path);

        // Final check on function
        if (typeof pdfparse !== 'function') {
            console.error('pdf-parse is not a function after check:', pdfparse);
            return;
        }

        const data = await pdfparse(dataBuffer);
        const content = `\n\n================================================================================\n--- START OF ${path.split('/').pop()} ---\n================================================================================\n${data.text}\n--- END OF ${path.split('/').pop()} ---\n`;
        fs.appendFileSync(outputFile, content, 'utf8');
        console.log(`Success: ${path.split('/').pop()}`);
    } catch (e) {
        console.error(`Error processing ${path}:`, e);
    }
}

(async () => {
    try {
        for (const file of files) {
            await readPdf(file);
        }
    } catch (err) {
        console.error("Global error:", err);
    }
})();

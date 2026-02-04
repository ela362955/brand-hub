
const fs = require('fs');
const path = require('path');

const sourceHtmlPath = '/Users/liuyingtong/Desktop/antigravity/scratch/brand-hub/年度規劃與策略/100_challenges_printables.html';
const outputDir = '/Users/liuyingtong/Desktop/antigravity/scratch/brand-hub/client/public/printables';

const htmlContent = fs.readFileSync(sourceHtmlPath, 'utf8');

// Basic extraction of styles
const styleMatch = htmlContent.match(/<style>([\s\S]*?)<\/style>/);
const styles = styleMatch ? styleMatch[1] : '';

// Function to generate page HTML
function createPageHtml(pageIndex, content) {
    return `<!DOCTYPE html>
<html lang="zh-TW">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Challenge Page ${pageIndex}</title>
    <style>
        ${styles}
        body { background: white; margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; min-height: 100vh; }
        .page { margin: 0; box-shadow: none; border: 1px solid #eee; } 
    </style>
</head>
<body>
    ${content}
</body>
</html>`;
}

// Split by <div class="page">
const pageRegex = /<div class="page">([\s\S]*?)<div class="page-number">.*?<\/div>\s*<\/div>/g;
let match;
let count = 1;

while ((match = pageRegex.exec(htmlContent)) !== null) {
    const pageContent = `<div class="page">${match[1]}<div class="page-number">Page ${count} / 10</div></div>`;
    const fullHtml = createPageHtml(count, pageContent);
    fs.writeFileSync(path.join(outputDir, `page_${count}.html`), fullHtml);
    console.log(`Created page_${count}.html`);
    count++;
}

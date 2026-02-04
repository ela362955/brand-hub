
import sys
from html.parser import HTMLParser

class MyHTMLParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.recorded_text = []
        self.in_body = False

    def handle_starttag(self, tag, attrs):
        if tag == 'body':
            self.in_body = True

    def handle_endtag(self, tag):
        pass

    def handle_data(self, data):
        if self.lasttag in ['script', 'style']:
            return
        text = data.strip()
        if text:
            # Simple heuristic to keep relevant text
            self.recorded_text.append(text)

file_path = "/Users/liuyingtong/Desktop/antigravity/scratch/brand-hub/靈域共創局/產品項目 ｜ 所有庫存 (2026_1_1 下午4：24：21).html"

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

parser = MyHTMLParser()
parser.feed(content)

# Print the extracted text, 
# Filtering for likely product lines or just dumping chunks
print("--- EXTRACTED TEXT START ---")
for line in parser.recorded_text:
    # Filter out very short noise or navigation elements if possible, 
    # but for now let's see what we get. 
    # I'll print lines that might be products (contain NT$ or price-like numbers or known product names)
    if any(keyword in line for keyword in ["如意塔", "財寶船", "NT", "VIP", "會員", "定價"]):
        print(line)
    # Also print lines that look like table rows with prices
    elif len(line) > 2 and any(char.isdigit() for char in line):
         # Just print potential data rows
         print(line)

print("--- EXTRACTED TEXT END ---")

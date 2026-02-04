
import sys
from html.parser import HTMLParser

class AllTextParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.recorded_text = []

    def handle_data(self, data):
        if self.lasttag in ['script', 'style']:
            return
        text = data.strip()
        if text:
            self.recorded_text.append(text)

file_path = "/Users/liuyingtong/Desktop/antigravity/scratch/brand-hub/靈域共創局/產品項目 ｜ 所有庫存 (2026_1_1 下午4：24：21).html"

try:
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    parser = AllTextParser()
    parser.feed(content)
    
    with open("html_text_dump.txt", "w", encoding="utf-8") as out:
        for line in parser.recorded_text:
            out.write(line + "\n")
            
    print("Successfully dumped text to html_text_dump.txt")

except Exception as e:
    print(f"Error: {e}")


from html.parser import HTMLParser
import sys

class TextExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.text = []
        self.in_script_or_style = False

    def handle_starttag(self, tag, attrs):
        if tag in ['script', 'style']:
            self.in_script_or_style = True

    def handle_endtag(self, tag):
        if tag in ['script', 'style']:
            self.in_script_or_style = False

    def handle_data(self, data):
        if not self.in_script_or_style:
            stripped = data.strip()
            if stripped:
                self.text.append(stripped)

    def get_text(self):
        return "\n".join(self.text)

def extract_text_from_file(filename):
    try:
        with open(filename, 'r', encoding='utf-8') as f:
            content = f.read()
        
        parser = TextExtractor()
        parser.feed(content)
        return parser.get_text()
    except Exception as e:
        return f"Error processing {filename}: {e}"

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python extract_html_text.py <file1> <file2> ...")
        sys.exit(1)

    for filename in sys.argv[1:]:
        print(f"--- Extracted text from {filename} ---")
        print(extract_text_from_file(filename))
        print("\n" + "="*40 + "\n")

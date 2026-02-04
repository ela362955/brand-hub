
import sys
from html.parser import HTMLParser

class PricingParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.recorded_text = []
        self.current_product = None
        self.products = []
        self.capture_buffer = []

    def handle_data(self, data):
        if self.lasttag in ['script', 'style']:
            return
        text = data.strip()
        if not text:
            return
        
        # Heuristic: If text is a number, it's a price.
        # If it's text, it might be a product name.
        # We accumulate text lines.
        # If we see a sequence of numbers, the preceding text was likely the product.
        
        is_number = False
        try:
            float(text.replace(',',''))
            is_number = True
        except:
            is_number = False

        if is_number:
            self.capture_buffer.append(text)
        else:
            # If we were capturing numbers and now hit text, save the previous block
            if self.capture_buffer:
                # We have a block of numbers. The *previous* text line (before this block) 
                # was likely the product name.
                # However, since we just hit new text, that previous text is in specific variable? 
                # No, we store everything sequentially and process after.
                pass
            self.capture_buffer = [] # Reset buffer if we hit text (unless we handle post-processing)
        
        self.recorded_text.append((text, is_number))

file_path = "/Users/liuyingtong/Desktop/antigravity/scratch/brand-hub/靈域共創局/產品項目 ｜ 所有庫存 (2026_1_1 下午4：24：21).html"

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

parser = PricingParser()
parser.feed(content)

# Post-process the recorded text to find Name -> Prices patterns
products = []
for i, (text, is_number) in enumerate(parser.recorded_text):
    if is_number:
        # Check if previous item was text
        if i > 0 and not parser.recorded_text[i-1][1]:
            product_name = parser.recorded_text[i-1][0]
            # Collect all subsequent numbers
            prices = [text]
            j = i + 1
            while j < len(parser.recorded_text) and parser.recorded_text[j][1]:
                prices.append(parser.recorded_text[j][0])
                j += 1
            
            # Filter out short/irrelevant number sequences if needed
            if len(prices) >= 3: # Assuming Base, 95%, 80% ...
                products.append({
                    "name": product_name,
                    "prices": prices
                })

print(f"Found {len(products)} products with pricing structures:")
for p in products:
    print(f"Product: {p['name']}")
    print(f"Prices: {p['prices']}")
    print("-" * 20)

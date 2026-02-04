import sys
from bs4 import BeautifulSoup
import os

file_path = "/Users/liuyingtong/Library/CloudStorage/GoogleDrive-ela362955@gmail.com/我的雲端硬碟/antigravity/scratch/brand-hub/菁英匯商品兌換 (2026_1_22 下午7：15：13).html"

if not os.path.exists(file_path):
    print(f"File not found: {file_path}")
    sys.exit(1)

print("Reading file...")
with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

print("Parsing HTML...")
soup = BeautifulSoup(content, 'html.parser')

# Find the main page title
title = soup.find('title')
print(f"Page Title: {title.get_text() if title else 'Unknown'}")

# Keywords to search for
keywords = ["總庫存", "進貨表", "兌換表", "商品明細", "數量", "單價", "金額", "庫存", "點數", "日期", "品項"]

print("\n--- Searching for keywords ---")
body = soup.find('body')
if body:
    body_text = body.get_text()
    for kw in keywords:
        if kw in body_text:
            print(f"Found keyword: {kw}")
        else:
            # print(f"Keyword NOT found in text: {kw}") # Reduce noise
            pass
            
    print(f"\n--- Body Text Preview (first 2000 chars) ---")
    print(body_text[:2000])
else:
    print("Body tag not found.")

# Inspect structure around '商品明細'
target = "商品明細"
print(f"\n--- Deep dive into '{target}' ---")
element = soup.find(string=lambda text: text and target in text)
if element:
    # Print the hierarchy to understand structure
    parent = element.parent
    print(f"Direct Parent: {parent.name} (Classes: {parent.get('class')})")
    
    # Go up a few levels to find the container of the table/database
    container = element.find_parent('div', class_=lambda x: x and 'notion' in str(x))
    if container:
        print(f"Container Class: {container.get('class')}")
        print("Container Text Content (first 1000 chars):")
        print(container.get_text(separator=' | ', strip=True)[:1000])
    
    # Try to find siblings which might be the database content
    # Look for tabular data nearby
    print("\n-- Searching for siblings/tables nearby --")
    # traverse next siblings
    curr = parent
    for i in range(5): # Check 5 levels up and their siblings
        if not curr: break
        for sibling in curr.next_siblings:
            if sibling.name:
                txt = sibling.get_text(separator='|', strip=True)
                if len(txt) > 20: # Only interesting content
                    print(f"Sibling ({sibling.name}): {txt[:200]}...")
        curr = curr.parent



import os
from bs4 import BeautifulSoup
from datetime import datetime
import re

# Configuration
HTML_FILE_PATH = "/Users/liuyingtong/Desktop/antigravity/scratch/brand-hub/facebook-liuyingtong727389-2025-12-20-FwVHS0SW/your_facebook_activity/posts/your_posts__check_ins__photos_and_videos_1.html"
OUTPUT_FILE_PATH = "/Users/liuyingtong/Desktop/antigravity/scratch/brand-hub/extracted_posts.md"

def parse_date(date_str):
    try:
        match = re.search(r'(\d+)\s*月\s*(\d+),\s*(\d{4})', date_str)
        if match:
            month, day, year = map(int, match.groups())
            return year, month, day
        return None
    except Exception as e:
        print(f"Error parsing date '{date_str}': {e}")
        return None

def clean_markdown_file():
    if not os.path.exists(OUTPUT_FILE_PATH):
        return
    with open(OUTPUT_FILE_PATH, 'r', encoding='utf-8') as f:
        content = f.read()
    marker = "## 7. Facebook 貼文匯整 (自動匯入)"
    if marker in content:
        print("Removing existing auto-imported content...")
        new_content = content.split(marker)[0].rstrip()
        with open(OUTPUT_FILE_PATH, 'w', encoding='utf-8') as f:
            f.write(new_content)

def main():
    if not os.path.exists(HTML_FILE_PATH):
        print(f"Error: File not found at {HTML_FILE_PATH}")
        return

    clean_markdown_file()

    print(f"Reading HTML file: {HTML_FILE_PATH}")
    with open(HTML_FILE_PATH, 'r', encoding='utf-8') as f:
        html_content = f.read()

    soup = BeautifulSoup(html_content, 'html.parser')
    sections = soup.find_all('section', class_='_a6-g')
    
    extracted_posts = []
    
    print(f"Found {len(sections)} sections. Processing...")
    
    for section in sections:
        date_div = section.find('div', class_='_a72d')
        date_str = date_div.get_text(strip=True) if date_div else ""
        if not date_str:
            meta_divs = section.find_all('div', class_='_2pin')
            for div in meta_divs:
                text = div.get_text(strip=True)
                if "已在" in text and "更新" in text:
                    date_str = text
                    break
        
        date_info = parse_date(date_str)
        if not date_info:
            continue
            
        year, month, day = date_info
        if year not in [2024, 2025]:
            continue
            
        content = ""
        body_div = section.find('div', class_='_a6-p')
        if body_div:
            pins = body_div.find_all('div', class_='_2pin')
            post_texts = []
            for pin in pins:
                # Skip if it has nested _2pin (to avoid duplicates from parent containers)
                if pin.find('div', class_='_2pin'):
                    continue
                
                # Check directly for update time text
                pin_text = pin.get_text(strip=True)
                if pin_text.startswith("已在") and "更新" in pin_text and len(pin_text) < 50:
                    continue
                
                text = pin.get_text(separator='\n', strip=True)
                if text:
                    post_texts.append(text)
            
            # Substring deduplication
            # Sort by length descending, so we keep the longest version (superstring)
            # and discard any shorter version that is a substring of an accepted string.
            unique_texts = sorted(list(set(post_texts)), key=len, reverse=True)
            final_texts = []
            for t in unique_texts:
                # Check if t is a substring of any already accepted text
                # We normalize newlines for check to be robust? 
                # Or just simple check.
                if any(t in accepted for accepted in final_texts):
                    continue
                final_texts.append(t)
            
            # Reverse back to original relative order? 
            # Substring logic messes up order. But usually there's only 1 or 2 blocks.
            # If we want to preserve order, we might need a different approach, 
            # but usually the "contained" one is just a partial duplicate.
            # Let's just join the final texts.
            
            content = "\n\n".join(final_texts)
        
        if content.startswith("Instagram"):
            content = content[9:].strip()
            
        content = content.replace(date_str, "")
        
        if not content.strip():
            continue

        formatted_date = f"{year}年{month}月{day}日"
        extracted_posts.append({
            'date': formatted_date,
            'content': content.strip()
        })

    print(f"Extracted {len(extracted_posts)} posts from 2024-2025.")
    
    if not extracted_posts:
        return

    with open(OUTPUT_FILE_PATH, 'a', encoding='utf-8') as f:
        f.write("\n\n\n## 7. Facebook 貼文匯整 (自動匯入)\n")
        f.write("*(以下內容由系統自動從 Facebook 匯出檔擷取)*\n\n")
        
        for post in extracted_posts:
            f.write(f"### {post['date']}\n")
            f.write(f"{post['content']}\n\n")
            f.write("---\n\n")

    print(f"Successfully appended to {OUTPUT_FILE_PATH}")

if __name__ == "__main__":
    main()

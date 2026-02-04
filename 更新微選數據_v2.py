import json
import re

# Source and Target paths
source_path = '/Users/liuyingtong/Desktop/antigravity/scratch/brand-hub/about us模板.json'
target_path = '/Users/liuyingtong/Desktop/antigravity/scratch/brand-hub/🔮 靈域共創局/韋暄_講師介紹_Elementor模板_v2.json'

# Brand Colors
COLOR_PRIMARY_DARK = "#4B0082"   # Deep Indigo (Titles, Strong Text)
COLOR_PRIMARY_MID = "#9370DB"    # Medium Purple (Buttons, Icons, Highlights)
COLOR_ACCENT_LIGHT = "#E6E6FA"   # Lavender (Backgrounds, Shapes)
COLOR_BG_LIGHT = "#F8F8FF"       # Ghost White (Page Backgrounds)
COLOR_TEXT_BODY = "#555555"      # Body Text
COLOR_SHAPE_DIVIDER = "#9370DB"  # Shape Divider

# Bio Text
bio_text = """你好，我是韋暄。曾任職臨床護理師，看遍生死與病痛後，轉身投入身心靈療癒領域。
我擅長結合醫學背景的邏輯與能量療法的直覺，提供金錢靈氣、美人魚靈氣、與數字天賦諮詢。
我不只幫你補能量，更教你如何將頻率調回「原廠設定」，活出豐盛自在的人生。"""

def recursive_replace(obj):
    if isinstance(obj, dict):
        # 1. Handle Colors being stripped from Globals
        # If we see a global color key, we delete it to force the custom color to take effect
        if '__globals__' in obj:
            keys_to_remove = [k for k in obj['__globals__'] if 'color' in k]
            for k in keys_to_remove:
                del obj['__globals__'][k]

        # 2. Iterate and Modify Settings
        # We need to make a copy of keys because we might modify the dict
        keys = list(obj.keys())
        for key in keys:
            val = obj[key]
            
            # --- Text Content Replacements ---
            if key == 'title':
                if val == 'About Us':
                    obj[key] = '關於韋暄'
                    # Fix for overlapping big text
                    # We might need to adjust typography size or margin if this is the big heading
                    # In the JSON, the big heading had font size 3em. Let's reduce it slightly for Chinese or fix line-height
                elif val == 'Welcome To Femine':
                    obj[key] = '身心靈整合療癒師' # Shortened to fit better
                elif val == 'Experience':
                    obj[key] = '金錢靈氣' # Matching the logic for stats
                elif val == 'Mentored':
                    obj[key] = '學員見證'
                elif val == 'Sertificates':
                    obj[key] = '專業證照'
                elif val == 'Proving Our Expertise':
                    obj[key] = '核心專長'
                elif val == 'Lates Post':
                    obj[key] = '精選方案'
                elif val == 'Blog & Article':
                    obj[key] = '最新服務'
                elif val == 'Our Gallery':
                    obj[key] = '活動花絮'
                elif val == 'LookBook':
                    obj[key] = '生活風格'
            
            if key == 'inner_text':
                 if val == 'Experience': obj[key] = '金錢靈氣'
                 elif val == 'Communication': obj[key] = '美人魚靈氣'
                 elif val == 'Service': obj[key] = '數字天賦'

            if key == 'editor' and isinstance(val, str) and 'Lorem ipsum' in val:
                obj[key] = f'<p>{bio_text}</p>'

            # --- Layout/Typography Fixes ---
            # Fix huge overlapping title "About Us" which became "關於韋暄"
            # It usually has Negative Margins in these artistic templates.
            if key == '_margin' and isinstance(val, dict):
                 # Check if this is likely the overlapping header
                 # The original had -82 or -95 top margin.
                 # Let's relax it for Chinese characters which block out more space
                 if val.get('top') == '-82' or val.get('top') == '-95':
                     val['top'] = '-40' # Reduce the overlap
            
            if key == 'typography_font_size' and isinstance(val, dict):
                # If size is 3em (big header), maybe reduce for 4 Chinese chars to not scream too loud
                if val.get('size') == 3:
                    val['size'] = 2.5

            # --- Color Replacements (Aggressive) ---
            # We look for keys that imply color and set them hard
            color_keys = ['title_color', 'color', 'background_color', 'background_overlay_color', 
                          'bar_color', 'number_color', 'shape_divider_bottom_color', 'shape_divider_top_color']
            
            if key in color_keys:
                # Heuristic to decide which purple to use based on the key or context
                if 'background' in key:
                     # If it was a light bg, make it light purple. If overlay, maybe mid purple.
                     # This is tricky without knowing original value. 
                     # But we can default to Lavender for backgrounds and Dark Purple for text.
                     if 'overlay' in key:
                         obj[key] = COLOR_ACCENT_LIGHT
                     else:
                         obj[key] = COLOR_BG_LIGHT
                elif 'title' in key or 'number' in key:
                    obj[key] = COLOR_PRIMARY_DARK
                elif 'bar' in key:
                    obj[key] = COLOR_PRIMARY_MID
                elif 'shape' in key:
                    obj[key] = COLOR_ACCENT_LIGHT # Dividers
                else:
                    obj[key] = COLOR_PRIMARY_DARK
            
            # Specific Fix: Progress Bar Background
            if key == 'bar_bg_color':
                obj[key] = COLOR_ACCENT_LIGHT

            # Specific Fix: Button Color
            if key == 'button_text_color':
                 obj[key] = '#FFFFFF'
            if key == 'button_background_color':
                 obj[key] = COLOR_PRIMARY_MID

            # Process children
            recursive_replace(val)

    elif isinstance(obj, list):
        for item in obj:
            recursive_replace(item)

def main():
    with open(source_path, 'r', encoding='utf-8') as f:
        data = json.load(f)

    if 'content' in data:
        recursive_replace(data['content'])

    # Save
    with open(target_path, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=4)
    
    print(f"Created template at {target_path}")

if __name__ == "__main__":
    main()

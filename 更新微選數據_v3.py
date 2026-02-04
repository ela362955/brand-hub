import json

# Source and Target paths
source_path = '/Users/liuyingtong/Desktop/antigravity/scratch/brand-hub/about us模板.json'
target_path = '/Users/liuyingtong/Desktop/antigravity/scratch/brand-hub/🔮 靈域共創局/韋暄_講師介紹_Elementor模板_v3_紫色完整版.json'

# Brand Colors - Wei Xuan
PURPLE_DARK = "#4B0082"    # Text, Strong Elements
PURPLE_MID  = "#9370DB"    # Buttons, Icons, Bars
PURPLE_LIGHT = "#E6E6FA"   # Backgrounds, Shapes, Overlays, Blobs

# Keys targeting specific color types
KEYS_BG = ['background_color', '_background_color', 'background_overlay_color', 'bar_bg_color', 'shape_divider_top_color', 'shape_divider_bottom_color']
KEYS_TEXT = ['title_color', '_title_color', 'color', 'icon_primary_color', 'number_color', 'text_color']
KEYS_ACCENT = ['bar_color', 'bar_inline_color', 'icon_secondary_color', 'button_background_color']

# Bio Text
bio_text = """你好，我是韋暄。曾任職臨床護理師，看遍生死與病痛後，轉身投入身心靈療癒領域。
我擅長結合醫學背景的邏輯與能量療法的直覺，提供金錢靈氣、美人魚靈氣、與數字天賦諮詢。
我不只幫你補能量，更教你如何將頻率調回「原廠設定」，活出豐盛自在的人生。"""

def modify_recursive(obj):
    if isinstance(obj, dict):
        # 1. Clean Globals (Aggressive)
        if '__globals__' in obj:
            # List of color-related global keys to remove
            bad_globals = [k for k in obj['__globals__'] if 'color' in k]
            for bg in bad_globals:
                del obj['__globals__'][bg]
            # If empty, delete globals
            if not obj['__globals__']:
                del obj['__globals__']

        # 2. Iterate keys
        keys = list(obj.keys())
        for key in keys:
            val = obj[key]

            # --- Text Replacements ---
            if key == 'title':
                if val == 'About Us':
                    obj[key] = '關於韋暄'
                elif val == 'Welcome To Femine':
                    obj[key] = '身心靈整合療癒師'
                elif val == 'Experience':
                    obj[key] = '金錢靈氣'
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
            
            # --- Content Replacements ---
            if key == 'inner_text':
                 if val == 'Experience': obj[key] = '金錢靈氣'
                 elif val == 'Communication': obj[key] = '美人魚靈氣'
                 elif val == 'Service': obj[key] = '數字天賦'

            if key == 'editor' and isinstance(val, str) and 'Lorem ipsum' in val:
                obj[key] = f'<p>{bio_text}</p>'

            # --- Layout Fixes ---
            # Fix Overlapping Title "About Us" -> "關於韋暄"
            if key == '_margin' and isinstance(val, dict):
                # The original had negative top margin causing overlap.
                # Detect roughly by value
                if val.get('top') in ['-82', '-95', '-40']:
                    val['top'] = '0' # Reset to 0 to be safe
            
            # Reduce font size for chinese title
            if key == 'typography_font_size' and isinstance(val, dict):
                if val.get('size') == 3:
                     val['size'] = 2.5

            # --- COLOR INJECTION ---
            # We explicitly SET the key to our hex color.
            
            if key in KEYS_BG:
                obj[key] = PURPLE_LIGHT
            
            elif key in KEYS_TEXT:
                # Distinguish based on element type context if possible, otherwise default to Dark
                obj[key] = PURPLE_DARK
            
            elif key in KEYS_ACCENT:
                obj[key] = PURPLE_MID

            # Special cases found in inspection
            if key == 'background_overlay_opacity':
                # Ensure overlay is visible if we set a color
                pass 

        # 3. Add Missing keys for commonly unstyled elements to FORCE color
        # If this object looks like a Button Widget
        if obj.get('widgetType') == 'button':
             # Inject button styling settings if missing
             if 'settings' in obj:
                 obj['settings']['button_text_color'] = '#FFFFFF'
                 obj['settings']['button_background_color'] = PURPLE_MID
        
        # If this object looks like a Heading
        if obj.get('widgetType') == 'heading':
             if 'settings' in obj:
                 # Check if title_color is set, if not, set it
                 if 'title_color' not in obj['settings']:
                      obj['settings']['title_color'] = PURPLE_DARK

        # Recursion
        for k, v in obj.items():
            modify_recursive(v)

    elif isinstance(obj, list):
        for item in obj:
            modify_recursive(item)

def main():
    with open(source_path, 'r', encoding='utf-8') as f:
        data = json.load(f)

    if 'content' in data:
        modify_recursive(data['content'])

    with open(target_path, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=4)
    
    print(f"Created template at {target_path}")

if __name__ == "__main__":
    main()

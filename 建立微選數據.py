import json
import os

# Source and Target paths
source_path = '/Users/liuyingtong/Desktop/antigravity/scratch/brand-hub/about us模板.json'
target_path = '/Users/liuyingtong/Desktop/antigravity/scratch/brand-hub/🔮 靈域共創局/韋暄_講師介紹_Elementor模板.json'

# Wei Xuan's Bio
bio_text = """你好，我是韋暄。曾任職臨床護理師，看遍生死與病痛後，轉身投入身心靈療癒領域。
我擅長結合醫學背景的邏輯與能量療法的直覺，提供金錢靈氣、美人魚靈氣、與數字天賦諮詢。
我不只幫你補能量，更教你如何將頻率調回「原廠設定」，活出豐盛自在的人生。"""

def modify_element(element):
    settings = element.get('settings', {})
    
    # 1. Text Replacements
    if 'title' in settings:
        if settings['title'] == 'About Us':
            settings['title'] = '關於韋暄'
        elif settings['title'] == 'Welcome To Femine':
            settings['title'] = '身心靈整合療癒諮詢師'
        elif settings['title'] == 'Experience':  # Counter Title
            settings['title'] = '個案經驗'
        elif settings['title'] == 'Mentored':    # Counter Title
            settings['title'] = '學員見證'
        elif settings['title'] == 'Sertificates': # Counter Title
            settings['title'] = '專業證照'
        elif settings['title'] == 'Proving Our Expertise':
            settings['title'] = '核心專長'
        elif settings['title'] == 'Lates Post':
            settings['title'] = '精選方案'
        elif settings['title'] == 'Blog & Article':
            settings['title'] = '最新服務'
        elif settings['title'] == 'Our Gallery':
            settings['title'] = '活動花絮'
        elif settings['title'] == 'LookBook':
            settings['title'] = 'Lifestyle'

    # Progress Bars
    if 'inner_text' in settings:
        if settings['inner_text'] == 'Experience':
            settings['inner_text'] = '金錢靈氣'
        elif settings['inner_text'] == 'Communication':
            settings['inner_text'] = '美人魚靈氣'
        elif settings['inner_text'] == 'Service':
            settings['inner_text'] = '數字天賦'

    # Text Editor (Bio)
    if 'editor' in settings and 'Lorem ipsum' in settings['editor']:
        settings['editor'] = f'<p>{bio_text}</p>'

    # Counter Numbers
    if 'ending_number' in settings:
        if settings.get('title') == '個案經驗':
            settings['ending_number'] = 500
            settings['suffix'] = '+' # Add suffix if possible (custom field usually)
        elif settings.get('title') == '學員見證':
            settings['ending_number'] = 100
        elif settings.get('title') == '專業證照':
            settings['ending_number'] = 15

    # 2. Color Updates (Purple Theme)
    # Removing global links to force custom colors
    if '__globals__' in settings:
        # We'll just clear globals that point to colors to ensure our custom styles take precedence if we set them
        # Or better, we set the actual color values.
        pass

    # Colors: Wei Xuan Purple Theme
    # Light Purple (Lavender): #E6E6FA
    # Medium Purple: #9370DB
    # Dark Purple: #4B0082
    # Text: #333333

    # Backgrounds
    if 'background_color' in settings: # This might be in globals, but we can override
        pass # Elementor uses detailed settings usually.

    # Try setting specific color keys if they exist in the original or if we want to add them
    # Note: Modifying JSON structure is safer if we just update values where keys exist.
    
    # Example: Counter Number Color
    if 'number_color' in settings.get('__globals__', {}):
         # Remove global dependency
         del settings['__globals__']['number_color']
         # Set custom color
         settings['number_color'] = '#9370DB'

    if 'title_color' in settings.get('__globals__', {}):
         del settings['__globals__']['title_color']
         settings['title_color'] = '#4B0082'
         
    if 'bar_color' in settings.get('__globals__', {}):
         del settings['__globals__']['bar_color']
         settings['bar_color'] = '#9370DB'
    
    if 'bar_bg_color' in settings.get('__globals__', {}):
         del settings['__globals__']['bar_bg_color']
         settings['bar_bg_color'] = '#E6E6FA'

    # Recursively process children
    if 'elements' in element:
        for child in element['elements']:
            modify_element(child)

def main():
    with open(source_path, 'r', encoding='utf-8') as f:
        data = json.load(f)

    # The structure usually has a 'content' list
    if 'content' in data:
        for section in data['content']:
            modify_element(section)

    # Save
    with open(target_path, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=4)
    
    print(f"Created template at {target_path}")

if __name__ == "__main__":
    main()

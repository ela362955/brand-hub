from PIL import Image, ImageOps
import os

# Define paths
base_dir = "/Users/liuyingtong/Desktop/antigravity/scratch/brand-hub/佳興成長營/好教"
cover_path = "/Users/liuyingtong/.gemini/antigravity/brain/62dfba41-0318-4abf-8d87-fb74cc1c9fb9/ppt_cover_high_value_30_tips_1767169952526.png"
resized_cover_path = "/Users/liuyingtong/Desktop/antigravity/scratch/brand-hub/佳興成長營/resized_cover.png"
output_path = "/Users/liuyingtong/Desktop/antigravity/scratch/brand-hub/佳興成長營/各行各業高價值運用30招.pdf"

# Target size
target_width = 1376
target_height = 768

# Process Cover: Proportional scaling + Padding
cover_img = Image.open(cover_path)
cover_img.thumbnail((target_width, target_height), Image.Resampling.LANCZOS)

# Create a black background (matching the current gold/black theme)
new_cover = Image.new("RGB", (target_width, target_height), (0, 0, 0))
# Center the thumbnail
paste_pos = ((target_width - cover_img.width) // 2, (target_height - cover_img.height) // 2)
new_cover.paste(cover_img, paste_pos)
new_cover.save(resized_cover_path)

# List content images in order
sora_files = [f"Sora2賣掉產品小技巧20.{str(i).zfill(3)}_0_0.jpg" for i in range(25, 35)]
s_files_1 = [f"S__297045{str(i)}_0_0.jpg" for i in range(30, 40)]
s_files_2 = ["S__29704541_0_0.jpg", "S__29704542_0_0.jpg"]
s_files_3 = ["S__29704547_0_0.jpg", "S__29704546_0_0.jpg", "S__29704543_0_0.jpg", "S__29704544_0_0.jpg", "S__29704545_0_0.jpg"]

content_files = sora_files + s_files_1 + s_files_2 + s_files_3
image_paths = [resized_cover_path] + [os.path.join(base_dir, f) for f in content_files]

# Open and convert images to RGB
images = []
for p in image_paths:
    img = Image.open(p)
    if img.mode != 'RGB':
        img = img.convert('RGB')
    images.append(img)

# Save as PDF
if images:
    images[0].save(output_path, "PDF", resolution=100.0, save_all=True, append_images=images[1:])
    print(f"Successfully created: {output_path}")
else:
    print("No images found.")

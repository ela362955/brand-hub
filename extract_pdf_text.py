
import sys
import os

try:
    from pypdf import PdfReader
except ImportError:
    try:
        from PyPDF2 import PdfReader
    except ImportError:
        print("Neither pypdf nor PyPDF2 is installed.")
        sys.exit(1)


def extract_text_to_file(files, output_file):
    with open(output_file, 'w', encoding='utf-8') as f_out:
        for file_path in files:
            f_out.write(f"--- Extracting from: {os.path.basename(file_path)} ---\n")
            try:
                reader = PdfReader(file_path)
                text = ""
                for page in reader.pages:
                    text += page.extract_text() + "\n"
                f_out.write(text)
                f_out.write(f"\n--- End of {os.path.basename(file_path)} ---\n\n")
                print(f"Successfully extracted {os.path.basename(file_path)}")
            except Exception as e:
                error_msg = f"Error reading {file_path}: {e}\n"
                f_out.write(error_msg)
                print(error_msg)


files = [
    "/Users/liuyingtong/Library/CloudStorage/GoogleDrive-ela362955@gmail.com/我的雲端硬碟/antigravity/scratch/brand-hub/參考架構/冠軍生醫_系統彙整/冠軍生醫事業手冊-完整版.pdf",
    "/Users/liuyingtong/Library/CloudStorage/GoogleDrive-ela362955@gmail.com/我的雲端硬碟/antigravity/scratch/brand-hub/參考架構/冠軍生醫_系統彙整/冠軍生醫品牌大使契約書.pdf"
]

output_path = "/Users/liuyingtong/Library/CloudStorage/GoogleDrive-ela362955@gmail.com/我的雲端硬碟/antigravity/scratch/brand-hub/extracted_pdf_content.txt"
extract_text_to_file(files, output_path)



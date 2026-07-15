from pathlib import Path
from pypdf import PdfReader

pdf_path = Path(r"c:\Users\ahmed\Desktop\personalwebsite\myinfo\mycv.pdf")
out_path = Path(r"c:\Users\ahmed\Desktop\personalwebsite\myinfo\mycv_extracted.txt")
reader = PdfReader(str(pdf_path))
parts = []
for p in reader.pages:
    try:
        parts.append(p.extract_text() or "")
    except Exception:
        parts.append("")
text = "\n\n".join(parts)
out_path.write_text(text, encoding="utf-8")
print("extracted", len(text))

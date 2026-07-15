from pathlib import Path
from zipfile import ZipFile
import re

source = Path(r"c:\Users\ahmed\Desktop\personalwebsite\myinfo\mycv.docx")
out = Path(r"c:\Users\ahmed\Desktop\personalwebsite\myinfo\mycv_docx_extracted.txt")

with ZipFile(source) as zf:
    xml = zf.read("word/document.xml").decode("utf-8", errors="ignore")

# Replace paragraph tags with newlines then strip XML tags
xml = re.sub(r"</w:p>", "\n", xml)
text = re.sub(r"<[^>]+>", "", xml)
text = re.sub(r"\n{2,}", "\n\n", text).strip()
out.write_text(text, encoding="utf-8")
print("extracted", len(text))

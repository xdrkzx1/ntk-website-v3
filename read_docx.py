import sys
import zipfile
import xml.etree.ElementTree as ET


def extract_text(docx_path):
    namespaces = {
        'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
    try:
        with zipfile.ZipFile(docx_path) as z:
            xml_content = z.read('word/document.xml')
            root = ET.fromstring(xml_content)
            paras = []
            for p in root.findall('.//w:p', namespaces):
                texts = [node.text for node in p.findall(
                    './/w:t', namespaces) if node.text]
                if texts:
                    paras.append(''.join(texts))
            return '\n'.join(paras)
    except Exception as e:
        return f"Error: {e}"


if __name__ == '__main__':
    text = extract_text(
        r"C:\Users\xdrkz\Downloads\NTK Website V3 Copilot + Antigravity\MCP PRD Doc NTK.docx")
    with open(r"C:\Users\xdrkz\Downloads\NTK Website V3 Copilot + Antigravity\docx_output_utf8.txt", "w", encoding="utf-8") as f:
        f.write(text)

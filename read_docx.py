import zipfile
import xml.etree.ElementTree as ET

def read_docx(path):
    with zipfile.ZipFile(path) as docx:
        tree = ET.XML(docx.read('word/document.xml'))
    paragraphs = []
    
    # Namespaces
    ns = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
    
    for paragraph in tree.iter('{%s}p' % ns['w']):
        texts = [node.text
                 for node in paragraph.iter('{%s}t' % ns['w'])
                 if node.text]
        if texts:
            paragraphs.append(''.join(texts))
    return '\n'.join(paragraphs)

with open(r"c:\Users\admin\HRMS\HR AUtomation.txt", "w", encoding="utf-8") as f:
    f.write(read_docx(r"c:\Users\admin\HRMS\HR AUtomation.docx"))

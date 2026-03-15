import re

with open('js/app.js', 'r') as f:
    text = f.read()
    
# Clean up duplicate definitions from bad sub
pattern = r'const RAW_DATA =.*?(const RAW_DATA = \[.*?\];)'
match = re.search(pattern, text, re.DOTALL)
if match:
    text = text[:match.start()] + match.group(1) + text[match.end():]

pattern2 = r'const SVG_SHAPES =.*?(const SVG_SHAPES = \{.*?\};)'
match2 = re.search(pattern2, text, re.DOTALL)
if match2:
    text = text[:match2.start()] + match2.group(1) + text[match2.end():]

pattern3 = r'const VIEW_CONFIG =.*?(const VIEW_CONFIG = \{.*?\};)'
match3 = re.search(pattern3, text, re.DOTALL)
if match3:
    text = text[:match3.start()] + match3.group(1) + text[match3.end():]

with open('js/app.js', 'w') as f:
    f.write(text)

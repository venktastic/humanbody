import re

with open('js/app.js', 'r') as f:
    content = f.read()

# Fix the fact that my json script updated skin the first time but we also had the earlier json in the file
content = re.sub(r'const SVG_SHAPES = \{.*?const SVG_SHAPES = \{', 'const SVG_SHAPES = {', content, flags=re.DOTALL)

with open('js/app.js', 'w') as f:
    f.write(content)


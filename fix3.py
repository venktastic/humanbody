import re

with open('js/app.js', 'r') as f:
    text = f.read()

# Replace sorting logic which checks for 'skin' and 'eyes' and 'internalOrgans'
# It's at lines:
# const sortedParts = [...activePartsForView].sort((a, b) => {
#    if (a === 'skin') return -1;
#    if (b === 'skin') return 1;
#    if (a === 'internalOrgans' || a === 'eyes') return 1;
#    ...

pattern = r'const sortedParts =.*?(?=let svgs = )'
new_sort = """    const sortedParts = [...activePartsForView].sort((a, b) => {
        if (a === 'skin') return -1;
        if (b === 'skin') return 1;
        if (a === 'brainSkull' || a === 'eyes' || a === 'ears' || a === 'face') return 1;
        if (b === 'brainSkull' || b === 'eyes' || b === 'ears' || b === 'face') return -1;
        return 0;
    });

    """
match = re.search(pattern, text, re.DOTALL)
if match:
    text = text[:match.start()] + new_sort + text[match.end():]

with open('js/app.js', 'w') as f:
    f.write(text)

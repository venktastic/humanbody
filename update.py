import re

with open('js/app.js', 'r') as f:
    content = f.read()

# Make the updates
# ...

with open('js/app.js', 'w') as f:
    f.write(content)

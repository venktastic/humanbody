import re

with open('js/app.js', 'r') as f:
    text = f.read()
    
# Clean up duplicate functions caused by appending
# First, fix line 597: " Top Type and Top Mech for easy access" should be commented
text = text.replace(' Top Type and Top Mech for easy access', '// Top Type and Top Mech for easy access')

with open('js/app.js', 'w') as f:
    f.write(text)

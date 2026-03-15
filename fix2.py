import re

with open('js/app.js', 'r') as f:
    text = f.read()
    
# Clean up duplicate definitions from bad sub
# Specifically replace the first RAW_DATA array entirely since it got appended, and delete the one at the top.
import json
with open('js/app.js', 'r') as f:
    lines = f.readlines()
    
text2 = ''.join(lines)
start_ix = text2.find('const RAW_DATA')
end_ix = text2.find('];', start_ix)

if end_ix > -1:
    text2 = text2[:start_ix] + text2[end_ix+2:]

with open('js/app.js', 'w') as f:
    f.write(text2)

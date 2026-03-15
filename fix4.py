import re

with open('js/app.js', 'r') as f:
    text = f.read()
    
# Clean up duplicate functions caused by appending
# I see it mapped sorting correctly, but let's make sure I didn't ruin other parts. 
# actually it's easier to recreate app.js with the parts directly, because of the bugs from first replacements... Wait, is there a duplicate? Let's check view_file.

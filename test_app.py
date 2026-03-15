with open('js/app.js', 'r') as f:
    text = f.read()

print('RAW_DATA:', text.find('const RAW_DATA'))
print('SVG_SHAPES:', text.find('const SVG_SHAPES'))
print('VIEW_CONFIG:', text.find('const VIEW_CONFIG'))


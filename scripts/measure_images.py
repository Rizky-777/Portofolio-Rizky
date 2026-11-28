from PIL import Image

im1 = Image.open('C:/Users/rizky/.gemini/antigravity/brain/abdfb634-9a0d-4854-ab4d-f3ef8aef96b1/.user_uploaded/media_1795782394037_21fd0861.jpg')
im2 = Image.open('C:/Users/rizky/.gemini/antigravity/brain/abdfb634-9a0d-4854-ab4d-f3ef8aef96b1/.user_uploaded/media_1795782406865_630119d0.jpg')

# Find navbar horizontal bounding in im1 and im2
# Navbar is around y=150
def scan_navbar(im):
    # Scan y from 135 to 165
    leftmost = None
    rightmost = None
    for y in range(130, 160):
        for x in range(50, 950):
            r, g, b = im.getpixel((x, y))
            # Navbar has a darker border or black button around contact
            if r < 100 and g < 100 and b < 100: # Black button or text
                if leftmost is None or x < leftmost:
                    leftmost = x
                if rightmost is None or x > rightmost:
                    rightmost = x
    return leftmost, rightmost

print('Im1 (Fauzi) navbar span:', scan_navbar(im1))
print('Im2 (Rizky) navbar span:', scan_navbar(im2))

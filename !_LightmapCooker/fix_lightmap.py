import sys
import os
from PIL import Image

# Try (128, 128, 128) first; if the paint looks too dark in-game, change to (255, 255, 255)
FILL_RGB = (128, 128, 128)

def fix_file(file_path):
    file_path = file_path.strip().strip('"')
    if not os.path.isfile(file_path):
        print(f"Skipped (not found): {file_path}")
        return

    try:
        img = Image.open(file_path).convert("RGBA")
        pixels = img.load()
        width, height = img.size

        transparent_count = 0
        black_transparent_count = 0

        for y in range(height):
            for x in range(width):
                r, g, b, a = pixels[x, y]
                if a == 0:
                    transparent_count += 1
                    if r == 0 and g == 0 and b == 0:
                        black_transparent_count += 1
                    pixels[x, y] = (*FILL_RGB, 0)

        img.save(file_path, format="WEBP", lossless=True, exact=True)
        print(f"Fixed: {file_path}")
        print(f"  Transparent pixels: {transparent_count} (were pure black: {black_transparent_count})\n")
    except Exception as e:
        print(f"Error processing {file_path}: {e}\n")

files = sys.argv[1:]

if not files:
    user_input = input("Drag and drop a .webp file into this window and press Enter:\n> ")
    if user_input.strip():
        files = [user_input]

for f in files:
    fix_file(f)

input("Done! Press Enter to close...")
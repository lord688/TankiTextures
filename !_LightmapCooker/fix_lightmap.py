import sys
import os
from PIL import Image

# Neutral brightness for transparent (paint) areas.
# Try (128, 128, 128) first, or (255, 255, 255) if paint looks too dark.
FILL_RGB = (128, 128, 128)

# Pixels with alpha at or below this value are treated as fully transparent.
# Raise to 25-30 if faint dark speckles still remain.
ALPHA_THRESHOLD = 15

# Semi-transparent pixels below this alpha that are nearly pure black get cleaned up.
FRINGE_ALPHA_MAX = 128
DARK_RGB_MAX = 20

def fix_file(file_path):
    file_path = file_path.strip().strip('"')
    if not os.path.isfile(file_path):
        print(f"Skipped (not found): {file_path}")
        return

    try:
        img = Image.open(file_path).convert("RGBA")
        pixels = img.load()
        width, height = img.size

        cleaned_transparent = 0
        cleaned_fringe = 0

        for y in range(height):
            for x in range(width):
                r, g, b, a = pixels[x, y]

                if a <= ALPHA_THRESHOLD:
                    pixels[x, y] = (*FILL_RGB, 0)
                    cleaned_transparent += 1
                elif a < FRINGE_ALPHA_MAX and max(r, g, b) <= DARK_RGB_MAX:
                    pixels[x, y] = (*FILL_RGB, a)
                    cleaned_fringe += 1

        img.save(file_path, format="WEBP", lossless=True, exact=True)
        print(f"Fixed: {file_path}")
        print(f"  Transparent/noise pixels fixed: {cleaned_transparent}")
        print(f"  Dark edge fringe pixels fixed:  {cleaned_fringe}\n")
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
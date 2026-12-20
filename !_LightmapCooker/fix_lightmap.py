import sys
import os
from PIL import Image

# Fallback color ONLY if an entire transparent area was wiped to pure black
FILL_RGB = (110, 110, 110)

# Only sample neighbors with alpha <= this value so opaque metal never bleeds into paint
MAX_NEIGHBOR_ALPHA = 15

def fix_file(file_path):
    file_path = file_path.strip().strip('"')
    if not os.path.isfile(file_path):
        print(f"Skipped (not found): {file_path}")
        return

    try:
        img = Image.open(file_path).convert("RGBA")
        pixels = img.load()
        width, height = img.size

        # Snapshot original pixels for clean neighbor lookups
        orig = [[pixels[x, y] for x in range(width)] for y in range(height)]

        kept_intact = 0
        blended_dots = 0
        fallback_filled = 0

        for y in range(height):
            for x in range(width):
                r, g, b, a = orig[y][x]
                if a == 0:
                    if r != 0 or g != 0 or b != 0:
                        kept_intact += 1
                        continue

                    # Look for non-black transparent/low-alpha neighbors in a 3x3 area
                    r_sum = g_sum = b_sum = count = 0
                    for dy in (-1, 0, 1):
                        ny = y + dy
                        if 0 <= ny < height:
                            for dx in (-1, 0, 1):
                                nx = x + dx
                                if 0 <= nx < width and (dx != 0 or dy != 0):
                                    nr, ng, nb, na = orig[ny][nx]
                                    if na <= MAX_NEIGHBOR_ALPHA and (nr != 0 or ng != 0 or nb != 0):
                                        r_sum += nr
                                        g_sum += ng
                                        b_sum += nb
                                        count += 1

                    if count > 0:
                        pixels[x, y] = (r_sum // count, g_sum // count, b_sum // count, 0)
                        blended_dots += 1
                    else:
                        pixels[x, y] = (*FILL_RGB, 0)
                        fallback_filled += 1

        img.save(file_path, format="WEBP", lossless=True, exact=True)
        print(f"Fixed: {file_path}")
        print(f"  Already intact: {kept_intact}")
        print(f"  Dots blended:   {blended_dots}")
        print(f"  Fallback fill:  {fallback_filled}\n")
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
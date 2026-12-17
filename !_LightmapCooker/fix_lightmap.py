import sys
import os
from PIL import Image

# Fallback color for open transparent areas far from any edges
FILL_RGB = (128, 128, 128)

# Pixels with alpha <= this value will receive bled RGB colors from nearby edges
# without changing their original alpha (keeps anti-aliasing smooth).
BLEED_ALPHA_THRESHOLD = 15

# How many pixels outward to bleed edge colors (6-8 is ideal for WebGL mipmaps)
BLEED_PASSES = 6

def fix_file(file_path):
    file_path = file_path.strip().strip('"')
    if not os.path.isfile(file_path):
        print(f"Skipped (not found): {file_path}")
        return

    try:
        img = Image.open(file_path).convert("RGBA")
        width, height = img.size
        src = img.load()

        # Store RGB separately and track which pixels have clean color data
        rgb = [[(src[x, y][0], src[x, y][1], src[x, y][2]) for x in range(width)] for y in range(height)]
        alpha = [[src[x, y][3] for x in range(width)] for y in range(height)]
        valid = [[alpha[y][x] > BLEED_ALPHA_THRESHOLD for x in range(width)] for y in range(height)]

        # Bleed opaque edge colors outward into low-alpha and transparent pixels
        for _ in range(BLEED_PASSES):
            next_rgb = [row[:] for row in rgb]
            next_valid = [row[:] for row in valid]
            changed = False

            for y in range(height):
                for x in range(width):
                    if not valid[y][x]:
                        r_sum = g_sum = b_sum = count = 0
                        for dy in (-1, 0, 1):
                            ny = y + dy
                            if 0 <= ny < height:
                                for dx in (-1, 0, 1):
                                    nx = x + dx
                                    if 0 <= nx < width and valid[ny][nx]:
                                        nr, ng, nb = rgb[ny][nx]
                                        r_sum += nr
                                        g_sum += ng
                                        b_sum += nb
                                        count += 1
                        if count > 0:
                            next_rgb[y][x] = (r_sum // count, g_sum // count, b_sum // count)
                            next_valid[y][x] = True
                            changed = True

            rgb = next_rgb
            valid = next_valid
            if not changed:
                break

        # Write final pixels back, preserving original smooth alpha
        for y in range(height):
            for x in range(width):
                if valid[y][x]:
                    r, g, b = rgb[y][x]
                else:
                    r, g, b = FILL_RGB
                src[x, y] = (r, g, b, alpha[y][x])

        img.save(file_path, format="WEBP", lossless=True, exact=True)
        print(f"Fixed (with smooth edge bleeding): {file_path}\n")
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
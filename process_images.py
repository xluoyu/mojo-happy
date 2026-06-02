#!/usr/bin/env python3
"""
Image processing script for Mojo character images.
- Removes black background via flood fill (preserves black content inside characters)
- Crops out the watermark at the bottom-right corner
- Crops to content bounds with padding
- Saves to assets directory as PNG with sequential numbering
"""

import os
import sys
from collections import deque
from PIL import Image

# Configuration
SOURCE_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'public')
OUTPUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'assets')

# Black background threshold (RGB values close to black)
BLACK_THRESHOLD = 30

# Watermark area: bottom-right corner
WATERMARK_CROP_PX = 30  # pixels to trim from bottom and right

# Padding around content after cropping
CONTENT_PADDING = 15

# File grouping: maps a keyword in the filename to (start_number, label)
FILE_GROUPS = [
    ('描了一下mojo family', 2, 'mojo family'),
    ('五月天五球', 19, 'mayday'),
]


def is_near_black(r, g, b, threshold=BLACK_THRESHOLD):
    """Check if a pixel is near-black."""
    return r < threshold and g < threshold and b < threshold


def remove_black_background_floodfill(img):
    """
    Remove black background using flood fill from image edges.
    Only pixels connected to the border through near-black pixels become transparent.
    Black pixels inside characters (eyes, mouths, outlines) are preserved.
    """
    img = img.convert('RGBA')
    pixels = img.load()
    width, height = img.size

    # Track visited pixels
    visited = [[False] * width for _ in range(height)]
    queue = deque()

    # Seed: all edge pixels that are near-black
    for x in range(width):
        for y in [0, height - 1]:
            r, g, b, a = pixels[x, y]
            if is_near_black(r, g, b):
                queue.append((x, y))
                visited[y][x] = True

    for y in range(height):
        for x in [0, width - 1]:
            if not visited[y][x]:
                r, g, b, a = pixels[x, y]
                if is_near_black(r, g, b):
                    queue.append((x, y))
                    visited[y][x] = True

    # BFS flood fill
    while queue:
        cx, cy = queue.popleft()
        for dx, dy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            nx, ny = cx + dx, cy + dy
            if 0 <= nx < width and 0 <= ny < height and not visited[ny][nx]:
                r, g, b, a = pixels[nx, ny]
                if is_near_black(r, g, b):
                    visited[ny][nx] = True
                    queue.append((nx, ny))

    # Apply transparency to flood-filled (background) pixels
    for y in range(height):
        for x in range(width):
            if visited[y][x]:
                pixels[x, y] = (0, 0, 0, 0)

    return img


def remove_watermark(img):
    """Crop out the watermark strip from bottom and right edges."""
    width, height = img.size
    return img.crop((0, 0, width - WATERMARK_CROP_PX, height - WATERMARK_CROP_PX))


def crop_to_content(img, padding=CONTENT_PADDING):
    """Crop to the content bounding box with padding."""
    bbox = img.getbbox()
    if bbox is None:
        return img

    left, top, right, bottom = bbox
    w, h = img.size

    left = max(0, left - padding)
    top = max(0, top - padding)
    right = min(w, right + padding)
    bottom = min(h, bottom + padding)

    return img.crop((left, top, right, bottom))


def process_image(input_path, output_path):
    """Process a single image: remove background, watermark, crop, save."""
    print(f"  Input:  {os.path.basename(input_path)}")
    try:
        img = Image.open(input_path)

        # Step 1: Flood-fill remove black background
        img = remove_black_background_floodfill(img)

        # Step 2: Remove watermark
        img = remove_watermark(img)

        # Step 3: Crop to content
        img = crop_to_content(img)

        # Save
        img.save(output_path, 'PNG')
        print(f"  Output: {os.path.basename(output_path)}  ({img.size[0]}x{img.size[1]})")
        return True

    except Exception as e:
        print(f"  Error: {e}")
        return False


def main():
    os.makedirs(OUTPUT_DIR, exist_ok=True)

    # Collect all jpg/jpeg files
    all_files = [f for f in os.listdir(SOURCE_DIR)
                 if f.lower().endswith(('.jpg', '.jpeg'))]

    if not all_files:
        print(f"No JPG files found in {SOURCE_DIR}")
        sys.exit(1)

    # Group files by keyword
    grouped = {label: [] for _, _, label in FILE_GROUPS}
    for filename in sorted(all_files):
        for keyword, start_num, label in FILE_GROUPS:
            if keyword in filename:
                grouped[label].append(filename)
                break

    total_success = 0
    total_files = 0

    for keyword, start_num, label in FILE_GROUPS:
        files = grouped[label]
        if not files:
            continue

        print(f"\n{'='*50}")
        print(f"Group: {label} (starting from {start_num:02d}.png)")
        print(f"Found {len(files)} images\n")

        for i, filename in enumerate(sorted(files)):
            input_path = os.path.join(SOURCE_DIR, filename)
            output_num = start_num + i
            output_filename = f"{output_num:02d}.png"
            output_path = os.path.join(OUTPUT_DIR, output_filename)

            # Warn if overwriting
            if os.path.exists(output_path):
                print(f"  WARNING: {output_filename} already exists, will be overwritten!")

            print(f"[{i+1}/{len(files)}]")
            if process_image(input_path, output_path):
                total_success += 1
            total_files += 1

    print(f"\n{'='*50}")
    print(f"Done! {total_success}/{total_files} images processed.")
    print(f"Output: {OUTPUT_DIR}")


if __name__ == '__main__':
    main()

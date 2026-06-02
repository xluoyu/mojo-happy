#!/usr/bin/env python3
"""
重命名并裁剪图片：
1. 按编号重命名 (02.png, 03.png, ..., 18.png)
2. 根据主题内容大小进行裁剪（去除多余空白区域）
"""

import os
import re
from PIL import Image, ImageOps

SOURCE_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'assets')
OUTPUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'assets')


def get_number_from_filename(filename):
    """从文件名中提取编号数字"""
    match = re.search(r'_(\d+)_', filename)
    if match:
        return int(match.group(1))
    match = re.match(r'^(\d+)\.png$', filename)
    if match:
        return int(match.group(1))
    return None


def crop_to_content(img, padding=15):
    """裁剪到内容区域，并添加内边距"""
    bbox = img.getbbox()
    if bbox is None:
        return img

    left, top, right, bottom = bbox
    width, height = img.size

    left = max(0, left - padding)
    top = max(0, top - padding)
    right = min(width, right + padding)
    bottom = min(height, bottom + padding)

    return img.crop((left, top, right, bottom))


def main():
    """主函数"""
    png_files = [f for f in os.listdir(SOURCE_DIR) if f.lower().endswith('.png')]

    if not png_files:
        print("No PNG files found")
        return

    file_number_map = {}
    for filename in png_files:
        num = get_number_from_filename(filename)
        if num is not None:
            file_number_map[num] = filename

    sorted_numbers = sorted(file_number_map.keys())

    print(f"Found {len(sorted_numbers)} images to process\n")

    for num in sorted_numbers:
        old_filename = file_number_map[num]
        new_filename = f"{num:02d}.png"

        old_path = os.path.join(SOURCE_DIR, old_filename)
        new_path = os.path.join(OUTPUT_DIR, new_filename)

        print(f"Processing: {old_filename}")
        print(f"  -> Output: {new_filename}")

        try:
            img = Image.open(old_path)
            original_size = img.size

            img = crop_to_content(img, padding=15)
            new_size = img.size

            img.save(new_path, 'PNG')

            if old_path != new_path:
                os.remove(old_path)

            print(f"  -> Size: {original_size} -> {new_size}")
            print(f"  -> Done!\n")

        except Exception as e:
            print(f"  -> Error: {str(e)}\n")

    print(f"All images processed successfully!")


if __name__ == '__main__':
    main()

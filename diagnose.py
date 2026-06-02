#!/usr/bin/env python3
"""诊断图片内容分布"""
import os
from PIL import Image

SOURCE_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'assets')

for filename in ['02.png', '10.png']:
    filepath = os.path.join(SOURCE_DIR, filename)
    img = Image.open(filepath).convert('RGBA')
    width, height = img.size
    pixels = img.load()
    
    print(f"\n{'='*50}")
    print(f"File: {filename}")
    print(f"Size: {width}x{height}")
    
    # 检查 bbox
    bbox = img.getbbox()
    print(f"getbbox(): {bbox}")
    
    # 统计 alpha 分布
    alpha_counts = {0: 0, 1: 0, 'low': 0, 'mid': 0, 'high': 0}
    for y in range(height):
        for x in range(width):
            a = pixels[x, y][3]
            if a == 0:
                alpha_counts[0] += 1
            elif a <= 10:
                alpha_counts['low'] += 1
            elif a <= 100:
                alpha_counts['mid'] += 1
            else:
                alpha_counts['high'] += 1
    
    total = width * height
    print(f"Alpha == 0: {alpha_counts[0]} ({alpha_counts[0]*100/total:.1f}%)")
    print(f"Alpha 1-10: {alpha_counts['low']} ({alpha_counts['low']*100/total:.1f}%)")
    print(f"Alpha 11-100: {alpha_counts['mid']} ({alpha_counts['mid']*100/total:.1f}%)")
    print(f"Alpha > 100: {alpha_counts['high']} ({alpha_counts['high']*100/total:.1f}%)")
    
    # 逐行检查有效内容
    print(f"\nRows with alpha > 100:")
    rows_with_content = []
    for y in range(height):
        max_alpha_in_row = 0
        for x in range(width):
            a = pixels[x, y][3]
            max_alpha_in_row = max(max_alpha_in_row, a)
        if max_alpha_in_row > 100:
            rows_with_content.append(y)
    
    if rows_with_content:
        print(f"  Range: {min(rows_with_content)} - {max(rows_with_content)}")
        print(f"  Count: {len(rows_with_content)} / {height}")
    else:
        print("  None!")

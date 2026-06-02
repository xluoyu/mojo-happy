#!/usr/bin/env python3
"""诊断背景像素是白色还是透明"""
import os
from PIL import Image

SOURCE_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'assets')

for filename in ['02.png']:
    filepath = os.path.join(SOURCE_DIR, filename)
    img = Image.open(filepath).convert('RGBA')
    width, height = img.size
    pixels = img.load()
    
    print(f"File: {filename}")
    print(f"Size: {width}x{height}")
    
    # 检查四角和边缘的像素
    print(f"\nCorner pixels:")
    corners = [(0, 0), (width-1, 0), (0, height-1), (width-1, height-1)]
    for x, y in corners:
        print(f"  ({x},{y}): {pixels[x, y]}")
    
    # 统计像素类型
    transparent_count = 0
    white_count = 0
    black_count = 0
    other_count = 0
    
    for y in range(0, height, 10):  # 采样
        for x in range(0, width, 10):
            r, g, b, a = pixels[x, y]
            if a == 0:
                transparent_count += 1
            elif r > 240 and g > 240 and b > 240:
                white_count += 1
            elif r < 30 and g < 30 and b < 30:
                black_count += 1
            else:
                other_count += 1
    
    total = transparent_count + white_count + black_count + other_count
    print(f"\nSampled pixels ({total} total):")
    print(f"  Transparent (a=0): {transparent_count} ({transparent_count*100/total:.1f}%)")
    print(f"  White: {white_count} ({white_count*100/total:.1f}%)")
    print(f"  Black: {black_count} ({black_count*100/total:.1f}%)")
    print(f"  Other: {other_count} ({other_count*100/total:.1f}%)")

#!/usr/bin/env python3
"""Analyze image content bounds for better cropping"""
import numpy as np
from PIL import Image

img = Image.open('assets/02.png').convert('RGBA')
pixels = np.array(img)
alpha = pixels[:,:,3]

print('Image size:', img.size)
print('Min alpha:', alpha.min())
print('Max alpha:', alpha.max())
print('Pixels with alpha > 0:', np.sum(alpha > 0))
print('Pixels with alpha > 20:', np.sum(alpha > 20))
print('Pixels with alpha > 50:', np.sum(alpha > 50))
print('Pixels with alpha > 100:', np.sum(alpha > 100))
print('Pixels with alpha > 200:', np.sum(alpha > 200))

rows_with_content = np.where(np.any(alpha > 100, axis=1))[0]
cols_with_content = np.where(np.any(alpha > 100, axis=0))[0]

if len(rows_with_content) > 0 and len(cols_with_content) > 0:
    print(f'\nContent bounds (alpha > 100):')
    print(f'  Rows: {rows_with_content.min()} - {rows_with_content.max()}')
    print(f'  Cols: {cols_with_content.min()} - {cols_with_content.max()}')
    print(f'  Content height: {rows_with_content.max() - rows_with_content.min() + 1}')
    print(f'  Content width: {cols_with_content.max() - cols_with_content.min() + 1}')

# Check if there are scattered semi-transparent pixels
for threshold in [1, 5, 10, 15, 20]:
    rows = np.where(np.any(alpha > threshold, axis=1))[0]
    cols = np.where(np.any(alpha > threshold, axis=0))[0]
    if len(rows) > 0 and len(cols) > 0:
        print(f'\nalpha > {threshold}:')
        print(f'  Rows: {rows.min()} - {rows.max()} (range: {rows.max() - rows.min()})')
        print(f'  Cols: {cols.min()} - {cols.max()} (range: {cols.max() - cols.min()})')

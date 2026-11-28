import re

with open('client/src/data/documentation.ts', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i, line in enumerate(lines):
    if 'http' in line:
        print(f"L{i+1}: {line.strip()}")

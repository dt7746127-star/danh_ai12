"""Soát mọi cụm chữ dùng làm mốc (nhãn, âm thanh, diễn xuất) có thật trong lời của cảnh đó. python soat_moc.py ../tin/<ma>.json ..."""
import sys, re, pathlib
from tin_loi import nap
loi = 0
for f in map(pathlib.Path, sys.argv[1:]):
    T = nap(f); J = f.with_suffix('.js'); P = re.split(r'(?m)^(?=      // \d+)', J.read_text())[1:] if J.exists() else []
    for i, c in enumerate(T['canh']):
        q = [a for d in c.get('dan', []) for a in (d.get('tai'), d.get('den'))]+[a[1] for a in c.get('am', [])]+(re.findall(r"w\(['\"]([^'\"]*)['\"]\)", P[i])+re.findall(r"\[((?:'[^']*'(?:, )?)+)\]\.map\(x => \{ const s = u - w", P[i]) if i < len(P) else [])
        for a in q:
            for b in (re.findall(r"'([^']*)'", a) if isinstance(a, str) and a.startswith("'") else [a]):
                if isinstance(b, str) and b not in c['chu']: loi += 1; print('THIẾU', f.stem, i, b, '|', c['chu'])
print('Mốc thiếu:', loi)

"""Nạp tệp tin. Câu viết ở trường "loi"; chỗ đọc khác chữ thì ghi {cách đọc|chữ hiện}, ví dụ "đãi {ba mươi tám|38} mâm"."""
import json, re
M = re.compile(r'\{([^|}]*)\|([^}]*)\}')
def nap(f):
    T = json.load(open(f, encoding='utf-8'))
    for c in T['canh']:
        if 'loi' in c: c['doc'], c['chu'] = M.sub(r'\1', c['loi']), M.sub(r'\2', c['loi'])
    return T
def cap(loi):                        # [(số tiếng đọc, [chữ hiện])] theo thứ tự, để phụ đề khớp cả khi số viết tắt
    ra = []
    for x in re.findall(r'\{[^}]*\}[^\s]*|\S+', loi):
        m = M.match(x)
        ra.append((len(m[1].split()), (m[2]+x[m.end():]).split()) if m else (1, [x]))
    return ra

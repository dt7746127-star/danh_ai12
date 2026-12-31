#!/usr/bin/env python3
"""Máy quay kiểu phim cho ảnh tĩnh (cần opencv, numpy, ffmpeg).
- hem(): biến ảnh con hẻm thành hành lang 3D (nền, hai vách, đáy) để máy quay đi vào trong, xoay, lướt ngang.
- bien(): tấm nhân vật/đồ vật đứng trong không gian đó, gần thì trượt nhanh, xa thì trượt chậm, mờ theo tiêu cự.
- mo_phong/lia: cận cảnh thường, có rung. Mẫu dùng: tap/004-thu-may-quay/phim.py"""
import math, subprocess
from concurrent.futures import ProcessPoolExecutor
import cv2, numpy as np
cv2.setNumThreads(1)
W, H, FPS = 1920, 1080, 25
muot = lambda x: (lambda x: x * x * (3 - 2 * x))(min(1, max(0, x)))
tron = lambda a, b, k: a + (b - a) * k
def anh(f): return cv2.imread(str(f)).astype(np.float32) / 255
def tach(f, mau="xanh", sang=(1, 1, 1), am=0.0):
    """Tách nền xanh/hồng thành lớp trong suốt. sang: nhân màu BGR cho hợp ánh sáng cảnh; am: ánh đèn vàng hắt từ trái."""
    a = anh(f); b, g, r = a[..., 0], a[..., 1], a[..., 2]
    k = g - np.maximum(b, r) if mau == "xanh" else np.minimum(b, r) - g
    al = 1 - np.clip((k - .12) / .3, 0, 1)
    if mau == "xanh": a[..., 1] = np.minimum(g, np.maximum(b, r))
    else: t = np.maximum(g, .02); a[..., 0] = np.minimum(b, t + .35); a[..., 2] = np.minimum(r, t + .05)
    a = a * np.array(sang, np.float32)
    if am: a *= 1 + am * np.linspace(1, 0, a.shape[1], dtype=np.float32)[None, :, None] * np.array([.1, .55, 1], np.float32)
    ys, xs = np.where(al > .5); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    return np.dstack([a * al[..., None], al])[y0:y1, x0:x1]
class Hem:
    """tam: điểm tụ (px trong ảnh); trai, phai: khoảng cách hai vách, xa: đáy. Đơn vị: chiều cao máy quay = 1."""
    def __init__(s, f, tam, F, trai, phai, xa): s.a = anh(f); s.tam, s.F, s.trai, s.phai, s.xa = tam, F, trai, phai, xa
    def tia(s, m):
        f = W / s.a.shape[1] * s.F * m.get("phong", 1); x, y = np.meshgrid((np.arange(W) - W / 2) / f, (np.arange(H) - H * m.get("chan_troi", .6)) / f)
        c, n = math.cos(m.get("xoay", 0)), math.sin(m.get("xoay", 0)); return x * c + n, y, c - x * n
    def ve(s, m):
        dx, dy, dz = s.tia(m); x0, y0, z0 = m["x"], m.get("y", 0), m["z"]
        with np.errstate(divide="ignore", invalid="ignore"):
            t = np.where(dz > 1e-4, (s.xa - z0) / dz, 1e6)
            for d, o, v in ((dy, y0, 1), (dx, x0, s.phai), (dx, x0, -s.trai)):
                k = (v - o) / d; t = np.where((k > 0) & (k < t), k, t)
        X, Y, Z = x0 + dx * t, y0 + dy * t, np.maximum(z0 + dz * t, .1); h, w = s.a.shape[:2]
        return cv2.remap(s.a, (s.tam[0] + s.F * X / Z).astype(np.float32), (s.tam[1] + s.F * Y / Z).astype(np.float32), cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT_101)
    def bien(s, nen, lop, m, x, z, cao, day=1.0, net=None, nghieng=0):
        """Dựng tấm lop cao `cao`, chân ở độ cao `day` (1 = mặt đất), tại (x, z)."""
        f = W / s.a.shape[1] * s.F * m.get("phong", 1); a = m.get("xoay", 0); px, pz = x - m["x"], z - m["z"]
        cx, cz = px * math.cos(a) - pz * math.sin(a), px * math.sin(a) + pz * math.cos(a)
        if cz < .15: return nen
        k = f * cao / cz / lop.shape[0]; u, v = W / 2 + f * cx / cz, H * m.get("chan_troi", .6) + f * (day - m.get("y", 0)) / cz
        return dan(nen, lop, u, v, k, 0 if net is None else min(40, abs(1 / cz - 1 / net) * f * .035), nghieng)
def dan(nen, lop, u, v, k, mo=0, nghieng=0):
    """Dán lớp, điểm giữa đáy ở (u, v), phóng k, làm mờ mo điểm ảnh."""
    h, w = lop.shape[:2]; c, s = k * math.cos(nghieng), k * math.sin(nghieng)
    M = np.float32([[c, -s, u - c * w / 2 + s * h], [s, c, v - s * w / 2 - c * h]]); l = cv2.warpAffine(lop, M, (W, H), flags=cv2.INTER_AREA if k < .7 else cv2.INTER_CUBIC)
    if mo > .6: l = cv2.GaussianBlur(l, (0, 0), mo)
    l = np.clip(l, 0, 1); return nen * (1 - l[..., 3:]) + l[..., :3]
def lia(a, x, y, z, xoay=0, mo=0):
    """Khung cắt từ ảnh phẳng: tâm (x, y) từ 0 đến 1, phóng z."""
    h, w = a.shape[:2]; k = max(W / w, H / h) * z; x = min(max(x, W / 2 / k / w), 1 - W / 2 / k / w); y = min(max(y, H / 2 / k / h), 1 - H / 2 / k / h)
    M = cv2.getRotationMatrix2D((x * w, y * h), xoay, k); M[0, 2] += W / 2 - x * w; M[1, 2] += H / 2 - y * h
    r = cv2.warpAffine(a, M, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT_101); return cv2.GaussianBlur(r, (0, 0), mo) if mo > .6 else r
_v = None
def hoan(a, bui=0, t=0):
    """Tối viền, dải đen rạp phim, đom đóm."""
    global _v
    if _v is None: y, x = np.mgrid[-1:1:H * 1j, -1:1:W * 1j]; _v = np.clip(1.1 - .36 * (x * x * .8 + y * y * .6) ** 1.2, 0, 1)[..., None].astype(np.float32)
    a = np.clip(a, 0, 1) * _v
    if bui:
        l = np.zeros((H // 4, W // 4, 3), np.float32)
        for i in range(bui): r = np.random.default_rng(i).random(4); q = .5 + .5 * math.sin(t * 2 + r[3] * 20); cv2.circle(l, (int((r[0] + .03 * math.sin(t * .8 + r[2] * 9) + .02 * t) % 1 * W / 4), int((.25 + .7 * r[1] - .015 * t) * H / 4)), 1, (.35 * q, .95 * q, .85 * q), -1, cv2.LINE_AA)
        l = cv2.resize(l, (W, H)); a = a + l + .7 * cv2.GaussianBlur(l, (0, 0), 12)
    a[:70] = 0; a[-70:] = 0; return (np.clip(a, 0, 1) * 255).astype(np.uint8)
def _doan(z):
    khung, i, j, ra = z; p = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-threads", "1", "-preset", "veryfast", "-crf", "17", "-pix_fmt", "yuv420p", ra], stdin=subprocess.PIPE)
    for n in range(i, j): p.stdin.write(khung(n / FPS).tobytes())
    p.stdin.close(); p.wait(); return ra
def quay(khung, dai, ra):
    n = round(dai * FPS); m = [n * i // 8 for i in range(9)]
    with ProcessPoolExecutor(4) as e: ds = list(e.map(_doan, [(khung, m[i], m[i + 1], f"{ra}.{i}.mp4") for i in range(8)]))
    open(f"{ra}.txt", "w").write("".join(f"file '{d.split('/')[-1]}'\n" for d in ds)); subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", f"{ra}.txt", "-c", "copy", "-movflags", "+faststart", ra], check=True)
    import os; [os.unlink(d) for d in [*ds, f"{ra}.txt"]]; print("Xong", ra, dai, "giây")

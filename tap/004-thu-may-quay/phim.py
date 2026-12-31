import sys, math; from pathlib import Path
G = Path(__file__).resolve().parent; sys.path.insert(0, str(G.parents[1] / "cong-cu"))
import cv2, numpy as np
from may_quay import *
L = G / "lop"; A = G.parent / "002-xom-nhieu-chuyen/anime"; D = (.8, .56, .52)
HEM = Hem(L / "hem-trong.png", (534, 426), 900, 3.1, 1.96, 32)
SAU = tach(L / "sau-quet.png", sang=D, am=.35); LUNG = tach(L / "sau-lung.png"); CAY = tach(L / "chau-cay.png", "hong")
CS, CHOI, MAT, TAI, HOC = [anh(A / f"{n}.png") for n in ("07-ti-cua-so", "08-choi-khung", "09-con-mat", "10-cai-tai", "13-ha-hoc")]
C = [5.2, 4.8, .9, 1.0, 1.2, 1.5, 3.0]                      # độ dài từng cú máy
def canh1(t, d):                                            # đi sát đất vào hẻm, lướt qua chậu cây, vòng nhẹ quanh bà Sáu
    k = muot(t / d); m = dict(x=tron(-1.15, .75, k), y=tron(.3, .05, k), z=tron(1.5, 4.4, k), xoay=tron(.17, -.17, k), phong=1.12, chan_troi=tron(.56, .66, k)); f = HEM.ve(m)
    f *= 1 + .05 * math.sin(t * 9) * math.sin(t * 2.3)       # đèn đường chập chờn
    x, z = -.25, 9.2; bong = np.zeros((40, 200, 4), np.float32); cv2.ellipse(bong, (100, 20), (92, 15), 0, 0, 360, (0, 0, 0, .55), -1); f = HEM.bien(f, bong, m, x, z, .3, 1.12, 3)
    f = HEM.bien(f, SAU, m, x, z, 2.35, 1.0, z - m["z"], .025 * math.sin(t * 5)); f = HEM.bien(f, CAY, m, -1.0, 3.7, 1.6, 1.06, z - m["z"]); return HEM.bien(f, CAY[:, ::-1], m, 1.5, 6.0, 1.7, 1.05, z - m["z"])
def canh2(t, d):                                            # lướt qua vai bà Sáu, để lộ anh Tí trong cửa sổ, đổi nét gần sang xa
    k = muot(t / (d * .8)); n = muot((t - .7) / 1.1); f = lia(CS, tron(.5, .665, k), tron(.52, .45, k), tron(1.1, 1.75, k), 0, 14 * (1 - n))
    return dan(f * tron(.75, 1, n), LUNG * np.float32([.8, .8, .8, 1]), tron(1010, 190, k), H + 150 + 40 * k, tron(1.55, 2.0, k), 15 * n, .02 * math.sin(t * 1.5))
def rung(t, s): return s * math.exp(-3 * t) * math.sin(t * 80), s * math.exp(-3 * t) * math.cos(t * 93)
def canh3(t, d): return lia(CHOI, tron(.42, .5, t / d), .55, tron(1.25, 1.05, t / d), tron(-5, -2, t / d))
def canh4(t, d): return lia(MAT, tron(.3, .68, muot(t / d)), .47, 1.5, 0)
def canh5(t, d): k = t / d; return lia(TAI, tron(.5, .44, k), .4, tron(1.05, 2.1, k * k), tron(0, 7, k))
def canh6(t, d): a, b = rung(t, .02); return lia(HOC, .5 + a, .46 + b, 1.08 + .9 * math.exp(-t * 9), 4 * math.sin(t * 60) * math.exp(-t * 4)) + max(0, .8 - t * 5)
def canh7(t, d):                                            # máy quay vọt theo hẻm, góc nhìn của bà Sáu đang chạy
    r = 0
    for i in range(4):                                      # nhòe chuyển động
        q = t + i * .009; k = (q / d) ** 1.7; m = dict(x=.12 * math.sin(q * 9) - .3, y=.1 + .09 * abs(math.sin(q * 9)), z=.4 + 21 * k, xoay=.03 * math.sin(q * 4.5) + (.5 * math.exp(-q * 7)), phong=1.0, chan_troi=.58); f = HEM.ve(m)
        for j, (x, z) in enumerate([(-1.7, 5), (1.3, 8), (-1.8, 12), (1.4, 16)]): f = HEM.bien(f, CAY[:, ::1 if j % 2 else -1], m, x, z, 1.5, 1.05)
        r = r + f / 4
    return r
MOC = np.cumsum([0] + C)
def khung(t):
    i = min(len(C) - 1, int(np.searchsorted(MOC, t + 1e-6, "right")) - 1); u = t - MOC[i]; a = [canh1, canh2, canh3, canh4, canh5, canh6, canh7][i](u, C[i])
    f = hoan(a, 16 if i in (0, 1, 6) else 0, t); m = min(1, t / .6, max(0, (MOC[-1] - t) / .4)); return (f * m).astype(np.uint8) if m < 1 else f
if __name__ == "__main__":
    if len(sys.argv) > 2: [cv2.imwrite(f"{sys.argv[1]}/s{i:02}.png", khung(float(x))) for i, x in enumerate(sys.argv[2:])]
    else: quay(khung, float(MOC[-1]), str(G / "thu-may-quay.mp4"))

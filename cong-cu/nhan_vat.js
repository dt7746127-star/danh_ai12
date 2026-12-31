// Bộ nhân vật Xóm Nhiều Chuyện, bản biếm hoạ (SVG). Gốc toạ độ: giữa hai bàn chân, y âm là hướng lên.
// Biểu cảm b: { mat: 'mo'|'nham'|'to', mieng: 'cuoi'|'noi'|'ha'|'xeo', nhin: số px con ngươi lệch ngang }
//   node cong-cu/nhan_vat.js   -> xuất ảnh vào nghien-cuu/nhan-vat/
const V = '#2b1a18', DA = '#f3b983', DA2 = '#d98f5c', DEM = '#7d1f2b';
let dem = 0;
const net = (w = 5) => `stroke="${V}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const p = (d, f, w = 5) => `<path d="${d}" fill="${f}" ${net(w)}/>`;
const mang = (d, f, op = 1) => `<path d="${d}" fill="${f}" opacity="${op}"/>`;
const line = (d, w = 4, c = V) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const o = (x, y, rx, ry, f, w = 5) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${w ? net(w) : ''}/>`;
const g = (x, y, s, r = 0, k = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${s}</g>`;
const ran = '<defs><pattern id="ran" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><rect width="14" height="14" fill="#fff"/><rect width="7" height="7" fill="#26262e"/><rect x="7" y="7" width="7" height="7" fill="#26262e"/><rect x="7" width="7" height="7" fill="#8d8d99"/><rect y="7" width="7" height="7" fill="#8d8d99"/></pattern></defs>';
// Khối có bóng đổ; trong = hoạ tiết nằm gọn trong khối
function khoi(d, f, trong = '', w = 6) {
  const id = 'k' + ++dem;
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${f}"/><g clip-path="url(#${id})">${trong}<path fill-rule="evenodd" d="M-900 -900H900V900H-900z ${d}" transform="translate(-9 -8)" fill="#3a1030" opacity=".17"/></g><path d="${d}" fill="none" ${net(w)}/>`;
}
const chi = (d, c, w = 22) => line(d, w + 11) + line(d, w, c);
const ngon = ds => ds.map(d => line(d, 19)).join('') + ds.map(d => line(d, 10, DA)).join('');
const tay = (x, y, r = 0, kieu = 'nam', k = 1) => g(x, y, {
  nam: o(0, 0, 17, 16, DA) + line('M-3 -14 q9 4 2 11 M7 -11 q8 6 0 11', 3),
  xoe: ngon(['M-10 -8 L-20 -28', 'M-2 -12 L-4 -36', 'M7 -10 L13 -33', 'M12 2 L29 -10']) + o(0, 0, 16, 16, DA) + mang('M-12 -8 h22 v12 h-22 z', DA),
  chi: ngon(['M-2 -8 L-2 -38']) + o(0, 0, 17, 16, DA) + line('M6 -9 q9 5 0 11', 3),
}[kieu], r, k);
const dep = (x, c, s = 1, k = 1) => `<g transform="translate(${x} 0) scale(${s * k} ${k})">` + p('M-17 -8 q-6 -26 14 -26 q16 0 22 12 q20 0 20 14 z', DA) + p('M-23 -9 H42 V1 H-23 z', c) + line('M4 -30 Q16 -22 25 -10', 6, c) + line('M34 -20 v7 M28 -22 v6', 3) + '</g>';

// Mắt lồi: mi = phần mí che (0..1)
function mot(x, y, rx, ry, mi, nhin, b, da = DA) {
  if (b.mat === 'nham') return o(x, y, rx, ry, da) + line(`M${x - rx} ${y + 2} q${rx} ${ry * .8} ${2 * rx} 0`, 5);
  const to = b.mat === 'to'; if (to) { rx *= 1.18; ry *= 1.25; mi = 0; }
  const n = b.nhin ?? nhin, r = to ? 4.5 : 7.5;
  let s = o(x, y, rx, ry, '#fff') + o(x + (to ? 0 : n), y + (mi > .3 ? 3 : 0), r, r * 1.15, V, 0) + o(x + (to ? 0 : n) + 2.5, y - 2, 2.2, 2.2, '#fff', 0);
  if (mi) { const dy = -ry + 2 * ry * mi, w = rx * Math.sqrt(1 - (dy / ry) ** 2); s += p(`M${x - w} ${y + dy} A${rx} ${ry} 0 ${dy > 0 ? 1 : 0} 1 ${x + w} ${y + dy} z`, da); }
  return s;
}
const mat = (y, kc, rx, ry, mi, nhin, b, da) => mot(-kc, y, rx, ry, mi, nhin, b, da) + mot(kc, y, rx, ry, mi, nhin, b, da);
// Miệng rộng; rang: 'vang' răng vàng, 'tho' răng thỏ, 'sun' sún răng; moi: màu môi
function mieng(x, y, r, b, { rang = '', moi = '' } = {}) {
  const k = b.mieng || 'cuoi'; let s = '';
  if (k === 'xeo') s = line(`M${-r * .8} 6 Q${-r * .3} -6 ${r * .1} 4 T${r * .8} -4`, moi ? 13 : 6) + (moi ? line(`M${-r * .8} 6 Q${-r * .3} -6 ${r * .1} 4 T${r * .8} -4`, 6, moi) : '') + (rang === 'tho' ? p('M-9 4 h9 v14 h-9 z M0 4 h9 v14 h-9 z', '#fff', 3) : '');
  else {
    const c = k === 'ha' ? 2.3 : k === 'noi' ? 1.35 : .95, day = k === 'cuoi' ? r * .32 : -r * .12;
    const d = `M${-r} 0 Q0 ${2 * day} ${r} 0 Q${r * .85} ${r * c} 0 ${r * c} Q${-r * .85} ${r * c} ${-r} 0 z`;
    const cao = k === 'cuoi' ? r * .5 : r * .32;
    let t = `<path d="M${-r} -2 Q0 ${2 * day - 2} ${r} -2 L${r} ${cao * .6} Q0 ${cao * .8 + 2 * day} ${-r} ${cao * .6} z" fill="#fff" ${net(3)}/>`;
    for (let i = -2; i <= 2; i++) t += line(`M${i * r * .34} ${day - 6} v${cao}`, 2.5);
    if (rang === 'vang') t += `<rect x="${r * .02}" y="${day - 4}" width="${r * .31}" height="${cao}" fill="#ffc41f" ${net(2.5)}/>`;
    if (rang === 'sun') t += `<rect x="${-r * .32}" y="${day - 4}" width="${r * .33}" height="${cao + 3}" fill="${DEM}"/>`;
    s = (moi ? `<path d="${d}" fill="${moi}" stroke="${V}" stroke-width="14" stroke-linejoin="round"/><path d="${d}" fill="${moi}" stroke="${moi}" stroke-width="9" stroke-linejoin="round"/>` : '')
      + khoi(d, DEM, o(0, r * c, r * .55, r * .42, '#ef6f78', 3) + t, 5)
      + (rang === 'tho' ? p(`M-11 ${day} h11 v19 h-11 z M0 ${day} h11 v19 h-11 z`, '#fff', 3.5) : '');
  }
  return g(x, y, s);
}
const hong = (y, kc, r = 15) => o(-kc, y, r, r * .62, '#e8705a', 0).replace('/>', ' opacity=".5"/>') + o(kc, y, r, r * .62, '#e8705a', 0).replace('/>', ' opacity=".5"/>');
const giot = (x, y, k = 1, r = 0) => g(x, y, p('M0 -14 Q14 6 0 12 Q-14 6 0 -14 z', '#7fd0f5', 4), r, k);
const hoa = (x, y, c = '#ffd9ec', k = 1) => g(x, y, [0, 72, 144, 216, 288].map(a => `<circle cx="${8 * Math.sin(a / 57.3)}" cy="${-8 * Math.cos(a / 57.3)}" r="6.5" fill="${c}"/>`).join('') + '<circle r="4.5" fill="#ffc41f"/>', 0, k);

// Cây chổi, gốc toạ độ ở giữa cán
const choi = () => line('M0 -120 V70', 14) + line('M0 -120 V70', 7, '#d9a766') + khoi('M-12 62 L12 62 Q26 100 52 138 L-52 138 Q-26 100 -12 62 z', '#c9a24a', line('M-4 74 L-34 136 M0 74 L-12 136 M2 74 L10 136 M6 74 L34 136', 3, '#8a6a24')) + line('M-15 72 H15', 8, '#e2463f');
// b thêm: tai (cỡ tai), quet (góc chổi khi đang quét), quat: false (bỏ quạt), nghieng (nghiêng đầu)
const vanhTai = () => khoi('M-10 34 Q-22 -46 20 -48 Q58 -44 46 0 Q38 40 8 46 z', DA, line('M8 -28 Q36 -30 28 -4 Q22 10 14 6 Q4 26 14 26', 4, '#a85b3a')) + o(10, 52, 7, 9, '#ffc41f', 4);
function baSau(b = {}) {
  const quet = b.quet !== undefined, dx = ((b.tai ?? 1) - 1) * 62;
  const tim = '#a4469c', taiTo = b.tai ?? 1;
  const than = 'M-52 -212 Q-128 -160 -126 -86 Q-122 -44 -60 -42 L66 -42 Q126 -46 122 -92 Q114 -166 54 -212 z';
  const mat0 = 'M0 -80 Q58 -82 66 -34 Q70 -8 94 12 Q112 66 42 78 Q0 86 -42 78 Q-112 66 -94 12 Q-70 -8 -66 -34 Q-58 -82 0 -80 z';
  const dau = g(-14, -118, line('M-46 -10 L46 14', 9) + line('M-46 -10 L46 14', 4, '#e2463f') + khoi('M-36 10 Q-48 -34 0 -38 Q48 -34 36 12 Q0 26 -36 10 z', '#77707c', line('M-20 -14 q20 -16 38 2 M-14 2 q16 -10 28 0', 3)))
    + (taiTo ? g(82, -14, vanhTai(), 8, taiTo) : '')
    + khoi(mat0, DA)
    + khoi('M-70 -16 Q-82 -98 0 -100 Q82 -98 70 -16 Q50 -62 0 -60 Q-50 -62 -70 -16 z', '#77707c', line('M-50 -50 Q-30 -84 0 -88 M-26 -56 Q-10 -78 16 -84', 3))
    + line('M-52 -56 q18 -16 36 -4', 8, '#4d4552') + line('M18 -64 q20 -10 36 8', 8, '#4d4552')
    + mat(-24, 25, 23, 20, .36, 11, b) + line('M-54 -6 q10 10 22 8 M54 -6 q-10 10 -22 8 M-56 -26 l-10 -5 M56 -26 l8 -5', 3, '#a85b3a')
    + hong(20, 66, 18) + khoi('M-14 -14 Q0 -22 14 -14 Q32 2 20 14 Q0 24 -20 14 Q-32 2 -14 -14 z', '#eba06e', '', 5)
    + mieng(2, 30, b.mieng === 'ha' ? 27 : 44, b, { rang: 'vang' }) + o(-58, 38, 5, 5, V, 0) + line('M-60 40 q-10 4 -12 13', 2)
    + line('M-34 88 Q0 98 34 88', 4);
  return ran + chi('M-46 -60 L-46 -30', tim, 48) + chi('M46 -60 L46 -30', tim, 48) + dep(-52, '#2f7fd1', -1) + dep(48, '#2f7fd1')
    + (quet ? '' : chi(`M66 -182 Q${160 + dx} -170 ${136 + dx} ${-262 + dx * .1}`, tim, 32) + tay(136 + dx, -282 + dx * .1, 20, 'xoe', 1.1))
    + khoi(than, tim, [[-90, -110], [-58, -164], [-34, -84], [-6, -140], [36, -80], [54, -160], [94, -112], [-80, -60], [84, -58]].map(a => hoa(...a, '#ffd9ec', 1.15)).join('') + line('M0 -210 V-40', 4))
    + g(-2, -276, dau, 5 + (b.nghieng || 0))
    + khoi('M-66 -212 Q0 -170 62 -212 Q74 -188 44 -174 Q0 -156 -48 -174 Q-76 -188 -66 -212 z', 'url(#ran)') + khoi('M20 -172 L52 -178 L62 -116 L30 -112 z', 'url(#ran)')
    + (quet ? g(10, -146, choi(), 14 + b.quet) + chi('M-72 -176 Q-120 -96 -4 -112', tim, 32) + tay(2, -112) + chi('M72 -180 Q118 -120 30 -164', tim, 32) + tay(24, -166)
    : chi('M-72 -176 Q-150 -120 -112 -126', tim, 32) + (b.quat === false ? '' : line('M-112 -120 L-124 -178', 12) + line('M-112 -120 L-124 -178', 5, '#a8703a')
    + khoi('M-122 -168 Q-176 -186 -172 -244 Q-138 -272 -92 -246 Q-82 -192 -122 -168 z', '#edc678', line('M-122 -170 L-156 -240 M-122 -170 L-130 -256 M-122 -170 L-104 -244', 3, '#a8703a'))) + tay(-112, -124));
}
function coNam(b = {}) {
  const ao = '#1fa08f', moi = '#e02f4c';
  const dau = khoi('M-26 -40 Q-104 -6 -74 96 Q-64 70 -48 86 Q-50 40 -22 20 z', '#2f1d1c')
    + o(-42, -4, 10, 15, DA) + o(42, -4, 10, 15, DA) + o(44, 16, 8, 8, 'none', 7) + line('M44 8 a8 8 0 1 0 .1 0', 3, '#ffc41f')
    + khoi('M-38 -60 Q0 -84 38 -60 Q48 -6 32 44 Q20 92 2 94 Q-18 92 -32 44 Q-48 -6 -38 -60 z', DA)
    + mang('M-38 -58 Q0 -70 38 -58 L36 -30 Q10 -52 -36 -24 z', '#2f1d1c')
    + mat(-8, 21, 21, 25, .1, 5, b) + line('M-44 -20 l-9 -7 M-38 -28 l-7 -9 M44 -20 l9 -7 M38 -28 l7 -9', 4)
    + hong(30, 27, 9) + p('M-3 6 Q22 34 6 38 Q-6 40 -8 32', DA, 4) + mang('M-6 10 L0 10 L-2 30 L-8 30 z', DA)
    + mieng(0, 52, b.mieng === 'ha' ? 17 : 21, b, { moi })
    + line('M-38 -40 Q-44 70 0 98 Q44 70 38 -40', 3, '#d64a78')
    + g(0, -14, khoi('M-104 -34 L-8 -122 Q0 -128 8 -122 L104 -34 Q0 -6 -104 -34 z', '#f0d48c', line('M-78 -58 Q0 -38 78 -58 M-52 -82 Q0 -68 52 -82 M-26 -106 Q0 -98 26 -106', 3, '#b98a3e') + line('M0 -122 L-60 -24 M0 -122 L-22 -18 M0 -122 L22 -18 M0 -122 L60 -24', 2, '#cfa554')));
  return chi('M-12 -120 Q-34 -70 -20 -26', '#33334d', 22) + chi('M20 -120 Q34 -70 24 -26', '#33334d', 22) + dep(-24, '#e2463f', -1, .92) + dep(26, '#e2463f', 1, .92)
    + chi('M2 -262 Q-6 -290 8 -312', DA, 17)
    + khoi('M-32 -266 Q0 -282 30 -266 Q52 -190 44 -108 L-36 -108 Q-20 -190 -32 -266 z', ao, [[-22, -240], [22, -244], [36, -200], [-20, -200]].map(a => hoa(...a, '#c9fff2', .8)).join(''))
    + khoi('M-22 -236 L24 -236 Q36 -196 54 -92 Q4 -74 -44 -92 Q-24 -160 -22 -236 z', '#e2463f', mang('M-60 -112 H80 V-104 H-60 z M-60 -98 H80 V-94 H-60 z', '#fff', .8)) + line('M-20 -236 L-14 -268 M22 -236 L16 -268', 7, '#e2463f')
    + `<text x="4" y="-166" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="19" fill="#fff">BÚN</text>` + `<text x="4" y="-146" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="19" fill="#ffd34d">RIÊU</text>`
    + chi('M-28 -250 Q-112 -214 -40 -164', ao, 18) + tay(-38, -162, 0, 'nam', .9)
    + g(12, -376, dau, 6)
    + chi('M28 -250 Q104 -196 122 -268', ao, 18)
    + line('M124 -262 L140 -352', 13) + line('M124 -262 L140 -352', 5, '#cfd5de') + khoi('M106 -374 Q108 -334 142 -336 Q174 -340 172 -382 Q140 -366 106 -374 z', '#dfe5ec') + p('M106 -374 Q140 -392 172 -382 Q140 -362 106 -374 z', '#e8662f', 4) + giot(112, -330, .7).replace('#7fd0f5', '#e8662f')
    + tay(123, -274, 0, 'nam', .95);
}
function chuTu(b = {}) {
  const da = '#e0a068', xanh = '#2470c4';
  const bung = 'M-44 -232 Q-70 -206 -98 -150 Q-128 -62 -26 -56 L34 -56 Q130 -62 104 -150 Q74 -208 48 -232 z';
  const kinh = b.mat === 'nham' ? line('M-22 2 q22 22 44 0', 6) : o(0, 0, 31, 31, '#fff', 0) + line('M-26 -6 l8 4 M24 -10 l-7 5 M-22 14 l8 -4 M20 16 l-6 -5', 2, '#e2463f') + o(b.mat === 'to' ? 0 : -7, 2, b.mat === 'to' ? 8 : 15, b.mat === 'to' ? 8 : 15, '#5a3420', 0) + o(b.mat === 'to' ? 0 : -7, 2, b.mat === 'to' ? 4 : 8, b.mat === 'to' ? 4 : 8, V, 0) + o(-1, -5, 4, 4, '#fff', 0);
  const dau = o(-62, 4, 14, 18, da) + o(64, 4, 14, 18, da)
    + khoi('M-58 -34 Q-60 -64 0 -66 Q60 -64 60 -24 Q80 46 42 64 Q0 78 -42 64 Q-80 46 -58 -34 z', da, [[-40, 46], [-28, 56], [-12, 60], [30, 56], [42, 46], [14, 62]].map(([x, y]) => line(`M${x} ${y} v4`, 2.5, '#7a4a30')).join(''))
    + line('M-54 -30 Q-58 60 0 78 Q58 60 56 -30', 6) + line('M-54 -30 Q-58 60 0 78 Q58 60 56 -30', 2, '#8d8d99')
    + mot(-26, -10, 20, 19, .5, 8, b, da) + line('M-52 -34 L-12 -24', 10, '#2f1d1c')
    + khoi('M-68 -30 Q-74 -106 0 -110 Q74 -106 68 -30 Q0 -52 -68 -30 z', xanh, mang('M-10 -120 H10 V-20 H-10 z', '#fff', .9)) + p('M-72 -28 Q0 -54 72 -28 Q80 -14 60 -16 Q0 -38 -60 -16 Q-80 -14 -72 -28 z', '#174f8f')
    + p('M-52 -72 h44 q0 28 -20 28 q-24 0 -24 -28 z M8 -72 h44 q0 28 -24 28 q-20 0 -20 -28 z', '#1d1f27') + line('M-8 -70 h16', 5) + line('M-44 -64 l12 0 M16 -64 l12 0', 4, '#8a93a6')
    + mieng(0, b.mieng === 'xeo' ? 58 : 46, 24, b)
    + khoi('M0 26 Q-16 14 -36 28 Q-58 44 -84 22 Q-82 62 -44 58 Q-16 56 0 42 Q16 56 44 58 Q82 62 84 22 Q58 44 36 28 Q16 14 0 26 z', '#2f1d1c', line('M-60 44 Q-30 44 -14 32 M60 44 Q30 44 14 32', 3, '#6b4a40'))
    + khoi('M-14 -6 Q0 -16 14 -6 Q34 12 22 26 Q0 36 -22 26 Q-34 12 -14 -6 z', '#df6f4c', o(-8, 6, 6, 4, '#ffb59a', 0), 5);
  return ran + chi('M-34 -60 L-38 -28', da, 24) + chi('M38 -60 L42 -28', da, 24) + line('M-46 -36 l-6 2 M-30 -34 l6 2 M34 -34 l-6 2 M50 -36 l6 2', 2) + dep(-44, '#3fae4a', -1) + dep(46, '#3fae4a')
    + khoi('M-82 -86 Q0 -60 88 -86 L80 -42 L10 -42 L2 -56 L-8 -42 L-76 -42 z', '#5b6b7a')
    + chi('M-66 -206 Q-150 -170 -96 -130', '#c0713a', 28)
    + khoi(bung, '#fff', mang('M-130 -112 Q0 -84 130 -112 V-40 H-130 z', da) + line('M-110 -108 Q0 -82 116 -108', 5) + line('M0 -78 q-6 6 2 9', 5) + line('M-20 -232 V-190 M22 -232 V-190', 3, '#c9c9d2')
      + mang('M-140 -240 L-24 -240 Q-34 -140 -66 -50 L-140 -40 z', '#c0713a') + mang('M140 -240 L28 -240 Q38 -140 74 -50 L140 -40 z', '#c0713a') + line('M-24 -240 Q-34 -140 -66 -50 M28 -240 Q38 -140 74 -50', 5))
    + g(4, -290, dau, -5)
    + khoi('M-60 -232 Q0 -194 62 -232 Q72 -208 42 -196 Q0 -180 -42 -196 Q-70 -208 -60 -232 z', 'url(#ran)') + khoi('M-44 -200 L-14 -190 L-28 -134 L-58 -146 z', 'url(#ran)')
    + g(-104, -150, khoi('M-30 -40 h60 v74 h-60 z', '#fff4d6', line('M-20 -20 q6 -8 12 0 t12 0 t12 0 M-20 0 h18 l-6 -6 M-2 0 l-6 6 M-18 18 h30', 3, '#d8352a') + o(14, 2, 8, 8, 'none', 3), 5) + line('M-20 -46 v10 M-6 -46 v10 M8 -46 v10 M22 -46 v10', 4), -12) + tay(-96, -122)
    + chi('M74 -206 Q150 -180 104 -226', '#c0713a', 28)
    + line('M94 -232 L64 -270', 17) + line('M94 -232 L64 -270', 8, '#a8703a') + g(36, -300, kinh + o(0, 0, 37, 37, '#bfeaff', 0).replace('/>', ' opacity=".28"/>') + o(0, 0, 36, 36, 'none', 13) + `<circle r="36" fill="none" stroke="#ffc41f" stroke-width="5"/>` + line('M-22 -12 Q-16 -24 -4 -25', 4, '#fff')) + tay(98, -230);
}
function anhTi(b = {}) {
  const to = b.mat === 'to';
  const mk = s => { const x = s * 33; return o(x, -14, 31, 31, '#e9f8ff', 0) + (b.mat === 'nham' ? line(`M${x - 18} -14 q18 16 36 0`, 5) : o(x + (b.nhin ?? -s * 6), -12, to ? 4 : 8, to ? 4 : 9, V, 0) + (to ? '' : o(x - s * 6 + 3, -16, 2.5, 2.5, '#fff', 0))) + o(x, -14, 31, 31, 'none', 8) + line(`M${x - 18} -26 q6 -10 14 -10`, 4, '#fff'); };
  const dau = o(-68, 0, 17, 21, DA) + o(68, 0, 17, 21, DA) + line('M-72 -6 q-6 8 2 14 M72 -6 q6 8 -2 14', 3, '#a85b3a')
    + khoi('M0 -96 Q78 -96 74 -24 Q68 14 40 32 Q36 66 0 68 Q-36 66 -40 32 Q-68 14 -74 -24 Q-78 -96 0 -96 z', DA)
    + khoi('M-72 -42 Q-90 -76 -70 -92 L-96 -108 L-56 -112 L-62 -146 L-24 -122 L-4 -162 L14 -122 L52 -148 L50 -114 L92 -118 L72 -92 Q88 -70 72 -42 Q62 -72 44 -70 L32 -50 L12 -74 L-6 -50 L-22 -74 L-40 -52 Q-60 -72 -72 -42 z', '#4a2a1f', line('M-30 -80 L-40 -112 M6 -82 L2 -128 M36 -80 L46 -112', 3, '#7a4c38'))
    + line('M-58 -52 q18 -18 34 -2 M58 -52 q-18 -18 -34 -2', 7, '#4a2a1f') + mk(-1) + mk(1) + line('M-5 -16 q5 -7 10 0', 7)
    + hong(24, 40, 11) + p('M-4 4 Q-14 26 0 26 Q14 26 6 4', DA, 4) + mieng(0, 34, 22, b, { rang: 'tho' })
    + giot(-86, -46, .9, 14) + giot(88, -66, 1.1, -14) + giot(98, -26, .7, -14);
  return chi('M-16 -112 Q10 -66 -26 -28', DA, 13) + chi('M18 -112 Q-8 -66 28 -28', DA, 13) + line('M-6 -72 q6 -4 10 2', 3) + dep(-30, '#ff9d2e', -1, .95) + dep(32, '#ff9d2e', 1, .95)
    + khoi('M-38 -150 H40 L46 -90 L6 -88 L1 -106 L-4 -88 L-44 -90 z', '#3f74b8', line('M-34 -100 L-30 -140 M36 -100 L32 -140', 3, '#fff'))
    + chi('M0 -236 Q-4 -256 6 -270', DA, 17)
    + khoi('M-36 -238 Q0 -224 36 -238 Q60 -190 52 -120 Q2 -104 -48 -120 Q-56 -190 -36 -238 z', '#ffd02e', line('M-40 -150 Q0 -138 46 -152', 3, '#c99412'))
    + `<text x="2" y="-172" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="24" fill="#c8372f">HIỀN</text>`
    + chi('M-40 -216 Q-104 -168 -58 -150', DA, 13) + khoi('M-36 -238 Q-66 -222 -74 -186 L-48 -176 L-40 -204 z', '#ffd02e') + tay(-54, -152, 60, 'xoe', .85)
    + g(4, -322, dau, -7)
    + chi('M42 -216 Q114 -190 88 -272', DA, 13) + khoi('M36 -238 Q66 -222 76 -190 L50 -178 L42 -204 z', '#ffd02e')
    + g(84, -306, khoi('M-12 -30 h24 v60 h-24 z', '#3a3f4d', '', 5) + o(0, -20, 3, 3, '#7fd0f5', 0), 8) + tay(88, -290, 0, 'nam', .9);
}
function beNa(b = {}) {
  const ao = '#ff7f50', la = s => `<g transform="scale(${s} 1)">` + khoi('M54 -70 Q50 -120 76 -146 Q78 -126 88 -122 Q96 -146 122 -146 Q112 -126 118 -116 Q136 -122 146 -104 Q112 -96 86 -56 z', '#2f1d1c', line('M72 -76 Q76 -104 82 -118 M80 -72 Q98 -98 112 -108', 3, '#6b4a40')) + p('M52 -76 l22 -8 l16 24 l-20 12 z', '#ff4f86') + '</g>';
  const dau = la(-1) + la(1) + o(-92, 4, 13, 17, DA) + o(92, 4, 13, 17, DA)
    + khoi('M0 -84 Q94 -86 96 -10 Q98 70 0 72 Q-98 70 -96 -10 Q-94 -86 0 -84 z', DA)
    + khoi('M-97 -8 Q-104 -98 0 -100 Q104 -98 97 -8 Q88 -48 66 -50 L54 -36 L38 -52 L20 -36 L0 -54 L-20 -36 L-38 -52 L-54 -36 L-66 -50 Q-88 -48 -97 -8 z', '#2f1d1c', line('M-60 -62 Q-30 -88 10 -88', 5, '#6b4a40'))
    + mat(-2, 33, 29, 28, .4, 6, b) + line('M-62 -36 L-14 -32', 8, '#2f1d1c') + line('M14 -42 Q36 -58 62 -42', 8, '#2f1d1c')
    + hong(36, 62, 15) + line('M-6 26 q6 8 13 0', 4) + mieng(4, 42, 21, b, { rang: 'sun' });
  return chi('M-15 -60 L-17 -28', ao, 25) + chi('M17 -60 L19 -28', ao, 25) + dep(-22, '#29a7c9', -1, .8) + dep(22, '#29a7c9', 1, .8)
    + khoi('M-32 -128 Q0 -138 32 -128 Q54 -90 48 -50 L-48 -50 Q-54 -90 -32 -128 z', ao, [[-30, -100], [0, -84], [30, -104], [-26, -64], [28, -66]].map(a => hoa(...a, '#fff3c4', .8)).join(''))
    + chi('M-32 -114 Q-84 -92 -40 -70', ao, 15) + tay(-40, -70, 0, 'nam', .75)
    + g(0, -196, dau, 4)
    + line('M84 -84 L112 -166', 11) + line('M84 -84 L112 -166', 5, '#fff') + g(120, -190, o(0, 0, 32, 32, '#ff4f86') + line('M0 0 q8 -10 14 2 q2 18 -16 16 q-20 -6 -14 -26 q12 -20 32 -10', 6, '#fff')) + line('M146 -206 q9 -5 6 -15', 0)
    + chi('M32 -114 Q62 -78 84 -92', ao, 15) + tay(86, -94, 0, 'nam', .75);
}
function vet(b = {}) {
  const noi = b.mieng === 'noi' || b.mieng === 'ha', xanh = '#3fb54a', canh = s => `<g transform="scale(${s} 1)">` + khoi('M44 -148 Q112 -156 104 -96 Q92 -104 90 -84 Q76 -94 72 -74 Q60 -88 42 -84 z', '#1f8a3a', line('M60 -128 q20 2 28 18 M54 -112 q14 2 20 14', 3, '#8fe08a')) + '</g>';
  const m = (x, y, r, dx, dy) => b.mat === 'nham' ? o(x, y, r, r, '#bfe86a') + line(`M${x - r} ${y} q${r} ${r} ${2 * r} 0`, 5) : o(x, y, r * (b.mat === 'to' ? 1.15 : 1), r * (b.mat === 'to' ? 1.15 : 1), '#fff') + o(x + dx, y + dy, 6.5, 7, V, 0) + o(x + dx + 2, y + dy - 2, 2, 2, '#fff', 0);
  return ran + line('M-92 -30 H92', 21) + line('M-92 -30 H92', 11, '#b0713a') + line('M-60 -32 h20 M40 -28 h26', 3, '#7a4722')
    + khoi('M-22 -46 L-44 12 L-20 2 L-8 20 L8 2 L30 14 L20 -46 z', '#2a86d8', line('M-14 -40 L-20 0 M8 -40 L12 0', 3, '#8cc3f5'))
    + canh(-1) + canh(1) + khoi('M-54 -176 Q-66 -40 0 -36 Q66 -40 54 -176 z', xanh, o(0, -74, 32, 40, '#d3ef6c', 0) + line('M-14 -84 q6 7 12 0 q6 7 12 0 M-8 -66 q6 7 12 0', 3, '#8fb53a'))
    + khoi('M-6 -238 Q-52 -274 -62 -252 Q-34 -248 -28 -228 z M4 -240 Q-14 -300 -34 -292 Q-14 -272 -10 -236 z M10 -238 Q26 -292 48 -282 Q28 -262 28 -230 z', '#ff5a3c')
    + khoi('M0 -248 Q74 -250 70 -186 Q62 -138 0 -138 Q-62 -138 -70 -186 Q-74 -250 0 -248 z', xanh)
    + (noi ? p('M-24 -168 Q0 -186 24 -168 Q22 -116 0 -114 Q-22 -116 -24 -168 z', DEM) + o(0, -130, 11, 11, '#ef6f78', 3) + p('M-24 -150 Q-22 -100 0 -98 Q22 -100 24 -150 Q18 -122 0 -122 Q-18 -122 -24 -150 z', '#d9742a') : '')
    + khoi(noi ? 'M-36 -186 Q0 -230 36 -186 Q34 -156 0 -148 Q-34 -156 -36 -186 z' : 'M-38 -186 Q0 -232 38 -186 Q42 -140 6 -108 Q0 -100 -4 -110 Q-42 -140 -38 -186 z', '#ffab2e', o(-9, -192, 3, 4, V, 0) + o(9, -192, 3, 4, V, 0) + (noi ? '' : line('M-32 -152 Q0 -138 32 -152', 4)))
    + m(-35, -212, 25, 9, 7) + m(37, -216, 29, -8, -9)
    + (noi ? '' : '') + line('M-24 -36 v13 M-13 -36 v13 M13 -36 v13 M24 -36 v13', 12) + line('M-24 -36 v13 M-13 -36 v13 M13 -36 v13 M24 -36 v13', 6, '#ffab2e');
}
function meo(b = {}) {
  const cam = '#f59a3c', den = '#453436', noi = b.mieng === 'noi' || b.mieng === 'ha';
  return khoi('M84 -40 Q160 -30 146 -104 Q136 -128 118 -112 Q126 -74 80 -78 z', cam, mang('M110 -140 H170 V-94 H110 z', den))
    + khoi('M0 -150 Q112 -150 118 -62 Q120 -4 0 -4 Q-120 -4 -118 -62 Q-112 -150 0 -150 z', '#fff6ea', mang('M40 -160 Q130 -150 130 -30 Q84 -40 40 -160 z', cam) + mang('M-130 -90 Q-110 -150 -60 -150 Q-50 -90 -130 -60 z', den) + line('M-46 -34 Q0 -18 46 -34', 4, '#d9b89a'))
    + o(-50, -6, 21, 11, '#fff6ea') + o(50, -6, 21, 11, '#fff6ea') + line('M-56 -8 v6 M-46 -8 v6 M46 -8 v6 M56 -8 v6', 3)
    + g(0, -164, khoi('M-66 -24 L-76 -88 L-24 -56 z', den, p('M-60 -40 L-64 -70 L-42 -56 z', '#ef8f8f', 0)) + khoi('M66 -24 L76 -88 L24 -56 z', cam, p('M60 -40 L64 -70 L42 -56 z', '#ef8f8f', 0))
      + khoi('M0 -62 Q84 -62 86 -2 Q90 52 0 54 Q-90 52 -86 -2 Q-84 -62 0 -62 z', '#fff6ea', mang('M-100 0 Q-60 0 -8 -64 H-100 z', den) + mang('M100 0 Q50 -4 14 -64 H100 z', cam))
      + mat(-6, 34, 24, 21, .42, 0, b, '#e9cfae') + line('M-58 -30 L-16 -20 M58 -30 L16 -20', 6)
      + p('M-9 12 h18 l-9 10 z', '#ef6f78', 4) + (noi ? mieng(0, 26, 13, { mieng: 'noi' }) : line('M0 22 Q-6 36 -26 28 M0 22 Q6 36 26 28', 5)) + line('M-52 18 l-48 -8 M-52 28 l-46 6 M52 18 l48 -8 M52 28 l46 6', 3));
}
// Con hẻm 1920x1080, mặt đường bắt đầu ở y = 760
function hem() {
  const chu = (x, y, t, co, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="${co}" fill="${c}">${t}</text>`;
  const cuaSo = (x, y, c) => p(`M${x} ${y} h110 v120 h-110 z`, '#4a6b78') + line(`M${x + 27} ${y} v120 M${x + 55} ${y} v120 M${x + 83} ${y} v120 M${x} ${y + 60} h110`, 4, '#cfd5de') + p(`M${x - 14} ${y - 4} h138 l12 -26 h-162 z`, c);
  const nha = (x, w, y, c, mai) => p(`M${x} ${y} h${w} v${770 - y} h-${w} z`, c) + mang(`M${x + w - 30} ${y} h28 v${768 - y} h-28 z`, '#3a1030', .1) + p(`M${x - 14} ${y + 6} L${x + 14} ${y - 46} H${x + w - 14} L${x + w + 14} ${y + 6} z`, mai) + Array.from({ length: Math.floor(w / 34) }, (_, i) => line(`M${x + 24 + i * 34} ${y - 42} v44`, 3, '#7a3d2c')).join('');
  const sat = (x, y, w, h) => p(`M${x} ${y} h${w} v${h} h-${w} z`, '#7d93a0') + Array.from({ length: Math.floor(w / 18) - 1 }, (_, i) => line(`M${x + 18 + i * 18} ${y + 4} v${h - 8}`, 3, '#5a7080')).join('');
  const bat = (x, y, w, c1, c2) => Array.from({ length: Math.round(w / 40) }, (_, i) => p(`M${x + i * 40} ${y} h40 v44 q-20 22 -40 0 z`, i % 2 ? c1 : c2, 4)).join('');
  return mang('M0 0 H1920 V1080 H0 z', '#a8e0ea') + o(1560, 150, 60, 60, '#fff1a8', 0) + mang('M150 170 q30 -60 90 -30 q60 -40 90 20 q50 10 20 40 h-200 q-40 -10 0 -30 z M1160 120 q30 -40 70 -20 q50 -30 70 20 q40 10 10 30 h-150 q-30 -10 0 -30 z', '#fff', .9)
    + nha(-20, 470, 250, '#ffd98a', '#c96a4a') + nha(450, 400, 330, '#8fd3b8', '#b8584a') + nha(850, 330, 220, '#f7a8a0', '#8f5a4a') + nha(1180, 390, 320, '#b9c8f2', '#c96a4a') + nha(1570, 380, 250, '#ffc58a', '#b8584a')
    + cuaSo(60, 330, '#3f9e8f') + cuaSo(270, 330, '#3f9e8f') + cuaSo(590, 400, '#e2703f') + cuaSo(960, 300, '#4a79b8') + cuaSo(1320, 390, '#3f9e8f') + cuaSo(1690, 330, '#e2463f')
    + line('M900 480 Q1010 500 1130 476', 3) + p('M930 486 h34 l8 50 h-50 z', '#ff8fb0', 4) + p('M1000 492 h44 v20 h-8 v36 h-28 v-36 h-8 z', '#fff', 4) + p('M1070 486 h40 l-2 44 h-14 l-4 -24 l-6 24 h-14 z', '#6fa8e0', 4)
    + sat(90, 600, 270, 170) + sat(560, 620, 190, 150) + sat(950, 590, 140, 180) + sat(1270, 620, 220, 150) + sat(1660, 600, 190, 170)
    + p('M50 500 h350 v58 h-350 z', '#c8372f') + chu(225, 541, 'TẠP HOÁ BÀ SÁU', 34, '#fff') + bat(60, 560, 320, '#fff', '#3f9e8f')
    + p('M500 548 h310 v46 h-310 z', '#fff1a8') + chu(655, 582, 'BÚN RIÊU CÔ NĂM', 29, '#c8372f') + bat(515, 596, 280, '#e2463f', '#fff')
    + p('M1210 556 h330 v48 h-330 z', '#2470c4') + chu(1375, 591, 'XE ÔM CHÚ TƯ 24/7', 28, '#fff')
    + mang('M0 760 H1920 V1080 H0 z', '#c9b8a4') + line('M0 762 H1920', 6) + mang('M0 768 H1920 V800 H0 z', '#a8957f') + line('M0 802 H1920', 4) + line('M180 880 h90 M620 1000 h140 M1100 870 h70 M1500 980 h120 M300 1040 l40 -14 l30 16 M1300 1050 h60', 4, '#a8957f')
    + p('M1118 60 h26 v712 h-26 z', '#9a8f88') + line('M1080 110 h104 M1090 150 h84', 12) + p('M1100 190 h62 v64 h-62 z', '#6b7280')
    + [[90, 160, 120], [96, 230, 150], [104, 130, 190], [112, 260, 118], [150, 300, 170], [120, 200, 210]].map(([y, s, z]) => line(`M-10 ${z} Q560 ${y + s} 1130 ${y} Q1520 ${y + s * .8} 1930 ${z}`, 4)).join('')
    + line('M1130 120 q-60 70 0 90 q70 -20 10 -70 q-70 40 -10 80', 4)
    + p('M430 690 h60 l-8 80 h-44 z', '#c96a4a') + g(460, 690, khoi('M0 0 Q-60 -20 -56 -70 Q-20 -60 0 -20 Q0 -80 20 -100 Q40 -60 10 -10 Q50 -60 70 -40 Q50 0 0 0 z', '#3fae4a', '', 5));
}
const NV = { 'ba-sau': [baSau, 'Bà Sáu Loa', 'Trùm tin tức'], 'co-nam': [coNam, 'Cô Năm Bún', 'Nghe một thêm mười'], 'chu-tu': [chuTu, 'Chú Tư Thám Tử', 'Suy luận luôn sai'], 'anh-ti': [anhTi, 'Anh Tí', 'Nạn nhân tin đồn'], 'be-na': [beNa, 'Bé Na', 'Biết hết, không ai hỏi'], vet: [vet, 'Vẹt Lắm Lời', 'Nhại sai chữ quan trọng'], meo: [meo, 'Mèo &quot;Em&quot;', 'Khách mời tập 1'] };
module.exports = { NV, hem, choi, vanhTai, dep, chi, DA, g, line, p, o, mang, V };

if (require.main === module) (async () => {
  const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
  const ra = path.join(__dirname, '../nghien-cuu/nhan-vat'); fs.mkdirSync(ra, { recursive: true });
  const chu = (x, y, t, co, c, w = 800, them = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Inter,sans-serif" font-size="${co}" font-weight="${w}" fill="${c}" ${them}>${t}</text>`;
  const svg = (s, vb = '0 0 1920 1080', w = 1920, h = 1080) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb}">${s}</svg>`;
  const X = { 'ba-sau': 222, 'co-nam': 520, 'chu-tu': 822, 'anh-ti': 1100, 'be-na': 1350, vet: 1585, meo: 1790 };
  const Y = { vet: 962 }, K = { vet: .95, meo: .82, 'be-na': 1.05 };
  let bang = hem() + Object.entries(NV).map(([k, [f, ten, mo]]) => o(X[k], 966, 110, 15, '#3a1030', 0).replace('/>', ' opacity=".25"/>') + g(X[k], Y[k] || 966, f(k === 'be-na' ? { mieng: 'xeo' } : {}), 0, K[k] || 1.18) + chu(X[k], 1020, ten, 28, '#fff', 900, `stroke="${V}" stroke-width="8" paint-order="stroke" stroke-linejoin="round"`) + chu(X[k], 1052, mo, 19, V, 700)).join('');
  bang += chu(960, 108, 'XÓM NHIỀU CHUYỆN', 84, '#ffd02e', 900, `stroke="${V}" stroke-width="20" paint-order="stroke" stroke-linejoin="round"`);
  const D = { 'ba-sau': [-280, .95], 'co-nam': [-375, .95], 'chu-tu': [-300, .95], 'anh-ti': [-330, .95], 'be-na': [-205, .95], vet: [-180, 1], meo: [-160, .95] };
  const cot = [['Nói', { mieng: 'noi' }], ['Hốt hoảng', { mat: 'to', mieng: 'ha' }], ['Nhắm mắt', { mat: 'nham', mieng: 'xeo' }]];
  let bc = mang('M0 0 H1920 V1080 H0 z', '#ffe3ad');
  cot.forEach(([ten, b], h) => { bc += chu(82, 190 + h * 350, ten, 26, V); Object.keys(D).forEach((k, i) => { const x = 270 + i * 252, y = 185 + h * 350, id = `v${h}${i}`; bc += `<clipPath id="${id}"><rect x="${x - 118}" y="${y - 160}" width="236" height="320" rx="24"/></clipPath><g clip-path="url(#${id})">${mang(`M${x - 118} ${y - 160} h236 v320 h-236 z`, ['#8fd3c8', '#ff9d8a', '#b9c8f2'][h])}${g(x, y - D[k][0] * D[k][1] + 10, NV[k][0](b), 0, D[k][1])}</g>`; }); });
  const tb = await chromium.launch(), tr = await tb.newPage();
  const chup = async (s, w, h, ten, trong) => { await tr.setViewportSize({ width: w, height: h }); await tr.setContent(`<style>body{margin:0}svg{display:block}</style>${s}`); await tr.screenshot({ path: path.join(ra, ten + '.png'), omitBackground: !!trong }); };
  await chup(svg(bang), 1920, 1080, 'bang-nhan-vat'); await chup(svg(bc), 1920, 1080, 'bieu-cam'); await chup(svg(hem()), 1920, 1080, 'nen-hem');
  for (const [k, [f]] of Object.entries(NV)) await chup(svg(f(), '-210 -520 420 550', 840, 1100), 840, 1100, k, true);
  await tb.close(); console.log('Xong', ra);
})();

// Cảnh 1: anh Tí nói điện thoại, bà Sáu nghe lén, tên phim
const { NV, hem, choi, vanhTai, dep, chi, DA, g, line, p, o, mang, V } = require('../../cong-cu/nhan_vat.js');
const [baSau] = NV['ba-sau'], [anhTi] = NV['anh-ti'], [beNa] = NV['be-na'], [vet] = NV.vet;
const kep = x => Math.max(0, Math.min(1, x)), em = x => { x = kep(x); return x * x * (3 - 2 * x); };
const bat = x => { x = kep(x) - 1; return 1 + 2.7 * x ** 3 + 1.7 * x ** 2; };             // bật nảy
const doan = (t, a, b) => (t - a) / (b - a), trong = (t, a, b) => t >= a && t < b;
const theo = (t, ds) => { let i = 0; while (i < ds.length - 2 && t >= ds[i + 1][0]) i++; const [a, ...x] = ds[i], [b, ...y] = ds[i + 1], k = em(doan(t, a, b)); return x.map((v, j) => v + (y[j] - v) * k); };
const nen = hem();
const chu = (x, y, t, co, c, vien = 16) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="${co}" fill="${c}" stroke="${V}" stroke-width="${vien}" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
const noi = t => ['noi', 'cuoi', 'noi', 'cuoi', 'cuoi'][Math.floor(t * 6.5) % 5];
const chop = t => t % 2.7 < .13;
const thoai = [[3.4, 5.8, 'BÉ NA', 'Ngoại quét chỗ đó ba tiếng rồi.'], [6.2, 8.8, 'BÀ SÁU', 'Suỵt! Ngoại đang bận... quét!'],
  [9.3, 12, 'ANH TÍ', 'Dạ, chiều nay em về ở với anh luôn!'], [14.2, 17, 'ANH TÍ', 'Anh lo chỗ ngủ cho em xong hết rồi!'], [18.3, 19.1, 'ANH TÍ', 'Ủa?'],
  [23.2, 25.4, 'BÀ SÁU', 'Tui hổng có nhiều chuyện nha!'], [30.2, 32.2, 'BÀ SÁU', 'Nhưng mà chuyện này...'], [33, 34.7, 'BÀ SÁU', 'PHẢI NHIỀU!'],
  [38.6, 41, 'BÉ NA', 'Mà có ai hỏi con đâu.']];
// Miệng ngừng đúng lúc giọng đọc hết câu
const doc = f => { try { return JSON.parse(require('fs').readFileSync(require('path').join(__dirname, f))); } catch { return {}; } };
const dai = doc('am-thanh/dai.json'), het = Object.fromEntries((doc('tieng-1.json').giong || []).map(([a, ten]) => [a, a + (dai[ten] || 99)]));
const TEN = 41.4, dang = (t, n) => thoai.some(([a, c, m]) => m === n && trong(t, a, Math.min(c - .15, het[a] || 99)));
const cam = (x, y, z, s) => `<g transform="translate(960 540) scale(${z}) translate(${-x} ${-y})">${s}</g>`;
const tia = (t, a, b) => mang('M0 0 H1920 V1080 H0 z', a) + g(960, 560, Array.from({ length: 12 }, (_, i) => mang(`M0 0 L${1400 * Math.cos(i * .5236)} ${1400 * Math.sin(i * .5236)} L${1400 * Math.cos(i * .5236 + .26)} ${1400 * Math.sin(i * .5236 + .26)} z`, b)).join(''), t * 14);

function ve(t) {
  if (t >= TEN) { // Tên phim
    const u = t - TEN, X = [['co-nam', 420], ['chu-tu', 1480], ['anh-ti', 1200], ['ba-sau', 720], ['be-na', 960], ['vet', 180], ['meo', 1760]];
    const k = u < .3 ? 3.4 - 2.4 * (u / .3) ** 2 : 1, rung = u > .3 && u < .6 ? 12 * Math.sin(u * 90) * (1 - (u - .3) / .3) : 0;
    return tia(t, '#ffb52e', '#ffd35c') + `<g transform="translate(${rung} ${-rung})">`
      + X.map(([n, x], i) => g(x, 1090 + 620 * (1 - bat(doan(u, .45 + i * .1, .85 + i * .1))) + 7 * Math.sin(t * 6 + i), NV[n][0]({ mat: chop(t + i * .4) ? 'nham' : 'mo', mieng: n === 'be-na' ? 'xeo' : 'cuoi' }), 3 * Math.sin(t * 3 + i), 1.32)).join('')
      + `<g transform="translate(960 230) rotate(-3) scale(${k})" opacity="${kep(u / .12)}">${chu(0, 40, 'XÓM NHIỀU CHUYỆN', 170, '#fff', 34)}</g>`
      + (u > .9 ? g(960, 372, mang('M-370 -42 H370 L350 0 L370 42 H-370 L-350 0 z', '#d8352a') + chu(0, 17, 'TẬP 1: ANH TÍ CÓ VỢ', 48, '#ffe27a', 0), -3, bat(doan(u, .9, 1.25))) : '') + '</g>';
  }
  let [cx, cy, z] = theo(t, [[0, 700, 600, 1.2], [3, 700, 600, 1.25], [3.8, 540, 720, 1.65], [8.8, 560, 710, 1.65], [9.8, 800, 640, 1.45], [12.2, 800, 640, 1.5], [14, 880, 610, 1.8], [17, 890, 605, 1.85], [18, 950, 580, 2.3], [19.1, 950, 580, 2.35], [19.3, 720, 650, 1.45], [22.4, 680, 660, 1.55], [23.2, 655, 650, 2.05], [32.6, 655, 650, 2.3], [33, 640, 650, 2.9], [34.7, 640, 650, 3.05], [34.72, 640, 700, 1.35], [36.9, 640, 700, 1.35], [38.4, 460, 780, 1.95], [TEN, 440, 785, 2.05]]);
  cx = Math.max(960 / z, Math.min(1920 - 960 / z, cx)); cy = Math.max(540 / z, Math.min(1080 - 540 / z, cy));
  const rung = trong(t, 20.35, 20.7) ? 9 * Math.sin(t * 95) : trong(t, 33, 33.4) ? 7 * Math.sin(t * 95) : 0;
  // Tai thò: 12.4 giật giật, 12.9-14 vươn vào cửa sổ, 19.1 bật về
  const vuon = trong(t, 12.9, 19.75), k = t < 19.1 ? em(doan(t, 12.9, 14)) : t < 19.3 ? 1 - em(doan(t, 19.1, 19.3)) : .22 * Math.sin((t - 19.3) * 38) * (1 - doan(t, 19.3, 19.75));
  const roi = t >= 20.1, doi = trong(t, 19.2, 22.3);
  const quetDuoc = t < 6.1 || trong(t, 8.8, 10.4), gQ = 16 * Math.sin(t * 6);
  // Bà Sáu
  const b = { tai: vuon ? 0 : trong(t, 12.2, 12.9) ? 1.15 + .2 * Math.sin(t * 40) : 1, nhin: t < 3.6 ? -3 : t < 6 ? -12 : t < 7.4 ? -12 : t < 22.6 ? 15 : trong(t, 26.1, 29.7) ? 15 : 0,
    nghieng: quetDuoc ? 2 * Math.sin(t * 6) : trong(t, 10.4, 19.1) ? 6 : t > 23 ? 2.5 * Math.sin(t * 4) : 0, mat: doi ? 'to' : chop(t) ? 'nham' : 'mo', mieng: doi && t > 20.1 ? 'ha' : t < 3.4 || trong(t, 25.4, 26) ? 'cuoi' : 'xeo' };
  if (dang(t, 'BÀ SÁU')) b.mieng = t > 33 ? 'noi' : noi(t);
  if (!roi) b.quet = quetDuoc ? gQ : 0; else b.quat = t > 22.7;
  const chay = t >= 34.7, u = t - 35.35, lui = chay ? 46 * em(doan(t, 34.8, 35.3)) : 0;
  const xS = 620 + lui - (u > 0 ? 3600 * u : 0), nS = chay ? (u > 0 ? -20 : 12 * em(doan(t, 34.8, 35.3))) : 0;
  const nhay = trong(t, 20.1, 20.4) ? -34 * Math.sin(doan(t, 20.1, 20.4) * Math.PI) : 0, tho = 1 + .012 * Math.sin(t * 4);
  if (chay) Object.assign(b, { mieng: 'ha', mat: 'mo', nhin: -14 });
  const sau = `<g transform="translate(${xS} ${960 + nhay}) rotate(${nS}) scale(1.15 ${1.15 * tho})">${xS > -400 ? baSau(b) : ''}</g>`;
  const f = kep(doan(t, 20.1, 20.4)) ** 2, choiRoi = roi ? g(560 - 60 * f, 800 + 168 * f, choi(), 14 - 104 * f, 1.15) : '';
  let ongTai = '';
  if (vuon) { const x0 = 722, y0 = 622, x = x0 + 168 * k, y = y0 - 8 * Math.max(0, k) + (k > .95 ? 5 * Math.sin(t * 5) : 0); ongTai = chi(`M${x0 - 14} ${y0} Q${(x0 + x) / 2} ${y0 + 62 * k} ${x - 6} ${y + 6}`, DA, 26) + g(x, y, vanhTai(), 8, 1.15 + .35 * Math.max(0, k)); }
  // Anh Tí: 17.2 thấy cái tai, đứng hình
  const noiTi = dang(t, 'ANH TÍ'), thay = trong(t, 17.3, 19.6);
  const cua = `<clipPath id="cua"><path d="M876 404 H1112 V700 H876 z"/></clipPath>` + p('M862 390 H1126 V712 H862 z', '#7a4a2c') + mang('M876 404 H1112 V700 H876 z', '#fff0c2')
    + `<g clip-path="url(#cua)">${mang('M900 420 h60 v50 h-60 z', '#8fd3b8')}${g(1010, 842 + (noiTi ? 4 * Math.sin(t * 7) : 0), anhTi({ mieng: noiTi ? (thay ? 'noi' : noi(t + .3)) : thay ? 'xeo' : 'cuoi', mat: thay ? 'mo' : chop(t + 1) ? 'nham' : 'mo', ...(thay ? { nhin: -17 * em(doan(t, 17.3, 17.7)) } : {}) }), noiTi && !thay ? 2 * Math.sin(t * 4) : 0, .87)}</g>` + p('M876 404 L876 700 H1112 V404 z', 'none') + p('M850 700 H1138 V724 H850 z', '#a8683f') + p('M876 404 L812 384 V722 L876 700 z', '#3f9e8f');
  // Bé Na: tỉnh bơ suốt cảnh, bị gió thổi khi bà ngoại chạy qua
  const gio = u > .06 ? 26 * Math.sin((u - .06) * 13) * Math.exp(-(u - .06) * 2.6) : 0;
  const na = o(300, 992, 90, 13, '#3a1030', 0).replace('/>', ' opacity=".25"/>') + g(300, 990, beNa({ mieng: dang(t, 'BÉ NA') ? noi(t) : 'xeo', mat: chop(t * .8 + .5) ? 'nham' : 'mo', nhin: t > 37.6 ? 0 : t > 35.4 ? -10 : 9 }), gio, 1.05);
  const bui = quetDuoc ? [0, 1, 2].map(i => { const q = (t * 1.3 + i / 3) % 1; return o(560 - 90 * q, 950 - 34 * q, 8 + 15 * q, 6 + 11 * q, '#fff', 0).replace('/>', ` opacity="${.6 * (1 - q)}"/>`); }).join('') : '';
  const sao = t > 1.6 && t < 9 ? [[500, 968], [690, 985], [585, 1004]].map(([x, y], i) => g(x, y, p('M0 -22 L5 -5 L22 0 L5 5 L0 22 L-5 5 L-22 0 L-5 -5 z', '#fff', 3), 0, .5 + .5 * Math.abs(Math.sin(t * 3 + i * 2)))).join('') : '';
  const khoiBui = u > 0 && u < 1.3 ? Array.from({ length: 9 }, (_, i) => o(610 - i * 72, 950 - 18 * (i % 3) - 60 * u, 30 + 46 * u, 24 + 36 * u, '#fff8ea', 4).replace('/>', ` opacity="${Math.max(0, 1 - u / 1.3)}"/>`)).join('') : '';
  const depRoi = u > 0 ? [[575, 0], [690, 38]].map(([x, r]) => g(x, 6, p('M-26 -10 H40 V1 H-26 z', '#2f7fd1') + line('M-4 -12 Q6 -32 24 -12', 6, '#2f7fd1'), r)).join('') : '';
  const chieu = t < 1.5 ? mang('M0 0 H1920 V1080 H0 z', '#1d2f6f', .38 * (1 - em(doan(t, 1.35, 1.5)))) : '';
  const bong = u > 0 ? '' : o(xS, 962, 150, 17, '#3a1030', 0).replace('/>', ' opacity=".25"/>');
  const giua = nen + cua + sao + bui + bong + choiRoi + g(0, 960, depRoi) + na + ongTai + sau + khoiBui + chieu;
  let s = trong(t, 33, 34.7) ? tia(t, '#d8352a', '#ef5a3c') + cam(cx + rung, cy, z, sau) : cam(cx + rung, cy + rung, z, giua);
  // Chữ và trò phụ
  if (t < 3) { const sang = t >= 1.5, v = sang ? t - 1.5 : t; s += g(960, 170, chu(0, 0, sang ? '8 GIỜ SÁNG' : '5 GIỜ SÁNG', 120, sang ? '#ffd02e' : '#bcd3ff', 26), 0, bat(doan(v, 0, .25))) + (sang && t > 2 ? g(960, 262, chu(0, 0, '(vẫn chỗ đó)', 54, '#fff', 16), 0, bat(doan(t, 2, 2.2))) : ''); }
  if (trong(t, 12.3, 13.1)) s += g(900, 270, chu(0, 0, 'TING!', 120, '#7fe0ff', 26), 8, bat(doan(t, 12.3, 12.5)));
  if (trong(t, 19.2, 20)) s += g(960, 230, chu(0, 0, 'TƯNG!', 140, '#ff9d2e', 28), 10, bat(doan(t, 19.2, 19.4)));
  if (trong(t, 20.4, 21.3)) s += g(470, 800, chu(0, 0, 'BỘP!', 130, '#ffd02e', 26), -12, bat(doan(t, 20.4, 20.6)));
  if (trong(t, 25.5, 30)) { const len = bat(doan(t, 25.5, 25.85)) - em(doan(t, 28, 29.7)), xao = trong(t, 25.8, 27.1);
    s += g(1560, 1890 - 760 * len, vet({ mieng: xao ? (Math.floor(t * 8) % 2 ? 'noi' : 'cuoi') : 'cuoi', mat: t > 27.3 ? 'to' : 'mo' }), xao ? 4 * Math.sin(t * 24) : 0, 2.5) + (xao ? g(1480, 330, chu(0, 0, 'XẠO! XẠO!', 130, '#8cf07a', 28), 5, bat(doan(t, 25.8, 26.05))) : ''); }
  if (trong(t, 35.8, 37.3)) s += g(640, 330, chu(0, 0, 'NĂM ƠI NĂMMM!!!', 130, '#ffd02e', 28), -5, bat(doan(t, 35.8, 36.1)) + .02 * Math.sin(t * 50));
  const h = thoai.find(([a, c]) => trong(t, a, c));
  if (h) s += h[3] === 'PHẢI NHIỀU!' ? g(960, 1000, chu(0, 0, h[3], 170, '#ffd02e', 34), -3, bat(doan(t, 33, 33.25))) : chu(960, 950, h[2], 36, '#ffd02e', 12) + chu(960, 1020, h[3], 60, '#fff', 18);
  return s;
}
module.exports = { giay: 45.6, ve };

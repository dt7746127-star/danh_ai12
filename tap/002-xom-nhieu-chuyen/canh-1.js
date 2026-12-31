// Cảnh 1: anh Tí nói điện thoại, bà Sáu nghe lén, tên phim
const { NV, hem, choi, g, line, p, o, mang, V } = require('../../cong-cu/nhan_vat.js');
const [baSau] = NV['ba-sau'], [anhTi] = NV['anh-ti'];
const kep = x => Math.max(0, Math.min(1, x)), em = x => { x = kep(x); return x * x * (3 - 2 * x); };
const bat = x => { x = kep(x) - 1; return 1 + 2.7 * x ** 3 + 1.7 * x ** 2; };             // bật nảy
const doan = (t, a, b) => (t - a) / (b - a), trong = (t, a, b) => t >= a && t < b;
const theo = (t, ds) => { let i = 0; while (i < ds.length - 2 && t >= ds[i + 1][0]) i++; const [a, ...x] = ds[i], [b, ...y] = ds[i + 1], k = em(doan(t, a, b)); return x.map((v, j) => v + (y[j] - v) * k); };
const nen = hem();
const chu = (x, y, t, co, c, vien = 16) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Inter,sans-serif" font-weight="900" font-size="${co}" fill="${c}" stroke="${V}" stroke-width="${vien}" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
const noi = t => ['noi', 'cuoi', 'noi', 'ha', 'cuoi'][Math.floor(t * 8) % 5];
const chop = t => t % 2.7 < .13;
const thoai = [[1.2, 3.3, 'ANH TÍ', 'Dạ, chiều nay em về ở với anh luôn!'], [3.5, 5.7, 'ANH TÍ', 'Anh lo chỗ ngủ cho em xong hết rồi!'], [7.6, 9.5, 'BÀ SÁU', 'Tui hổng có nhiều chuyện nha!'], [9.9, 11.4, 'BÀ SÁU', 'Nhưng mà chuyện này...'], [11.7, 13.2, 'BÀ SÁU', 'PHẢI NHIỀU!']];
const cam = (x, y, z, s) => `<g transform="translate(960 540) scale(${z}) translate(${-x} ${-y})">${s}</g>`;
const tia = (t, a, b) => mang('M0 0 H1920 V1080 H0 z', a) + g(960, 560, Array.from({ length: 12 }, (_, i) => mang(`M0 0 L${1400 * Math.cos(i * .5236)} ${1400 * Math.sin(i * .5236)} L${1400 * Math.cos(i * .5236 + .26)} ${1400 * Math.sin(i * .5236 + .26)} z`, b)).join(''), t * 14);

function ve(t) {
  if (t >= 13.2) { // Tên phim
    const u = t - 13.2, X = [['co-nam', 420], ['chu-tu', 1480], ['anh-ti', 1200], ['ba-sau', 720], ['be-na', 960], ['vet', 180], ['meo', 1760]];
    const k = u < .3 ? 3.4 - 2.4 * (u / .3) ** 2 : 1, rung = u > .3 && u < .6 ? 12 * Math.sin(u * 90) * (1 - (u - .3) / .3) : 0;
    return tia(t, '#ffb52e', '#ffd35c') + `<g transform="translate(${rung} ${-rung})">`
      + X.map(([n, x], i) => g(x, 1090 + 620 * (1 - bat(doan(u, .45 + i * .1, .85 + i * .1))) + 7 * Math.sin(t * 6 + i), NV[n][0]({ mat: chop(t + i * .4) ? 'nham' : 'mo', mieng: n === 'be-na' ? 'xeo' : 'cuoi' }), 3 * Math.sin(t * 3 + i), 1.32)).join('')
      + `<g transform="translate(960 230) rotate(-3) scale(${k})" opacity="${kep(u / .12)}">${chu(0, 40, 'XÓM NHIỀU CHUYỆN', 170, '#fff', 34)}</g>`
      + (u > .9 ? g(960, 372, mang('M-370 -42 H370 L350 0 L370 42 H-370 L-350 0 z', '#d8352a') + chu(0, 17, 'TẬP 1: ANH TÍ CÓ VỢ', 48, '#ffe27a', 0), -3, bat(doan(u, .9, 1.25))) : '') + '</g>';
  }
  const [cx, cy, z] = theo(t, [[0, 960, 540, 1], [1, 960, 540, 1], [2.6, 830, 640, 1.42], [5.7, 800, 660, 1.5], [6.1, 800, 660, 1.5], [7.4, 655, 650, 2.05], [11.4, 655, 650, 2.15], [11.7, 640, 650, 2.9], [13.2, 640, 650, 3.05]]);
  const rung = trong(t, 6.05, 6.35) ? 9 * Math.sin(t * 95) : trong(t, 11.7, 12.1) ? 7 * Math.sin(t * 95) : 0;
  // Bà Sáu
  const roi = t >= 5.8, doi = trong(t, 5.8, 7.2);
  const tai = t < 6.4 ? 1 + 1.25 * em(doan(t, 2.4, 5.4)) + (trong(t, 2.4, 6.4) ? .07 * Math.sin(t * 19) : 0) : 2.25 - 1.15 * em(doan(t, 6.6, 7.4));
  const b = { tai, nhin: t < 2.1 ? 3 : t < 7.2 ? 15 : 0, nghieng: t < 2.1 ? 2 * Math.sin(t * 8) : t < 6.8 ? 6 * em(doan(t, 2.2, 3)) : 3 * Math.sin(t * 5), mat: doi ? 'to' : chop(t) ? 'nham' : 'mo', mieng: doi ? 'ha' : t < 2.1 ? 'cuoi' : t < 7.6 ? 'xeo' : 'cuoi' };
  if (thoai.some(([a, c, n]) => n === 'BÀ SÁU' && trong(t, a, c - .15))) b.mieng = t > 11.7 ? 'noi' : noi(t);
  if (!roi) b.quet = t < 2.1 ? 16 * Math.sin(t * 8) : 16 * Math.sin(2.1 * 8) * (1 - em(doan(t, 2.1, 2.3)));
  else b.quat = t > 7.3;
  const nhay = trong(t, 5.8, 6.05) ? -34 * Math.sin(doan(t, 5.8, 6.05) * Math.PI) : 0, tho = 1 + .012 * Math.sin(t * 5);
  const f = kep(doan(t, 5.8, 6.1)) ** 2, choiRoi = roi ? g(560 - 150 * f, 800 + 118 * f, choi(), 14 - 104 * f, 1.15) : '';
  // Anh Tí trong cửa sổ
  const dangNoi = thoai.some(([a, c, n]) => n === 'ANH TÍ' && trong(t, a, c - .15));
  const cua = `<clipPath id="cua"><path d="M876 404 H1112 V700 H876 z"/></clipPath>` + p('M862 390 H1126 V712 H862 z', '#7a4a2c') + mang('M876 404 H1112 V700 H876 z', '#fff0c2')
    + `<g clip-path="url(#cua)">${mang('M900 420 h60 v50 h-60 z', '#8fd3b8')}${g(990, 842 + (dangNoi ? 4 * Math.sin(t * 9) : 0), anhTi({ mieng: dangNoi ? noi(t + .3) : 'cuoi', mat: chop(t + 1) ? 'nham' : 'mo' }), dangNoi ? 2 * Math.sin(t * 4) : 0, .87)}</g>` + p('M876 404 H1112 V700 H876 z', 'none') + p('M850 700 H1138 V724 H850 z', '#a8683f') + p('M876 404 L812 384 V722 L876 700 z', '#3f9e8f');
  // Sóng âm bay từ cửa sổ tới tai
  const song = dangNoi && t > 2.2 ? [0, 1, 2].map(i => { const k = (t * 1.1 + i / 3) % 1; return `<g opacity="${.85 * Math.sin(k * Math.PI)}">${line(`M${865 - 55 * k} ${560 + 40 * k} q-22 26 0 54`, 7, '#fff')}</g>`; }).join('') : '';
  const bui = t < 2.1 ? [0, 1, 2].map(i => { const k = (t * 1.6 + i / 3) % 1; return o(560 - 90 * k, 950 - 34 * k, 8 + 15 * k, 6 + 11 * k, '#fff', 0).replace('/>', ` opacity="${.6 * (1 - k)}"/>`); }).join('') : '';
  const giua = nen + cua + bui + o(620, 962, 150, 17, '#3a1030', 0).replace('/>', ' opacity=".25"/>') + choiRoi + `<g transform="translate(620 ${960 + nhay}) scale(1.15 ${1.15 * tho})">${baSau(b)}</g>` + song;
  let s = (t >= 11.7 ? tia(t, '#d8352a', '#ef5a3c') + cam(cx + rung, cy, z, `<g transform="translate(620 960) scale(1.15 ${1.15 * tho})">${baSau(b)}</g>`) : cam(cx + rung, cy + rung, z, giua));
  if (trong(t, 6.05, 6.9)) s += g(520, 760, chu(0, 0, 'BỘP!', 130, '#ffd02e', 26), -12, bat(doan(t, 6.05, 6.25)));
  const h = thoai.find(([a, c]) => trong(t, a, c));
  if (h) { const lon = h[3] === 'PHẢI NHIỀU!'; s += lon ? g(960, 1000, chu(0, 0, h[3], 170, '#ffd02e', 34), -3, bat(doan(t, 11.7, 11.95))) : chu(960, 950, h[2], 36, '#ffd02e', 12) + chu(960, 1020, h[3], 60, '#fff', 18); }
  return s;
}
module.exports = { giay: 17, ve };

// Bộ nhân vật Xóm Nhiều Chuyện (SVG). Gốc toạ độ: giữa hai bàn chân, y âm là hướng lên.
// Mỗi hàm nhận { mat: 'mo'|'nham'|'to', mieng: 'cuoi'|'noi'|'ha'|'xeo' } và trả về chuỗi SVG.
//   node cong-cu/nhan_vat.js   -> xuất ảnh vào nghien-cuu/nhan-vat/
const V = '#33211d', DA = '#f6c79c', MA = '#ef9a80';
const net = `stroke="${V}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
const p = (d, fill, x = '') => `<path d="${d}" fill="${fill}" ${net} ${x}/>`;
const line = (d, w = 5, c = V) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const o = (x, y, rx, ry, fill, vien = true) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${vien ? net : ''}/>`;
const chi = (d, c, w = 24) => line(d, w + 10) + line(d, w, c);           // tay, chân có viền
const tay = (x, y, da = DA) => o(x, y, 15, 15, da);
const giay = (x, c, h = 1) => p(`M${x - 18 * h} -2 q0 -20 ${18 * h} -20 q${26 * h} 2 ${28 * h} 20 z`, c);

function mat(x, y, kc, { mat = 'mo' } = {}, r = 7) {
  return [-1, 1].map(s => {
    const cx = x + s * kc;
    if (mat === 'nham') return line(`M${cx - 10} ${y} q10 9 20 0`);
    if (mat === 'to') return o(cx, y, 17, 19, '#fff') + o(cx, y, 6, 6, V, false);
    return o(cx, y, r, r * 1.25, V, false) + o(cx + 2, y - 3, 2.2, 2.2, '#fff', false);
  }).join('');
}
function mieng(x, y, { mieng = 'cuoi' } = {}, r = 18) {
  if (mieng === 'noi') return p(`M${x - r} ${y} q${r} -7 ${2 * r} 0 q-3 ${r * 1.3} ${-r} ${r * 1.3} q${-r + 3} 0 ${-r} ${-r * 1.3} z`, '#8c2f35') + o(x, y + r * .92, r * .45, r * .22, '#f07f7f', false);
  if (mieng === 'ha') return o(x, y + 10, r * .8, r * 1.25, '#8c2f35') + o(x, y + 10 + r * .7, r * .45, r * .3, '#f07f7f', false);
  if (mieng === 'xeo') return line(`M${x - r * .8} ${y + 4} q${r} 5 ${r * 1.7} -7`);
  return line(`M${x - r} ${y} q${r} ${r * .9} ${2 * r} 0`);
}
const mui = (x, y) => line(`M${x - 5} ${y} q6 7 11 0`, 4);
const ma = (x, y, kc) => [-1, 1].map(s => `<ellipse cx="${x + s * kc}" cy="${y}" rx="13" ry="8" fill="${MA}" opacity=".65"/>`).join('');
const hoa = (x, y) => [0, 72, 144, 216, 288].map(a => `<circle cx="${x + 6.5 * Math.sin(a * Math.PI / 180)}" cy="${y - 6.5 * Math.cos(a * Math.PI / 180)}" r="5" fill="#f6dcff"/>`).join('') + `<circle cx="${x}" cy="${y}" r="4" fill="#ffc247"/>`;

function baSau(b = {}) {
  const tim = '#9a63b8';
  return chi('M-34 -80 L-36 -26', tim, 42) + chi('M34 -80 L36 -26', tim, 42) + giay(-38, '#d9574a') + giay(38, '#d9574a')
    + chi('M-78 -178 Q-122 -150 -84 -112', tim, 30) + tay(-78, -108)
    + p('M-62 -210 Q-104 -170 -98 -84 Q-96 -62 -70 -60 L70 -60 Q96 -62 98 -84 Q104 -170 62 -210 Q0 -232 -62 -210 z', tim)
    + [[-60, -150], [-22, -110], [32, -152], [64, -100], [-68, -88], [8, -78], [-14, -178]].map(a => hoa(...a)).join('')
    + line('M0 -206 L0 -62', 3) + [-180, -140, -100].map(y => o(0, y, 4, 4, '#fff', false)).join('')
    + o(0, -374, 34, 30, '#6f6670') + line('M-16 -380 q16 -14 32 0', 3) // búi tóc
    + o(-80, -280, 20, 25, DA) + o(80, -280, 20, 25, DA) + line('M-84 -288 q-8 10 2 18', 4) + line('M84 -288 q8 10 -2 18', 4)
    + o(-82, -250, 5, 6, '#ffc247') + o(82, -250, 5, 6, '#ffc247')
    + o(0, -276, 80, 74, DA)
    + p('M-79 -288 Q-80 -356 0 -356 Q80 -356 79 -288 Q56 -330 0 -330 Q-56 -330 -79 -288 z', '#6f6670')
    + line('M-42 -312 q14 -12 28 -3') + line('M14 -315 q14 -9 28 3')
    + mat(0, -284, 28, b) + mui(0, -266) + ma(0, -256, 48) + mieng(0, -244, b, 22) + o(27, -236, 3, 3, V, false)
    + line('M-52 -280 l-8 -4 M52 -280 l8 -4', 3)
    + line('M124 -176 L108 -118', 12) + line('M124 -176 L108 -118', 5, '#b98246')
    + p('M124 -170 Q74 -206 96 -254 Q134 -280 170 -248 Q182 -196 124 -170 z', '#f1d08b')
    + line('M124 -174 L104 -246 M124 -174 L132 -262 M124 -174 L160 -244', 3, '#b98246')
    + chi('M78 -178 Q112 -132 106 -138', tim, 30) + tay(111, -134);
}
function coNam(b = {}) {
  const ao = '#2f9e94';
  return chi('M-20 -130 L-22 -24', '#3b4a6b', 26) + chi('M20 -130 L22 -24', '#3b4a6b', 26) + giay(-24, '#f1d08b', .9) + giay(24, '#f1d08b', .9)
    + p('M36 -400 Q96 -400 84 -300 Q74 -270 60 -292 Q66 -350 34 -370 z', '#3a2420')
    + chi('M-42 -266 Q-88 -220 -44 -188', ao, 22) + tay(-40, -186)
    + p('M-14 -300 h28 v24 h-28 z', DA)
    + p('M-44 -280 Q0 -296 44 -280 L48 -118 L-48 -118 z', ao)
    + p('M-26 -252 L26 -252 L34 -210 L50 -96 Q0 -80 -50 -96 L-34 -210 z', '#e2463f') + line('M-26 -252 L-18 -284 M26 -252 L18 -284', 6, '#e2463f')
    + p('M-22 -172 h44 v26 q-22 12 -44 0 z', '#f2675d') + line('M-34 -210 Q0 -200 34 -210', 4)
    + o(-52, -350, 11, 14, DA) + o(52, -350, 11, 14, DA)
    + p('M-52 -372 Q-52 -418 0 -418 Q52 -418 52 -372 L48 -330 Q34 -288 0 -286 Q-34 -288 -48 -330 z', DA)
    + p('M-54 -356 Q-64 -432 4 -432 Q66 -430 54 -356 Q46 -392 10 -400 Q-20 -376 -54 -356 z', '#3a2420')
    + line('M-34 -374 q12 -12 24 -4') + line('M12 -378 q12 -8 24 4')
    + mat(0, -356, 22, b) + line('M-32 -364 l-7 -5 M32 -364 l7 -5', 3) + mui(0, -338) + ma(0, -328, 32) + mieng(0, -318, b, 16)
    + line('M86 -330 L104 -238', 13) + line('M86 -330 L104 -238', 5, '#c9ced6')
    + p('M58 -352 Q60 -318 88 -320 Q112 -324 110 -358 z', '#dfe4ea')
    + chi('M42 -266 Q78 -214 100 -250', ao, 22) + tay(101, -252);
}
function chuTu(b = {}) {
  const ao = '#c98a4b';
  return chi('M-28 -110 L-32 -26', '#56606e', 32) + chi('M28 -110 L32 -26', '#56606e', 32) + giay(-35, '#4a3730') + giay(35, '#4a3730')
    + chi('M-66 -216 Q-112 -168 -58 -150', ao, 28)
    + p('M-56 -250 Q0 -268 56 -250 Q92 -190 84 -122 Q80 -92 0 -92 Q-80 -92 -84 -122 Q-92 -190 -56 -250 z', '#f4f0e6')
    + p('M-56 -250 Q-92 -190 -84 -122 Q-82 -98 -40 -94 Q-26 -170 -18 -256 z', ao) + p('M56 -250 Q92 -190 84 -122 Q82 -98 40 -94 Q26 -170 18 -256 z', ao)
    + line('M-72 -132 h24 M48 -132 h24', 4)
    + o(-64, -312, 12, 15, '#e9b184') + o(64, -312, 12, 15, '#e9b184')
    + p('M-62 -330 Q-62 -384 0 -384 Q62 -384 62 -330 Q62 -252 0 -250 Q-62 -252 -62 -330 z', '#e9b184')
    + p('M-72 -336 Q-76 -414 0 -416 Q76 -414 72 -336 Q0 -356 -72 -336 z', '#2f7fd1') + p('M-76 -336 Q0 -360 76 -336 Q82 -322 66 -322 Q0 -340 -66 -322 Q-82 -322 -76 -336 z', '#1f5fa5')
    + line('M-46 -386 Q-30 -402 -8 -403', 7, '#8cc3f5') + line('M-60 -322 Q-52 -262 0 -246 Q52 -262 60 -322', 4)
    + (b.mat === 'to' ? mat(0, -306, 24, b) : '')
    + (b.mat === 'to' ? '' : p('M-50 -318 h44 q2 30 -20 30 q-24 0 -24 -30 z', '#23262e') + p('M50 -318 h-44 q-2 30 20 30 q24 0 24 -30 z', '#23262e') + line('M-8 -314 h16') + line('M-40 -310 l10 0 M18 -310 l10 0', 4, '#8a93a6'))
    + o(0, -284, 11, 9, '#dd9a6d')
    + mieng(0, -262, b, 14)
    + p('M0 -276 Q-14 -284 -28 -272 Q-38 -264 -46 -270 Q-40 -252 -22 -258 Q-8 -260 0 -268 Q8 -260 22 -258 Q40 -252 46 -270 Q38 -264 28 -272 Q14 -284 0 -276 z', '#3a2420')
    + `<g transform="rotate(-10 -20 -160)">${p('M-62 -196 h70 v66 h-70 z', '#fff8e7') + line('M-52 -180 q8 -8 14 0 t14 0 M-52 -162 h22 l-7 -6 M-30 -162 l-7 6 M-20 -160 h16', 3, '#d9574a') + o(-6, -178, 6, 6, 'none') + line('M-54 -200 v8 M-40 -200 v8 M-26 -200 v8 M-12 -200 v8', 4)}</g>` + tay(-58, -146, '#e9b184')
    + chi('M66 -216 Q112 -190 78 -262', ao, 28) + chi('M78 -270 L74 -290', '#e9b184', 9) + tay(79, -264, '#e9b184');
}
function anhTi(b = {}) {
  return chi('M-20 -120 L-22 -24', '#4f7fb8', 30) + chi('M20 -120 L22 -24', '#4f7fb8', 30) + giay(-25, '#fff') + giay(25, '#fff')
    + chi('M-48 -232 Q-84 -180 -66 -128', DA, 20) + tay(-65, -124)
    + p('M-14 -276 h28 v24 h-28 z', DA)
    + p('M-46 -254 Q0 -266 46 -254 L50 -112 L-50 -112 z', '#ffc93c') + line('M-18 -258 Q0 -240 18 -258', 4)
    + p('M-46 -254 Q-72 -238 -80 -198 L-52 -188 L-44 -214 z', '#ffc93c')
    + o(-60, -320, 12, 15, DA) + o(60, -320, 12, 15, DA)
    + p('M-60 -334 Q-60 -386 0 -386 Q60 -386 60 -334 Q60 -258 0 -256 Q-60 -258 -60 -334 z', DA)
    + p('M-62 -330 Q-82 -372 -58 -388 L-70 -406 L-40 -404 L-36 -426 L-12 -410 L6 -432 L20 -410 L48 -418 L48 -396 L74 -390 Q80 -360 62 -330 Q58 -356 40 -364 L28 -350 L12 -368 L-6 -350 L-20 -368 L-40 -350 Q-56 -350 -62 -330 z', '#4a2d22')
    + mat(0, -318, 25, b.mat === 'to' ? { mat: 'mo' } : b, b.mat === 'to' ? 5 : 7)
    + [-25, 25].map(x => `<circle cx="${x}" cy="-318" r="21" fill="#ffffff" fill-opacity=".35" ${net}/>`).join('') + line('M-5 -320 q5 -5 10 0')
    + line('M-38 -346 q12 -8 22 0 M16 -346 q12 -8 22 0', 5) + mui(0, -296) + ma(0, -288, 40) + mieng(0, -280, b, 13)
    + p('M50 -372 q14 20 0 24 q-14 -4 0 -24 z', '#8fd3f4', 'transform="translate(26 4)"')
    + p('M46 -254 Q72 -238 80 -204 L54 -190 L44 -214 z', '#ffc93c')
    + chi('M68 -196 Q98 -210 66 -268', DA, 20) + tay(64, -274);
}
function beNa(b = {}) {
  const ao = '#4aa3df';
  return chi('M-15 -62 L-16 -20', DA, 18) + chi('M15 -62 L16 -20', DA, 18) + giay(-18, '#e2463f', .8) + giay(18, '#e2463f', .8)
    + chi('M-34 -124 Q-62 -100 -50 -76', DA, 16) + tay(-49, -72)
    + p('M-32 -140 Q0 -150 32 -140 L42 -78 L-42 -78 z', '#fff') + [[-34, -128, 34], [-37, -110, 37], [-40, -92, 40]].map(([a, y, c]) => line(`M${a + 3} ${y} L${c - 3} ${y}`, 8, ao)).join('') + p('M-32 -140 Q0 -150 32 -140 L42 -78 L-42 -78 z', 'none')
    + p('M-42 -78 L42 -78 L48 -48 Q0 -40 -48 -48 z', '#f2a93b')
    + p('M-62 -236 Q-116 -262 -112 -196 Q-104 -170 -90 -188 Q-92 -214 -58 -214 z', '#3a2420') + p('M62 -236 Q116 -262 112 -196 Q104 -170 90 -188 Q92 -214 58 -214 z', '#3a2420')
    + o(-68, -230, 9, 11, '#e2463f') + o(68, -230, 9, 11, '#e2463f')
    + o(0, -204, 70, 64, DA)
    + p('M-70 -204 Q-76 -276 0 -276 Q76 -276 70 -204 Q58 -238 34 -236 Q0 -226 -34 -236 Q-58 -238 -70 -204 z', '#3a2420') + line('M0 -274 L0 -234', 3, '#6b4a40')
    + mat(0, -200, 27, b, 9) + line('M-38 -222 h18 M20 -222 h18', 4) + mui(0, -184) + ma(0, -178, 44) + mieng(0, -168, b, 13)
    + line('M74 -186 L62 -112', 9) + line('M74 -186 L62 -112', 4, '#fff') + o(77, -206, 23, 23, '#ff7aa2') + line('M77 -206 q8 -8 12 2 q-2 14 -16 10 q-14 -8 -4 -22', 4, '#fff')
    + chi('M34 -124 Q50 -94 62 -114', DA, 16) + tay(63, -118);
}
function vet(b = {}) {
  return line('M-70 -40 H70', 18) + line('M-70 -40 H70', 9, '#b98246') + line('M0 -36 V-2', 18) + line('M0 -36 V-2', 9, '#b98246') + p('M-34 0 q34 -16 68 0 z', '#b98246')
    + p('M-16 -56 L-30 6 L-8 -6 L6 8 L14 -56 z', '#2f7fd1')
    + p('M-44 -110 Q-46 -190 6 -190 Q58 -188 52 -120 Q46 -46 0 -44 Q-40 -46 -44 -110 z', '#4fb84a')
    + p('M-4 -56 Q34 -66 34 -112 Q20 -124 2 -112 z', '#c9e86b')
    + p('M-44 -118 Q-66 -76 -30 -44 Q0 -66 -6 -118 Q-26 -130 -44 -118 z', '#2f8f3c') + line('M-38 -92 q12 6 24 0 M-36 -72 q10 6 20 0', 4)
    + p('M2 -188 Q-12 -220 -26 -214 Q-14 -204 -12 -186 M10 -190 Q8 -226 -6 -230 Q0 -212 0 -190', '#ffc93c')
    + o(18, -160, 17, 18, '#fff') + (b.mat === 'nham' ? line('M8 -160 q10 8 20 0') : o(22, -160, 7, 8, V, false) + o(24, -163, 2.2, 2.2, '#fff', false))
    + (b.mieng === 'noi' || b.mieng === 'ha' ? p('M40 -138 Q62 -128 70 -112 Q48 -104 36 -124 z', '#d9742a') + p('M38 -166 Q88 -170 84 -128 Q66 -146 40 -142 z', '#f7913d') : p('M38 -166 Q88 -164 76 -116 Q68 -132 40 -134 z', '#f7913d') + line('M44 -148 q14 -2 24 4', 3))
    + line('M-16 -46 v10 M-6 -46 v10 M10 -46 v10 M20 -46 v10', 6, '#d9742a');
}
function meo(b = {}) {
  const cam = '#f2a04c';
  return p('M58 -40 Q116 -34 108 -92 Q104 -112 90 -102 Q92 -66 54 -70 z', cam)
    + p('M-70 -52 Q-72 -122 0 -122 Q72 -122 72 -52 Q72 -4 0 -4 Q-70 -4 -70 -52 z', '#fff8ef')
    + `<path d="M20 -119 Q70 -110 69 -56 Q40 -60 20 -119 z" fill="${cam}"/><path d="M-67 -70 Q-62 -106 -34 -117 Q-28 -80 -67 -70 z" fill="#4a3a38"/>`
    + o(-26, -8, 18, 11, '#fff8ef') + o(26, -8, 18, 11, '#fff8ef')
    + p('M-56 -158 L-58 -212 L-20 -192 z', '#4a3a38') + p('M56 -158 L58 -212 L20 -192 z', cam)
    + o(0, -146, 62, 52, '#fff8ef')
    + `<path d="M-59 -150 Q-58 -192 -8 -196 Q-8 -160 -59 -150 z" fill="#4a3a38"/><path d="M59 -150 Q58 -192 8 -196 Q12 -156 59 -150 z" fill="${cam}"/>`
    + [-1, 1].map(s => b.mat === 'nham' ? line(`M${s * 26 - 10} -146 q10 8 20 0`) : o(s * 26, -146, 12, 14, '#d8ec8a') + o(s * 26, -146, 5, 10, V, false)).join('')
    + p('M-7 -130 h14 l-7 8 z', '#f07f7f') + (b.mieng === 'noi' || b.mieng === 'ha' ? o(0, -110, 9, 9, '#8c2f35') : line('M0 -122 q-2 10 -14 8 M0 -122 q2 10 14 8', 4))
    + line('M-42 -128 l-32 -6 M-42 -120 l-32 4 M42 -128 l32 -6 M42 -120 l32 4', 3);
}
const NV = { 'ba-sau': [baSau, 'Bà Sáu Loa', 'Trùm tin tức'], 'co-nam': [coNam, 'Cô Năm Bún', 'Nghe một thêm mười'], 'chu-tu': [chuTu, 'Chú Tư Thám Tử', 'Suy luận luôn sai'], 'anh-ti': [anhTi, 'Anh Tí', 'Nạn nhân tin đồn'], 'be-na': [beNa, 'Bé Na', 'Biết hết, không ai hỏi'], 'vet': [vet, 'Vẹt Lắm Lời', 'Nhại sai chữ quan trọng'], 'meo': [meo, 'Mèo "Em"', 'Khách mời tập 1'] };
module.exports = NV;

if (require.main === module) (async () => {
  const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
  const ra = path.join(__dirname, '../nghien-cuu/nhan-vat'); fs.mkdirSync(ra, { recursive: true });
  const cum = (x, y, k, s) => `<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;
  const chu = (x, y, t, co, c, w = 700) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Inter,sans-serif" font-size="${co}" font-weight="${w}" fill="${c}">${t}</text>`;
  const X = { 'ba-sau': 160, 'co-nam': 490, 'chu-tu': 765, 'anh-ti': 1030, 'be-na': 1280, vet: 1515, meo: 1745 };
  let bang = `<rect width="1920" height="1080" fill="#ffe9c4"/><rect y="640" width="1920" height="440" fill="#f3c98b"/>` + chu(960, 92, 'XÓM NHIỀU CHUYỆN', 60, '#c8372f', 900);
  for (const [k, [f, ten, mo]] of Object.entries(NV)) {
    bang += `<ellipse cx="${X[k]}" cy="684" rx="105" ry="15" fill="#d9a766"/>` + cum(X[k], 684, 1.22, f()) + chu(X[k], 748, ten.replace(/"/g, '&quot;'), 28, V, 800) + chu(X[k], 780, mo, 19, '#6b4a40', 500);
  }
  const bc = [['ba-sau', { mieng: 'noi' }, -290], ['co-nam', { mat: 'to', mieng: 'ha' }, -355], ['chu-tu', { mat: 'to', mieng: 'ha' }, -325], ['anh-ti', { mieng: 'xeo' }, -335], ['be-na', { mat: 'nham', mieng: 'xeo' }, -210], ['vet', { mieng: 'noi' }, -140], ['meo', { mat: 'nham', mieng: 'noi' }, -145]];
  bc.forEach(([k, b, y]) => { bang += `<clipPath id="v${k}"><circle cx="${X[k]}" cy="930" r="108"/></clipPath><circle cx="${X[k]}" cy="930" r="108" fill="#8fd0c5"/><g clip-path="url(#v${k})">${cum(X[k], 930 - y, 1, NV[k][0](b))}</g><circle cx="${X[k]}" cy="930" r="108" fill="none" stroke="#fff" stroke-width="7"/>`; });
  const tb = await chromium.launch(), tr = await tb.newPage({ viewport: { width: 1920, height: 1080 } });
  const chup = async (svg, w, h, ten, trong) => { await tr.setViewportSize({ width: w, height: h }); await tr.setContent(`<style>body{margin:0}svg{display:block}</style>${svg}`); await tr.screenshot({ path: path.join(ra, ten + '.png'), omitBackground: trong }); };
  await chup(`<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080">${bang}</svg>`, 1920, 1080, 'bang-nhan-vat');
  for (const [k, [f]] of Object.entries(NV)) await chup(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="960" viewBox="-200 -460 400 480">${f()}</svg>`, 800, 960, k, true);
  await tb.close(); console.log('Xong', ra);
})();

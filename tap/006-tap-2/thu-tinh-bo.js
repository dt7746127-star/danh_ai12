// Đoạn thử tập 2, kiểu "tỉnh bơ": màu sáng, máy đứng yên, mặt phẳng lặng, cắt cảnh đúng lúc, im lặng sau câu chốt.
(() => {
  const { K, tron, muot, nay, ng, to, net, bong, nhom, E, D, H, mem, ong, banTay, chu, doc } = V2, X = XNC, s = Math.sin, { cam, theo } = N2, M = '#1b2350';
  const den = (u, w, q) => u < w(q) + .34, bat = (u, t, k = .14) => K((u - t) / k);
  const may = (x, y, k) => { bong(mem([[x - 130 * k, y], [x - 90 * k, y - 46 * k], [x - 30 * k, y - 50 * k], [x + 20 * k, y - 88 * k], [x + 80 * k, y - 50 * k], [x + 140 * k, y - 30 * k], [x + 160 * k, y]]), '#fff') };
  const bui = (x, y, k, c) => to(mem([[x - 170 * k, y + 60], [x - 165 * k, y - 60 * k], [x - 100 * k, y - 120 * k], [x - 40 * k, y - 105 * k], [x + 10 * k, y - 170 * k], [x + 90 * k, y - 140 * k], [x + 120 * k, y - 80 * k], [x + 175 * k, y - 50 * k], [x + 180 * k, y + 60]]), c, 5, () => { for (const [a, b] of [[-90, -60], [20, -110], [90, -50]]) net(D(`M${x + a * k} ${y + b * k}q14 -12 26 0`), 4, 'rgba(27,60,60,.35)') });
  const nenSang = (u) => { theo(.15, () => { bong(H(-1500, -1500, 4100, 4500), doc(0, 1250, '#9fe3f0', '#d8f6f4')); may(230 + 6 * u, 560, 1.1); may(820 + 6 * u, 700, .8); may(560 + 6 * u, 330, .7) }); theo(.4, () => { for (let i = -6; i < 16; i++) { const h = 150 + 190 * ng(i + 3); bong(H(i * 92 - 60, 1180 - h, 84, h + 60), '#b5e3e2'); for (let j = 0; j < 3; j++) bong(H(i * 92 - 42, 1204 - h + j * 50, 18, 20), '#cdeeed') } }) };
  const quan = (u, f, o = {}) => { nenSang(u); theo(1, () => { for (let i = -2; i < 6; i++) bui(i * 300 - 60, 1190, 1 + .3 * ng(i + 9), i % 2 ? '#86cf8b' : '#74c27e');
      to(H(-1200, 1200, 3500, 1400), '#f4e3bf', 6); for (const [x, y] of [[60, 1480], [420, 1560], [860, 1500], [960, 1700], [180, 1760]]) net(D(`M${x} ${y}h60M${x + 30} ${y + 14}h24`), 4, '#d9bf8c');
      for (const x of [110, 950]) to(H(x - 13, 420, 26, 800), '#c98f5a', 6);
      for (let i = 0; i < 9; i++) to(D(`M${60 + i * 107} 330H${167 + i * 107}V455a53 42 0 0 1-107 0Z`), i % 2 ? '#fff' : '#f2695c', 6); to(H(46, 300, 988, 40, 10), '#d9534a', 6);
      for (const x of [190, 360]) net(D(`M${x} 490v44`), 6); to(H(140, 530, 270, 150, 14), '#fff6dd', 6); chu('BÚN RIÊU', 275, 580, 52, '#d9443a', { font: '800' }); chu('CÔ NĂM', 275, 636, 46, '#1f9a8c', { font: '800' }); if (f) f(); if (o.ban !== 0) ban(u) }) };
  const ban = (u) => { to(H(440, 1168, 600, 40, 8), '#d99a62', 6.5); for (const x of [480, 1000]) to(H(x - 14, 1208, 28, 190), '#c07f4b', 6); to(D('M690 1052H930L912 1166H708Z'), '#aab6c8', 6.5, () => bong(H(850, 1040, 120, 140), 'rgba(27,35,80,.16)')); to(E(810, 1052, 122, 22), '#c8d2e0', 6, () => bong(E(810, 1058, 104, 16), '#f08a4b')); for (let i = 0; i < 3; i++) { const k = (u * .35 + i / 3) % 1; V2.G.save(); V2.G.globalAlpha = .55 * s(Math.PI * k); net(D(`M${760 + i * 48} ${1020 - 130 * k}q-16 -22 0 -44t0 -44`), 9, '#fff'); V2.G.restore() } for (let i = 0; i < 3; i++) to(D(`M${500} ${1166 - i * 17}h110q-6 -30-16 -30h-78q-10 0-16 30Z`), '#fff', 5) };
  const va = (x, y, r) => nhom(x, y, r, 1, 1, () => { net(D('M0 0V-150'), 17); net(D('M0 0V-150'), 8, '#dbe3f0'); to(D('M-44 -6H44Q40 42 0 42Q-40 42-44 -6Z'), '#dbe3f0', 6) });
  const nam = (u, o = {}) => X.nam(640, 1330, 1.16, { lx: (o.nhin || 0) * .55, ve: 'lo', u, im: 0, ...o }), sau = (u, o = {}) => X.sau(300, 1400, 1.22, { lx: (o.nhin || 0) * .55, ve: 'lo', u, ...o });
  const keoMieng = (x, y, k, r = .25) => nhom(x, y, r, k, k, () => { net(D('M0 20V120'), 13); net(D('M0 20V120'), 6, '#fff'); to(E(0, 0, 38), '#ff5fa2', 6, () => net(D('M0 0q12 -12 18 4t-22 20t-28 -24t36 -32t38 40'), 7, '#fff')) });
  const na = (u, o = {}) => { X.na(540, 1440, 1.1, { lx: (o.nhin || 0) * .55, ve: 'lo', u, nhin: 0, ...o }); if (o.keo) keoMieng(544, 1440 - 306 * 1.1 + 76, .8) };
  window.KICH = {
    phang: 1, boi: ['que', 'sg'],
    canh: [
      // 0: máy đứng yên; cái đầu bà Sáu từ từ ló vô góc hình
      (u, d, w) => { cam(540, 800, 1); const q = .14 * s(u * 2.4); quan(u, () => nam(u, { nhin: u > .9 ? -.8 : .5, tayP: [150 + 40 * q, -262], truoc: () => va(150 + 90 * q, -160, .1 + q * .5) })); X.sau(tron(-420, 120, nay(K((u - .05) / .45))), 2330, 2.5, { u, lung: 1, noi: den(u, w, 'rồi đó'), nhin: .5 }) },
      // 1: cận mặt tỉnh bơ, cái vá tuột khỏi tay
      (u, d, w) => { cam(640, 800, 1.75); const z = u - w('hả') - .5, r = K(z, 0, 9); quan(u, () => nam(u, { nhin: -.35, noi: den(u, w, 'hả'), tayP: [150, -330], truoc: () => { if (r < .8) va(160 + 20 * r, -240 + 2600 * r * r, .05 + 1.6 * r) } }), { ban: 0 }) },
      // 2: hai người đứng cạnh nhau
      (u, d, w) => { cam(520, 880, 1.28); quan(u, () => { nam(u, { nhin: -.8 }); sau(u, { ve: 'liec', nhin: .9, noi: den(u, w, 'nghen'), lac: .07 * muot(u / .3), tayP: [132, -392], kt: [0, 'xoe'] }) }) },
      // 3: cô Năm suy luận, máy tiến rất chậm
      (u, d, w) => { cam(640, 790, tron(1.55, 1.75, u / d)); const k = bat(u, w('chắc') - .1); quan(u, () => nam(u, { nhin: k > .5 ? 0 : -.5, lx: u < w('chắc') ? .1 : 0, ly: u < w('chắc') ? -.35 : 0, noi: den(u, w, 'rồi'), tayP: [tron(82, 34, k), tron(-250, -402, k)], kt: [0, 'chi'] }), { ban: 0 }) },
      // 4: giật máy vô mắt bà Sáu đúng chữ "hay"
      (u, d, w) => { const k = bat(u, w('hay') - .04, .1), z = u - w('hay'); cam(tron(330, 302, k), tron(880, 850, k) + (z > 0 && z < .25 ? 7 * s(z * 90) * (1 - z / .25) : 0), tron(1.5, 2.7, k)); quan(u, () => sau(u, { ve: k > .5 ? 'hoang' : 'lo', nhin: .15, noi: den(u, w, 'hay vậy') }), { ban: 0 }) },
      // 5: im lặng nhìn nhau
      (u, d, w) => { cam(520, 880, 1.28); const z = u - w('chị') - .4; quan(u, () => { nam(u, { nhin: z > 1 ? 0 : -.7, noi: den(u, w, 'chị') }); sau(u, { nhin: z > .5 ? 0 : .8, le: .5 }) }) },
      // 6: bé Na đứng giữa, không ai để ý
      (u, d, w) => { cam(540, tron(930, 1000, muot(u / d)), tron(1.3, 1.5, muot(u / d))); const nhinXuong = u > w('ai nè') + .2; quan(u, () => { nam(u, { nhin: -.7, ly: nhinXuong ? .4 : 0 }); sau(u, { nhin: .7, ly: nhinXuong ? .4 : 0, le: .4 }); ban(u); na(u, { noi: den(u, w, 'ai nè'), tayP: [128, -262], kt: [0, 'chi'] }) }, { ban: 0 }) },
      // 7: nhét kẹo, rồi nhìn thẳng khán giả
      (u, d, w) => { cam(540, 1120, tron(1.75, 1.95, K(u / d))); const q = w('đi'), k = bat(u, q - .16, .16), ra = muot((u - q - .25) / .35), hx = tron(tron(150, 500, k), 60, ra), hy = tron(tron(900, 1200, k), 860, ra); quan(u, () => { na(u, { noi: 0, lac: u > q && u < q + .4 ? .1 * s((u - q) * 24) * (1 - (u - q) / .4) : 0, keo: u >= q }); if (ra < 1) { if (u < q) keoMieng(hx + 40, hy - 20, .8); ong([[-60, 700], [tron(-60, hx, .5), tron(700, hy, .5) + 40], [hx, hy]], 46, '#efb48b', 6.5); ong([[-120, 640], [-40, 730], [tron(-60, hx, .35), tron(700, hy, .35) + 30]], 74, '#9560c4', 6.5); banTay(hx, hy, 40, '#efb48b', .6) } }, { ban: 0 }) },
      // 8: mặt con vẹt choán hết màn hình
      (u, d, w) => { cam(540, 800, 1); nenSang(u); const k = nay(K(u / .3)), n = u > w('lấy', 2); const z = n ? 7.2 : 5.8; nhom(550, tron(3200, 820 + 214 * z, k), n ? -.09 : .07, 1, 1, () => X.vet(0, 0, z, { u: u * .8, noi: den(u, w, 'cái cây') || n && u < w('lấy', 2) + .95, lat: 1 })) },
      // 9: cả ba nhìn cái cây
      (u, d, w) => { const q = w('Năm') + .5; cam(tron(540, 640, muot((u - q) / 1.4)), tron(900, 1040, muot((u - q) / 1.4)), tron(1.05, 1.3, muot((u - q) / 1.4))); quan(u, () => { nam(u, { nhin: .5, ly: .5, le: .8 }); ban(u); na(u, { keo: 1, nhin: u > q + .8 ? 0 : .6, ly: u > q + .8 ? 0 : .3 }); nhom(850, 1600, 0, .72, .72, MQ.cay(1, u)) }, { ban: 0 }); X.sau(tron(40, -60, muot((u - q) / 1.4)), 2290, 2.3, { u, ve: 'lo', nhin: 1, lx: .6, ly: .3, le: .4, noi: den(u, w, 'Năm') }) },
    ]
  };
})();

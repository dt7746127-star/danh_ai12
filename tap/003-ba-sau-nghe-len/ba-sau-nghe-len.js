// Clip dọc: bà Sáu nghe lén. u = giây trong cảnh, d = độ dài, w('cụm chữ') = giây giọng đọc tới cụm đó.
(() => {
  const { K, tron, muot, nay, ng, to, net, bong, nhom, E, D, H, tia, sao, bui, vet, than, chu } = V2, { cam } = N2, X = XNC, Y = 1186, s = Math.sin;
  const den = (u, w, q) => u < w(q) + .36;                                        // còn đang nói
  const hem = (u, f, t = .5) => { SG.hem(u, () => { X.khuya(t); f() }); N2.theo(1, () => bong(H(-900, 1396, 3000, 1200), `rgba(12,22,86,${t})`)) };
  const song = (u) => { bong(E(560, Y + 26, 210, 34), 'rgba(255,255,255,.34)'); bong(E(520, Y + 20, 90, 9), 'rgba(255,255,255,.75)'); for (let i = 0; i < 4; i++) { const k = (u * .9 + i / 4) % 1; sao(420 + 95 * i, Y - 4 - 50 * k + 30 * (i % 2), 20 * s(Math.PI * k), '#fff6b0', 4) } };
  const quet = (u, o = {}) => { const g = o.dung ? .1 : .16 * s(u * 9.67), bx = 165 + (o.dung ? 0 : 58 * s(u * 9.67)), by = -4, r = -.2 - g * .6, p = (k) => [bx + k * s(r), by - k * Math.cos(r)]; return { tayP: p(185), tayT: p(290), cam: () => X.choi(bx, by, r, 1.08) } };
  const nha = (u, o = {}, tr) => X.cuaSo(760, 740, 330, 390, () => { X.ti(770, 1206, 1.02, { u, tayP: [112, -452], truoc: () => V2.dt(116, -470, .8, .15), ...o }); if (tr) tr() });
  window.KICH = {
    phang: 1, boi: ['que', 'sg'],
    canh: [
      // 0: quét đúng một chỗ, nền bóng như gương
      (u, d, w) => { const k = muot(u / d); cam(tron(540, 500, k), tron(860, 840, k), tron(1.22, 1.08, k)); hem(u, () => { song(u); X.sau(390, Y, 1.12, { u, ve: 'liec', nhin: .8, ...quet(u) }); X.na(880, Y + 66, .98, { u, lat: 1, ve: 'lo', nhin: .5, noi: u > .1 && den(u, w, 'rồi đó'), tayP: [104, -158], truoc: () => X.keo(108, -156, .66, u) }) }) },
      // 1: suỵt
      (u, d, w) => { const k = muot(u / .6); cam(tron(500, 430, k), tron(840, 730, k), tron(1.1, 1.62, k)); hem(u, () => { X.sau(400, Y, 1.12, { u, ve: 'liec', nhin: u > w('bận') ? 1 : -.2, noi: den(u, w, 'quét') && u > w('ngoại'), nay_: DD.nhun(u, .05, 26), tayP: [30, -338], truoc: () => { to(H(14, -424, 25, 88, 12), '#efb48b', 6); net(D('M20 -350q14 5 26 0'), 3.5) }, taiGiat: u > w('quét') + .35 }) }) },
      // 2: anh Tí trong cửa sổ
      (u, d, w) => { const k = muot(u / d); cam(tron(560, 700, k), tron(800, 750, k), tron(1.05, 1.42, k)); hem(u, () => { nha(u, { ve: 'cuoi', nhin: -.3, noi: den(u, w, 'luôn nha') }); X.sau(250, Y + 20, 1.12, { u, ve: u > w('ở với anh') ? 'hoang' : 'liec', nhin: 1, taiGiat: u > w('ở với anh') }) }) },
      // 3: cái tai dây thun bò vô cửa sổ
      (u, d, w) => { const k = muot((u - .15) / 1.5), x1 = tron(330, 640, k), y1 = tron(750, 700, k) + 10 * s(u * 5); cam(tron(500, 610, k), 770, tron(1.1, 1.32, k)); hem(u, () => { nha(u, { ve: 'cuoi', nhin: .3, noi: den(u, w, 'hết rồi') }); X.sau(170, Y + 20, 1.12, { u, ve: 'me', nhin: 1, matTai: 1, cui: .06 }); X.taiThun(310, 716, x1, y1, u, 1.02) }) },
      // 4: anh Tí thấy cái tai
      (u, d, w) => { const q = w('trời') + .6, z = u - q, k = z > 0 ? K(z / .16) : 0; cam(tron(720, 560, k), tron(715, 720, k), tron(1.6, 1.16, muot(k))); hem(u, () => { nha(u, { ve: u < .5 ? 'ngo' : 'hoang', nhin: -1, noi: den(u, w, 'trời'), mo_hoi: 1 }); X.sau(170, Y + 20, 1.12, { u, ve: z > 0 ? 'hoang' : 'me', nhin: 1, matTai: z > .16 ? 0 : 1, lac: z > .1 ? .16 * s(z * 30) * Math.exp(-z * 4) : 0 }); if (z < .16) X.taiThun(310, 716, tron(640, 330, k), 700 + 8 * s(u * 5), u, 1.02); if (z > .1) than(420, 560, .7, z / .3) }) },
      // 5: chối
      (u, d, w) => { const k = muot(u / d); cam(540, tron(770, 720, k), tron(1.3, 1.62, k)); hem(u, () => X.sau(540, Y, 1.14, { u, ve: 'cuoi', nhin: 0, noi: den(u, w, 'chuyện nha'), lac: .05 * s(u * 5), tayT: [-150, -300], tayP: [60 + 12 * s(u * 12), -262], kt: ['xoe', 'xoe'] })) },
      // 6: vẹt vạch mặt
      (u, d, w) => { const e = w('trời') + .85, len = nay(K(u / .3)), xuong = muot((u - e) / .7), liec = u > w('trời') + .3; cam(tron(540, 500, muot(u / .4)), 705, 1.32); hem(u, () => { X.sau(350, Y, 1.12, { u, ve: liec ? 'gian' : 'hoang', nhin: liec ? 1 : .6, im: 1 }); X.vet(770, tron(1500, 960, len) + 620 * xuong, 1.35, { u, noi: den(u, w, 'trời'), lat: 1 }); to(H(640, 958, 420, 26, 6), '#a8693e', 6); bong(H(640, 984, 420, 420), '#7a4a30'); for (let i = 0; i < 4; i++) net(D(`M${640 + i * 140} 984v300`), 6); net(H(640, 984, 420, 420), 6) }) },
      // 7: phải nhiều, vọt mất
      (u, d, w) => { const q = w('phải nhiều'), z = u - q, v = u - w('phải nhiều') - 1.15, chay = K(v / .28); cam(540, z > 0 && v < 0 ? 740 : 790, z > 0 ? (v < 0 ? 1.55 + .03 * s(u * 70) : tron(1.55, 1.1, muot(v / .3))) : 1.3);
        hem(u, () => { if (z > 0 && v < .1) { bong(H(-900, -900, 3000, 3700), 'rgba(200,30,20,.55)'); tia(540, 760, u, 'rgba(255,210,60,.8)', 300, 34) } if (v < .3) X.sau(500 + 1500 * chay * chay - (v > -.4 && v < 0 ? 60 * muot((v + .4) / .3) : 0), Y, 1.12, { u, ve: z > 0 ? 'gian' : 'liec', nhin: z > 0 ? 0 : .5, noi: den(u, w, 'nhiều'), nay_: z > 0 && v < 0 ? 16 * Math.abs(s(u * 24)) : 0, di: v > 0 ? u * 30 : null, cui: v > -.4 ? .18 : 0, tayT: z > 0 ? [-150, -430] : undefined, tayP: z > 0 ? [150, -430] : undefined });
          if (v > .05) { for (const [x, r] of [[440, -.2], [560, .3]]) nhom(x, Y - 4, r, 1.3, 1.3, () => { to(H(-40, -10, 84, 18, 9), '#2f73d9', 5.5); net(D('M-6 -10Q10 -34 30 -10'), 9, '#fff') }); bui(900 - 200 * K(v), Y, u, 1.9 * (1 - .5 * K(v / 1.4)), 9) } }) },
      // 8: chạy loan tin
      (u, d, w) => { cam(540, 790 + 7 * s(u * 40), 1.16); SG.pho(u, () => { X.khuya(.42, 700); vet(u, 420, 1120, 12); bui(330, Y, u, 1.7, 9); X.sau(540, Y, 1.14, { u, ve: 'me', nhin: 1, noi: den(u, w, 'vợ về'), di: u * 24, cui: .14, mat_dep: 0, tayT: [-120, -430 + 40 * s(u * 25)], tayP: [150, -430 - 40 * s(u * 25)], kt: ['xoe', 'xoe'] }) }, 1500); N2.theo(1, () => bong(H(-900, 1396, 3000, 1200), 'rgba(12,22,86,.42)')) },
      // 9: bé Na tỉnh bơ
      (u, d, w) => { const k = muot(u / d); cam(540, tron(930, 960, k), tron(1.35, 1.9, k)); hem(u, () => { X.na(540, Y, 1.16, { u, ve: 'lo', nhin: 0, noi: den(u, w, 'là ai nè') || u > w('Mà') && den(u, w, 'con đâu'), tayP: [104, -158], truoc: () => X.keo(108, -156, .66, u) }) }) },
      // 10: cả xóm hỏi người xem
      (u, d, w) => { cam(540, 806, tron(1.12, 1.03, muot(u / d))); const q = w('em đó'), n = (i) => DD.nhun(u, q + i * .07, 34); SG.quan(u, () => { X.nam(330, Y - 34, .9, { u, ve: u > q ? 'ngo' : 'vui', nay_: n(1), tayP: [120, -470], truoc: () => nhom(122, -480, .3, 1, 1, () => { net(D('M0 20V-90'), 15); net(D('M0 20V-90'), 7, '#cfd7ea'); to(E(0, -112, 34, 26), '#cfd7ea', 6) }) }); X.tu(640, Y - 24, .95, { u, ve: 'liec', nay_: n(2) }); X.ti(905, Y - 24, .98, { u, lat: 1, ve: 'hoang', mo_hoi: 1, nay_: n(3) }); X.sau(150, Y + 20, .95, { u, ve: 'me', nhin: 1, taiGiat: 1, nay_: n(0) }); X.vet(760, Y + 66, .72, { u }); X.na(480, Y + 66, .9, { u, ve: 'lo', nhin: 0, noi: den(u, w, 'con nói'), tayP: [104, -158], truoc: () => X.keo(108, -156, .66, u) }) }) },
    ]
  };
})();

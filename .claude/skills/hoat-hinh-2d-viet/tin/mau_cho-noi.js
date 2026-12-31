// Clip mẫu: 4 cảnh. Mỗi cảnh là một hàm (u, d, w): u = giây trong cảnh, d = độ dài cảnh, w('cụm chữ') = giây mà giọng đọc tới cụm đó.
(() => {
  const { K, tron, muot, nay, to, H, chu, nhom, than, tia, sao } = V2, { quan, meo, lyNuoc } = SG, { cam } = N2, { choNoi, tiem } = TC, { nhun, xu } = DD, Y = 1186;
  window.KICH = {
    phang: 1, boi: ['que', 'sg', 'choNoi', 'tiem'],
    canh: [
      // 0 - anh Hai mò túi, hết hồn
      (u, d, w) => { const q = w('quên đem bóp'), z = u - q; cam(tron(500, 540, muot(u / d)), tron(790, 806, muot(u / d)), tron(1.14, 1.03, muot(u / d)));
        choNoi(u, () => { XOM.anHai(330, Y, 1.1, { u, ve: z > 0 ? 'hoang' : 'cuoi', nhin: .6, nay_: nhun(u, q, 46), tayT: z > 0 ? [-60, -230] : [-130, -400], tayP: z > 0 ? [60, -230] : [120, -300], kt: ['xoe', 0], truoc: () => { if (z <= 0) lyNuoc(126, -296, .9, '#6b3a1e') } }); XOM.baNam(800, Y, 1.06, { u, lat: 1, ve: z > 0 ? 'ngo' : 'vui', nhin: .6 }); if (z > 0) than(560, 610, .8, z / .3) }) },
      // 1 - bà Năm cười xòa
      (u, d, w) => { const m = w('mai trả'), z = u - m; cam(tron(600, 640, muot(u / d)), 780, tron(1.12, 1.26, muot(u / d)));
        choNoi(u, () => { XOM.anHai(330, Y, 1.04, { u, ve: z > 0 ? 'cuoi' : 'buon', nhin: .6 }); XOM.baNam(740, Y, 1.14, { u, lat: 1, ve: 'cuoi', noi: u > .8 && u < d - .3, nhin: .5, nay_: nhun(u, m, 30), tayP: [150, -350 + 14 * Math.sin(u * 12)], kt: [0, 'xoe'] }) }) },
      // 2 - trả bằng heo đất
      (u, d, w) => { const h = w('con heo đất'), z = u - h, x = tron(-260, 400, muot((z + .5) / .7)); cam(540, 806, tron(1.03, 1.1, muot(u / d)));
        tiem(u, () => { if (z > 0) tia(400, 880, u * .5, 'rgba(255,225,120,.6)', 330, 26); XOM.baNam(840, Y, 1, { u, lat: 1, ve: z > 0 ? 'hoang' : 'vui', nhin: .6, tayT: z > 0 ? [-140, -420] : undefined, tayP: z > 0 ? [140, -420] : undefined, kt: ['xoe', 'xoe'] }); XOM.anHai(x - 190, Y, 1, { u, di: z < .2 ? u * 12 : null, ve: 'cuoi', nhin: .6, tayP: [170, -230] }); XOM.heo(x + 60, Y + 20, 1.3, { u, ve: z > 0 ? 'cuoi' : 'vui', nhin: .4 }); if (z > 0) for (let i = 0; i < 5; i++) xu(x + 20 * i, 800 - 160 * Math.abs(Math.sin(u * 4 + i)), 26, u * 7 + i) }) },
      // 3 - hỏi người xem
      (u, d, w) => { const g = w('Gắn tên'), z = u - g; cam(540, 806, tron(1.1, 1.03, muot(u / d)));
        quan(u, () => { XOM.ongTu(180, Y, .96, { u, ve: z > 0 ? 'cuoi' : 'liec', nhin: .6 }); XOM.anHai(460, Y + 20, 1, { u, ve: z > 0 ? 'hoang' : 'ngo', nhin: z > 0 ? 0 : -.5, nay_: nhun(u, g, 40) }); XOM.coTho(730, Y + 10, .96, { u, lat: 1, ve: 'cuoi', nhin: .6, tayP: z > 0 ? [170, -330] : [100, -190], kt: [0, 'chi'] }); XOM.chuBay(950, Y - 10, .9, { u, lat: 1, ve: 'liec', nhin: .6 }); XOM.beMi(600, Y + 60, .8, { u, ve: 'cuoi' }); meo(320, Y + 70, .7, u) }) },
    ]
  };
})();

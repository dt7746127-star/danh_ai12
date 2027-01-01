// Video thử giọng: mỗi vai 3 số, hình đứng yên để tập trung nghe.
(() => { const X = XNC, { bong, doc, H } = V2, Y = { sau: [1620, 1.75], nam: [1640, 1.6], tu: [1620, 1.65], ti: [1640, 1.75], na: [1620, 2.3], vet: [1560, 3.2] }, NEN = { sau: '#dcd0f5', nam: '#c9f0e6', tu: '#cfe3fb', ti: '#fff0bd', na: '#ffdcbc', vet: '#d8f3cf' };
  const V = ['sau', 'nam', 'tu', 'ti', 'na', 'vet'].flatMap(v => [v, v, v]);
  window.KICH = { phang: 1, boi: ['que'], canh: V.map(v => (u, d, w) => { const [y, s] = Y[v]; bong(H(-100, -100, 1300, 2200), doc(0, 1920, '#ffffff', NEN[v])); bong(H(-100, y - 30, 1300, 900), 'rgba(27,35,80,.08)'); const noi = u < d - .95; v == 'vet' ? X.vet(540, y, s, { u, noi }) : X[v](540, y, s, { u, ve: v == 'na' ? 'lo' : 'vui', nhin: 0, noi }) }) } })();

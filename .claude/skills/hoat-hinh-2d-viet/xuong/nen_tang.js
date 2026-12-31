// Hàm chuyển động dùng chung: K kẹp, tron nội suy, muot vào ra êm, nay nảy nhẹ, ng số giả ngẫu nhiên cố định theo hạt.
window.NT = (() => {
  const K = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), tron = (a, b, x) => a + (b - a) * x;
  const muot = x => { x = K(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2 }, nay = x => { x = K(x); const c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2) };
  const ng = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s) };
  return { K, tron, muot, nay, ng };
})();

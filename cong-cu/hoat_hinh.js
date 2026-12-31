// Dựng một cảnh hoạt hình: node cong-cu/hoat_hinh.js tap/002-xom-nhieu-chuyen/canh-1.js [giây cần xem thử...]
// File cảnh xuất { giay, ve(t) }, ve(t) trả về SVG 1920x1080 tại giây t. Có số giây thì chỉ xuất ảnh thử.
const fs = require('fs'), os = require('os'), path = require('path'), { spawnSync } = require('child_process'), { chromium } = require('playwright');
(async () => {
  const tep = path.resolve(process.argv[2]), thu = process.argv.slice(3).map(Number), canh = require(tep), FPS = 25;
  const tam = fs.mkdtempSync(path.join(os.tmpdir(), 'hh-')), n = Math.round(canh.giay * FPS), tb = await chromium.launch();
  const ds = thu.length ? thu : Array.from({ length: n }, (_, i) => i / FPS); let i = 0;
  await Promise.all(Array.from({ length: Math.min(4, os.cpus().length) }, async () => {
    const tr = await tb.newPage({ viewport: { width: 1920, height: 1080 } }); await tr.setContent('<style>body{margin:0;overflow:hidden}svg{display:block}</style><div id="a"></div>');
    while (i < ds.length) { const k = i++; await tr.evaluate(s => { document.getElementById('a').innerHTML = s; }, `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080">${canh.ve(ds[k])}</svg>`); await tr.screenshot({ path: path.join(tam, String(k).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 93 }); }
  }));
  await tb.close();
  if (thu.length) return console.log('Ảnh thử:', tam);
  const ra = tep.replace(/\.js$/, '.mp4');
  const r = spawnSync('ffmpeg', ['-y', '-v', 'error', '-framerate', FPS, '-i', path.join(tam, '%05d.jpg'), '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-shortest', '-vf', 'scale=in_range=full:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-crf', '18', '-c:a', 'aac', '-movflags', '+faststart', ra], { stdio: 'inherit' });
  fs.rmSync(tam, { recursive: true }); if (r.status) process.exit(1); console.log('Xong', ra);
})();

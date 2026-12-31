// Quay sân khấu thành khung hình: node quay.mjs <thư mục dựng> <fps> [giây,giây,...]
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { spawn } from 'child_process'; import { fileURLToPath } from 'url';
const { chromium } = createRequire(import.meta.url)('playwright');
const [d, fps, anh, chi] = process.argv.slice(2), F = +fps, T = JSON.parse(fs.readFileSync(d + '/dung.json', 'utf8').replaceAll('file:///', 'http://x/')); if (chi) T.kieu = 'chung';   // chi: chỉ quay lại phần cuối với thẻ kết dùng chung cho Reels, Zalo
const san = 'http://x' + path.join(path.dirname(fileURLToPath(import.meta.url)), 'san_khau.html');
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const mo = async () => { const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('console', m => m.type() == 'error' && !/404/.test(m.text()) && console.error(m.text())); p.on('pageerror', e => { console.error('LỖI', e.message); process.exitCode = 1 }); await p.route('http://x/**', r => { const f = decodeURIComponent(new URL(r.request().url()).pathname); return fs.existsSync(f) ? r.fulfill({ path: f }) : r.fulfill({ status: 404 }) }); await p.goto(san); await p.evaluate(x => nap(x), T); return p };
if (anh && anh != '-') { const p = await mo(); fs.mkdirSync(d + '/anh', { recursive: true }); for (const s of anh.split(',')) { await p.evaluate(t => toi(t), +s); await p.screenshot({ path: `${d}/anh/${s}.jpg`, type: 'jpeg', quality: 85 }) } }
else {
  const n = Math.round(T.dai * F), W = 4, k = Math.ceil(n / W);
  await Promise.all((chi ? [W - 1] : [...Array(W).keys()]).map(async w => {
    const p = await mo(), f = `${d}/phan${w}${chi ? 'k' : ''}.mp4`;
    const x = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', fps, '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', '-threads', '1', '-video_track_timescale', '30000', f], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = w * k; i < Math.min(n, (w + 1) * k); i++) { await p.evaluate(t => toi(t), i / F); const s = await p.screenshot({ type: 'jpeg', quality: 90 }); if (!x.stdin.write(s)) await new Promise(r => x.stdin.once('drain', r)) }
    x.stdin.end(); await new Promise(r => x.on('close', r));
  }));
  fs.writeFileSync(d + (chi ? '/phank.txt' : '/phan.txt'), [...Array(W).keys()].map(w => `file 'phan${w}${chi && w == W - 1 ? 'k' : ''}.mp4'`).join('\n'));
}
await b.close();

// SỬA Ở ĐÂY: tên kênh, ID và ảnh đại diện của bạn. Màu nằm ở đầu thuong_hieu.css.
const KENH = { ten: 'TÊN KÊNH', dau: '!', id: 'tenkenh',
  daiDien: () => { const c = document.createElement('canvas'); c.width = c.height = 440; const g = c.getContext('2d'); g.fillStyle = '#0b46d6'; g.fillRect(0, 0, 440, 440); g.fillStyle = '#ffd21a'; g.font = 'italic 900 330px Tit'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(KENH.ten[0], 215, 250); return c } };
const LOGO = (cx = 62) => `<span class="lg" style="font-size:${cx}px"><span class="x">${KENH.ten}</span><span class="y">${KENH.dau}</span></span>`;

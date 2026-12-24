// TailorTrade post renderer. One drawing engine for the page preview, PNG export and video frames.
// drawSlide(canvas, post, index, {tall, t, boxes}) : tall = 9:16, t = seconds into the slide (omit for a finished still),
//   boxes = an empty list to fill with where each part was drawn, for the editor
// Optional layout fields the editor adds to a slide:
//   free  1 when parts stay where pos puts them instead of being laid out automatically
//   pos   { part: { x, y, k, w } } on the 1080 x 1350 slide. k is the scale and w the width text wraps at
//   col   { part: ink, mute, acc or a #hex color }
//   hide  parts to leave out: line, light, mark, logo
//   add   extra text, logos, shapes and pictures
// The looks a post can have. The editor lists them in this order.
const THEMES = {
  paper: { name: 'White', bg: '#F7F5EF', ink: '#111113', mute: '#5F5B54', line: '#D9D4C7', acc: '#86651F', dim: '#BDB7A9', sea: '#ECE8DC', glow: '#E4C98A', card: '#E4D3A8' },
  cream: { name: 'Cream', bg: '#F6EEDA', ink: '#111113', mute: '#5C523D', line: '#E0D4B6', acc: '#7C5C17', dim: '#BBAA80', sea: '#ECE1C4', glow: '#FFFFFF', card: '#E4D3A8' },
  sand:  { name: 'Sand', bg: '#E4D3A8', ink: '#111113', mute: '#544A31', line: '#C6B484', acc: '#111113', dim: '#A8976A', sea: '#DAC790', glow: '#FFF9E6', card: '#F7F0DC' },
  mist:  { name: 'Sea mist', bg: '#DDE8E7', ink: '#101A1C', mute: '#46575A', line: '#C0D1D0', acc: '#205A63', dim: '#94ABAB', sea: '#CDDCDB', glow: '#FFF6D8', card: '#F5F9F8' },
  night: { name: 'Black', bg: '#0B0B0C', ink: '#F2EFE8', mute: '#A6A198', line: '#2A2A2D', acc: '#E4D3A8', dim: '#55524B', sea: '#151517', glow: '#E4D3A8', card: '#E4D3A8' },
};
const PILLARS = {
  chart: { name: 'Chart', theme: 'paper' },
  data:  { name: 'Data', theme: 'sand' },
  tool:  { name: 'Tool', theme: 'cream' },
  quote: { name: 'Quote', theme: 'cream' },
  about: { name: 'About TailorTrade', theme: 'paper' },
};
const DISCLAIMER = 'TailorTrade LLC is not a registered investment adviser or broker-dealer. This is education, not personal financial advice. Investing involves risk, including the loss of money.';
const SP50 = [23.8,-7.0,6.5,18.5,31.7,-4.7,20.4,22.3,6.1,31.2,18.5,5.8,16.5,31.5,-3.1,30.2,7.5,10.0,1.3,37.2,22.7,33.1,28.3,20.9,-9.0,-11.8,-22.0,28.4,10.7,4.8,15.6,5.5,-36.6,25.9,14.8,2.1,15.9,32.1,13.5,1.4,11.8,21.6,-4.2,31.2,18.0,28.5,-18.0,26.1,24.9,17.8];
const CPI = [236.916,242.839,247.867,251.712,257.971,261.582,281.148,299.170,308.417,317.671,325.252];
const Q08 = [1565,1468,1323,1280,1166,903,677,798,919,1057,1115,1169,1031,1141,1258,1326,1321,1131,1258,1408,1362,1441,1426,1569];
const MARK = new Path2D(MARK_D), WORD = new Path2D(WORD_D);
const BEAM_L = new Path2D('M316.84 244.26L103.41 190.31Q55 262 42.61 341.52L316.84 266.72Z');
const BEAM_R = new Path2D('M485.91 243.93L697.53 190.93Q746 262 757.77 340.7L485.91 267.02Z');
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = v => 1 - Math.pow(1 - clamp(v), 3);

function rnd(i) { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); }
// The TailorTrade line: rough water on the left settles into calm water on the right.
function lineY(p, x) {
  const step = 46, i = Math.floor(x / step), f = x / step - i;
  const j = n => (rnd(n) - .5) * 1.0 + (rnd(Math.floor(n / 4) + 900) - .5) * 1.1;
  const rough = (j(i) * (1 - f) + j(i + 1) * f) * 135 * Math.pow(1 - p, 1.5);
  const calm = Math.sin(x / 150) * 11 * (0.35 + 0.65 * p);
  return (rough > 0 ? rough * .48 : rough) + calm;
}
function drawLine(c, W, base, idx, n, T, upto = 1, x1 = W, H = 1350) {
  if (upto === 1) {
    c.beginPath(); c.moveTo(0, H);
    for (let x = 0; x <= W; x += 3) { const g = idx * W + x; c.lineTo(x, base + lineY(clamp(g / (n * W)), g)); }
    c.lineTo(W, H); c.fillStyle = T.sea; c.fill();
  }
  c.beginPath();
  const end = x1 * upto;
  for (let x = -4; x <= end; x += 2) {
    const g = idx * W + x, p = clamp(g / (n * W));
    const y = base + lineY(p, g);
    x < 0 ? c.moveTo(x, y) : c.lineTo(x, y);
  }
  c.strokeStyle = T.acc; c.lineWidth = 3; c.lineJoin = 'round'; c.stroke();
}
function drawMark(c, x, y, s, col, beam = 0) {
  c.save(); c.translate(x, y); c.scale(s / 800, s / 800); c.fillStyle = col; c.fill(MARK, 'evenodd');
  if (beam > 0) {
    c.globalAlpha *= beam;
    for (const [b, a, z] of [[BEAM_L, 55, 300], [BEAM_R, 745, 500]]) {
      const g = c.createLinearGradient(a, 0, z, 0); g.addColorStop(0, col + '00'); g.addColorStop(1, col);
      c.fillStyle = g; c.fill(b);
    }
  }
  c.restore();
}
function drawWord(c, x, y, h, col) { c.save(); c.translate(x, y); c.scale(h / 140, h / 140); c.translate(-12, -16); c.fillStyle = col; c.fill(WORD, 'evenodd'); c.restore(); }
function font(c, size, w = 400, ls = 0) { c.font = `${w} ${size}px Jost, "Century Gothic", sans-serif`; try { c.letterSpacing = (size * ls).toFixed(2) + 'px'; } catch (e) {} }
function wrapAt(c, text, width) {
  const out = [];
  for (const para of String(text).split('\n')) {
    let cur = '';
    for (const w of para.split(' ')) { const n = cur ? cur + ' ' + w : w; if (cur && c.measureText(n).width > width) { out.push(cur); cur = w; } else cur = n; }
    out.push(cur);
  }
  return out;
}
function wrap(c, text, width, balance) {
  const L = wrapAt(c, text, width); if (!balance || L.length < 2) return L;
  let lo = width * .55, hi = width;
  for (let i = 0; i < 9; i++) { const m = (lo + hi) / 2; wrapAt(c, text, m).length > L.length ? lo = m : hi = m; }
  return wrapAt(c, text, hi);
}
function textBlock(text, size, o = {}) {
  return { gap: o.gap || 0, m(c, w, k) { font(c, size * k, o.w || 400, o.ls || 0); this.L = wrap(c, text, w, o.bal); this.lh = size * k * (o.lh || 1.35); return this.L.length * this.lh; },
    d(c, x, y, w, k, T) { font(c, size * k, o.w || 400, o.ls || 0); c.fillStyle = T[o.col || 'ink']; c.textBaseline = 'alphabetic'; this.L.forEach((l, i) => c.fillText(l, x, y + this.lh * i + size * k * .98)); } };
}
function numBlock(text, gap) {
  return { gap, size(c, w, k) { let s = 380 * k; font(c, s, 300, -.045); const mw = c.measureText(text).width; if (mw > w) s *= w / mw; return s; },
    m(c, w, k) { this.s = this.size(c, w, k); return this.s * .86; },
    d(c, x, y, w, k, T, e) {
      let s = text;
      if (e < 1) { const m = text.match(/[\d,]*\.?\d+/); if (m) { const raw = m[0], v = parseFloat(raw.replace(/,/g, '')), dec = (raw.split('.')[1] || '').length; s = text.replace(raw, (v * e).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: raw.includes(',') })); } }
      font(c, this.s, 300, -.045); c.fillStyle = T.ink; c.fillText(s, x - this.s * .035, y + this.s * .79);
    } };
}
function rowsBlock(rows) {
  const S = 46;
  return { gap: 48, m(c, w, k) { this.R = rows.map(([a, b]) => { font(c, S * k, 500); const bw = c.measureText(b).width; font(c, S * k, 400); const L = wrapAt(c, a, w - bw - 40 * k); return { L, b, h: L.length * S * k * 1.25 + 40 * k }; }); return this.R.reduce((s, r) => s + r.h, 0); },
    d(c, x, y, w, k, T, e, a) { this.R.forEach((r, i) => { const q = a == null ? 1 : ease((a - .5 - i * .22) / .6); c.save(); c.globalAlpha *= q; c.fillStyle = T.line; c.fillRect(x, y, w * q, 2); font(c, S * k, 400); c.fillStyle = T.ink; r.L.forEach((l, j) => c.fillText(l, x, y + 20 * k + S * k * (1 + 1.25 * j))); font(c, S * k, 500); c.textAlign = 'right'; c.fillStyle = T.acc; c.fillText(r.b, x + w, y + 20 * k + S * k); c.textAlign = 'left'; c.restore(); y += r.h; }); } };
}
function stepsBlock(items) {
  return { gap: 50, m(c, w, k) { this.R = items.map(([t, d]) => { font(c, 50 * k, 500); const A = wrapAt(c, t, w); font(c, 42 * k, 400); const B = d ? wrapAt(c, d, w) : []; return { A, B, h: A.length * 62 * k + B.length * 56 * k + 54 * k }; }); return this.R.reduce((s, r) => s + r.h, 0); },
    d(c, x, y, w, k, T, e, a) { this.R.forEach((r, i) => { const q = a == null ? 1 : ease((a - .5 - i * .35) / .6); c.save(); c.globalAlpha *= q; c.fillStyle = T.line; c.fillRect(x, y, w * q, 2); let v = y + 26 * k; font(c, 50 * k, 500); c.fillStyle = T.ink; for (const l of r.A) { c.fillText(l, x, v + 46 * k); v += 62 * k; } font(c, 42 * k, 400); c.fillStyle = T.mute; for (const l of r.B) { c.fillText(l, x, v + 40 * k); v += 56 * k; } c.restore(); y += r.h; }); } };
}
function barsBlock(bars) {
  const max = Math.max(...bars.map(b => b[1]));
  return { gap: 52, m(c, w, k) { return bars.length * 138 * k; },
    d(c, x, y, w, k, T, e, a) { bars.forEach(([l, v, s, hot], i) => { const q = a == null ? 1 : ease((a - .5 - i * .3) / 1); font(c, 38 * k, 400); c.fillStyle = T.mute; c.fillText(l, x, y + 36 * k); font(c, 46 * k, 500); const tw = c.measureText(s).width, full = w - tw - 26; const bw = Math.max(6, full * v / max * q); c.fillStyle = hot === 0 ? T.dim : T.acc; c.fillRect(x, y + 54 * k, bw, 46 * k); c.fillStyle = T.ink; c.globalAlpha *= 1; c.fillText(s, x + bw + 22, y + 54 * k + 39 * k); y += 138 * k; }); } };
}
function path(c, pts, q) { const n = (pts.length - 1) * clamp(q), i = Math.floor(n), f = n - i; c.beginPath(); pts.slice(0, i + 1).forEach((p, j) => j ? c.lineTo(...p) : c.moveTo(...p)); let end = pts[i]; if (i < pts.length - 1) { end = [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]; c.lineTo(...end); } c.stroke(); return end; }
const CHARTS = {
  sp50(c, x, y, w, h, T, q) {
    const n = SP50.length, bw = w / n, z = y + h * .5, s = h * .46 / 38;
    SP50.forEach((v, i) => { const g = ease(q * 2.2 - i / n * 1.2); c.fillStyle = v > 0 ? T.acc : T.ink; if (v < 0) c.globalAlpha = .55; c.fillRect(x + i * bw + 1.5, v > 0 ? z - v * s * g : z, bw - 4, Math.abs(v) * s * g); c.globalAlpha = 1; });
    font(c, 30, 400); c.fillStyle = T.mute; c.fillText('1976', x, y + h); c.textAlign = 'right'; c.fillText('2025', x + w, y + h);
    if (q > .8) { c.textAlign = 'right'; c.fillText('2008: −36.6%', x + 32 * bw - 10, z + 36.6 * s); } c.textAlign = 'left';
  },
  cash(c, x, y, w, h, T, q) {
    const v = CPI.map(i => 10000 * CPI[0] / i), lo = 6800, hi = 10100, H = h - 60;
    const pts = v.map((a, i) => [x + (w - 12) * i / 10, y + 10 + H * (1 - (a - lo) / (hi - lo))]);
    c.strokeStyle = T.acc; c.lineWidth = 6; c.lineJoin = 'round'; const e = path(c, pts, q); c.fillStyle = T.acc; c.beginPath(); c.arc(e[0], e[1], 12, 0, 7); c.fill();
    font(c, 32, 400); c.fillStyle = T.mute; c.fillText('2016: $10,000', x, y + h); c.textAlign = 'right'; c.fillText('2026: $7,284', x + w, y + h); c.textAlign = 'left';
  },
  y2008(c, x, y, w, h, T, q) {
    const H = h - 60, t = i => i === 0 ? 0 : i === 6 ? 17 : (i < 6 ? 2.7 + (i - 1) * 3 : 17.7 + (i - 7) * 3), pts = Q08.map((v, i) => [x + (w - 14) * t(i) / 65.7, y + 40 + (H - 60) * (1 - (v - 677) / (1569 - 677))]);
    c.setLineDash([4, 12]); c.strokeStyle = T.mute; c.lineWidth = 2; c.beginPath(); c.moveTo(x, pts[0][1]); c.lineTo(x + w, pts[0][1]); c.stroke(); c.setLineDash([]);
    c.strokeStyle = T.acc; c.lineWidth = 6; c.lineJoin = 'round'; const e = path(c, pts, q); c.fillStyle = T.acc; c.beginPath(); c.arc(e[0], e[1], 12, 0, 7); c.fill();
    font(c, 32, 400); c.fillStyle = T.mute; c.fillText('Oct 2007', x, y + h); c.textAlign = 'right'; c.fillText('Mar 2013', x + w, y + h); c.textAlign = 'left'; if (q > .32) c.fillText('Mar 2009', pts[6][0] + 26, pts[6][1] + 8);
  },
  limit(c, x, y, w, h, T, q, miss) {
    const H = h - 20, L = y + H * .72, N = 34, pts = [];
    for (let i = 0; i <= N; i++) { const p = i / N; let v = .12 + (miss ? .34 : .62) * Math.sin(p * 2.2) + (rnd(i + (miss ? 40 : 7)) - .5) * .13; pts.push([x + (w - 14) * p, y + H * clamp(v, .03, miss ? .6 : .9)]); }
    const hit = pts.findIndex(p => p[1] >= L);
    c.setLineDash([14, 12]); c.strokeStyle = T.ink; c.lineWidth = 3; c.beginPath(); c.moveTo(x, L); c.lineTo(x + w, L); c.stroke(); c.setLineDash([]);
    font(c, 34, 500); c.fillStyle = T.ink; c.fillText('Your limit: $50', x, L + 48);
    c.strokeStyle = T.acc; c.lineWidth = 6; c.lineJoin = 'round'; const e = path(c, pts, q); c.fillStyle = T.acc;
    if (hit > 0 && q * N >= hit) { const P = pts[hit]; c.beginPath(); c.arc(P[0], L, 16, 0, 7); c.fill(); c.textAlign = 'right'; c.fillText('Order can fill', x + w, L - 130); c.textAlign = 'left'; }
    if (miss && q > .95) { c.textAlign = 'right'; c.fillText('Never reached. No fill.', x + w, L + 48); c.textAlign = 'left'; }
    font(c, 32, 400); c.fillStyle = T.mute; c.fillText('Price', x, y - 4);
  },
  miss(...a) { CHARTS.limit(...a, true); },
  vol(c, x, y, w, h, T, q) {
    const H = h - 60, A = [], B = []; for (let i = 0; i <= 44; i++) { const p = i / 44, b = .78 - .5 * p, e = Math.sin(p * Math.PI); A.push([x + (w - 10) * p, y + H * (b + (rnd(i + 60) - .5) * .05 * e)]); B.push([x + (w - 10) * p, y + H * clamp(b + (Math.sin(p * 17) * .2 + (rnd(i) - .5) * .3) * e, .02, .98)]); }
    c.lineJoin = 'round'; c.lineWidth = 5; c.strokeStyle = T.acc; path(c, B, q); c.strokeStyle = T.ink; path(c, A, q);
    font(c, 34, 500); c.fillStyle = T.ink; c.fillText('Calmer', x, y + h); c.fillStyle = T.acc; c.fillText('More volatile', x + 170, y + h);
  },
  // The next three explain TailorTrade itself: the day's list, whose account it is, and how long it takes.
  today(c, x, y, w, h, T, q) {
    const top = y + 6, H = h - 12, row = (H - 120) / 3;
    c.fillStyle = T.sea; c.strokeStyle = T.line; c.lineWidth = 3; c.beginPath(); c.roundRect(x, top, w, H, 28); c.fill(); c.stroke();
    font(c, 44, 500); c.fillStyle = T.ink; c.fillText('Today’s trades', x + 48, top + 78);
    ['Buy', 'Sell', 'Buy'].forEach((side, i) => {
      const m = top + 112 + row * (i + .5), done = ease(q * 4 - i - .6), r = 27, cx = x + w - 48 - r;
      c.fillStyle = T.line; c.fillRect(x + 48, m - row / 2, w - 96, 2);
      font(c, 42, 400); c.fillStyle = T.ink; c.fillText(side, x + 48, m + 15);
      c.fillStyle = T.dim; c.beginPath(); c.roundRect(x + 178, m - 12, [330, 250, 290][i], 24, 12); c.fill();
      c.strokeStyle = T.dim; c.lineWidth = 4; c.beginPath(); c.arc(cx, m, r, 0, 7); c.stroke();
      if (done > 0) { c.save(); c.globalAlpha *= done; c.fillStyle = T.acc; c.beginPath(); c.arc(cx, m, r + 2, 0, 7); c.fill(); c.strokeStyle = T.bg; c.lineWidth = 6; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(cx - 12, m + 1); c.lineTo(cx - 3, m + 10); c.lineTo(cx + 13, m - 9); c.stroke(); c.restore(); }
    });
  },
  account(c, x, y, w, h, T, q) {
    const small = h * .25, gap = h * .2, big = h - small - gap - 12, by = y + 6 + small + gap, mid = x + w / 2, e = ease(q * 2.4 - .3);
    c.lineWidth = 3; c.strokeStyle = T.dim; c.beginPath(); c.roundRect(x + 140, y + 6, w - 280, small, 28); c.stroke();
    c.textAlign = 'center'; font(c, 44, 500); c.fillStyle = T.ink; c.fillText('TailorTrade', mid, y + small / 2 - 2); font(c, 36, 400); c.fillStyle = T.mute; c.fillText('Lists the day’s trades', mid, y + small / 2 + 48);
    const from = y + 6 + small + 16, to = from + (gap - 32) * e; c.strokeStyle = T.acc; c.lineWidth = 5; c.lineCap = c.lineJoin = 'round';
    if (e > 0) { c.beginPath(); c.moveTo(mid, from); c.lineTo(mid, to); c.moveTo(mid - 16, to - 16); c.lineTo(mid, to); c.lineTo(mid + 16, to - 16); c.stroke(); }
    c.fillStyle = T.card; c.beginPath(); c.roundRect(x, by, w, big, 28); c.fill();
    c.fillStyle = '#111113'; font(c, 54, 500); c.fillText('Your brokerage account', mid, by + big / 2 - 30); font(c, 40, 400); c.fillText('Your money stays here.', mid, by + big / 2 + 36); c.fillText('You place the trades.', mid, by + big / 2 + 88);
    c.textAlign = 'left'; c.lineCap = 'butt';
  },
  minutes(c, x, y, w, h, T, q) {
    const R = h / 2 - 40, cx = x + w / 2, cy = y + h / 2 + 14, up = -Math.PI / 2, five = 2 * Math.PI * 5 / 1440, on = ease(q * 2.5 - 1.2);
    c.lineWidth = 34; c.strokeStyle = T.line; c.beginPath(); c.arc(cx, cy, R, up, up + 2 * Math.PI * ease(q * 1.8)); c.stroke();
    if (on > 0) { c.save(); c.globalAlpha *= on; const g = c.createRadialGradient(cx + 6, cy - R, 0, cx + 6, cy - R, 100); g.addColorStop(0, T.glow + '77'); g.addColorStop(1, T.glow + '00'); c.fillStyle = g; c.fillRect(cx - 100, cy - R - 100, 212, 200); c.lineWidth = 58; c.strokeStyle = T.acc; c.beginPath(); c.arc(cx, cy, R, up, up + five); c.stroke(); c.restore(); }
    c.textAlign = 'center'; font(c, 150, 300, -.03); c.fillStyle = T.ink; c.fillText('5', cx, cy + 34); font(c, 40, 400); c.fillStyle = T.mute; c.fillText('minutes of 1,440', cx, cy + 98); c.textAlign = 'left';
  },
};
// A small warm light riding the end of the line, like the lamp of the lighthouse.
function drawLight(c, x, y, T, e = 1) { const g = c.createRadialGradient(x, y, 0, x, y, 90 * e); g.addColorStop(0, T.glow + '88'); g.addColorStop(1, T.glow + '00'); c.fillStyle = g; c.fillRect(x - 90, y - 90, 180, 180); c.fillStyle = T.acc; c.beginPath(); c.arc(x, y, 13, 0, 7); c.fill(); }
const colorOf = (T, name, fallback) => !name ? T[fallback] : name[0] === '#' ? name : T[name] || T[fallback];
const recolor = (T, name) => name ? { ...T, ink: colorOf(T, name), mute: colorOf(T, name) } : T;
// Where a height on the 4:5 slide lands on the 9:16 one.
const TALL = [[0, 180], [105, 285], [1030, 1130], [1135, 1500], [1350, 1715]], TALL_K = .9135;
function tallY(y) { let i = 1; while (i < TALL.length - 1 && y > TALL[i][0]) i++; const [a, b] = TALL[i - 1], [c, d] = TALL[i]; return b + (y - a) * (d - b) / (c - a); }
const PICS = {};
// Pictures have to load before a slide that uses them can be drawn.
function loadPics(post) {
  return Promise.all(post.slides.flatMap(s => s.add || []).filter(a => a.t === 'img').map(({ src }) => (PICS[src] = PICS[src] || new Promise(done => {
    const img = new Image(); img.onload = () => { PICS[src].img = img; done(); }; img.onerror = done; setTimeout(() => { img.src = src; });
  }))));
}
function drawAdd(c, a, T, tall) {
  const f = tall ? TALL_K : 1, x = a.x, y = tall ? tallY(a.y) : a.y, col = colorOf(T, a.col, a.t === 'text' || a.t === 'word' ? 'ink' : 'acc');
  let w = (a.w || 0) * f, h = (a.h || 0) * f; c.fillStyle = col;
  if (a.t === 'text') {
    const size = a.size * f; font(c, size, a.weight || 400, size > 80 ? -.02 : 0); c.textBaseline = 'alphabetic';
    const L = wrapAt(c, a.text, a.w), lh = size * 1.2; L.forEach((l, i) => c.fillText(l, x, y + lh * i + size * .98)); w = Math.max(40, ...L.map(l => c.measureText(l).width)); h = L.length * lh;
  } else if (a.t === 'mark') { h = w; drawMark(c, x, y, w, col); } else if (a.t === 'word') { h = w * 140 / 1942; drawWord(c, x, y, h, col); }
  else if (a.t === 'line' || a.t === 'box') c.fillRect(x, y, w, h);
  else if (a.t === 'circle') { c.beginPath(); c.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, 7); c.fill(); }
  else if (a.t === 'img') { const img = PICS[a.src] && PICS[a.src].img; if (img) c.drawImage(img, x, y, w, h); }
  return { x, y, w, h };
}
function chartBlock(kind) { return { gap: 56, m(c, w, k) { return this.h = 590 * k; }, d(c, x, y, w, k, T, e, a) { c.save(); CHARTS[kind](c, x, y, w, this.h, T, a == null ? 1 : clamp((a - .5) / 2)); c.restore(); } }; }

function blocks(s) {
  const B = [], push = (key, b) => B.push(Object.assign(b, { key }));
  if (s.lab) push('lab', textBlock(s.lab, 46, { lh: 1.25, bal: 1, gap: 0 }));
  if (s.num) push('num', numBlock(s.num, 34));
  if (s.h) push('h', textBlock(s.h, s.big ? 156 : 90, { lh: 1.07, ls: -.022, bal: 1, gap: 44 }));
  if (s.q) push('q', textBlock(s.q, 104, { lh: 1.14, ls: -.02, bal: 1, w: 300, gap: 0 }));
  if (s.rows) push('rows', rowsBlock(s.rows));
  if (s.bars) push('bars', barsBlock(s.bars));
  if (s.steps) push('steps', stepsBlock(s.steps));
  if (s.chart) push('chart', chartBlock(s.chart));
  if (s.b) push('b', textBlock(s.b, 46, { col: 'mute', lh: 1.36, gap: 40 }));
  if (s.by) push('by', textBlock(s.by, 36, { col: 'mute', lh: 1.35, gap: 56 }));
  return B;
}
function drawSlide(cv, post, idx, o = {}) {
  const tall = !!o.tall, W = 1080, H = tall ? 1920 : 1350, a = o.t == null ? null : o.t, n = post.slides.length, s = post.slides[idx];
  const T = THEMES[s.theme || post.theme || PILLARS[post.p].theme];
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  const c = cv.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.textAlign = 'left';
  c.fillStyle = T.bg; c.fillRect(0, 0, W, H);
  const X = 90, CW = 900, top = tall ? 285 : 105, footY = tall ? (s.end ? 1130 : 1238) : 1262, base = tall ? 1500 : 1135, bottom = tall ? (s.end ? 960 : 1130) : (s.end ? 830 : 1030);
  const out = a == null || !o.dur || idx === n - 1 ? 1 : clamp((o.dur - a) / .3);
  const hide = s.hide || [], pos = s.pos || {}, colors = s.col || {}, f = tall ? TALL_K : 1, fy = y => tall ? tallY(y) : y;
  const box = (key, x, y, w, h, k = 1) => { if (o.boxes) o.boxes.push({ key, x, y, w, h, k }); };
  const extras = back => (s.add || []).forEach((p, i) => { if (!!p.back !== back) return; c.save(); c.globalAlpha = (a == null ? 1 : ease((a - .5) / .75)) * out; const r = drawAdd(c, p, T, tall); c.restore(); box('add' + i, r.x, r.y, r.w, r.h); });
  // the line
  const ms = 330, mx = W - 90 - ms, my = base - ms * .905 + 6;
  const mark = s.end && !hide.includes('mark');
  if (!hide.includes('line')) {
    c.save(); if (a != null && !idx) { c.beginPath(); c.rect(0, 0, W * ease(a / 1.8), H); c.clip(); }
    drawLine(c, W, base, idx, n, T, 1, mark && !pos.mark ? mx + ms * .06 : W, H);
    c.restore(); box('line', 0, base - 45, W, 90);
  }
  if (!idx && !s.end && !hide.includes('light')) { const lx = a == null ? 990 : 990 * ease(a / 1.8), pulse = a == null ? 1 : .85 + .15 * Math.sin(a * 3); drawLight(c, lx, base + lineY(clamp(lx / (n * W)), lx), T, pulse); box('light', lx - 45, base + lineY(clamp(lx / (n * W)), lx) - 45, 90, 90); }
  if (mark) { const p = pos.mark, q = ms * (p ? p.k * f : 1), x = p ? p.x : mx, y = p ? fy(p.y) : my; drawMark(c, x, y, q, colorOf(T, colors.mark, 'acc'), a == null ? 1 : ease((a - .6) / 1.6)); box('mark', x, y, q, q, p ? p.k : 1); }
  extras(true);
  // content
  const B = blocks(s); let k = 1, total;
  const avail = bottom - top;
  for (; k > .5; k -= .03) { total = 0; B.forEach((b, i) => { b.h_ = b.m(c, CW, k); total += b.h_ + (i ? b.gap * k : 0); }); if (total <= avail) break; }
  let y = top + (s.chart || s.rows || s.steps || s.bars || s.big ? 0 : (avail - total) * (s.end ? .15 : .32));
  const place = (b, i, x, y, w, k) => { const e = a == null ? 1 : ease((a - i * .28) / .75); c.save(); c.globalAlpha = Math.min(1, e * 1.2) * out; b.d(c, x, y + (1 - e) * 26, w, k, recolor(T, colors[b.key]), b.size ? ease((a == null ? 9 : a) / 1.5) : e, a); c.restore(); box(b.key, x, y, w, b.h_, k); };
  if (s.free) B.forEach((b, i) => { const p = pos[b.key] || { x: X, y: 105, k: 1, w: CW }, q = p.k * f; b.h_ = b.m(c, p.w, q); place(b, i, p.x, fy(p.y), p.w, q); });
  else B.forEach((b, i) => { if (i) y += b.gap * k; place(b, i, X, y, CW, k); y += b.h_; });
  extras(false);
  // footer
  c.globalAlpha = out; const src = s.end ? DISCLAIMER : s.src;
  if (src) {
    const p = !s.end && pos.src, q = p ? p.k * f : 1, w = s.end ? 900 : p ? p.w : 560;
    font(c, 23 * q, 400); c.fillStyle = s.end ? T.mute : colorOf(T, colors.src, 'mute'); const L = wrapAt(c, src, w), h = L.length * 30 * q, x = p ? p.x : X, y = p ? fy(p.y) : footY + 16 - h;
    L.forEach((l, i) => c.fillText(l, x, y + 22 * q + i * 30 * q)); if (!s.end) box('src', x, y, w, h, q);
  }
  c.globalAlpha = 1;
  if (!s.end && !hide.includes('logo')) {
    const p = pos.logo, q = p ? p.k * f : 1, x = p ? p.x : 700, y = p ? fy(p.y) : footY - 36;
    drawMark(c, x, y, 48 * q, colorOf(T, colors.logo, 'acc')); drawWord(c, x + 62 * q, y + 16 * q, 16 * q, colorOf(T, colors.logo, 'ink')); box('logo', x, y, 284 * q, 48 * q, q);
  }
  return k;
}
function slideSeconds(post, i) { const s = post.slides[i]; if (s.sec) return s.sec; const w = [s.h, s.lab, s.q, s.by, s.b, s.num, ...(s.rows || []).flat(), ...(s.steps || []).flat(), ...(s.bars || []).map(b => b[0] + ' ' + b[2]), ...(s.add || []).map(a => a.text)].join(' ').split(/\s+/).length; return clamp(1.6 + w * .27 + (s.chart ? 1.2 : 0), 3, 8.5) + (s.end ? .8 : 0); }

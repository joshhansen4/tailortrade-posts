// Edits made in the post editor, as plain data. The editor and tools/apply.js both use this file.
// A changes file looks like { v: 1, weeks: [[post ids], ...], posts: { id: edited post } }.
const PARTS = ['lab', 'num', 'h', 'q', 'rows', 'bars', 'steps', 'chart', 'b', 'by'];
const POST_FIELDS = ['title', 'theme', 'slides', 'ig', 'li', 'x', 'tt', 'tags'];
const PICTURE = /^(data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+|images\/[\w-]+\.(png|jpg|webp))$/;

const isText = v => typeof v === 'string';
const number = (v, lo, hi, or) => Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : or;
const color = v => isText(v) && /^(ink|mute|acc|#[0-9a-f]{6})$/i.test(v) ? v : undefined;
const pairs = v => Array.isArray(v) ? v.filter(Array.isArray).map(r => [String(r[0] ?? ''), String(r[1] ?? '')]) : undefined;

function cleanAdd(a) {
  if (!a || !['text', 'mark', 'word', 'line', 'box', 'circle', 'img'].includes(a.t)) return null;
  const o = { t: a.t, x: number(a.x, -1080, 1080, 90), y: number(a.y, -1350, 1350, 105), w: number(a.w, 4, 2160, 400) };
  if (['line', 'box', 'circle', 'img'].includes(a.t)) o.h = number(a.h, 1, 2700, 100);
  if (a.t === 'text') Object.assign(o, { text: isText(a.text) ? a.text : '', size: number(a.size, 12, 500, 60), weight: [300, 400, 500].includes(a.weight) ? a.weight : 400 });
  if (a.t === 'img') { if (!isText(a.src) || !PICTURE.test(a.src)) return null; o.src = a.src; }
  if (color(a.col)) o.col = a.col;
  if (a.back) o.back = 1;
  return o;
}

// Keeps only the fields a slide can have, always in the same order, so two slides can be compared as text.
function cleanSlide(s) {
  const o = {};
  if (s.big) o.big = 1;
  if (s.end) o.end = 1;
  for (const k of ['lab', 'num', 'h', 'q', 'b', 'by', 'src']) if (isText(s[k]) && s[k]) o[k] = s[k];
  for (const k of ['rows', 'steps']) { const v = pairs(s[k]); if (v && v.length) o[k] = v; }
  if (Array.isArray(s.bars) && s.bars.length) o.bars = s.bars.filter(Array.isArray).map(b => [String(b[0] ?? ''), number(b[1], 0, 1e12, 0), String(b[2] ?? ''), ...(b[3] === 0 ? [0] : [])]);
  if (Object.hasOwn(CHARTS, s.chart || '')) o.chart = s.chart;
  if (Object.hasOwn(THEMES, s.theme || '')) o.theme = s.theme;
  if (Number.isFinite(s.sec)) o.sec = number(s.sec, 1, 30, 4);
  if (s.free) o.free = 1;
  const pos = {}, col = {};
  for (const k of [...PARTS, 'src', 'logo', 'mark']) {
    const p = s.pos && s.pos[k];
    if (p) pos[k] = { x: number(p.x, -1080, 1080, 90), y: number(p.y, -1350, 1350, 105), k: number(p.k, .1, 6, 1), w: number(p.w, 40, 1080, 900) };
    if (s.col && color(s.col[k])) col[k] = s.col[k];
  }
  if (Object.keys(pos).length) o.pos = pos;
  if (Object.keys(col).length) o.col = col;
  const hide = ['line', 'light', 'mark', 'logo'].filter(k => Array.isArray(s.hide) && s.hide.includes(k));
  if (hide.length) o.hide = hide;
  const add = (Array.isArray(s.add) ? s.add : []).slice(0, 40).map(cleanAdd).filter(Boolean);
  if (add.length) o.add = add;
  return o;
}
function cleanPost(p) {
  const o = {};
  for (const k of ['title', 'ig', 'li', 'x', 'tt']) o[k] = isText(p[k]) ? p[k] : '';
  if (Object.hasOwn(THEMES, p.theme || '')) o.theme = p.theme;
  o.slides = (Array.isArray(p.slides) ? p.slides : []).filter(s => s && typeof s === 'object').slice(0, 20).map(cleanSlide);
  if (!o.slides.length) o.slides = [{}];
  o.tags = (Array.isArray(p.tags) ? p.tags : []).filter(isText).slice(0, 10);
  return o;
}
const sameText = (a, b) => JSON.stringify(a) === JSON.stringify(b);
// A short fingerprint of the published post, to notice when it changed after someone started editing it.
function stamp(p) { let h = 5381; for (const ch of JSON.stringify(cleanPost(p))) h = (Math.imul(h, 33) ^ ch.codePointAt(0)) >>> 0; return h.toString(36); }

function weeksOf(posts) {
  const weeks = Array.from({ length: Math.max(1, ...posts.map(p => p.w)) }, () => []);
  posts.forEach(p => weeks[p.w - 1].push(p.id));
  return weeks;
}
// Checks a changes file and drops anything that is not a real change.
function cleanChanges(raw, posts) {
  const out = { v: 1, weeks: null, posts: {} };
  if (!raw || typeof raw !== 'object') return out;
  for (const p of posts) {
    const e = raw.posts && Object.hasOwn(raw.posts, p.id) && raw.posts[p.id];
    if (!e || typeof e !== 'object') continue;
    const c = cleanPost(e);
    if (!sameText(c, cleanPost(p))) out.posts[p.id] = { ...c, from: isText(e.from) ? e.from : stamp(p) };
  }
  if (Array.isArray(raw.weeks)) {
    const seen = new Set(), known = new Set(posts.map(p => p.id));
    const weeks = raw.weeks.slice(0, 104).map(w => (Array.isArray(w) ? w : []).filter(id => known.has(id) && !seen.has(id) && seen.add(id)));
    for (const p of posts) if (!seen.has(p.id)) { while (weeks.length < p.w) weeks.push([]); weeks[p.w - 1].push(p.id); }
    if (!sameText(weeks, weeksOf(posts))) out.weeks = weeks;
  }
  return out;
}
// The published posts with the changes put in, in their new order.
function applyChanges(posts, changes) {
  const byId = new Map(posts.map(p => [p.id, p]));
  return (changes.weeks || weeksOf(posts)).flatMap((ids, w) => ids.map((id, i) => {
    const base = byId.get(id), edit = changes.posts[id], out = { ...base };
    if (edit) for (const k of POST_FIELDS) if (edit[k] === undefined) delete out[k]; else out[k] = edit[k];
    if (changes.weeks) { out.w = w + 1; out.d = i; }
    return out;
  }));
}

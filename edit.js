// The post editor. page.js starts it when the address has ?edit in it.
// Edits are kept in this browser only. They reach the public page when a changes file is
// added to posts.js with tools/apply.js.
function startEditor({ $, el, thumb }) {
  const STORE = 'tailortrade-changes', W = 1080, H = 1350, LIMIT = 60;
  const NAMES = { lab: 'Small heading', num: 'Big number', h: 'Heading', q: 'Quote', rows: 'Table', bars: 'Bars', steps: 'List', chart: 'Chart', b: 'Text', by: 'Name under the quote', src: 'Source', logo: 'Logo', mark: 'Lighthouse', light: 'Light', line: 'Wave line' };
  const ADDED = { text: 'Added text', mark: 'Lighthouse logo', word: 'TailorTrade name', line: 'Line', box: 'Box', circle: 'Circle', img: 'Picture' };
  const copy = v => JSON.parse(JSON.stringify(v)), base = id => POSTS.find(p => p.id === id);
  const button = (textContent, onclick, more = {}) => el('button', { type: 'button', textContent, onclick, className: 'small', ...more });

  let changes = cleanChanges(null, POSTS), posts = [], post, slide = 0, picked = null, platform = 'ig', scale = 1;
  let undo = [], redo = [], lastTag = '', lastTime = 0, warned = '';
  try { changes = cleanChanges(JSON.parse(localStorage.getItem(STORE)), POSTS); } catch (e) { warned = 'Saved edits could not be read, so this shows the published posts.'; }

  // ---- Saving, undo and redo ----
  function save() { try { localStorage.setItem(STORE, JSON.stringify(changes)); return true; } catch (e) { return false; } }
  // Runs fn, saves, and remembers how things were. Quick edits with the same tag count as one step.
  function change(fn, tag = '') {
    const before = JSON.stringify(changes);
    fn(); changes = cleanChanges(changes, POSTS);
    if (JSON.stringify(changes) === before) return false;
    if (!save()) { changes = JSON.parse(before); save(); tell('That did not fit in this browser’s storage, so it was not kept. Try a smaller picture.'); return false; }
    if (!tag || tag !== lastTag || Date.now() - lastTime > 1500) { undo.push(before); if (undo.length > LIMIT) undo.shift(); }
    lastTag = tag; lastTime = Date.now(); redo = [];
    return true;
  }
  function step(from, to) {
    if (!from.length) return;
    to.push(JSON.stringify(changes)); changes = JSON.parse(from.pop()); lastTag = ''; save(); picked = null; refresh(); drawWeeks();
  }
  const tell = text => { status.textContent = text; };
  // Edits the open post. fn gets its slide and the post.
  function edit(fn, { tag = '', panel = true } = {}) {
    change(() => {
      const p = changes.posts[post.id] || (changes.posts[post.id] = { ...cleanPost(base(post.id)), from: stamp(base(post.id)) });
      fn(p.slides[slide], p);
    }, tag && `${post.id}/${slide}/${tag}`);
    refresh(panel); drawCard(post.id);
  }

  // ---- Layout of the page ----
  const main = document.querySelector('main'), root = el('div', { className: 'ed' });
  const status = el('span', { className: 'mu' }), summary = el('p'); status.setAttribute('role', 'status');
  const undoB = button('Undo', () => step(undo, redo)), redoB = button('Redo', () => step(redo, undo));
  const openFile = el('input', { type: 'file', accept: '.json,application/json', hidden: true, onchange: readFile });
  const canvas = el('canvas', { width: W, height: H }), box = el('div', { className: 'pick', hidden: true }), stage = el('div', { className: 'stage', tabIndex: 0 }, canvas, box);
  stage.setAttribute('role', 'group'); stage.setAttribute('aria-label', 'Slide. Pick a part, then use the arrow keys to move it or Delete to remove it.');
  const corner = el('i', { className: 'corner' }), side = el('i', { className: 'side' }); box.append(corner, side);
  const count = el('span', { className: 'mu' }), prev = button('←', () => go(slide - 1)), next = button('→', () => go(slide + 1));
  prev.setAttribute('aria-label', 'Previous slide'); next.setAttribute('aria-label', 'Next slide');
  const removeSlide = button('Delete slide', () => { const at = slide; if (post.slides.length < 2) return; edit((s, p) => p.slides.splice(at, 1)); go(Math.min(at, post.slides.length - 1)); });
  const picture = el('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp', hidden: true, onchange: addPicture });
  const parts = el('div', { className: 'chips' }), panel = el('fieldset'), details = el('fieldset'), files = el('div', { className: 'row' }), weeks = el('div');
  root.append(
    el('div', { className: 'ed-bar' }, el('div', {}, summary, status), undoB, redoB, button('Save changes file', saveFile), button('Open changes file', () => openFile.click()), button('Discard all changes', () => { change(() => { changes = { v: 1, weeks: null, posts: {} }; }); picked = null; refresh(); drawWeeks(); tell('All changes discarded. Undo brings them back.'); }), openFile),
    el('div', { className: 'hero' },
      el('div', {}, stage,
        el('div', { className: 'row' }, prev, count, next, button('Copy slide', () => { const at = slide; edit((s, p) => p.slides.splice(at + 1, 0, copy(s))); go(at + 1); }), button('New slide', () => { const at = slide; edit((s, p) => p.slides.splice(at + 1, 0, { free: 1, add: [{ t: 'text', text: 'New slide', x: 90, y: 105, w: 900, size: 90 }] })); go(at + 1); }), removeSlide),
        el('div', { className: 'row' }, button('Add text', () => add({ t: 'text', text: 'New text', x: 90, y: 860, w: 900, size: 60 })), button('Add logo', () => add({ t: 'mark', x: 420, y: 780, w: 240 })), button('Add name', () => add({ t: 'word', x: 290, y: 900, w: 500 })), button('Add line', () => add({ t: 'line', x: 90, y: 900, w: 900, h: 4 })), button('Add box', () => add({ t: 'box', x: 340, y: 760, w: 400, h: 260 })), button('Add circle', () => add({ t: 'circle', x: 415, y: 770, w: 250, h: 250 })), button('Add picture', () => picture.click()), picture),
        files, el('p', { className: 'mu', textContent: 'Parts of this slide' }), parts),
      el('div', {}, panel, details)),
    weeks);
  main.replaceChildren(root);

  // ---- The slide ----
  let boxes = [], live = null;
  const now = () => live || post.slides[slide];
  function draw() {
    boxes = []; const p = live ? { ...post, slides: post.slides.map((s, i) => i === slide ? live : s) } : post;
    drawSlide(canvas, p, slide, { boxes }); placeBox();
  }
  const found = key => boxes.find(b => b.key === key);
  const addIndex = key => /^add\d+$/.test(key || '') ? +key.slice(3) : -1;
  const kindOf = key => { const i = addIndex(key); return i < 0 ? key : now().add[i].t; };
  const nameOf = key => { const i = addIndex(key); if (i < 0) return NAMES[key]; const a = now().add[i]; return a.t === 'text' ? `“${a.text.replace(/\s+/g, ' ').slice(0, 18)}”` : ADDED[a.t]; };
  const fixed = key => key === 'line' || key === 'light';
  function placeBox() {
    const b = picked && found(picked); box.hidden = !b; if (!b) return;
    scale = canvas.getBoundingClientRect().width / W || 1; const pc = (v, of) => 100 * v / of + '%';
    Object.assign(box.style, { left: pc(b.x, W), top: pc(b.y, H), width: pc(b.w, W), height: pc(b.h, H), cursor: fixed(picked) ? 'default' : 'move' });
    corner.hidden = fixed(picked); side.hidden = !['lab', 'num', 'h', 'q', 'rows', 'bars', 'steps', 'chart', 'b', 'by', 'src', 'text', 'line', 'box', 'circle'].includes(kindOf(picked));
  }
  const at = e => { const r = canvas.getBoundingClientRect(); scale = r.width / W; return [(e.clientX - r.left) / scale, (e.clientY - r.top) / scale]; };
  function hit([x, y]) { for (const pad of [0, 14]) for (let i = boxes.length - 1; i >= 0; i--) { const b = boxes[i]; if (x >= b.x - pad && x <= b.x + b.w + pad && y >= b.y - pad && y <= b.y + b.h + pad) return b.key; } return null; }
  function pick(key) { picked = key; placeBox(); drawPanel(); drawParts(); }

  // The first time a part is moved, every part is pinned where it is so the rest of the slide stays put.
  function pin(s) {
    if (s.free) return; s.free = 1; s.pos = s.pos || {};
    for (const b of boxes) if (PARTS.includes(b.key)) s.pos[b.key] = { x: b.x, y: b.y, k: b.k, w: b.w };
  }
  function spot(s, key) {
    const i = addIndex(key); if (i >= 0) return s.add[i];
    if (PARTS.includes(key)) pin(s);
    s.pos = s.pos || {}; const b = found(key); return s.pos[key] = s.pos[key] || { x: b.x, y: b.y, k: b.k, w: key === 'src' ? 560 : 900 };
  }
  function drag(e, how) {
    const from = at(e), key = picked, start = found(key), id = e.pointerId; if (!start || fixed(key)) return;
    const s = copy(now()), p = spot(s, key), o = { ...p }, kind = kindOf(key); let moved = false;
    const move = ev => {
      if (ev.pointerId !== id) return; const [x, y] = at(ev), dx = x - from[0], dy = y - from[1];
      if (!moved && Math.hypot(dx, dy) * scale < 4) return; moved = true; ev.preventDefault();
      if (how === 'move') { p.x = o.x + dx; p.y = o.y + dy; if (Math.abs(p.x - 90) < 10) p.x = 90; const mid = (W - start.w) / 2; if (Math.abs(p.x - mid) < 10) p.x = mid; }
      else if (how === 'side') p.w = Math.max(60, o.w + dx);
      else if (['box', 'circle', 'line'].includes(kind)) { p.w = Math.max(10, o.w + dx); p.h = Math.max(2, o.h + dy); if (ev.shiftKey) p.h = p.w; }
      else {
        const by = Math.max(.1, (start.h > start.w ? (start.h + dy) / start.h : (start.w + dx) / start.w));
        if (kind === 'text') p.size = Math.max(12, Math.min(500, o.size * by));
        else if (addIndex(key) >= 0) { p.w = Math.max(20, o.w * by); if (o.h) p.h = o.h * p.w / o.w; }
        else p.k = Math.max(.1, Math.min(6, o.k * by));
      }
      live = s; draw();
    };
    const end = ev => {
      if (ev.pointerId !== id) return; removeEventListener('pointermove', move); removeEventListener('pointerup', end); removeEventListener('pointercancel', end); live = null;
      if (moved && ev.type === 'pointerup') return edit((_, post) => { post.slides[slide] = s; });
      draw(); if (!moved && how === 'move') { const k = hit(from); if (k !== picked) pick(k); }
    };
    addEventListener('pointermove', move, { passive: false }); addEventListener('pointerup', end); addEventListener('pointercancel', end);
  }
  canvas.onpointerdown = e => { if (e.button) return; pick(hit(at(e))); if (e.pointerType === 'mouse' && picked) drag(e, 'move'); };
  box.onpointerdown = e => { if (e.button) return; drag(e, e.target === corner ? 'corner' : e.target === side ? 'side' : 'move'); };
  stage.ondblclick = () => { const f = panel.querySelector('textarea,input[type=text]'); if (f) { f.focus(); f.select(); } };
  stage.onkeydown = e => {
    if (e.key === 'Escape') return pick(null);
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key], key = picked;
    if (!key) return;
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); return remove(key); }
    if (d && !fixed(key)) { e.preventDefault(); const n = e.shiftKey ? 40 : 6; edit(s => { const p = spot(s, key); p.x += d[0] * n; p.y += d[1] * n; }, { tag: 'nudge' + key }); }
  };
  addEventListener('keydown', e => {
    if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 'z' || /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) return;
    e.preventDefault(); e.shiftKey ? step(redo, undo) : step(undo, redo);
  });

  function remove(key) {
    const i = addIndex(key); picked = null;
    edit(s => {
      if (i >= 0) s.add.splice(i, 1);
      else if (['logo', 'mark', 'line', 'light'].includes(key)) s.hide = [...(s.hide || []), key];
      else delete s[key];
    });
    tell('Deleted. Undo brings it back.');
  }
  function add(item) { edit(s => { s.add = [...(s.add || []), item]; }); pick('add' + (post.slides[slide].add.length - 1)); }
  async function addPicture() {
    const file = picture.files[0]; picture.value = ''; if (!file) return;
    const url = URL.createObjectURL(file), img = new Image(), id = post.id, on = slide;
    try { img.src = url; await img.decode(); } catch (e) { return tell('That file could not be opened as a picture.'); } finally { URL.revokeObjectURL(url); }
    const k = Math.min(1, 1000 / Math.max(img.naturalWidth, img.naturalHeight)), c = el('canvas', { width: Math.max(1, Math.round(img.naturalWidth * k)), height: Math.max(1, Math.round(img.naturalHeight * k)) });
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    if (post.id !== id || slide !== on) return;
    const w = Math.min(500, c.width), h = w * c.height / c.width, src = c.toDataURL('image/webp', .9);
    add({ t: 'img', src, x: (W - w) / 2, y: 400, w, h });
  }

  // ---- The panel for the picked part ----
  function field(label, node) { const id = 'f' + Math.random().toString(36).slice(2); (node.matches('input,textarea,select') ? node : node.querySelector('input') || node).id = id; return [el('label', { htmlFor: id, textContent: label }), node]; }
  function textBox(value, set, tag) { return el('textarea', { value, oninput() { const v = this.value; edit(s => set(s, v), { tag, panel: false }); } }); }
  function table(key, names, kinds) {
    const rows = post.slides[slide][key];
    return [...rows.flatMap((row, r) => [el('div', { className: 'line' },
      ...names.map((name, c) => { const f = el('input', { type: 'text', value: row[c], oninput() { let v = this.value; if (kinds && kinds[c] === 'number') { v = parseFloat(v.replace(/[$,%\s]/g, '')); if (!Number.isFinite(v)) return; } edit(s => { s[key][r][c] = v; }, { tag: `${key}${r}-${c}`, panel: false }); } }); f.setAttribute('aria-label', `${name}, row ${r + 1}`); f.placeholder = name; return f; }),
      button('×', () => edit(s => { s[key].splice(r, 1); if (!s[key].length) delete s[key]; }), { ariaLabel: `Delete row ${r + 1}`, title: 'Delete row' }))]),
      button('Add row', () => edit(s => { s[key].push(key === 'bars' ? ['New', s[key][0][1], 'New'] : ['New', 'New']); }))];
  }
  function drawPanel() {
    const s = post.slides[slide], i = addIndex(picked), a = i >= 0 ? s.add[i] : null, kind = picked && kindOf(picked);
    if (!picked) { panel.replaceChildren(el('legend', { textContent: 'Edit the slide' }), el('p', { className: 'mu', textContent: 'Click any words, logo or graphic on the slide to change it. Drag to move it.' })); return; }
    const out = [el('legend', { textContent: a ? ADDED[a.t] : NAMES[picked] })];
    if (kind === 'text') out.push(...field('Words', textBox(a.text, (s, v) => { s.add[i].text = v; }, picked)));
    else if (['lab', 'num', 'h', 'q', 'b', 'by', 'src'].includes(picked)) out.push(...field('Words', textBox(s[picked], (s, v) => { s[picked] = v || ' '; }, picked)));
    else if (picked === 'rows') out.push(...table('rows', ['Left side', 'Right side']));
    else if (picked === 'steps') out.push(...table('steps', ['Title', 'Detail']));
    else if (picked === 'bars') out.push(...table('bars', ['Label', 'Length', 'Shown as'], [0, 'number']));
    else if (picked === 'chart') out.push(el('p', { className: 'mu', textContent: 'This chart is drawn from fixed numbers. You can move, resize or delete it.' }));
    if (!fixed(picked) && kind !== 'img' && picked !== 'chart') {
      const T = THEMES[s.theme || post.theme || PILLARS[post.p].theme], nowCol = a ? a.col : (s.col || {})[picked];
      const set = (v, tag) => edit(s => { if (a) s.add[i].col = v; else s.col = { ...s.col, [picked]: v }; }, tag ? { tag, panel: false } : {});
      const custom = el('input', { type: 'color', value: /^#/.test(nowCol || '') ? nowCol : colorOf(T, nowCol, a && kind !== 'text' && kind !== 'word' ? 'acc' : 'ink'), oninput() { set(this.value, 'color' + picked); } }); custom.setAttribute('aria-label', 'Any color');
      out.push(el('label', { textContent: 'Color' }), el('div', { className: 'swatches' }, ...[['ink', 'Main'], ['mute', 'Soft'], ['acc', 'Accent']].map(([v, name]) => { const b = button('', () => set(v), { title: name }); b.style.background = T[v]; b.setAttribute('aria-label', name + ' color'); b.setAttribute('aria-pressed', nowCol === v); return b; }), custom));
    }
    if (kind === 'text') {
      const w = el('select', { onchange() { edit(s => { s.add[i].weight = +this.value; }); } }, ...[[300, 'Light'], [400, 'Regular'], [500, 'Medium']].map(([value, textContent]) => el('option', { value, textContent, selected: a.weight === value }))); out.push(...field('Thickness', w));
    }
    if (!fixed(picked)) {
      const b = found(picked), size = a ? (kind === 'text' ? a.size : a.w) : b ? b.k * 100 : 100, max = a ? (kind === 'text' ? 300 : 1080) : Math.max(300, size);
      const r = el('input', { type: 'range', min: a ? 12 : 20, max, value: size, oninput() { const v = +this.value; edit(s => { const p = spot(s, picked); if (kind === 'text') p.size = v; else if (a) { if (p.h && !['line', 'box'].includes(kind)) p.h = p.h * v / p.w; p.w = v; } else p.k = v / 100; }, { tag: 'size' + picked, panel: false }); } });
      out.push(...field(['line', 'box'].includes(kind) ? 'Width' : 'Size', r));
    }
    const buttons = el('div', { className: 'row' }, button('Delete', () => remove(picked)));
    if (a) buttons.append(button(a.back ? 'Bring to front' : 'Send behind the words', () => edit(s => { if (s.add[i].back) delete s.add[i].back; else s.add[i].back = 1; })), button('Make a copy', () => add({ ...copy(a), x: a.x + 40, y: a.y + 40 })));
    panel.replaceChildren(...out, buttons);
  }
  function drawParts() {
    const s = post.slides[slide], chips = boxes.map(b => { const c = button(nameOf(b.key), () => { pick(b.key); }); c.setAttribute('aria-pressed', b.key === picked); return c; });
    const hidden = (s.hide || []).filter(k => k === 'mark' ? s.end : k === 'logo' ? !s.end : k === 'light' ? !slide && !s.end : true).map(k => button(`Bring back: ${NAMES[k]}`, () => edit(s => { s.hide = s.hide.filter(x => x !== k); })));
    parts.replaceChildren(...chips, ...hidden);
  }
  function drawDetails() {
    const T = post.slides[slide].theme || post.theme || PILLARS[post.p].theme;
    const looks = el('div', { className: 'looks' }, ...Object.entries(THEMES).map(([key, t]) => { const dot = el('i'), b = button('', () => edit((s, p) => { p.theme = key; p.slides.forEach(s => delete s.theme); })); dot.style.background = t.bg; b.append(dot, t.name); b.setAttribute('aria-pressed', key === T); return b; }));
    const week = weekLists().findIndex(w => w.includes(post.id)), move = el('select', { onchange() { const to = +this.value; change(() => { const w = weekLists(); w[week] = w[week].filter(id => id !== post.id); w[to].push(post.id); changes.weeks = w; }); refresh(); drawWeeks(); } }, ...weekLists().map((_, i) => el('option', { value: i, textContent: `Week ${i + 1}`, selected: i === week })));
    const tabs = el('div', { className: 'row tabs' }, ...Object.keys(PLATFORMS).map(k => { const b = el('button', { type: 'button', textContent: PLATFORMS[k].name, onclick() { platform = k; drawDetails(); } }); b.setAttribute('aria-pressed', k === platform); return b; }));
    const length = el('span', { className: 'mu' }), measure = () => { const n = caption(post, platform).length, max = PLATFORMS[platform].max; length.textContent = `${n} of ${max} characters${n > max ? '. Too long for this platform' : ''}`; };
    const words = el('textarea', { value: post[platform], oninput() { edit((s, p) => { p[platform] = this.value; }, { tag: 'caption' + platform, panel: false }); measure(); } });
    const copied = button('Copy caption', async () => { try { await navigator.clipboard.writeText(caption(post, platform)); tell('Caption copied.'); } catch (e) { tell('Select the text and copy it by hand.'); } });
    details.replaceChildren(el('legend', { textContent: 'This post' }),
      ...field('Title', el('input', { type: 'text', value: post.title, oninput() { edit((s, p) => { p.title = this.value; }, { tag: 'title', panel: false }); } })),
      el('label', { textContent: 'Background' }), looks, ...field('Week', move),
      el('label', { textContent: 'Caption' }), tabs, words, length,
      ...field('Hashtags', el('input', { type: 'text', value: (post.tags || []).join(' '), oninput() { edit((s, p) => { p.tags = this.value.split(/[\s,#]+/).filter(Boolean); }, { tag: 'tags', panel: false }); measure(); } })),
      el('p', { className: 'mu', textContent: PLATFORMS[platform].tags ? 'The disclaimer and hashtags are added to the end for you.' : platform === 'x' ? 'X captions go out as written.' : 'The disclaimer is added to the end for you.' }),
      el('div', { className: 'row' }, copied, resetB = button('Undo all edits to this post', () => { change(() => { delete changes.posts[post.id]; }); picked = null; slide = Math.min(slide, base(post.id).slides.length - 1); refresh(); drawCard(post.id); }, { disabled: !changes.posts[post.id] })));
    words.setAttribute('aria-label', `Caption for ${PLATFORMS[platform].name}`); measure();
  }
  let resetB = null;
  const slidesEdited = () => { const b = cleanPost(base(post.id)), p = cleanPost(post); return !sameText([b.slides, b.theme], [p.slides, p.theme]); };
  function drawFiles() {
    files.replaceChildren(button('Save this slide', () => saveSlides([slide]), { className: 'small go' }));
    if (post.slides.length > 1) files.append(button('Save all slides', () => saveSlides(post.slides.map((_, i) => i))));
    if (post.f === 'card') return;
    if (slidesEdited()) files.append(making ? button('Stop making the video', () => { making.stop = true; }) : button('Make the video with my edits', makeVideo));
    else files.append(el('a', { className: 'btn small', href: `videos/${post.id}.mp4`, download: '', textContent: 'Save the video' }));
  }

  // ---- Downloads ----
  const download = (blob, name) => { const u = URL.createObjectURL(blob); el('a', { href: u, download: name }).click(); setTimeout(() => URL.revokeObjectURL(u), 20000); };
  async function saveSlides(list) {
    const p = post, c = el('canvas'); await loadPics(p);
    for (const i of list) { drawSlide(c, p, i); download(await new Promise(r => c.toBlob(r)), `${p.id}-${i + 1}.png`); if (list.length > 1) await new Promise(r => setTimeout(r, 400)); }
  }
  let making = null;
  // Plays the edited slides once and records them, with the music from the post's own video.
  async function makeVideo() {
    const p = copy(post), job = making = { stop: false }, c = el('canvas'); drawFiles();
    let audio;
    try {
      const type = ['video/mp4;codecs=avc1.640028,mp4a.40.2', 'video/mp4;codecs=avc1.640028,opus', 'video/mp4', 'video/webm'].find(t => window.MediaRecorder && MediaRecorder.isTypeSupported(t));
      if (!type || !c.captureStream) throw new Error('This browser cannot make videos. Try Chrome.');
      await loadPics(p); drawSlide(c, p, 0, { tall: 1, t: 0, dur: slideSeconds(p, 0) });
      const stream = c.captureStream(30), times = p.slides.map((_, i) => slideSeconds(p, i)), total = times.reduce((a, b) => a + b, 0);
      audio = new AudioContext(); await audio.resume();
      const sound = audio.createBufferSource(); sound.buffer = await audio.decodeAudioData(await (await fetch(`videos/${p.id}.mp4`)).arrayBuffer()); sound.loop = true;
      const volume = audio.createGain(), out = audio.createMediaStreamDestination(); sound.connect(volume).connect(out); stream.addTrack(out.stream.getAudioTracks()[0]);
      const pieces = [], rec = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 8e6 }), stopped = new Promise(r => { rec.onstop = r; });
      rec.ondataavailable = e => { if (e.data.size) pieces.push(e.data); };
      rec.start(1000); const common = /avc1|h264/i.test(rec.mimeType + type); sound.start(); const t0 = performance.now(); let hiddenOnce = false;
      volume.gain.setValueAtTime(1, audio.currentTime + Math.max(0, total - 2)); volume.gain.linearRampToValueAtTime(0, audio.currentTime + total);
      await new Promise(done => {
        const tick = () => {
          let t = (performance.now() - t0) / 1000; if (document.hidden) hiddenOnce = true;
          if (job.stop || t >= total) return done();
          tell(`Making the video. ${Math.ceil(total - t)} seconds left. Keep this tab open.`);
          let i = 0; while (i < times.length - 1 && t >= times[i]) t -= times[i++];
          drawSlide(c, p, i, { tall: 1, t, dur: times[i] }); setTimeout(tick, 1000 / 60);
        }; tick();
      });
      rec.stop(); await stopped; sound.stop();
      if (job.stop) tell('Stopped. No video was saved.');
      else { download(new Blob(pieces, { type: type.split(';')[0] }), `${p.id}.${type.includes('mp4') ? 'mp4' : 'webm'}`); tell(hiddenOnce ? 'Video saved, but the tab was in the background, so parts may skip. Make it again with the tab open if so.' : `Video saved to your downloads.${common ? '' : ' This browser used a format some apps refuse. If yours does, make it again in Chrome or Safari.'}`); }
    } catch (e) { tell(e.message || 'The video could not be made.'); } finally { if (audio) audio.close(); making = null; drawFiles(); }
  }
  function saveFile() { download(new Blob([JSON.stringify(changes, null, 1)], { type: 'application/json' }), 'tailortrade-changes.json'); tell('Changes file saved to your downloads.'); }
  async function readFile() {
    const file = openFile.files[0]; openFile.value = ''; if (!file) return;
    let raw; try { raw = JSON.parse(await file.text()); if (raw.v !== 1) throw 0; } catch (e) { return tell('That is not a TailorTrade changes file.'); }
    const done = change(() => { changes = cleanChanges(raw, POSTS); }); picked = null; slide = 0; refresh(); drawWeeks(); tell(done ? 'Changes file opened. Undo goes back to what you had.' : 'That file matches what is already here.');
  }

  // ---- Weeks and moving posts ----
  const weekLists = () => copy(changes.weeks || weeksOf(POSTS));
  function moveTo(id, week, index) {
    const done = change(() => { const w = weekLists(), from = w.findIndex(l => l.includes(id)), old = w[from].indexOf(id); w[from].splice(old, 1); if (from === week && old < index) index--; w[week].splice(index, 0, id); changes.weeks = w; });
    if (done) { refresh(); drawWeeks(); } return done;
  }
  function slot(p) {
    const link = el('a', { className: 'card', href: '#' + p.id, draggable: false }), grip = button('⠿', null, { className: 'grip', title: 'Drag to move' }), s = el('div', { className: 'slot' }, link, grip);
    s.dataset.id = p.id; fill(link, p); grip.setAttribute('aria-label', `Move ${p.title}. Use the arrow keys.`);
    link.onclick = e => { e.preventDefault(); if (dropped) return; open(p.id); scrollTo({ top: 0, behavior: 'smooth' }); };
    link.onpointerdown = e => { if (e.pointerType === 'mouse' && !e.button) carry(e, s); };
    grip.onpointerdown = e => { if (!e.button) { e.preventDefault(); grip.focus(); carry(e, s); } };
    grip.onkeydown = e => {
      const w = weekLists(), at = w.findIndex(l => l.includes(p.id)), i = w[at].indexOf(p.id); let to;
      if (e.key === 'ArrowLeft') to = i ? [at, i - 1] : at ? [at - 1, w[at - 1].length] : 0; else if (e.key === 'ArrowRight') to = i < w[at].length - 1 ? [at, i + 2] : at < w.length - 1 ? [at + 1, 0] : 0;
      else if (e.key === 'ArrowUp') to = at ? [at - 1, Math.min(i, w[at - 1].length)] : 0; else if (e.key === 'ArrowDown') to = at < w.length - 1 ? [at + 1, Math.min(i, w[at + 1].length)] : 0; else return;
      e.preventDefault(); if (to) { moveTo(p.id, ...to); const g = weeks.querySelector(`[data-id="${p.id}"] .grip`); g.focus(); tell(`Moved to week ${to[0] + 1}.`); }
    };
    return s;
  }
  function fill(link, p) {
    link.replaceChildren(thumb(p, 0, 440), el('b', { textContent: p.title }), el('span', { textContent: PILLARS[p.p].name }));
    if (changes.posts[p.id]) link.append(el('span', { className: 'tag', textContent: 'Edited' }));
    if (p.id === post.id) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
  }
  function drawCard(id) { const link = weeks.querySelector(`[data-id="${id}"] .card`); if (link) fill(link, posts.find(p => p.id === id)); }
  function drawWeeks() {
    const lists = weekLists(), byId = new Map(posts.map(p => [p.id, p]));
    weeks.replaceChildren(...lists.flatMap((ids, w) => {
      const head = el('div', { className: 'wk' }, el('h2', { textContent: `Week ${w + 1}` }), el('span', { className: 'mu', textContent: ids.length === 1 ? '1 post' : `${ids.length} posts` }));
      if (!ids.length) head.append(button('Remove this week', () => { change(() => { const l = weekLists(); l.splice(w, 1); changes.weeks = l; }); refresh(); drawWeeks(); }));
      const grid = el('div', { className: 'grid ed-grid' }, ...ids.map(id => slot(byId.get(id)))); grid.dataset.week = w; return [head, grid];
    }), el('div', { className: 'row' }, button('Add a week', () => { change(() => { changes.weeks = [...weekLists(), []]; }); refresh(); drawWeeks(); })));
  }
  let dropped = false;
  function carry(e, node) {
    const id = e.pointerId, x0 = e.clientX, y0 = e.clientY, r = node.getBoundingClientRect(); let ghost, mark, to = null, x = x0, y = y0, timer;
    const aim = () => {
      const grid = [...weeks.querySelectorAll('.ed-grid')].find(g => { const b = g.getBoundingClientRect(); return y >= b.top - 40 && y <= b.bottom + 20; }); if (!grid) { to = null; mark.hidden = true; return; }
      const slots = [...grid.children]; let i = slots.findIndex(s => { const b = s.getBoundingClientRect(); return y < b.bottom && (x < b.left + b.width / 2 || y < b.top); }); if (i < 0) i = slots.length;
      to = [+grid.dataset.week, i]; const near = slots[i] || slots[slots.length - 1], b = (near || grid).getBoundingClientRect(), after = near && !slots[i];
      mark.hidden = false; Object.assign(mark.style, { left: (after ? b.right + 5 : b.left - 9) + scrollX + 'px', top: b.top + scrollY + 'px', height: b.height + 'px' });
    };
    const move = ev => {
      if (ev.pointerId !== id) return; x = ev.clientX; y = ev.clientY;
      if (!ghost) {
        if (Math.hypot(x - x0, y - y0) < 6) return;
        const c = node.querySelector('canvas'); ghost = thumb(posts.find(p => p.id === node.dataset.id), 0, 300); ghost.className = 'ghost'; ghost.style.width = c.getBoundingClientRect().width * .7 + 'px'; mark = el('div', { className: 'drop' }); document.body.append(ghost, mark);
        node.classList.add('moving'); document.body.classList.add('dragging'); getSelection().removeAllRanges();
        timer = setInterval(() => { const v = y < 90 ? y - 90 : y > innerHeight - 90 ? y - innerHeight + 90 : 0; if (v) { scrollBy(0, v / 3); aim(); } }, 16);
      }
      ev.preventDefault(); ghost.style.left = x - (x0 - r.left) * .7 + 'px'; ghost.style.top = y - 30 + 'px'; aim();
    };
    const end = ev => {
      if (ev.type === 'keydown' ? ev.key !== 'Escape' : ev.pointerId !== id) return;
      for (const [t, f] of [['pointermove', move], ['pointerup', end], ['pointercancel', end], ['keydown', end]]) removeEventListener(t, f);
      clearInterval(timer); if (!ghost) return;
      ghost.remove(); mark.remove(); node.classList.remove('moving'); document.body.classList.remove('dragging'); dropped = true; setTimeout(() => { dropped = false; });
      if (ev.type === 'pointerup' && to && moveTo(node.dataset.id, ...to)) tell(`Moved to week ${to[0] + 1}.`);
    };
    addEventListener('pointermove', move, { passive: false }); addEventListener('pointerup', end); addEventListener('pointercancel', end); addEventListener('keydown', end);
  }

  // ---- Putting it together ----
  function describe() {
    const n = Object.keys(changes.posts).length, old = Object.keys(changes.posts).filter(id => changes.posts[id].from !== stamp(base(id)));
    const what = [n && `${n} ${n === 1 ? 'post' : 'posts'} edited`, changes.weeks && 'weeks rearranged'].filter(Boolean).join(', ');
    summary.textContent = `${warned ? warned + ' ' : ''}${what ? `${what}. Saved in this browser only. The public page has not changed.` : 'No changes yet. Edits are saved in this browser only, and the public page stays the same.'}${old.length ? ` Published again since you edited: ${old.map(id => base(id).title).join(', ')}. Check those before you use them.` : ''}`;
  }
  function refresh(withPanel = true) {
    posts = applyChanges(POSTS, changes); post = posts.find(p => p.id === post.id); slide = Math.min(slide, post.slides.length - 1);
    draw(); if (picked && !found(picked)) picked = null; placeBox();
    if (withPanel) { drawPanel(); drawDetails(); }
    drawParts(); drawFiles(); describe();
    const n = post.slides.length; count.textContent = `Slide ${slide + 1} of ${n}`; prev.disabled = !slide; next.disabled = slide === n - 1; removeSlide.disabled = n < 2; resetB.disabled = !changes.posts[post.id]; undoB.disabled = !undo.length; redoB.disabled = !redo.length;
    loadPics(post).then(() => { if (!live) draw(); });
  }
  function go(i) { slide = Math.max(0, Math.min(post.slides.length - 1, i)); picked = null; refresh(); }
  function open(id) {
    const old = post && post.id; post = posts.find(p => p.id === id) || posts[0]; slide = 0; picked = null; history.replaceState(null, '', '#' + post.id); refresh(); if (old) drawCard(old); drawCard(post.id); tell('');
  }
  document.title = 'Edit TailorTrade posts';
  addEventListener('hashchange', () => open(location.hash.slice(1)));
  addEventListener('storage', e => { if (e.key === STORE) tell('These posts were changed in another tab. Reload this page before you keep editing.'); });
  posts = applyChanges(POSTS, changes);
  Promise.all(posts.map(loadPics)).then(() => { open(location.hash.slice(1)); drawWeeks(); });
}

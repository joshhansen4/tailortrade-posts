// The static page. It draws every post in the browser with the same code the planner uses.
{
const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
$('lm').setAttribute('d', MARK_D); $('lw').setAttribute('d', WORD_D); $('foot').textContent = DISCLAIMER;
const big = document.createElement('canvas'); let cur, plat = 'ig';
function thumb(p, i, w) {
  drawSlide(big, p, i); const c = el('canvas', { width: w, height: Math.round(w * big.height / big.width) }), g = c.getContext('2d');
  g.imageSmoothingQuality = 'high'; g.drawImage(big, 0, 0, c.width, c.height); return c;
}
const slideNow = () => { const s = $('strip'); return Math.min(cur.slides.length - 1, Math.round(s.scrollLeft / (s.firstChild.offsetWidth + 10))); };
const move = n => { const s = $('strip'); s.scrollBy({ left: n * (s.firstChild.offsetWidth + 10), behavior: 'smooth' }); };
function caps() {
  $('tabs').replaceChildren(...Object.keys(PLATFORMS).map(k => { const b = el('button', { textContent: PLATFORMS[k].name, onclick() { plat = k; caps(); } }); b.setAttribute('aria-pressed', k === plat); return b; }));
  $('cap').textContent = caption(cur, plat); $('said').textContent = '';
}
function watch(on) { $('vid').hidden = !on; $('strip').hidden = on; $('prev').hidden = $('next').hidden = on || cur.slides.length < 2; $('play').textContent = on ? 'Back to the slides' : 'Watch the video'; if (on) { $('vid').src = `videos/${cur.id}.mp4`; $('vid').play().catch(() => {}); } else $('vid').pause(); }
function show(p) {
  cur = p; $('title').textContent = p.title; $('kind').textContent = p.pin ? 'Pinned' : `Week ${p.w} · ${PILLARS[p.p].name}`;
  $('strip').replaceChildren(...p.slides.map((s, i) => { const c = thumb(p, i, 860); c.setAttribute('role', 'img'); c.setAttribute('aria-label', `Slide ${i + 1}: ${[s.lab, s.num, s.q, s.by, s.h, s.b].filter(Boolean).join('. ')}`); return c; }));
  $('strip').scrollLeft = 0; watch(false); $('play').hidden = $('mp4').hidden = p.f === 'card'; $('mp4').href = `videos/${p.id}.mp4`; caps();
  $('src').replaceChildren(); (p.urls || []).forEach((k, i) => $('src').append(i ? ', ' : 'Sources: ', el('a', { href: URLS[k], target: '_blank', rel: 'noopener', textContent: new URL(URLS[k]).hostname.replace('www.', '') })));
  document.querySelectorAll('.card').forEach(c => c.hash === '#' + p.id ? c.setAttribute('aria-current', 'true') : c.removeAttribute('aria-current'));
}
$('prev').onclick = () => move(-1); $('next').onclick = () => move(1); $('play').onclick = () => watch($('vid').hidden);
$('strip').onkeydown = e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); move(e.key === 'ArrowRight' ? 1 : -1); } };
$('save').onclick = () => { const i = slideNow(); drawSlide(big, cur, i); big.toBlob(b => { const u = URL.createObjectURL(b); el('a', { href: u, download: `${cur.id}-${i + 1}.png` }).click(); setTimeout(() => URL.revokeObjectURL(u), 5000); }); };
$('copy').onclick = async () => { try { await navigator.clipboard.writeText(caption(cur, plat)); $('said').textContent = 'Copied'; } catch (e) { $('said').textContent = 'Select the text and copy it by hand.'; } };
function route(scroll) { show(POSTS.find(p => '#' + p.id === location.hash) || POSTS[0]); if (scroll) scrollTo(0, 0); }
Promise.all([300, 400, 500].map(w => document.fonts.load(w + ' 40px Jost'))).catch(() => {}).then(async () => {
  // Adding ?edit to the address opens the post editor. Its files are not loaded otherwise.
  if (new URLSearchParams(location.search).has('edit')) {
    document.head.append(el('link', { rel: 'stylesheet', href: 'edit.css' }));
    for (const src of ['changes.js', 'edit.js']) await new Promise((done, fail) => document.body.append(el('script', { src, onload: done, onerror: fail })));
    return startEditor({ $, el, thumb });
  }
  await Promise.all(POSTS.map(loadPics));
  for (let w = 1; w <= Math.max(...POSTS.map(p => p.w)); w++) if (POSTS.some(p => p.w === w)) $('weeks').append(el('h2', { textContent: `Week ${w}` }), el('div', { className: 'grid' }, ...POSTS.filter(p => p.w === w).map(p => el('a', { className: 'card', href: '#' + p.id }, thumb(p, 0, 440), el('b', { textContent: p.title }), el('span', { textContent: (p.pin ? 'Pinned. ' : '') + PILLARS[p.p].name })))));
  route(); addEventListener('hashchange', () => route(true));
});
}

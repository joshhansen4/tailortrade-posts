// Opens the page in a real browser and tries every post. Run: npm run check:browser
const { chromium } = require('playwright');
const fs = require('fs'), http = require('http'), path = require('path');
const ROOT = path.join(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.ttf': 'font/ttf' };

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost').pathname;
  const file = path.join(ROOT, url === '/' ? 'index.html' : url);
  if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.setHeader('content-type', TYPES[path.extname(file)] || 'application/octet-stream');
  res.end(fs.readFileSync(file));
});

(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const home = `http://127.0.0.1:${server.address().port}/`, problems = [];
  const browser = await chromium.launch();
  let count = 0;
  try {
    const page = await browser.newPage();
    page.on('pageerror', e => problems.push(`Page error: ${e.message}`));
    page.on('response', r => { if (r.status() >= 400) problems.push(`Missing file: ${new URL(r.url()).pathname}`); });
    await page.goto(home);
    await page.waitForSelector('.card', { timeout: 15000 });
    const posts = await page.evaluate(() => POSTS.map(p => ({ id: p.id, title: p.title, card: p.f === 'card', slides: p.slides.length })));
    count = posts.length;
    const cards = await page.locator('.card').count();
    if (cards !== count) problems.push(`The page shows ${cards} posts instead of ${count}`);

    for (const post of posts) {
      await page.evaluate(id => { location.hash = id; }, post.id);
      const shown = await page.waitForFunction(title => document.getElementById('title').textContent === title, post.title, { timeout: 3000 }).then(() => true, () => false);
      if (!shown) { problems.push(`${post.id}: does not open`); continue; }
      const now = await page.evaluate(id => {
        const canvas = document.createElement('canvas'), post = POSTS.find(p => p.id === id);
        let error = ''; try { post.slides.forEach((_, i) => drawSlide(canvas, post, i, { tall: 1 })); } catch (e) { error = e.message; }
        return { error, slides: document.querySelectorAll('#strip canvas').length, caption: document.getElementById('cap').textContent.length, video: !document.getElementById('play').hidden };
      }, post.id);
      if (now.error) problems.push(`${post.id}: a slide does not draw (${now.error})`);
      if (now.slides !== post.slides) problems.push(`${post.id}: shows ${now.slides} of ${post.slides} slides`);
      if (now.caption < 20) problems.push(`${post.id}: the caption is empty`);
      if (now.video === post.card) problems.push(`${post.id}: the video button is wrong`);
    }

    // Real clicks on the main buttons.
    const withVideo = posts.find(p => !p.card);
    await page.goto(`${home}#${withVideo.id}`); await page.reload(); await page.waitForSelector('.card');
    await page.locator('#tabs button', { hasText: 'LinkedIn' }).click();
    if (await page.locator('#tabs [aria-pressed=true]').textContent() !== 'LinkedIn') problems.push('The LinkedIn caption button does not work');
    await page.locator('#play').click();
    if (!(await page.locator('#vid').isVisible())) problems.push('The video player does not open');
  } catch (e) { problems.push(e.message.split('\n')[0]); } finally { await browser.close(); server.closeAllConnections(); server.close(); }
  if (problems.length) { console.error([...new Set(problems)].join('\n')); process.exitCode = 1; } else console.log(`Opened ${count} posts in a browser, no problems.`);
})().catch(e => { console.error(e.message); process.exit(1); });

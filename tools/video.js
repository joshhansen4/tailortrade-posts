// Rebuilds the video for one post, or for every post that has one.
// Run: npm run video limit-order   or   npm run video
// Needs ffmpeg. The music comes from the longest video already in videos/.
const { chromium } = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path');
const { spawn, execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), VIDEOS = path.join(ROOT, 'videos'), FPS = 30;
const only = process.argv[2];

const seconds = file => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]));

(async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tailortrade-'));
  const longest = fs.readdirSync(VIDEOS).filter(f => f.endsWith('.mp4')).map(f => path.join(VIDEOS, f)).sort((a, b) => seconds(b) - seconds(a))[0];
  const music = path.join(tmp, 'music.m4a');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', longest, '-vn', '-c:a', 'copy', music]);

  const browser = await chromium.launch(), page = await browser.newPage();
  const font = fs.readFileSync(path.join(ROOT, 'Jost.ttf')).toString('base64');
  await page.setContent(`<style>@font-face{font-family:Jost;font-weight:100 900;src:url(data:font/ttf;base64,${font})}</style><canvas id="c"></canvas>`);
  for (const f of ['logo.js', 'render.js', 'posts.js']) await page.addScriptTag({ content: fs.readFileSync(path.join(ROOT, f), 'utf8') });
  await page.evaluate(() => Promise.all([300, 400, 500].map(w => document.fonts.load(w + ' 40px Jost'))));

  // This page has no address of its own, so hand it any pictures as data.
  const pictures = await page.evaluate(() => POSTS.flatMap(p => p.slides.flatMap(s => s.add || [])).filter(a => a.t === 'img' && a.src.startsWith('images/')).map(a => a.src));
  const data = Object.fromEntries(pictures.map(f => [f, `data:image/${path.extname(f).slice(1).replace('jpg', 'jpeg')};base64,${fs.readFileSync(path.join(ROOT, f)).toString('base64')}`]));
  await page.evaluate(data => { for (const a of POSTS.flatMap(p => p.slides.flatMap(s => s.add || []))) if (data[a.src]) a.src = data[a.src]; return Promise.all(POSTS.map(loadPics)); }, data);
  const all = await page.evaluate(() => POSTS.map((p, i) => ({ i, id: p.id, card: p.f === 'card', times: p.slides.map((s, j) => slideSeconds(p, j)) })));
  const todo = all.filter(p => !p.card && (!only || p.id === only));
  if (!todo.length) { console.error(`No post with a video is called "${only}".`); process.exitCode = 1; }

  for (const post of todo) {
    const total = post.times.reduce((a, b) => a + b, 0), out = path.join(tmp, post.id + '.mp4');
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', FPS, '-i', '-', '-stream_loop', '-1', '-i', music,
      '-t', total, '-af', `afade=t=in:d=1,afade=t=out:st=${total - 2}:d=2`, '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '19', '-pix_fmt', 'yuv420p',
      '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const closed = new Promise(done => ff.on('close', done));
    for (const [slide, dur] of post.times.entries()) {
      let last;
      for (let k = 0; k < Math.round(dur * FPS); k++) {
        const t = k / FPS;
        // Nothing moves once a slide has settled, so reuse the last frame until it fades out.
        if (!(last && t > 4.2 && t < dur - .35)) {
          const url = await page.evaluate(([i, s, t, dur]) => { drawSlide(c, POSTS[i], s, { tall: 1, t, dur }); return c.toDataURL('image/jpeg', .93); }, [post.i, slide, t, dur]);
          last = Buffer.from(url.split(',')[1], 'base64');
        }
        if (!ff.stdin.write(last)) await new Promise(r => ff.stdin.once('drain', r));
      }
    }
    ff.stdin.end();
    if (await closed) throw new Error(`ffmpeg could not build ${post.id}`);
    fs.copyFileSync(out, path.join(VIDEOS, post.id + '.mp4'));
    console.log(`${post.id}: ${total.toFixed(1)} seconds`);
  }
  await browser.close();
  fs.rmSync(tmp, { recursive: true });
})();

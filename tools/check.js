// Checks posts.js before a change goes live. Run: npm run check
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const box = vm.createContext({ Path2D: class {} });
const code = ['logo.js', 'render.js', 'posts.js'].map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n');
vm.runInContext(code + '\n;this.out = { POSTS, URLS, PLATFORMS, PILLARS, caption };', box);
const { POSTS, URLS, PLATFORMS, PILLARS, caption } = box.out;

const problems = [], seen = new Set();
for (const p of POSTS) {
  const bad = text => problems.push(`${p.id || p.title}: ${text}`);
  if (!/^[a-z0-9-]+$/.test(p.id || '')) bad('the id needs to be lowercase letters, numbers and dashes');
  if (seen.has(p.id)) bad('this id is used twice');
  seen.add(p.id);
  if (!p.title) bad('no title');
  if (!PILLARS[p.p]) bad(`unknown kind "${p.p}"`);
  if (!(p.w >= 1)) bad('no week number');
  if (!p.slides || !p.slides.length) bad('no slides');
  for (const key of p.urls || []) if (!URLS[key]) bad(`source "${key}" is not in URLS`);
  for (const [key, platform] of Object.entries(PLATFORMS)) {
    if (!p[key]) bad(`no caption for ${platform.name}`);
    else if (caption(p, key).length > platform.max) bad(`the ${platform.name} caption is over ${platform.max} characters`);
  }
  if (p.f !== 'card' && !fs.existsSync(path.join(ROOT, 'videos', p.id + '.mp4'))) bad(`no video. Run: npm run video ${p.id}`);
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`${POSTS.length} posts checked, no problems.`);

// Puts a changes file from the post editor into posts.js. Run: npm run apply tailortrade-changes.json
// Pictures are saved in images/. Check the result, then open a pull request.
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..'), file = process.argv[2];
if (!file) { console.error('Name the changes file: npm run apply tailortrade-changes.json'); process.exit(1); }

const box = vm.createContext({ Path2D: class {} });
const code = ['logo.js', 'render.js', 'posts.js', 'changes.js'].map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n');
vm.runInContext(code + '\n;this.out = { POSTS, cleanChanges, applyChanges, cleanPost, stamp, sameText };', box);
const { POSTS, cleanChanges, applyChanges, cleanPost, stamp, sameText } = box.out;
const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
if (raw.v !== 1) { console.error('That is not a changes file from the post editor.'); process.exit(1); }
const changes = cleanChanges(raw, POSTS), edited = Object.keys(changes.posts);
if (!edited.length && !changes.weeks) { console.log('Nothing to change. posts.js already matches this file.'); process.exit(0); }

const old = edited.filter(id => changes.posts[id].from !== stamp(POSTS.find(p => p.id === id)));
if (old.length && !process.argv.includes('--anyway')) {
  console.error(`These posts were published again after they were edited, so the file could undo newer work: ${old.join(', ')}\nCompare them first, then add --anyway if the file is right.`); process.exit(1);
}
const posts = applyChanges(POSTS, changes);
for (const p of posts) for (const a of p.slides.flatMap(s => s.add || [])) {
  const m = a.t === 'img' && a.src.match(/^data:image\/(png|jpeg|webp);base64,(.+)$/); if (!m) continue;
  const data = Buffer.from(m[2], 'base64'), name = `${p.id}-${crypto.createHash('sha1').update(data).digest('hex').slice(0, 8)}.${m[1].replace('jpeg', 'jpg')}`;
  fs.mkdirSync(path.join(ROOT, 'images'), { recursive: true }); fs.writeFileSync(path.join(ROOT, 'images', name), data); a.src = 'images/' + name;
}
const target = path.join(ROOT, 'posts.js'), text = fs.readFileSync(target, 'utf8'), start = text.indexOf('const POSTS = ['), end = text.indexOf('\n];\n', start);
if (start < 0 || end < 0) { console.error('Could not find the list of posts in posts.js.'); process.exit(1); }
fs.writeFileSync(target, `${text.slice(0, start)}const POSTS = ${JSON.stringify(posts, null, 1)};\n${text.slice(end + 4)}`);

console.log(`Updated ${edited.length} posts${changes.weeks ? ' and the order of the weeks' : ''} in posts.js.`);
const videos = edited.filter(id => { const a = cleanPost(POSTS.find(p => p.id === id)), b = cleanPost(posts.find(p => p.id === id)); return posts.find(p => p.id === id).f !== 'card' && !sameText([a.slides, a.theme], [b.slides, b.theme]); });
if (videos.length) console.log(`Rebuild these videos:\n${videos.map(id => '  npm run video ' + id).join('\n')}`);

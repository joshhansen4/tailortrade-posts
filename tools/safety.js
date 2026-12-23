// Looks for risky wording, missing disclaimers and private files. Run: npm run check:safety
const fs = require('fs'), path = require('path'), vm = require('vm');
const { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const problems = [];

// 1. Private files and passwords. Covers files git tracks and new ones it does not ignore.
const files = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], { cwd: ROOT, encoding: 'utf8' })
  .split('\0').filter(f => f && fs.existsSync(path.join(ROOT, f)));
const SECRET = /-----BEGIN [A-Z ]*PRIVATE KEY-----|\bsk-[A-Za-z0-9_-]{20,}|\bgh[pousr]_[A-Za-z0-9]{36}|\bgithub_pat_\w{20,}|\bAKIA[A-Z0-9]{16}\b/;
for (const f of files) {
  const name = path.basename(f);
  if (/^\.env(\.|$)/.test(name)) problems.push(`${f}: .env files hold passwords and must not be public`);
  if (/\.(pdf|docx?|pptx?|xlsx?|csv|zip|key|pem)$/i.test(name)) problems.push(`${f}: documents don't belong in this public repo. Ask the owner first`);
  if (/\.(js|json|html|md|txt|ya?ml|svg|css)$/.test(name) && SECRET.test(read(f))) problems.push(`${f}: contains something that looks like a password or API key`);
}

// 2. Wording in every slide and caption.
const WORDING = [
  [/\b(guarantee[ds]?|risk[- ]free|can(?:no|')t lose|no risk|safe returns?|sure thing)\b/i, 'sounds like a guarantee'],
  [/\b(beat|outperform\w*|crush)\b[^.]{0,20}\b(market|s&p|index)/i, 'claims to beat the market'],
  [/\b(higher|better|bigger|steady|consistent|passive|extra) (returns?|profits?|gains?|income)\b/i, 'hints at a return'],
  [/\b(designed|built) (to|for) (profit|higher|make money)/i, 'hints at a return'],
  [/\b(you should|you need to|you must|we recommend|i recommend) (buy|sell|invest|hold|move|put)\b/i, 'reads as personal advice'],
  [/\b(buy now|sell now|act now|last chance|don['’]t miss|hurry|limited time)\b/i, 'is pressure language'],
  [/\b(will|going to) (rise|fall|crash|rally|soar|double|recover)\b/i, 'predicts the market'],
  [/\b(backtest\w*|simulated|hypothetical) (results?|returns?|performance)\b/i, 'uses simulated results'],
  [/(secret|insane|explode|skyrocket|game.?changer|financial freedom|get rich)/i, 'is hype'],
  [/!/, 'is an exclamation mark'], [/\p{Extended_Pictographic}/u, 'is an emoji'],
];
let count = 0;
try {
  const page = vm.createContext({ Path2D: class {} });
  for (const f of ['logo.js', 'render.js', 'posts.js']) vm.runInContext(read(f), page, { filename: f });
  const { posts, short, long } = vm.runInContext('({ posts: POSTS, short: SHORT, long: DISCLAIMER })', page);
  count = posts.length;
  for (const text of [short, long]) if (!/not a registered investment adviser/.test(text) || !/risk/.test(text)) problems.push('A disclaimer was changed or removed');
  const strings = v => typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(strings) : [];
  for (const p of posts) {
    for (const text of strings([p.title, p.slides, p.ig, p.li, p.x, p.tt]))
      for (const [pattern, why] of WORDING) { const found = text.match(pattern); if (found) problems.push(`${p.id}: “${found[0]}” ${why}`); }
    p.slides.forEach((s, i) => { if (/\d/.test(s.num || '') && !s.src) problems.push(`${p.id}: slide ${i + 1} has a number but no source`); });
  }
} catch (e) { problems.push(`The posts did not load: ${e.message}`); }

if (problems.length) { console.error([...new Set(problems)].join('\n')); process.exit(1); }
console.log(`${count} posts and ${files.length} files checked, nothing risky found.`);

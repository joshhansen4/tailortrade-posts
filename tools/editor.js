// Opens the post editor in a real browser and tries the main actions. Run: npm run check:editor
const { chromium } = require('playwright');
const fs = require('fs'), http = require('http'), os = require('os'), path = require('path');
const ROOT = path.join(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.ttf': 'font/ttf' };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost').pathname, file = path.join(ROOT, url === '/' ? 'index.html' : url);
  if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.setHeader('content-type', TYPES[path.extname(file)] || 'application/octet-stream'); res.end(fs.readFileSync(file));
});
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAYAAABytg0kAAAAFElEQVR4nGP8z8Dwn4GBgYGJAQoAHxcCAk+Uzr4AAAAASUVORK5CYII=', 'base64');

(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const home = `http://127.0.0.1:${server.address().port}/`, problems = [];
  const ok = (test, text) => { if (!test) problems.push(text); };
  const browser = await chromium.launch();
  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 1000 }, acceptDownloads: true }), page = await context.newPage();
    page.on('pageerror', e => problems.push(`Page error: ${e.message}`));
    page.on('response', r => { if (r.status() >= 400) problems.push(`Missing file: ${new URL(r.url()).pathname}`); });
    const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem('tailortrade-changes') || '{"posts":{}}'));
    const pixels = () => page.evaluate(() => document.querySelector('.stage canvas').toDataURL());
    // Clicks a part of the slide by its name in the list of parts, and returns where it is on screen.
    const pick = async name => { await page.locator('.chips button', { hasText: name }).first().click(); await page.locator('.stage').scrollIntoViewIfNeeded(); return page.locator('.pick').boundingBox(); };
    const drag = async (a, b) => { await page.mouse.move(...a); await page.mouse.down(); await page.mouse.move((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, { steps: 4 }); await page.mouse.move(...b, { steps: 4 }); await page.mouse.up(); };

    await page.goto(`${home}?edit#average-drop`); await page.waitForSelector('.slot');
    const first = await pixels();

    // Words
    await pick('Text'); await page.locator('fieldset textarea').first().fill('Edited words');
    ok((await saved()).posts['average-drop']?.slides[0].b === 'Edited words', 'Changing words does not save');
    ok(await pixels() !== first, 'Changing words does not redraw the slide');
    // Move, with everything else staying where it was
    let box = await pick('Big number'); await drag([box.x + 60, box.y + 40], [box.x + 60, box.y + 160]);
    let s = (await saved()).posts['average-drop'].slides[0];
    ok(s.free && s.pos.num.y > 200 && s.pos.b && s.pos.lab, 'Dragging a part does not move it');
    const labBefore = JSON.stringify(s.pos.lab);
    // Resize
    const size = s.pos.num.k; box = await page.locator('.pick').boundingBox(); await drag([box.x + box.width, box.y + box.height], [box.x + box.width * .7, box.y + box.height * .7]);
    s = (await saved()).posts['average-drop'].slides[0]; ok(s.pos.num.k < size, 'Resizing a part does not work'); ok(JSON.stringify(s.pos.lab) === labBefore, 'Resizing one part moved another');
    // Delete with the keyboard, then the logo with the button
    await pick('Small heading'); await page.locator('.stage').focus(); await page.keyboard.press('Delete'); ok(!(await saved()).posts['average-drop'].slides[0].lab, 'The Delete key does not delete');
    await pick('Logo'); await page.getByRole('button', { name: 'Delete', exact: true }).click(); ok((await saved()).posts['average-drop'].slides[0].hide?.includes('logo'), 'The logo cannot be deleted');
    await page.getByRole('button', { name: 'Undo', exact: true }).click(); ok(!(await saved()).posts['average-drop'].slides[0].hide, 'Undo does not work');
    // Add
    for (const name of ['Add text', 'Add logo', 'Add name', 'Add line', 'Add box', 'Add circle']) await page.getByRole('button', { name, exact: true }).click();
    await page.locator('input[accept^="image/png"]').setInputFiles({ name: 'p.png', mimeType: 'image/png', buffer: PNG });
    await page.waitForFunction(() => /"img"/.test(localStorage.getItem('tailortrade-changes')), null, { timeout: 5000 }).catch(() => problems.push('Adding a picture does not work'));
    ok((await saved()).posts['average-drop'].slides[0].add?.length === 7, 'Adding parts does not work');
    // Saving an image
    const [png] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Save this slide' }).click()]); ok(png.suggestedFilename() === 'average-drop-1.png', 'Saving a slide does not work');

    // Weeks: drag the first post of week 1 into week 2, then move it on with the keyboard
    await page.evaluate(() => scrollBy(0, document.querySelector('[data-week="0"]').getBoundingClientRect().top - 200));
    const from = await page.locator('[data-week="0"] .slot').nth(1).boundingBox(), to = await page.locator('[data-week="1"] .slot').nth(1).boundingBox(), moved = await page.locator('[data-week="0"] .slot').nth(1).getAttribute('data-id');
    await drag([from.x + 60, from.y + 120], [to.x + 20, to.y + 60]);
    let w = (await saved()).weeks; ok(w && w[1][1] === moved && !w[0].includes(moved), 'Dragging a post to another week does not work');
    await page.locator(`[data-id="${moved}"] .grip`).focus(); await page.keyboard.press('ArrowDown'); w = (await saved()).weeks; ok(w && w[2].includes(moved), 'Moving a post with the keyboard does not work');
    ok(w && new Set(w.flat()).size === w.flat().length && w.flat().length === await page.evaluate(() => POSTS.length), 'Moving posts lost or repeated one');

    // Kept after a reload, in the changes file, and never on the page visitors see
    const before = JSON.stringify(await saved()); await page.reload(); await page.waitForSelector('.slot');
    ok(JSON.stringify(await saved()) === before && await page.locator('.slot .tag').count() === 1, 'Edits are lost after a reload');
    const [file] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Save changes file' }).click()]);
    const kept = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'tailortrade-')), 'changes.json'); await file.saveAs(kept);
    await page.getByRole('button', { name: 'Discard all changes' }).click(); ok(!Object.keys((await saved()).posts).length, 'Discarding changes does not work');
    await page.locator('input[accept^=".json"]').setInputFiles(kept); await page.waitForTimeout(300); ok(JSON.stringify(await saved()) === before, 'Opening a changes file does not bring the edits back');
    await page.goto(home + '#average-drop'); await page.reload(); await page.waitForSelector('.card');
    ok(await page.evaluate(() => POSTS.find(p => p.id === 'average-drop').slides[0].b !== 'Edited words' && !document.querySelector('.ed') && typeof startEditor === 'undefined'), 'Edits or the editor show on the public page');
    if (process.argv[2]) fs.copyFileSync(kept, process.argv[2]);
    await page.close();

    // Phone: a tap picks, and nothing is wider than the screen
    const phone = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }), small = await phone.newPage(); small.on('pageerror', e => problems.push(`Phone page error: ${e.message}`));
    await small.goto(`${home}?edit#limits-2027`); await small.waitForSelector('.slot'); await small.locator('.stage canvas').tap({ position: { x: 100, y: 60 } });
    ok(await small.locator('.pick').isVisible(), 'Tapping a part on a phone does not pick it'); ok(await small.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'The editor is wider than a phone screen');
  } catch (e) { problems.push(e.message.split('\n').slice(0, 3).join(' ')); } finally { await browser.close(); server.closeAllConnections(); server.close(); }
  if (problems.length) { console.error([...new Set(problems)].join('\n')); process.exitCode = 1; } else console.log('The post editor works.');
})();

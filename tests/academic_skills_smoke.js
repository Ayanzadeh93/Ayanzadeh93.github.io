/**
 * Browser smoke test for the academic-skills finder and its place in the
 * encyclopedia. Optional, local check, like tests/smoke.js:
 *
 *   python3 -m http.server 8765 &
 *   node tests/academic_skills_smoke.js        # needs Playwright (npm i -g playwright)
 *
 * PLAYWRIGHT=/path/to/playwright-core and CHANNEL=chrome use what is installed.
 */
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');

const BASE = process.env.BASE_URL || 'http://127.0.0.1:8765';
const HOME = '/claude-code-encyclopedia/academic-skills/';
let failures = 0, checks = 0;
const ok = (condition, message) => { checks += 1; if (!condition) { failures += 1; console.log(`  FAIL ${message}`); } };
const same = (got, want, message) => ok(JSON.stringify(got) === JSON.stringify(want), `${message}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);

let browser = null;
async function open(route, options = {}, prepare) {
    const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 }, ...options });
    await ctx.route((url) => !url.href.startsWith(BASE), (r) => r.abort());
    const page = await ctx.newPage();
    page.errors = [];
    page.on('pageerror', (e) => page.errors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error' && !/net::ERR_|Failed to load resource/.test(m.text())) page.errors.push(m.text()); });
    if (prepare) await prepare(page, ctx);
    await page.goto(BASE + route, { waitUntil: 'load' });
    page.ready = () => page.waitForFunction(() => /venue|No matches/.test(document.querySelector('#results-h')?.textContent || ''));
    page.text = (sel) => page.$eval(sel, (n) => n.textContent);
    page.focusId = () => page.evaluate(() => { const a = document.activeElement; return a.dataset.skill || a.id || a.tagName; });
    page.search = () => page.evaluate(() => location.search);
    return page;
}
const done = async (page, label) => { same(page.errors, [], `${label}: page errors`); await page.context().close(); };

const tests = {
    async 'reader: files, peers, pack, close, focus and address'() {
        const page = await open(HOME + '?q=cvpr'); await page.ready();
        await page.focus('a[data-skill="cvpr-poster"]'); await page.keyboard.press('Enter');
        await page.waitForSelector('.rdbody .install');
        for (const [tab, mark] of [['README', 'cp -R'], ['Sources', 'http'], ['SKILL.md', 'Install cvpr-poster']]) {
            await page.click(`.rdtabs button:text-is("${tab}")`);
            await page.waitForFunction((m) => document.querySelector('.rdbody').textContent.includes(m), mark, { timeout: 4000 }).catch(() => ok(false, `tab ${tab} loads`));
            ok(await page.$eval('.rdtabs [aria-pressed="true"]', (n) => n.textContent) === tab, `tab ${tab} is pressed`);
        }
        await page.click('.near .chip >> nth=0');
        await page.waitForFunction(() => !/cvpr-poster/.test(document.querySelector('#rd-title').textContent));
        await page.click('.near .btn >> nth=0');
        await page.waitForSelector('.rdbody .install');
        await page.click('.rdbody .copycode >> nth=0');
        ok(await page.$eval('#reader', (r) => !!r.querySelector('#toast')), 'the message is shown inside the reader');
        await page.keyboard.press('Escape');
        await page.waitForFunction(() => location.search === '?q=cvpr');
        same(await page.focusId(), 'cvpr-poster', 'focus returns to the link');
        same(await page.title(), 'Academic Skills by Venue and Rank | Claude Code Encyclopedia', 'title is restored');
        await page.click('button:text("Install 14 skills")');
        await page.waitForSelector('#reader .srow');
        await page.click('#reader .srow a >> nth=2');
        await page.waitForSelector('.rdbody .prose');
        await page.goBack();
        await page.waitForFunction(() => !document.querySelector('#reader').open);
        same(await page.search(), '?q=cvpr', 'Back closes the pack and what was opened from it');
        await page.goForward();
        await page.waitForFunction(() => document.querySelector('#reader').open);
        await page.goBack();
        await done(page, 'reader');
    },
    async 'reader: shared link, reload, history length'() {
        const page = await open('/claude-code-encyclopedia/academic-skills/venues/cvpr/');
        await page.click('a[data-skill="cvpr-poster"]');
        await page.waitForSelector('.rdbody .install');
        const n = await page.evaluate(() => history.length);
        await page.reload(); await page.waitForSelector('.rdbody .install');
        same(await page.evaluate(() => history.length), n, 'a reload adds no history entry');
        await page.keyboard.press('Escape');
        await page.waitForFunction(() => location.search === '');
        ok(!(await page.$eval('#reader', (r) => r.open)), 'Escape closes it');
        await page.goBack(); await page.waitForURL(/venues\/cvpr/);
        await done(page, 'shared link');
    },
    async 'reader: odd links'() {
        for (const [q, title] of [['?skill=cvpr-oral&file=SKILL.md', 'cvpr-oral'], ['?sort=__proto__&skill=cvpr-oral', 'cvpr-oral'], ['?skill=README.md&file=zzz', 'README.md']]) {
            const page = await open(HOME + q); await page.waitForSelector('.rdbody .prose');
            same(await page.text('#rd-title'), title, q);
            if (title === 'cvpr-oral') ok(await page.$('.rdbody .install'), `${q}: install box`);
            await done(page, q);
        }
        const page = await open(HOME + '?skill=nosuch'); await page.ready();
        same(await page.search(), '', 'an unknown skill leaves the address');
        await page.goto(BASE + HOME + '?skill=README.md'); await page.waitForSelector('.prose a[data-skill="skills/cv/cvpr/poster"]');
        await page.click('.prose a[data-skill="skills/cv/cvpr/poster"] >> nth=0'); await page.waitForSelector('.rdbody .install');
        same(await page.text('.rdpath'), 'library/skills/cv/cvpr/poster/SKILL.md', 'a nested folder link');
        await done(page, 'odd links');
    },
    async 'SoCG: the lost domain is gone'() {
        for (const route of ['?skill=socg-submission', '?skill=packs/socg/README.md', 'venues/socg/', '?q=socg']) {
            const page = await open(HOME + route); await page.waitForSelector(route.startsWith('?skill') ? '.rdbody .prose' : 'main');
            await page.waitForTimeout(300);
            same(await page.$$eval('a[href]', (n) => n.map((a) => a.href).filter((x) => /\/\/(www\.)?socg\.org/i.test(x))), [], `${route}: links`);
            if (!route.startsWith('?q')) ok(!(await page.isVisible('.warn')), `${route}: no warning is left`);
            await done(page, route);
        }
    },
    async 'reader: selecting past the edge keeps it open, the backdrop closes it'() {
        const page = await open(HOME + '?skill=cvpr-oral'); await page.waitForSelector('.rdbody .prose p');
        const box = await page.$eval('#reader', (r) => r.getBoundingClientRect().toJSON());
        await page.mouse.move(box.x + 60, 500); await page.mouse.down(); await page.mouse.move(box.x - 60, 500, { steps: 4 }); await page.mouse.up();
        ok(await page.$eval('#reader', (r) => r.open), 'still open after a drag');
        await page.mouse.click(box.x - 60, 500);
        ok(!(await page.$eval('#reader', (r) => r.open)), 'a click outside closes it');
        await done(page, 'drag');
    },
    async 'folders stay open behind the reader'() {
        const page = await open(HOME + '?view=folders&venue=cvpr'); await page.ready();
        ok(await page.isVisible('.tree a.file[data-skill="packs/cvpr/README.md"]'), 'the pack README is listed');
        ok(await page.$$eval('.tree summary', (n) => n.some((s) => s.textContent === 'cvpr-oral/' && s.parentElement.parentElement.open)), 'the pack opens down to its skill folders');
        for (const summary of await page.$$('.tree details:not([open]) > summary')) await summary.click();
        const before = await page.$$eval('.tree details[open]', (n) => n.length);
        await page.click('.tree a.file:text-is("SKILL.md") >> nth=3'); await page.waitForSelector('.rdbody .prose');
        await page.keyboard.press('Escape'); await page.waitForFunction(() => !location.search.includes('skill='));
        same(await page.$$eval('.tree details[open]', (n) => n.length), before, 'open folders');
        await done(page, 'folders');
    },
    async 'tiles: every one can be clicked, dimmed or not'() {
        for (const width of [1920, 1440, 1280, 1200, 1100]) {
            const page = await open(HOME + '?q=cvpr', { viewport: { width, height: 1400 } }); await page.ready();
            const dead = await page.$$eval('#ptwrap .el', (els) => els.filter((e) => {
                e.scrollIntoView({ block: 'center' });
                const r = e.getBoundingClientRect(); const at = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
                return !at || !e.contains(at);
            }).map((e) => e.dataset.v));
            same(dead, [], `${width}px: tiles under something else`);
            const broken = await page.$$eval('#ptwrap .el b', (names) => names.filter((b) => {
                const range = document.createRange(), node = b.firstChild; let bad = false;
                for (const m of node.data.matchAll(/[^\s-]+/g)) { range.setStart(node, m.index); range.setEnd(node, m.index + m[0].length); if (range.getClientRects().length > 1) bad = true; }
                return bad;
            }).map((b) => b.textContent));
            same(broken, [], `${width}px: names broken inside a word`);
            await page.click('.el[data-v="neurips"]');
            await page.waitForFunction(() => location.search === '?venue=neurips');
            same(await page.text('#results-h'), '1 venue, 15 skills', `${width}px: a dimmed tile starts over`);
            await done(page, `tiles ${width}`);
        }
    },
    async 'chips promise what they give'() {
        for (const start of ['', '?q=rebuttal', '?q=cvpr', '?tag=new-a-star', '?core=A&area=hci', '?q=nuerips%20rebuttal']) {
            const page = await open(HOME + start); await page.ready();
            const names = await page.$$eval('#facets [data-fk]', (n) => n.map((x) => x.dataset.fk).filter((k) => k !== 'starred'));
            for (const fk of names) {
                await page.goto(BASE + HOME + start); await page.ready();
                const [facet, value] = fk.split(':');
                const on = new URLSearchParams(start).get(facet);
                if (on) continue;
                const [n, unit] = await page.$eval(`[data-fk="${fk}"]`, (b) => [b.querySelector('.n').textContent, b.querySelector('.sr').textContent.trim()]);
                await page.click(`[data-fk="${fk}"]`);
                const heading = await page.text('#results-h');
                const m = heading.match(/([\d,]+) venues?, ([\d,]+) skills?/) || [0, '0', '0'];
                same((unit.startsWith('venue') ? m[1] : m[2]).replace(',', ''), n, `${start} ${fk}`);
                ok((n === '1') === !/s$/.test(unit), `${fk}: "${n} ${unit}"`);
                if (start !== '' && names.indexOf(fk) > 12) break;
            }
            await done(page, `chips ${start}`);
        }
    },
    async 'stars: two tabs, filter, broken storage'() {
        const page = await open(HOME + '?q=cvpr&view=skills'); await page.ready();
        const other = await page.context().newPage(); await other.goto(BASE + HOME + '?q=cvpr&view=skills');
        await other.waitForSelector('.srow');
        await page.click('.srow .minibtn >> nth=0');
        await other.click('.srow:nth-child(2) .minibtn >> nth=0');
        same((await page.evaluate(() => JSON.parse(localStorage.getItem('cce_ac_stars')))).length, 2, 'both tabs are kept');
        await page.click('[data-fk="starred"]');
        same(await page.text('#results-h'), '1 venue, 2 skills', 'starred filter');
        await page.click('.srow .minibtn >> nth=0');
        same(await page.text('#results-h'), '1 venue, 1 skill', 'removing a star updates the list');
        for (const bad of ['5', 'true', '{"a":1}', '"x"', 'nope', 'null']) {
            await page.evaluate((v) => localStorage.setItem('cce_ac_stars', v), bad);
            await page.goto(BASE + HOME); await page.ready();
        }
        for (const bad of ['"constructor"', '{}', '"__proto__"']) {
            await page.evaluate((v) => localStorage.setItem('cce_ac_agent', v), bad);
            await page.goto(BASE + HOME + '?skill=cvpr-oral'); await page.waitForSelector('.install p');
            ok((await page.text('.install > p')).includes('check with /skills.'), `agent ${bad}`);
        }
        await done(page, 'stars');
    },
    async 'install box: agent, place and system'() {
        for (const width of [1440, 360]) for (const route of [HOME + '?skill=cvpr-oral', HOME + 'venues/cvpr/']) {
            const page = await open(route, { viewport: { width, height: 800 } }); await page.waitForSelector('.install code');
            const code = () => page.text('.install code');
            ok((await code()).includes('root="${HOME:?}/.claude/skills"'), 'Claude Code, all projects');
            await page.click('.install [data-os="win"]'); ok((await code()).includes('$root = "$HOME\\.claude\\skills"'), 'Windows');
            await page.click('.install [data-scope="project"]'); ok((await code()).includes('$root = ".claude\\skills"'), 'Windows, this project');
            await page.click('.install [data-os="mac"]'); await page.click('.install [data-agent="codex"]'); ok((await code()).includes('root=".agents/skills"'), 'Codex');
            await page.click('.install [data-scope="user"]'); await page.click('.install [data-agent="antigravity"]');
            ok((await code()).includes('root="${HOME:?}/.gemini/config/skills"'), 'Antigravity');
            await done(page, `install ${width} ${route}`);
        }
    },
    async 'search: typed early, flushed, corrected, explained'() {
        let page = await open(HOME, {}, (p) => p.route('**/data/index.json', async (r) => { await new Promise((f) => setTimeout(f, 900)); await r.continue(); }));
        await page.fill('#q', 'cvpr rebuttal'); await page.click('#themebtn');
        ok(await page.evaluate(() => !!document.documentElement.dataset.theme), 'the theme switch works while loading');
        await page.ready();
        same([await page.inputValue('#q'), await page.text('#results-h')], ['cvpr rebuttal', '1 venue, 1 skill'], 'typed while loading');
        await page.fill('#q', 'neurips'); await page.evaluate(() => document.querySelector('a[data-skill]').click());
        await page.waitForSelector('.rdbody .install'); await page.keyboard.press('Escape');
        await page.waitForFunction(() => location.search === '?q=neurips');
        same(await page.inputValue('#q'), 'neurips', 'a search still being typed is kept');
        await page.fill('#q', 'nuerips rebuttal'); await page.waitForSelector('#note .chip');
        await page.click('#note .chip');
        same([await page.inputValue('#q'), await page.text('#results-h'), await page.focusId()], ['NeurIPS rebuttal', '1 venue, 1 skill', 'results-h'], 'correction');
        for (const [q, title] of [['core:B', 'No CORE B venue has a pack yet'], ['core:C', 'No pack has that rank'], ['计算机', 'That search could not be read'], ['zzzzqq', 'Nothing matches that']]) {
            await page.fill('#q', q); await page.waitForFunction((t) => document.querySelector('.empty b')?.textContent === t, title, { timeout: 3000 }).catch(() => ok(false, `${q}: ${title}`));
        }
        await page.goto(BASE + HOME + '?q=cvpr&core=A'); await page.waitForSelector('.empty');
        await page.click('.empty .chip >> nth=0');
        same([await page.search(), await page.text('#results-h')], ['?q=cvpr', '1 venue, 17 skills'], 'remove the filters, keep the search');
        await done(page, 'search');
        page = await open(HOME + '?q=cvpr', {}, (p) => p.route('**/data/index.json', (r) => r.abort()));
        await page.waitForSelector('.empty .btn');
        same([await page.inputValue('#q'), await page.$eval('#q', (n) => n.disabled), await page.text('#live')], ['cvpr', true, 'The library could not be loaded'], 'index missing');
        await done(page, 'index missing');
    },
    async 'phone: drawer, folded table, no sideways scroll'() {
        for (const width of [320, 375, 720, 1000]) {
            const page = await open(HOME, { viewport: { width, height: 700 } }); await page.ready();
            await page.focus('#menubtn'); await page.keyboard.press('Enter');
            same(await page.evaluate(() => document.activeElement.dataset.fk), 'core:A*', `${width}px: focus enters the drawer`);
            const hidden = await page.evaluate(() => {
                const legend = document.querySelector('#facets legend').getBoundingClientRect();
                return legend.top < document.querySelector('.bar').getBoundingClientRect().bottom;
            });
            ok(!hidden, `${width}px: the first heading is below the bar`);
            ok(await page.$eval('main', (m) => m.inert), `${width}px: the page behind is inert`);
            await page.keyboard.press('Escape');
            same([await page.focusId(), await page.$eval('main', (m) => m.inert)], ['menubtn', false], `${width}px: Escape closes it`);
            await page.click('#menubtn'); await page.mouse.click(width - 5, 600);
            same(await page.focusId(), 'menubtn', `${width}px: the mask closes it`);
            await page.setViewportSize({ width: 1300, height: 700 });
            await page.close({}); await page.context().close();
        }
        for (const width of [320, 375, 720, 768, 1000, 1181, 1440]) for (const route of [HOME, HOME + '?view=skills', HOME + '?view=folders&venue=chi-access', HOME + '?q=sigg', HOME + 'venues/siggrapha/', HOME + 'venues/icra/', '/claude-code-encyclopedia/']) {
            const page = await open(route, { viewport: { width, height: 800 } });
            await page.waitForTimeout(250);
            const wide = await page.evaluate(() => {
                const limit = document.documentElement.clientWidth + 1, inside = (n) => { for (let p = n.parentElement; p; p = p.parentElement) if (/auto|scroll|hidden|clip/.test(getComputedStyle(p).overflowX) && p !== document.body && p !== document.documentElement) return true; return false; };
                return [...document.querySelectorAll('main *, .scene *, .bar *')].filter((n) => n.getBoundingClientRect().right > limit && n.getBoundingClientRect().width && !inside(n)).slice(0, 3).map((n) => n.tagName + '.' + n.className);
            });
            same(wide, [], `${width}px ${route}: past the right edge`);
            const overlap = await page.$$eval('.hist', (lists) => lists.filter((l) => [...l.children].some((c) => c.querySelector('b').scrollWidth > c.clientWidth + 1)).length);
            same(overlap, 0, `${width}px ${route}: history cells overlap`);
            await done(page, `${width} ${route}`);
        }
    },
    async 'recheck: tilt, zoom, notes, drawer, forced colours, hostile table'() {
        let page = await open(HOME + '?area=security', { reducedMotion: 'no-preference' }); await page.ready(); await page.waitForTimeout(1500);
        const dead = await page.evaluate(async () => {
            const wrap = document.querySelector('#ptwrap'); wrap.querySelector('.ptable').style.transition = 'none'; let bad = 0;
            for (const el of wrap.querySelectorAll('.el.off')) for (const [x, y] of [[-2.5, -2], [2.5, 2], [-2.5, 2], [2.5, -2]]) {
                wrap.style.setProperty('--ry', x); wrap.style.setProperty('--rx', y); el.scrollIntoView({ block: 'center' });
                const r = el.getBoundingClientRect(), at = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
                if (!at || !el.contains(at)) bad += 1;
            }
            return bad;
        });
        same(dead, 0, 'dimmed tiles under a tilted table'); await done(page, 'tilt');
        page = await open(HOME + '?skill=cvpr-submission', { viewport: { width: 320, height: 256 } }); await page.waitForSelector('.rdbody .prose');
        await page.$eval('#reader', (r) => { r.scrollTop = 900; }); await page.$eval('.near .btn', (b) => b.click()); await page.waitForTimeout(500);
        same(await page.$eval('#reader', (r) => r.scrollTop), 0, 'the next file opens at its top'); await done(page, 'zoom');
        page = await open(HOME + '?q=neurips%20' + 'a1'.repeat(60), { viewport: { width: 320, height: 700 } }); await page.ready();
        ok(await page.$eval('#note', (n) => n.scrollWidth <= n.clientWidth), 'a long ignored word wraps'); await done(page, 'note');
        page = await open(HOME, { viewport: { width: 375, height: 700 } }); await page.ready(); await page.click('#menubtn');
        await page.click('[data-fk="core:A*"]');
        ok(await page.$eval('#live', (n) => !n.closest('[inert]') && /62 venues/.test(n.textContent)), 'the count is announced with the drawer open');
        await page.setViewportSize({ width: 360, height: 500 }); await page.waitForTimeout(100);
        ok(await page.evaluate(() => Math.abs(document.querySelector('#rail').getBoundingClientRect().top - document.querySelector('.bar').getBoundingClientRect().bottom) < 1), 'the drawer follows the bar');
        await page.fill('#q', 'cvpr'); await page.keyboard.press('Enter');
        ok(!(await page.$eval('#rail', (r) => r.classList.contains('open'))), 'Enter closes the drawer'); await done(page, 'drawer');
        page = await open(HOME, { viewport: { width: 375, height: 700 } }, (p) => p.route('**/assets/app.js', async (r) => { await new Promise((f) => setTimeout(f, 700)); await r.continue(); }).then(() => p.addInitScript(() => { window.cls = 0; new PerformanceObserver((l) => l.getEntries().forEach((e) => { window.cls += e.value; })).observe({ type: 'layout-shift', buffered: true }); })));
        await page.ready(); ok(await page.evaluate(() => window.cls) < 0.1, 'phones do not fold the table after painting it'); await done(page, 'fold');
        for (const colorScheme of ['light', 'dark']) {
            page = await open(HOME + '?q=cvpr', { colorScheme }); await page.ready();
            const low = await page.evaluate(() => {
                const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
                const rgb = (c) => { ctx.clearRect(0, 0, 1, 1); ctx.fillStyle = c; ctx.fillRect(0, 0, 1, 1); return [...ctx.getImageData(0, 0, 1, 1).data]; };
                const lum = (c) => { const [r, g, b] = rgb(c).map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
                document.querySelectorAll('.el').forEach((e) => { e.style.transition = 'none'; e.classList.remove('off'); });
                const bg = lum(getComputedStyle(document.body).backgroundColor);
                return [...document.querySelectorAll('.el, .pill')].filter((e) => { const l = lum(getComputedStyle(e).borderTopColor); return (Math.max(l, bg) + 0.05) / (Math.min(l, bg) + 0.05) < 3; }).map((e) => e.dataset.v || e.textContent);
            });
            same(low, [], `${colorScheme}: tile borders under 3:1`); await done(page, `contrast ${colorScheme}`);
        }
        page = await open(HOME + '?area=security', { forcedColors: 'active' }); await page.ready();
        const look = (s) => page.$eval(s, (n) => { const c = getComputedStyle(n); return [c.borderTopStyle, c.borderTopWidth, c.borderTopColor, c.color].join(); });
        ok(await look('.el[data-v="ccs"]') !== await look('.el[data-v="cvpr"]'), 'forced colours: a dimmed tile differs');
        ok(await look('.ptkey .k1 i') !== await look('.ptkey .k2 i'), 'forced colours: the key differs'); await done(page, 'forced colours');
        for (const body of ['a|'.repeat(14400) + '\n|--|\n' + '|\n'.repeat(14400), '|' + 'a|'.repeat(14000) + '\n' + '|a\n'.repeat(10000)]) {
            page = await open(HOME + '?skill=cvpr-oral', {}, (p) => p.route('**/cvpr-oral/SKILL.md', (r) => r.fulfill({ body: '---\nname: x\n---\n' + body })));
            await page.waitForSelector('.rdbody .prose pre', { timeout: 8000 }); await done(page, 'hostile table');
        }
        page = await open(HOME, { javaScriptEnabled: false });
        ok(!(await page.isVisible('.skip')), 'no skip link to a hidden heading'); await page.goto(BASE + HOME + 'venues/icra/');
        ok(!(await page.isVisible('a:text-is("Folder")')), 'no Folder button without JavaScript');
        ok(await page.$eval('.skip', (n) => getComputedStyle(n).display !== 'none'), 'venue pages keep their skip link'); await page.context().close();
    },
    async 'small screens and zoom: the reader can be read'() {
        const page = await open(HOME + '?skill=cvpr-submission', { viewport: { width: 320, height: 256 } }); await page.waitForSelector('.rdbody .prose');
        await page.$eval('.rdbody .prose', (n) => n.scrollIntoView());
        ok(await page.$eval('.rdbody .prose', (n) => { const r = n.getBoundingClientRect(); return r.top < 200 && r.bottom > 0; }), 'the text can be scrolled into view');
        await done(page, 'zoom');
    },
    async 'without JavaScript: the table and the venue pages work'() {
        let page = await open(HOME, { javaScriptEnabled: false });
        for (const sel of ['#menubtn', '.searchwrap', '#themebtn', '#tries', '.status']) ok(!(await page.isVisible(sel)), `${sel} is hidden`);
        ok(await page.isVisible('.el[data-v="cvpr"]'), 'tiles are shown');
        await page.click('.el[data-v="cvpr"]'); await page.waitForURL(/venues\/cvpr/);
        ok(!(await page.isVisible('#themebtn')), 'no dead theme button');
        const href = await page.getAttribute('a[data-skill="cvpr-poster"]', 'href');
        const res = await page.request.get(BASE + HOME + 'venues/cvpr/' + href);
        ok(res.ok() && (await res.text()).includes('name: cvpr-poster'), 'skill links open the file');
        await page.context().close();
        page = await open(HOME + 'venues/cvpr/', { viewport: { width: 375, height: 800 } });
        ok(/Academic skills/.test(await page.getAttribute('.brand', 'aria-label')), 'the brand link has a name');
        await page.context().close();
    },
    async 'encyclopedia: venues are found and do not swamp commands'() {
        const page = await open('/claude-code-encyclopedia/'); await page.waitForFunction(() => !document.querySelector('[data-fam="sk"]').disabled && !document.querySelector('[data-fam="gh"]').disabled);
        const rows = async (q) => { await page.fill('#q', q); await page.waitForTimeout(160); return page.$$eval('#results .row', (n) => n.map((x) => x.id)); };
        const ven = async (q) => (await rows(q)).filter((id) => id.startsWith('sk-') && !id.startsWith('sk-shared'));
        for (const [q, n] of [['nlp', 5], ['ml', 4], ['deep learning', 4], ['a11y', 11], ['se', 6], ['ir', 8], ['ai', 4], ['ccf a or ccf b', 64], ['A* or A', 73], ['core a* or a', 73], ['core a or b', 11], ['ccf a or b', 64], ['not in ccf', 13], ['core 2026 a*', 62], ['cvpr iccv', 2], ['cvpr, eccv', 2], ['chi or uist', 3]])
            same((await ven(q)).length, n, `encyclopedia: ${q}`);
        for (const [q, id] of [['ACL Rolling Review', 'arr'], ['chi-access', 'chi-access'], ['CHI accessibility', 'chi-access'], ['International Conference on Machine Learning', 'icml'], ['IEEE/ACM International Conference on Software Engineering', 'icse'], ['ACM Symposium on Theory of Computing', 'stoc']])
            same((await ven(q))[0], 'sk-' + id, `encyclopedia first: ${q}`);
        for (const q of ['review', 'plan', 'commit', 'workflow', 'submit', 'template', 'release', 'auth', 'format', 'checklist', 'schedule', 'artifact', 'search', 'text', 'gh pr'])
            ok((await rows(q)).filter((id) => id.startsWith('sk-') && !id.startsWith('sk-shared')).length <= 4, `${q}: venues stay out of it`);
        for (const [q, id] of [['cvpr', 'sk-cvpr'], ['CHI', 'sk-chi'], ['micro', 'sk-micro'], ['acl', 'sk-acl'], ['ieee s&p', 'sk-sp'], ['nips', 'sk-neurips'], ['cvpr rebuttal', 'sk-cvpr'], ['the web conference', 'sk-www'], ['cvpr 2026', 'sk-cvpr']])
            same((await rows(q))[0], id, q);
        for (const [q, n] of [['core a*', 62], ['core a', 11], ['core b', 0], ['ccf a', 46], ['ccf b', 18], ['ccf c', 5], ['A*', 62], ['core:A* security', 6]])
            same((await rows(q)).filter((id) => id.startsWith('sk-')).length, n, q);
        ok((await rows('计算')).length === 0 && await page.$('#results .empty a[href^="academic-skills/?q="]'), 'the empty page points at the finder');
        await done(page, 'encyclopedia');
        for (const late of ['catalog', 'encyclopedia']) {
            const slow = await open('/claude-code-encyclopedia/?q=gh+pr', {}, (p) => p.route(`**/${late}.json`, async (r) => { await new Promise((f) => setTimeout(f, 700)); await r.continue(); }));
            await slow.waitForFunction(() => !document.querySelector('[data-fam="sk"]').disabled && !document.querySelector('[data-fam="gh"]').disabled);
            const fams = await slow.evaluate(() => { const f = SECTIONS.map((s) => s.fam); return f.filter((x, i) => x !== f[i - 1]); });
            same(fams.slice(-2), ['gh', 'sk'], `${late} late: section order`);
            await done(slow, `${late} late`);
        }
        for (const route of ['?section=sk-vision', '?family=skills', '?family=constructor']) {
            const broken = await open('/claude-code-encyclopedia/' + route, {}, (p) => p.route('**/encyclopedia.json', (r) => r.fulfill({ status: 404 })));
            await broken.waitForTimeout(400);
            ok(Number(await broken.text('#shown')) > 100, `${route} without the venue list still shows the commands`);
            await broken.context().close();
        }
        const evil = await open('/claude-code-encyclopedia/', {}, (p) => p.route('**/encyclopedia.json', async (r) => {
            const data = await (await r.fetch()).json(); const x = '"><img src=x onerror="window.X=1">';
            data.areas[0].id += x; data.areas[0].label += x; Object.assign(data.venues[0], { id: 'a' + x, name: x, count: x, core: x, ccf: x, field: x }); data.shared[0].path += x; data.shared[0].name += x;
            await r.fulfill({ json: data });
        }));
        await evil.waitForTimeout(500);
        ok(!(await evil.evaluate(() => window.X)), 'nothing in the venue list runs as markup');
        await evil.context().close();
        const phone = await open('/claude-code-encyclopedia/', { viewport: { width: 375, height: 700 } });
        await phone.click('#menubtn'); await phone.waitForTimeout(300);
        ok(await phone.evaluate(() => { const r = document.querySelector('#menubtn').getBoundingClientRect(); return document.elementFromPoint(r.x + 5, r.y + 5).closest('#menubtn'); }), 'the open drawer leaves its button reachable');
        await phone.click('#menubtn');
        await done(phone, 'encyclopedia phone');
        const drawer = await open('/claude-code-encyclopedia/', { viewport: { width: 834, height: 1194 } });
        await drawer.waitForTimeout(400);
        await drawer.click('#menubtn'); await drawer.focus('#rail button'); await drawer.keyboard.press('Escape');
        same(await drawer.focusId(), 'menubtn', 'Escape in the drawer returns focus');
        await drawer.setViewportSize({ width: 1194, height: 834 });
        same(await drawer.$eval('#rail', (n) => n.style.top), '', 'a closed drawer leaves no position behind');
        await done(drawer, 'encyclopedia drawer');
        for (const bad of ['{}', '5', 'true']) {
            const broken = await open('/claude-code-encyclopedia/', {}, (p) => p.addInitScript((v) => localStorage.setItem('cce_stars', v), bad));
            await broken.waitForTimeout(300);
            ok(Number(await broken.text('#shown')) > 100, `stars ${bad}`);
            await done(broken, `stars ${bad}`);
        }
    },
};

(async () => {
    browser = await chromium.launch(process.env.CHANNEL ? { channel: process.env.CHANNEL } : {});
    const only = process.argv[2];
    for (const [name, work] of Object.entries(tests)) {
        if (only && !name.includes(only)) continue;
        console.log(name);
        try { await work(); } catch (error) { failures += 1; console.log(`  FAIL ${error.message.split('\n').slice(0, 3).join(' | ')}`); }
    }
    await browser.close();
    console.log(failures ? `academic skills smoke: ${failures} of ${checks} checks FAILED` : `academic skills smoke: PASS (${checks} checks)`);
    process.exit(failures ? 1 : 0);
})();

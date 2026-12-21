"""Plays every game in a real browser. Needs Python Playwright and Chrome.
Run from the repo folder: python3 test/play.py"""
import http.server, threading, functools, re, os, shutil, sys
from playwright.sync_api import sync_playwright

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
server = http.server.ThreadingHTTPServer(('localhost', 0), functools.partial(Quiet, directory='.'))
threading.Thread(target=server.serve_forever, daemon=True).start()
URL = f'http://localhost:{server.server_port}/'
errors = []

def open_page(browser, **kw):
    ctx = browser.new_context(viewport={'width': 1180, 'height': 820}, has_touch=True, **kw)
    page = ctx.new_page()
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto(URL)
    page.wait_for_selector('.home')
    return ctx, page

press = lambda p, k: p.evaluate("k => document.dispatchEvent(new KeyboardEvent('keydown', {key: k, bubbles: true}))", k)
def type_number(p, n):
    for d in str(n): press(p, d)
    press(p, 'Enter')
def evaluate(t):
    a, op, b = t.replace('=', '').split()
    return {'+': int(a)+int(b), '−': int(a)-int(b), '×': int(a)*int(b)}[op]
hint = lambda p: p.get_by_role('button', name='Hint', exact=True).click()

def solve(p, game):
    if game in ('cages', 'kakuro', 'sudoku'):
        for _ in range(120):
            if p.locator('dialog').count(): break
            hint(p); p.wait_for_timeout(5)
            if p.locator('.cell').evaluate_all("c => c.every(e => (e.querySelector('.value') ?? e).textContent)"): break
    elif game == 'target':
        while p.locator('.tile').count() > 1:
            hint(p)
            a, op, b = re.match(r'Try (\d+) (\S) (\d+)\.', p.locator('.radio').inner_text()).groups()
            sel = p.locator('.tile.selected')
            if sel.count(): sel.click()
            tiles = p.locator('.tile').all_inner_texts()
            i = tiles.index(a); j = next(k for k, t in enumerate(tiles) if t == b and k != i)
            p.locator('.tile').nth(i).click()
            p.locator('.key.op', has_text=op).click()
            p.locator('.tile').nth(j).click()
    elif game == 'codes':
        for c in p.locator('.clue-card').all():
            c.locator('.box').click()
            type_number(p, evaluate(c.locator('span').inner_text()))
    elif game == 'drill':
        p.get_by_role('button', name='Start the chase').click()
        for _ in range(12): 
            for d in str(evaluate(p.locator('.sum').inner_text())): press(p, d)
        press(p, '9'); press(p, '9'); press(p, '9')
        p.clock.run_for(61_000)
    else:
        if game == 'machine': p.get_by_role('button', name='I know the rule').click()
        # Try every number in every open box until all are filled.
        p.evaluate("""() => {
            const press = (key) => document.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
            for (let n = 0; n <= 1000; n++) for (const box of document.querySelectorAll('.box:not(.done)')) {
                box.click();
                [...String(n)].forEach(press);
                press('Enter');
            }
        }""")

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROME') or shutil.which('google-chrome'))

    # Every game, every level, can be finished.
    ctx, p = open_page(browser)
    p.clock.install()
    for i, game in enumerate(['cages', 'target', 'drill', 'codes', 'machine', 'pattern', 'pyramid', 'kakuro', 'sudoku']):
        for level in range(1, 8):
            p.evaluate("""([g, l]) => { const d = JSON.parse(localStorage['math-games'] || '{}'); d.games ??= {};
                d.games[g] = {level: l, clean: 0, rough: 0, solved: 0, seen: true}; localStorage['math-games'] = JSON.stringify(d); }""", [game, level])
            p.reload(); p.wait_for_selector('.room')
            p.locator('.room').nth(i).click()
            solve(p, game)
            p.clock.run_for(1000)
            p.wait_for_selector('dialog', timeout=5000)
            if level == 1: print(game, '|', p.locator('dialog').inner_text().replace('\n', ' / '))
            top = p.evaluate("g => import('/js/registry.js').then(m => m.GAMES[g].screen.levels.length)", game)
            if level == top: break
    ctx.close()

    # Missions light the vault, and the vault pays out.
    ctx, p = open_page(browser)
    p.clock.install()
    # An old save with 8 lights becomes 80 points; three missions bring it past 90.
    p.evaluate("localStorage['math-games'] = JSON.stringify({...JSON.parse(localStorage['math-games']), lights: 8})")
    p.reload()
    for m in range(3):
        while not p.locator('.mission').nth(m).evaluate("e => e.classList.contains('complete')"):
            p.locator('.mission').nth(m).click()
            if p.locator('dialog').count(): p.locator('dialog button').click(); p.wait_for_selector('dialog', state='detached')
            solve(p, p.locator('main').get_attribute('class').split('game-')[1])
            p.clock.run_for(1000)
            p.locator('dialog').get_by_role('button', name='Headquarters').click()
    p.get_by_role('button', name='Open the vault').click()
    print('vault |', p.locator('dialog').inner_text().replace('\n', ' / '))
    p.locator('dialog button').click()
    p.wait_for_selector('.prizes li', timeout=5000)
    assert p.locator('.prizes li').count() == 1
    p.screenshot(path='/tmp/after.png', full_page=True)
    ctx.close()

    # Practice levels earn nothing, the daily bonus challenge pays out, and ranks go up.
    ctx, p = open_page(browser)
    p.clock.install()
    def setup(games, shot=None):
        p.evaluate("""([games, shot]) => { const d = JSON.parse(localStorage['math-games']); d.sound = false;
            for (const [g, v] of Object.entries(games)) d.games[g] = { clean: 0, rough: 0, solved: 1, seen: true, ...v };
            if (shot) d.daily.shot = { id: shot, taken: false, scored: false };
            localStorage['math-games'] = JSON.stringify(d); }""", [games, shot])
        p.reload(); p.wait_for_selector('.room')
    def finish(game):
        solve(p, game); p.clock.run_for(1000); p.wait_for_selector('dialog', timeout=5000)
        text = p.locator('dialog').inner_text()
        p.locator('dialog').get_by_role('button', name='Headquarters').click(); p.wait_for_selector('.home')
        return text
    room = lambda g: p.locator('.room').nth(['cages', 'target', 'drill', 'codes', 'machine', 'pattern', 'pyramid', 'kakuro', 'sudoku'].index(g))
    setup({'pyramid': {'level': 1, 'floor': 3, 'best': 3}})
    room('pyramid').click()
    assert 'Practice' in p.locator('.radio').inner_text()
    text = finish('pyramid')
    assert 'Practice level' in text and '+' not in text, text
    assert 'practice' in room('pyramid').inner_text().lower()
    print('practice |', text.replace('\n', ' / '))
    setup({'pyramid': {'level': 3, 'floor': 3, 'best': 3}}, shot='pyramid')
    p.locator('.shot').click()
    text = finish('pyramid')
    assert 'cleared' in text and '+24 points' in text, text   # level 4: 4 points, plus 20 for the challenge
    assert p.locator('.shot').is_disabled()
    print('shot |', text.replace('\n', ' / '))
    setup({'pyramid': {'level': 6, 'floor': 6, 'best': 5}})
    room('pyramid').click()
    text = finish('pyramid')
    assert 'New rank' in text, text
    print('rank |', text.replace('\n', ' / '))
    ctx.close()

    # A physical keyboard's Return key enters an answer after its box is tapped.
    ctx, p = open_page(browser)
    p.locator('.room').nth(3).click(); p.locator('dialog button').click()
    card = p.locator('.clue-card').nth(1); card.locator('.box').click()
    p.keyboard.type(str(evaluate(card.locator('span').inner_text()))); p.keyboard.press('Enter')
    assert card.locator('.box.done').count() == 1
    ctx.close()

    # Switching adventure changes the look, sticks after a reload, and keeps progress.
    ctx, p = open_page(browser)
    p.evaluate("localStorage['math-games'] = JSON.stringify({games: {target: {level: 3, clean: 0, rough: 0, solved: 4, seen: true}}, prizes: 2, riddles: [0, 2]})")
    p.reload()
    looks = set()
    for label in ['Space explorer', 'Wizard', 'Scientist', 'Secret agent']:
        p.get_by_role('button', name='Change adventure').click()
        p.locator('.choice', has_text=label).click()
        p.wait_for_selector('dialog', state='detached')
        p.reload(); p.wait_for_selector('.home')
        looks.add((p.locator('.title p').inner_text(), p.evaluate("getComputedStyle(document.documentElement).backgroundColor")))
        assert p.locator('.prizes li').count() == 2
        # Progress carries over: the old save's level 3 shows, after the rank in that adventure's words.
        assert p.locator('.room').nth(1).locator('small').inner_text().endswith('Level 3')
        assert p.locator('h1').inner_text() == 'Math Adventures'
    assert len(looks) == 4, looks
    p.locator('.room').nth(3).click()
    assert p.evaluate("JSON.parse(localStorage['math-games']).riddles") in ([0, 2], ['UNDERCOVER', 'A PIANO'])
    print('adventures | ok')
    ctx.close()

    # Works with no connection after one visit.
    ctx, p = open_page(browser)
    p.evaluate("navigator.serviceWorker.ready.then(() => 1)")
    p.wait_for_function("caches.keys().then(async k => k.length === 1 && (await (await caches.open(k[0])).keys()).length > 30)")
    p.reload()
    ctx.set_offline(True); server.shutdown(); server.server_close()
    p.reload(); p.wait_for_selector('.room')
    p.get_by_role('button', name='Change adventure').click()
    p.locator('.choice', has_text='Wizard').click()
    p.wait_for_selector('dialog', state='detached')
    p.locator('.room').first.click()
    assert p.locator('.cell').count() == 9
    assert p.evaluate("Promise.all(['400 16px Lexend','900 16px Londrina'].map(f => document.fonts.load(f))).then(r => r.every(x => x.length))")
    print('offline | ok')
    browser.close()

assert not errors, errors
print('all passed')

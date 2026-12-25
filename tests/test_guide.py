"""Browser tests for the built chess guide (index.html).

    python tests/test_guide.py            # everything
    python tests/test_guide.py --only home,lessons

Needs: pip install playwright && python -m playwright install chromium
Screenshots go to tests/screenshots/.
"""
import argparse
import functools
import http.server
import json
import sys
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
SHOTS = Path(__file__).resolve().parent / "screenshots"
SHOTS.mkdir(exist_ok=True)

CLICK_JS = """
window.__click = function(widget, sq){
  const b = widget.querySelector('.cb-board'); const el = b.querySelector('[data-sq="'+sq+'"]');
  const r = el.getBoundingClientRect(); const o = {clientX:r.left+r.width/2, clientY:r.top+r.height/2, button:0, bubbles:true, pointerId:1};
  b.dispatchEvent(new PointerEvent('pointerdown', o)); b.dispatchEvent(new PointerEvent('pointerup', o));
};
"""


PART = ""


def serve():
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
    handler.log_message = lambda *a, **k: None
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, "http://127.0.0.1:%d/index.html" % srv.server_address[1]


results = []


def check(name, cond, detail=""):
    results.append((name, bool(cond), detail))
    print(("PASS " if cond else "FAIL ") + name + ((" :: " + str(detail)) if detail and not cond else ""))


def new_page(browser, url, mobile=False):
    ctx = browser.new_context(viewport={"width": 390, "height": 844} if mobile else {"width": 1366, "height": 900})
    page = ctx.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" and "fonts.g" not in m.text else None)
    page.goto(url)
    page.wait_for_selector(".home")
    page.add_script_tag(content=CLICK_JS)
    return ctx, page, errors


def t_home(browser, url):
    ctx, page, errors = new_page(browser, url)
    check("home renders hero", page.locator("h1").first.inner_text().startswith("From your first move"))
    n_mods = page.evaluate("GUIDE.modules.length")
    check("28 modules in data", n_mods == 28, n_mods)
    check("sidebar lists every module", page.locator(".mod").count() == n_mods, page.locator(".mod").count())
    check("puzzle of the day board", page.locator(".puzzle-card .cb-board").count() == 1)
    page.screenshot(path=str(SHOTS / "01-home.png"))
    check("home: no console errors", not errors, errors[:3])
    ctx.close()


def t_lessons(browser, url):
    ctx, page, errors = new_page(browser, url)
    ids = page.evaluate("Object.keys(GUIDE.lessons)")
    if PART:
        k, n = map(int, PART.split("/"))
        ids = ids[k - 1::n]
    bad = []
    for lid in ids:
        page.evaluate("id => { location.hash = '#/lesson/' + id; }", lid)
        page.wait_for_function("id => document.querySelector('.les-title') && location.hash.endsWith(id)", arg=lid)
        info = page.evaluate("""() => ({
            widgets: document.querySelectorAll('.les-body .cw').length,
            ready: document.querySelectorAll('.les-body .cw.cw-ready').length,
            errors: [...document.querySelectorAll('.cw-error')].map(e => e.textContent)
        })""")
        if info["errors"] or info["ready"] != info["widgets"]:
            bad.append((lid, info))
    check("all %d lessons mount every widget without errors" % len(ids), not bad, bad[:3])
    check("lessons: no console errors", not errors, errors[:3])
    ctx.close()


def t_puzzle(browser, url):
    ctx, page, errors = new_page(browser, url)
    page.evaluate("location.hash = '#/lesson/m05-tactics-1/the-fork'")
    page.wait_for_selector(".cw-puzzle .cb-board")
    page.add_script_tag(content=CLICK_JS)
    r = page.evaluate("""async () => {
        const pz = document.querySelector('.cw-puzzle'); pz.scrollIntoView();
        __click(pz, 'd5'); __click(pz, 'e7'); await new Promise(r => setTimeout(r, 900));
        __click(pz, 'e7'); __click(pz, 'c6'); await new Promise(r => setTimeout(r, 400));
        return pz.querySelector('.cw-status').textContent;
    }""")
    check("solve the royal fork puzzle", "Solved" in r, r)
    # wrong move gets refused
    r2 = page.evaluate("""async () => {
        const pz = document.querySelectorAll('.cw-puzzle')[1];
        __click(pz, 'a2'); __click(pz, 'a3'); await new Promise(r => setTimeout(r, 300));
        return pz.querySelector('.cw-status').textContent;
    }""")
    check("wrong move refused", "Not" in r2, r2)
    # mate puzzle accepts an alternative mate
    page.evaluate("location.hash = '#/lesson/m02-rules/stalemate'")
    page.wait_for_selector(".cw-puzzle .cb-board")
    r3 = page.evaluate("""async () => {
        const pz = document.querySelectorAll('.cw-puzzle')[0]; pz.scrollIntoView();
        __click(pz, 'e6'); __click(pz, 'c8'); await new Promise(r => setTimeout(r, 400));
        return pz.querySelector('.cw-status').textContent;
    }""")
    check("alternative mate (Qc8#) accepted", "Solved" in r3, r3)
    page.screenshot(path=str(SHOTS / "02-puzzle.png"))
    # several good answers: all accepted, playable ones cost nothing, blunders do
    page.evaluate("location.hash = '#/lesson/m03-first-wins/four-move-traps-and-how-to-stop-them'")
    page.wait_for_selector(".cw-puzzle .cb-board")
    r4 = page.evaluate("""async () => {
        const pz = [...document.querySelectorAll('.cw-puzzle')].find(x => /e5 pawn is attacked/.test(x.textContent)); pz.scrollIntoView();
        const say = () => pz.querySelector('.cw-status').textContent, rest = () => new Promise(r => setTimeout(r, 500));
        __click(pz, 'g8'); __click(pz, 'f6'); await rest(); const playable = say();
        __click(pz, 'd7'); __click(pz, 'd6'); await rest(); const other = say();
        [...pz.querySelectorAll('button')].find(b => /Retry/.test(b.textContent)).click(); await rest();
        __click(pz, 'g7'); __click(pz, 'g6'); await rest();
        return [playable, other, say()];
    }""")
    check("playable move costs no miss", "No miss counted" in r4[0], r4)
    check("equally good move (d6) solves it cleanly", "Solved!" in r4[1], r4)
    check("the blunder (g6) is refused", "Not quite" in r4[2], r4)
    page.screenshot(path=str(SHOTS / "02b-several-answers.png"))
    # an equally good move later in the line
    page.evaluate("location.hash = '#/lesson/m05-tactics-1/the-pin'")
    page.wait_for_selector(".cw-puzzle .cb-board")
    r5 = page.evaluate("""async () => {
        const pz = document.querySelectorAll('.cw-puzzle')[0]; pz.scrollIntoView();
        __click(pz, 'e2'); __click(pz, 'c4'); await new Promise(r => setTimeout(r, 1500));
        __click(pz, 'c1'); __click(pz, 'c4'); await new Promise(r => setTimeout(r, 500));
        return pz.querySelector('.cw-status').textContent;
    }""")
    check("equally good second move (Rxc4) accepted", "Solved!" in r5, r5)
    check("puzzle: no console errors", not errors, errors[:3])
    ctx.close()


def t_line(browser, url):
    ctx, page, errors = new_page(browser, url)
    page.evaluate("location.hash = '#/lesson/m19-immortals/the-immortal-game'")
    page.wait_for_selector(".cw-line .cb-board")
    page.add_script_tag(content=CLICK_JS)
    r = page.evaluate("""async () => {
        const ln = document.querySelector('.cw-line'); ln.scrollIntoView();
        const btns = ln.querySelectorAll('.cw-nav .cw-btn');
        btns[4].click(); await new Promise(r => setTimeout(r, 200));
        const end = ln.querySelector('.cb-sq.check') ? 'check shown' : 'no check';
        btns[0].click(); btns[3].click(); await new Promise(r => setTimeout(r, 300));
        const cur = ln.querySelector('.mv.cur').textContent;
        ln.querySelector('.cw-guessbar .primary').click(); await new Promise(r => setTimeout(r, 200));
        __click(ln, 'e2'); __click(ln, 'e4'); await new Promise(r => setTimeout(r, 900));
        return [end, cur, ln.querySelector('.cw-guessscore').textContent, ln.querySelector('.cw-guessfb').textContent];
    }""")
    check("game viewer reaches mate position", r[0] == "check shown", r)
    check("step forward shows 1. e4", r[1] == "e4", r)
    check("guess mode scores a correct guess", r[2] == "1 / 1" and "Yes" in r[3], r)
    page.screenshot(path=str(SHOTS / "03-game.png"))
    check("line: no console errors", not errors, errors[:3])
    ctx.close()


def t_play(browser, url):
    ctx, page, errors = new_page(browser, url)
    page.evaluate("location.hash = '#/lesson/m03-first-wins/checkmate-with-king-and-queen'")
    page.wait_for_selector(".cw-play .cb-board")
    page.add_script_tag(content=CLICK_JS)
    r = page.evaluate("""async () => {
        const w = document.querySelector('.cw-play'); w.scrollIntoView();
        for (let i = 0; i < 20; i++) {
            const pieces = [...w.querySelectorAll('.cb-piece')].map(p => [p.dataset.p, p.parentElement.dataset.sq]);
            const board = Array(64).fill(null); pieces.forEach(([p, sq]) => { board[(sq.charCodeAt(1)-49)*8 + sq.charCodeAt(0)-97] = p; });
            let rows = []; for (let r = 7; r >= 0; r--) { let row = '', e = 0; for (let f = 0; f < 8; f++) { const p = board[r*8+f]; if (!p) { e++; continue; } if (e) { row += e; e = 0; } row += p[0] === 'w' ? p[1].toUpperCase() : p[1]; } if (e) row += e; rows.push(row); }
            const c = new ChessCore.Chess(rows.join('/') + ' w - - 0 1');
            const m = c.think({ timeMs: 300 }); __click(w, m.from); __click(w, m.to);
            await new Promise(r => setTimeout(r, 1200));
            const st = w.querySelector('.cw-status').textContent;
            if (/Checkmate|Stalemate|Out of|stopped/.test(st)) return st;
        }
        return w.querySelector('.cw-status').textContent;
    }""")
    check("play: engine-driven K+Q mate is detected", "Checkmate" in r, r)
    check("play: no console errors", not errors, errors[:3])
    ctx.close()


def t_tools(browser, url):
    ctx, page, errors = new_page(browser, url)
    page.evaluate("location.hash = '#/explorer'")
    page.wait_for_selector(".cw-explorer .cw-kid")
    name = page.evaluate("""() => {
        const ex = document.querySelector('.cw-explorer');
        const pick = san => [...ex.querySelectorAll('.cw-kid')].find(b => b.querySelector('.k-san').textContent === san).click();
        ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5'].forEach(pick);
        return ex.querySelector('.cw-opname').textContent;
    }""")
    check("explorer names the Ruy Lopez", "Ruy Lopez" in name, name)
    page.screenshot(path=str(SHOTS / "04-explorer.png"))
    page.evaluate("location.hash = '#/analysis'")
    page.wait_for_selector(".cw-analysis .cb-board")
    out = page.evaluate("""async () => {
        const an = document.querySelector('.cw-analysis');
        [...an.querySelectorAll('.cw-btn')].find(b => /Engine/.test(b.textContent)).click();
        await new Promise(r => setTimeout(r, 2500));
        return an.querySelector('.cw-engout').textContent;
    }""")
    check("analysis engine produces an evaluation", "depth" in out, out)
    page.evaluate("location.hash = '#/gym'")
    page.wait_for_selector(".gym-puzzle .cb-board")
    check("gym shows a puzzle", page.locator(".gym-puzzle .cb-board").count() == 1)
    n = page.evaluate("GUIDE.puzzles.length")
    check("gym has over 1000 puzzles", n > 1000, n)
    page.evaluate("location.hash = '#/gym/rush'")
    page.wait_for_selector(".rush-intro .btn")
    page.click(".rush-intro .btn")
    page.wait_for_selector(".rush-hud .rh-time")
    check("puzzle rush starts", page.locator(".rush-area .cb-board").count() == 1)
    page.evaluate("location.hash = '#/glossary'")
    page.fill(".gl-search", "zugzwang")
    check("glossary search", page.locator(".gl-list dt").count() >= 1)
    page.evaluate("location.hash = '#/progress'")
    page.wait_for_selector(".stat-row")
    check("progress page renders badges", page.locator(".badge").count() > 20)
    check("tools: no console errors", not errors, errors[:3])
    ctx.close()


def t_stories(browser, url):
    ctx, page, errors = new_page(browser, url)
    page.evaluate("location.hash = '#/stories'")
    page.wait_for_selector(".st-items a")
    total = page.locator(".st-items a").count()
    true_n = page.evaluate("GUIDE.stories.filter(s => s.label === 'True story').length")
    check("more than 100 true stories", true_n > 100, true_n)
    check("stories page lists every story", total == page.evaluate("GUIDE.stories.length"), total)
    missing = page.evaluate("GUIDE.stories.filter(s => !GUIDE.lessons[s.lesson].html.includes('id=\"' + s.id + '\"')).map(s => s.id)")
    check("every story is in its lesson", not missing, missing[:3])
    page.fill(".gl-search", "orangutan")
    check("story search", page.locator(".st-items a").count() == 1, page.locator(".st-items a").count())
    page.click(".st-items a")
    page.wait_for_function("document.querySelector('.les-body') && window.scrollY > 0")
    # the page scrolls smoothly: measure once it has stopped
    page.wait_for_function("""() => { const y = window.scrollY, same = y === window.__y; window.__y = y; return same; }""", polling=300)
    box = page.locator("#story-consulting-an-orangutan").bounding_box()
    check("a story link opens at the story", box and 0 <= box["y"] < 300, box)
    check("stories: no console errors", not errors, errors[:3])
    ctx.close()


def t_mobile(browser, url):
    ctx, page, errors = new_page(browser, url, mobile=True)
    page.screenshot(path=str(SHOTS / "05-mobile-home.png"))
    page.evaluate("location.hash = '#/lesson/m01-pieces/the-knight'")
    page.wait_for_selector(".cw-quest .cb-board")
    w = page.evaluate("document.documentElement.scrollWidth")
    check("mobile: no horizontal overflow", w <= 392, w)
    page.screenshot(path=str(SHOTS / "06-mobile-lesson.png"))
    check("mobile: no console errors", not errors, errors[:3])
    ctx.close()


def t_progress(browser, url):
    ctx, page, errors = new_page(browser, url)
    page.evaluate("location.hash = '#/lesson/m01-pieces/welcome-to-the-oldest-game'")
    page.wait_for_selector(".les-foot .btn")
    page.click(".les-foot .btn")
    page.wait_for_selector(".win-card")
    check("completing a lesson shows the win card", page.locator(".win-keys li").count() >= 1)
    page.screenshot(path=str(SHOTS / "07-win.png"))
    saved = page.evaluate("JSON.parse(localStorage.getItem('chess-guide-v1')).done")
    check("completion saved to localStorage", "m01-pieces/welcome-to-the-oldest-game" in saved, saved)
    page.reload()
    page.wait_for_selector(".les-title")
    check("progress survives reload", page.locator(".les.done").count() >= 1)
    check("progress: no console errors", not errors, errors[:3])
    ctx.close()


TESTS = {"home": t_home, "lessons": t_lessons, "puzzle": t_puzzle, "line": t_line, "play": t_play,
         "tools": t_tools, "mobile": t_mobile, "stories": t_stories, "progress": t_progress}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", default="")
    ap.add_argument("--part", default="", help="run part k of n of the lessons, e.g. 1/3")
    args = ap.parse_args()
    global PART
    PART = args.part
    names = [n for n in args.only.split(",") if n] or list(TESTS)
    srv, url = serve()
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for n in names:
            try:
                TESTS[n](browser, url)
            except Exception as e:  # report and continue with the next test
                check(n + " raised", False, repr(e)[:300])
        browser.close()
    srv.shutdown()
    failed = [r for r in results if not r[1]]
    print("\n%d checks, %d failed" % (len(results), len(failed)))
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()

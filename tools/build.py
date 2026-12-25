"""Build index.html from the source tree.

    python tools/build.py

Sources
    src/modules.json                 module order, level, title, blurb
    src/content/<module>/*.md        lessons ("# Title" starts a lesson; ":::" blocks make boards etc.)
    src/data/puzzles.md              extra puzzles for the Puzzle Gym (same block syntax)
    src/data/openings.txt            opening book for the explorer: ECO | Name | moves | description
    src/data/glossary.md             "Term :: definition" lines
    src/styles/*.css, src/scripts/*.js

Outputs
    index.html                       the whole guide in one file
    tools/out/guide.json             the same data, for tools/verify.js
"""
import html
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
OUT = ROOT / "index.html"
OUTDIR = ROOT / "tools" / "out"

LEVELS = [
    {"n": 1, "name": "Beginner", "piece": "p", "tag": "Learn the game"},
    {"n": 2, "name": "Novice", "piece": "n", "tag": "Win your first games"},
    {"n": 3, "name": "Club player", "piece": "b", "tag": "Openings with understanding"},
    {"n": 4, "name": "Expert", "piece": "r", "tag": "Pieces, pawns and plans"},
    {"n": 5, "name": "Master", "piece": "q", "tag": "Attack, calculation, endgames"},
    {"n": 6, "name": "Grandmaster", "piece": "k", "tag": "The art and its masters"},
]

KNOWN_KEYS = {
    "fen", "moves", "arrows", "marks", "caption", "flip", "heat", "title", "white", "black", "event", "result",
    "guess", "guessfrom", "startat", "solution", "goal", "mate", "rating", "themes", "hint", "alts", "also", "prompt",
    "side", "limit", "level", "threshold", "id", "seconds", "coords", "par", "guarded", "square", "q", "answer",
    "mode", "kicker", "by", "source", "random", "small", "lenient", "intro", "label", "dateline", "goaltext", "explain",
    "lichess", "tb",
}
CALLOUTS = {
    "tip": "Coach's tip",
    "warn": "Common mistake",
    "deeper": "Grandmaster's corner",
    "fact": "Did you know?",
    "try": "Try it",
    "rule": "Rule",
    "think": "How a master thinks",
}

errors = []
LICHESS = json.loads((SRC / "data" / "lichess-puzzles.json").read_text(encoding="utf-8"))
# Lichess theme tags -> the guide's theme names (tags that say nothing about the idea are left out)
THEME_MAP = {
    "quietMove": "quiet-move", "zugzwang": "zugzwang", "defensiveMove": "only-move", "sacrifice": "sacrifice", "attraction": "decoy",
    "deflection": "deflection", "intermezzo": "in-between-move", "clearance": "clearance", "interference": "interference",
    "xRayAttack": "x-ray", "discoveredAttack": "discovered-attack", "discoveredCheck": "discovered-attack", "doubleCheck": "double-check",
    "capturingDefender": "removing-the-defender", "trappedPiece": "trapped-piece", "hangingPiece": "hanging-piece", "fork": "fork",
    "pin": "pin", "skewer": "skewer", "advancedPawn": "passed-pawn", "promotion": "promotion", "underPromotion": "underpromotion",
    "enPassant": "en-passant", "exposedKing": "exposed-king", "kingsideAttack": "kingside-attack", "queensideAttack": "queenside-attack",
    "attackingF2F7": "f7-f2", "backRankMate": "back-rank", "smotheredMate": "smothered-mate", "arabianMate": "arabian-mate",
    "bodenMate": "boden-mate", "anastasiaMate": "anastasia-mate", "hookMate": "hook-mate", "dovetailMate": "dovetail-mate",
    "pillsburysMate": "pillsbury-mate", "operaMate": "opera-mate", "epauletteMate": "epaulette-mate", "equality": "saving-the-game",
    "rookEndgame": "rook-endgame", "pawnEndgame": "pawn-endgame", "knightEndgame": "knight-endgame", "bishopEndgame": "bishop-endgame",
    "queenEndgame": "queen-endgame", "queenRookEndgame": "queen-endgame",
}


def lichess_puzzle(pid):
    """Config for a puzzle from the CC0 bank: position, solution, rating, themes, goal."""
    p = LICHESS[pid]
    sol = p["sol"].split()
    n = next((int(t[6:]) for t in p["t"] if re.match(r"mateIn\d$", t)), 0)
    side = "White" if " w " in p["fen"] else "Black"
    themes = []
    for t in p["t"]:
        t = THEME_MAP.get(t)
        if t and t not in themes:
            themes.append(t)
    if len(sol) >= 7 and not n:
        themes.append("calculation")
    cfg = {"fen": p["fen"], "solution": " ".join(sol), "rating": str(p["r"])}
    if n and len(sol) == 2 * n - 1:
        cfg["mate"] = str(n)
        cfg["goal"] = "%s to move: mate in %d" % (side, n)
        themes.insert(0, "mate-in-%d" % n)
    elif "equality" in p["t"]:
        cfg["goal"] = "%s to move and save the game" % side
    elif "defensiveMove" in p["t"]:
        cfg["goal"] = "%s to move: find the only move" % side
    else:
        cfg["goal"] = "%s to move and win" % side
    cfg["themes"] = " ".join(themes or ["calculation"])
    return cfg


def numbered(fen, sans):
    """'1.Nf7+ Kg8 2.Nh6+' for a solution list."""
    out, n, white = [], int(fen.split()[5]) if len(fen.split()) > 5 else 1, " w " in fen
    for i, san in enumerate(sans):
        if white:
            out.append("%d.%s" % (n, san))
        else:
            out.append(("%d...%s" % (n, san)) if i == 0 else san)
            n += 1
        white = not white
    return " ".join(out)


def slug(s):
    s = re.sub(r"<[^>]+>", "", s.lower())
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    return s[:60] or "x"


def inline(text):
    """Markdown-ish inline formatting. Raw HTML passes through."""
    t = text
    t = re.sub(r"`([^`]+)`", r"<code>\1</code>", t)
    t = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", t)
    t = re.sub(r"(?<![\*\w])\*(?!\s)(.+?)(?<!\s)\*(?!\w)", r"<i>\1</i>", t)
    t = re.sub(r"\[([^\]]+)\]\((#[^)]+|https?://[^)]+)\)", lambda m: '<a href="%s"%s>%s</a>' % (
        m.group(2), "" if m.group(2).startswith("#") else ' target="_blank" rel="noopener"', m.group(1)), t)
    t = t.replace(" -- ", " – ")
    return t


def paragraphs(lines):
    """Convert a list of text lines into HTML blocks (paragraphs, lists, headings)."""
    out, buf, lst, lst_kind = [], [], [], None

    def flush_p():
        nonlocal buf
        if buf:
            out.append("<p>%s</p>" % inline(" ".join(x.strip() for x in buf)))
            buf = []

    def flush_l():
        nonlocal lst, lst_kind
        if lst:
            out.append("<%s>%s</%s>" % (lst_kind, "".join("<li>%s</li>" % inline(i) for i in lst), lst_kind))
            lst, lst_kind = [], None

    for ln in lines:
        s = ln.rstrip()
        if not s.strip():
            flush_p(); flush_l(); continue
        m_ul = re.match(r"^\s*[-*] (.*)$", s)
        m_ol = re.match(r"^\s*\d+\. (.*)$", s)
        if s.startswith("### "):
            flush_p(); flush_l(); out.append("<h3>%s</h3>" % inline(s[4:])); continue
        if s.startswith("## "):
            flush_p(); flush_l(); out.append('<h2 id="%s">%s</h2>' % (slug(s[3:]), inline(s[3:]))); continue
        if m_ul or m_ol:
            flush_p()
            kind = "ul" if m_ul else "ol"
            if lst_kind and lst_kind != kind:
                flush_l()
            lst_kind = kind
            lst.append((m_ul or m_ol).group(1))
            continue
        if lst and s.startswith("  "):
            lst[-1] += " " + s.strip(); continue
        flush_l()
        buf.append(s)
    flush_p(); flush_l()
    return "\n".join(out)


def parse_block_body(lines):
    """Split block lines into config dict (+ option lines) and free body lines."""
    cfg, opts, body = {}, [], []
    i, last = 0, None
    in_cfg = True
    while i < len(lines):
        ln = lines[i]
        if in_cfg:
            if not ln.strip():
                in_cfg = False
                i += 1
                continue
            m = re.match(r"^([a-zA-Z][a-zA-Z0-9_]*):\s?(.*)$", ln)
            if m and m.group(1).lower() in KNOWN_KEYS:
                last = m.group(1).lower()
                cfg[last] = m.group(2).strip()
            elif re.match(r"^[+-] ", ln):
                opts.append((ln[0] == "+", ln[2:].strip()))
                last = None
            elif last:
                cfg[last] += "\n" + ln.strip()
            else:
                in_cfg = False
                continue
        else:
            body.append(ln)
        i += 1
    return cfg, opts, body


MOVE_NO = re.compile(r"^\d+\.+$|^\d+\.\.\.$")
RESULT = {"1-0", "0-1", "1/2-1/2", "*", "½-½"}


def parse_ann(text):
    """Pull [[e2e4 d5:red]] style annotations out of a comment."""
    arrows, marks = [], {}

    def grab(m):
        for tok in re.split(r"[\s,]+", m.group(1).strip()):
            if not tok:
                continue
            base, _, color = tok.partition(":")
            if re.fullmatch(r"[a-h][1-8][a-h][1-8]", base):
                arrows.append(base + (":" + color if color else ""))
            elif re.fullmatch(r"[a-h][1-8]", base):
                marks[base] = color or "ring"
            else:
                errors.append("bad annotation token %r" % tok)
        return ""

    text = re.sub(r"\[\[(.*?)\]\]", grab, text)
    return text.strip(), arrows, marks


def parse_moves(text):
    """PGN-ish movetext -> (intro, [{san, c, a, m}], result)."""
    toks = re.findall(r"\{[^}]*\}|[^\s{}]+", text)
    moves, intro, result = [], "", None
    for t in toks:
        if t.startswith("{"):
            c, a, m = parse_ann(t[1:-1])
            if moves:
                mv = moves[-1]
                mv["c"] = (mv.get("c", "") + " " + inline(c)).strip()
                if a:
                    mv["a"] = mv.get("a", []) + a
                if m:
                    mv.setdefault("m", {}).update(m)
            else:
                intro = (intro + " " + inline(c)).strip()
                if a:
                    moves_intro_arrows.extend(a)
            continue
        if t in RESULT:
            result = t
            continue
        t2 = re.sub(r"^\d+\.+", "", t)
        if not t2 or MOVE_NO.match(t) and not t2:
            continue
        if re.fullmatch(r"\$\d+", t2):
            continue
        t2 = re.sub(r"[!?]+$", "", t2)
        if not t2:
            continue
        moves.append({"san": t2})
    return intro, moves, result


moves_intro_arrows = []


def split_list(v):
    return [x for x in re.split(r"[\s,]+", v.strip()) if x]


def parse_marks(v):
    out = {}
    for tok in split_list(v):
        sq, _, color = tok.partition(":")
        out[sq] = color or "ring"
    return out


def solution_list(v):
    toks = []
    for t in v.split():
        t = re.sub(r"^\d+\.+", "", t)
        if not t or t in RESULT:
            continue
        toks.append(t)
    return toks


def widget(kind, cfg):
    return '<div class="cw cw-%s" data-w="%s" data-cfg="%s"></div>' % (kind, kind, html.escape(json.dumps(cfg, ensure_ascii=False), quote=True))


class Ctx:
    def __init__(self, lesson_id, module_id):
        self.lesson_id = lesson_id
        self.module_id = module_id
        self.n = 0
        self.keys = []
        self.widgets = []
        self.puzzles = []
        self.quotes = []
        self.stories = []

    def next_id(self, kind):
        self.n += 1
        return "%s~%s%d" % (self.lesson_id, kind[0], self.n)


def bool_of(v):
    return str(v).strip().lower() in ("1", "true", "yes", "on")


def render_block(kind, header, lines, ctx):
    cfg, opts, body = parse_block_body(lines)
    body_html = paragraphs(body) if body else ""
    if kind in ("board", "view"):
        c = {"fen": cfg.get("fen", "start")}
        if c["fen"] == "start":
            c["fen"] = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
        if "moves" in cfg:
            c["moves"] = solution_list(cfg["moves"])
        if "arrows" in cfg:
            c["arrows"] = split_list(cfg["arrows"])
        if "marks" in cfg:
            c["marks"] = parse_marks(cfg["marks"])
        if "caption" in cfg or body_html:
            c["caption"] = inline(cfg.get("caption", "")) + body_html
        for k in ("flip", "heat", "small", "lenient"):
            if k in cfg:
                c[k] = bool_of(cfg[k])
        ctx.widgets.append({"type": "view", "cfg": c, "tb": cfg.get("tb")})
        return widget("view", c)
    if kind in ("line", "game"):
        global moves_intro_arrows
        moves_intro_arrows = []
        intro, mv, result = parse_moves(cfg.get("moves", ""))
        c = {"id": cfg.get("id") or ctx.next_id("line"), "moves": mv}
        if cfg.get("fen") and cfg["fen"] != "start":
            c["fen"] = cfg["fen"]
        if intro or cfg.get("intro") or body_html:
            c["intro"] = (inline(cfg.get("intro", "")) + " " + intro).strip() + body_html
        if moves_intro_arrows:
            c["introArrows"] = list(moves_intro_arrows)
        for k in ("title", "white", "black", "event"):
            if k in cfg:
                c[k] = inline(cfg[k])
        if result or cfg.get("result"):
            c["result"] = cfg.get("result") or result
        if "guess" in cfg:
            c["guess"] = cfg["guess"].strip()
        if "guessfrom" in cfg:
            c["guessFrom"] = int(cfg["guessfrom"])
        if "startat" in cfg:
            c["startAt"] = cfg["startat"] if cfg["startat"] == "end" else int(cfg["startat"])
        if "flip" in cfg:
            c["flip"] = bool_of(cfg["flip"])
        ctx.widgets.append({"type": "line", "cfg": c})
        return widget("line", c)
    if kind == "puzzle":
        if "lichess" in cfg:
            cfg = {**lichess_puzzle(cfg["lichess"]), "id": "lichess-" + cfg["lichess"], **cfg}
        c = {"id": cfg.get("id") or ctx.next_id("puzzle"), "fen": cfg["fen"], "solution": solution_list(cfg.get("solution", ""))}
        if "mate" in cfg:
            c["mate"] = int(cfg["mate"])
        for k in ("goal", "hint", "prompt"):
            if k in cfg:
                c[k] = inline(cfg[k])
        for k in ("alts", "also"):
            if k in cfg:
                c[k] = split_list(cfg[k])
        c["rating"] = int(cfg.get("rating", "1000"))
        c["themes"] = split_list(cfg.get("themes", ""))
        if body_html or cfg.get("explain"):
            c["explain"] = inline(cfg.get("explain", "")) + body_html
        elif "lichess" in cfg and ctx.lesson_id != "gym":
            c["explain"] = "<p>The line: <b>%s</b>.</p>" % numbered(c["fen"], c["solution"])
        ctx.widgets.append({"type": "puzzle", "cfg": c, "tb": cfg.get("tb")})
        ctx.puzzles.append(dict(c, lesson=ctx.lesson_id))
        return widget("puzzle", c)
    if kind == "play":
        c = {"id": cfg.get("id") or ctx.next_id("play"), "fen": cfg.get("fen", "start"), "goal": cfg.get("goal", "mate")}
        if c["fen"] == "start":
            c["fen"] = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
        for k in ("side", "title"):
            if k in cfg:
                c[k] = inline(cfg[k]) if k == "title" else cfg[k]
        if "goaltext" in cfg:
            c["goalText"] = inline(cfg["goaltext"])
        for k in ("limit", "level", "threshold"):
            if k in cfg:
                c[k] = int(cfg[k])
        ctx.widgets.append({"type": "play", "cfg": c, "tb": cfg.get("tb")})
        out = widget("play", c)
        return out + (('<div class="cw-after">%s</div>' % body_html) if body_html else "")
    if kind in ("squares", "quest", "attacks"):
        c = {"id": cfg.get("id") or ctx.next_id(kind)}
        for k in ("fen", "title", "goal", "square", "q"):
            if k in cfg:
                c[k] = inline(cfg[k]) if k in ("title", "goal", "q") else cfg[k]
        for k in ("seconds", "par"):
            if k in cfg:
                c[k] = int(cfg[k])
        for k in ("guarded", "coords"):
            if k in cfg:
                c[k] = bool_of(cfg[k])
        ctx.widgets.append({"type": kind, "cfg": c})
        return widget(kind, c)
    if kind == "pick":
        c = {"id": cfg.get("id") or ctx.next_id("pick"), "fen": cfg["fen"], "q": inline(cfg.get("q", "")),
             "answer": split_list(cfg.get("answer", "")), "mode": cfg.get("mode", "any")}
        if "arrows" in cfg:
            c["arrows"] = split_list(cfg["arrows"])
        if "flip" in cfg:
            c["flip"] = bool_of(cfg["flip"])
        if body_html:
            c["explain"] = body_html
        ctx.widgets.append({"type": "pick", "cfg": c})
        return widget("pick", c)
    if kind == "quiz":
        c = {"id": cfg.get("id") or ctx.next_id("quiz"), "q": inline(cfg.get("q", "")),
             "opts": [{"t": inline(t), "ok": ok} for ok, t in opts]}
        if not any(o["ok"] for o in c["opts"]):
            errors.append("%s: quiz without a correct option" % ctx.lesson_id)
        if "fen" in cfg:
            c["fen"] = cfg["fen"]
        if "arrows" in cfg:
            c["arrows"] = split_list(cfg["arrows"])
        if "marks" in cfg:
            c["marks"] = parse_marks(cfg["marks"])
        if "flip" in cfg:
            c["flip"] = bool_of(cfg["flip"])
        if "kicker" in cfg:
            c["kicker"] = cfg["kicker"]
        if body_html:
            c["explain"] = body_html
        ctx.widgets.append({"type": "quiz", "cfg": c})
        return widget("quiz", c)
    if kind == "sandbox":
        c = {"fen": cfg.get("fen", "start")}
        if c["fen"] == "start":
            c["fen"] = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
        if "arrows" in cfg:
            c["arrows"] = split_list(cfg["arrows"])
        if "prompt" in cfg:
            c["prompt"] = inline(cfg["prompt"])
        if "flip" in cfg:
            c["flip"] = bool_of(cfg["flip"])
        if "caption" in cfg or body_html:
            c["caption"] = inline(cfg.get("caption", "")) + body_html
        ctx.widgets.append({"type": "sandbox", "cfg": c})
        return widget("sandbox", c)
    if kind == "recall":
        c = {"id": cfg.get("id") or ctx.next_id("recall"), "fen": cfg["fen"], "seconds": int(cfg.get("seconds", "5"))}
        if "random" in cfg:
            c["random"] = bool_of(cfg["random"])
        if "title" in cfg:
            c["title"] = inline(cfg["title"])
        ctx.widgets.append({"type": "recall", "cfg": c})
        return widget("recall", c)
    if kind == "elo":
        ctx.widgets.append({"type": "elo", "cfg": {}})
        return widget("elo", {})
    if kind == "explorer":
        c = {"moves": cfg.get("moves", "")}
        ctx.widgets.append({"type": "explorer", "cfg": c})
        return widget("explorer", c)
    if kind == "story":
        title = inline(cfg.get("title", header or ""))
        date = inline(cfg.get("dateline", ""))
        label = inline(cfg.get("label", "")) or "True story"
        sid = "story-" + slug(title)
        ctx.stories.append({"id": sid, "title": re.sub("<[^>]+>", "", title), "date": re.sub("<[^>]+>", "", date), "label": label,
                            "lesson": ctx.lesson_id, "html": body_html})
        return (('<aside class="story" id="%s">' % sid) + '<div class="story-kicker">%s%s</div><h4 class="story-title">%s</h4>%s</aside>'
                % (label, (" · " + date) if date else "", title, body_html))
    if kind == "quote":
        text = inline(cfg.get("q", "") or " ".join(x.strip() for x in body if x.strip()))
        by = inline(cfg.get("by", ""))
        src = inline(cfg.get("source", ""))
        ctx.quotes.append({"q": re.sub("<[^>]+>", "", text), "by": re.sub("<[^>]+>", "", by)})
        return ('<figure class="quote"><blockquote>%s</blockquote><figcaption>%s%s</figcaption></figure>'
                % (text, by, (' <span class="q-src">' + src + "</span>") if src else ""))
    if kind == "key":
        text = re.sub("<[^>]+>", "", body_html).strip()
        ctx.keys.append(text)
        return '<div class="key-idea"><div class="box-label">Key idea</div>%s</div>' % body_html
    if kind in CALLOUTS:
        label = inline(cfg.get("label", "")) or CALLOUTS[kind]
        return '<div class="callout callout-%s"><div class="box-label">%s</div>%s</div>' % (kind, label, body_html)
    errors.append("%s: unknown block %r" % (ctx.lesson_id, kind))
    return ""


def render_lesson(lines, ctx):
    parts, buf = [], []
    i = 0
    while i < len(lines):
        ln = lines[i]
        m = re.match(r"^:::\s*([a-z]+)\s*(.*)$", ln)
        if m:
            parts.append(paragraphs(buf)); buf = []
            kind, header = m.group(1), m.group(2).strip()
            j = i + 1
            block = []
            while j < len(lines) and lines[j].strip() != ":::":
                block.append(lines[j]); j += 1
            if j >= len(lines):
                errors.append("%s: unclosed block %s" % (ctx.lesson_id, kind))
            parts.append(render_block(kind, header, block, ctx))
            i = j + 1
            continue
        buf.append(ln)
        i += 1
    parts.append(paragraphs(buf))
    return "\n".join(p for p in parts if p)


def word_count(htmltext):
    return len(re.sub(r"<[^>]+>", " ", htmltext).split())


def load_module(mod):
    folder = SRC / "content" / mod["id"]
    lessons = []
    if not folder.exists():
        print("note: module %s has no content yet, skipped" % mod["id"])
        return lessons
    for f in sorted(folder.glob("*.md")):
        text = f.read_text(encoding="utf-8").replace("\r\n", "\n")
        chunks = re.split(r"(?m)^# (?!#)", text)
        for ch in chunks[1:]:
            lines = ch.split("\n")
            title = lines[0].strip()
            meta, k = {}, 1
            while k < len(lines) and re.match(r"^(summary|id|optional):", lines[k]):
                key, _, val = lines[k].partition(":")
                meta[key] = val.strip(); k += 1
            lid = mod["id"] + "/" + (meta.get("id") or slug(title))
            ctx = Ctx(lid, mod["id"])
            body = render_lesson(lines[k:], ctx)
            words = word_count(body)
            interactive = sum(1 for w in ctx.widgets if w["type"] not in ("view",))
            minutes = max(3, round(words / 190 + interactive * 1.4 + sum(1 for w in ctx.widgets if w["type"] == "view") * 0.4))
            lessons.append({
                "id": lid, "title": inline(title), "summary": inline(meta.get("summary", "")), "html": body,
                "minutes": minutes, "keys": ctx.keys, "optional": bool_of(meta.get("optional", "no")),
                "_widgets": ctx.widgets, "_puzzles": ctx.puzzles, "_quotes": ctx.quotes, "_stories": ctx.stories,
                "words": words,
            })
    ids = [l["id"] for l in lessons]
    for d in set(x for x in ids if ids.count(x) > 1):
        errors.append("duplicate lesson id %s" % d)
    return lessons


def load_bank():
    ctx = Ctx("gym", "gym")
    for name in ("puzzles.md", "puzzles-lichess.md"):
        f = SRC / "data" / name
        if f.exists():
            render_lesson(f.read_text(encoding="utf-8").replace("\r\n", "\n").split("\n"), ctx)
    return ctx.puzzles, ctx.widgets


def load_openings():
    f = SRC / "data" / "openings.txt"
    out = []
    if not f.exists():
        return out
    for ln in f.read_text(encoding="utf-8").splitlines():
        if not ln.strip() or ln.startswith("#"):
            continue
        parts = [p.strip() for p in ln.split("|")]
        if len(parts) < 3:
            errors.append("bad opening line: " + ln)
            continue
        out.append({"e": parts[0], "n": parts[1], "m": parts[2], "d": inline(parts[3]) if len(parts) > 3 else ""})
    return out


def load_glossary():
    f = SRC / "data" / "glossary.md"
    out = []
    if not f.exists():
        return out
    for ln in f.read_text(encoding="utf-8").splitlines():
        if "::" in ln:
            t, _, d = ln.partition("::")
            out.append({"t": t.strip(), "d": inline(d.strip())})
    out.sort(key=lambda x: x["t"].lower())
    return out


def main():
    modules = json.loads((SRC / "modules.json").read_text(encoding="utf-8"))
    data = {"levels": LEVELS, "modules": [], "lessons": {}, "puzzles": [], "quotes": [], "openings": load_openings(),
            "glossary": load_glossary(), "stories": []}
    all_widgets = []
    stats = {"lessons": 0, "words": 0, "boards": 0, "puzzles": 0, "games": 0, "stories": 0, "true_stories": 0, "quotes": 0, "quizzes": 0, "minutes": 0}
    for mod in modules:
        lessons = load_module(mod)
        if not lessons:
            continue
        entry = {k: mod[k] for k in ("id", "title", "level", "blurb", "icon") if k in mod}
        entry["lessons"] = []
        for l in lessons:
            entry["lessons"].append({"id": l["id"], "title": l["title"], "minutes": l["minutes"], "optional": l["optional"], "summary": l["summary"]})
            data["lessons"][l["id"]] = {"html": l["html"], "keys": l["keys"]}
            data["puzzles"].extend(l["_puzzles"])
            data["quotes"].extend(l["_quotes"])
            for s in l["_stories"]:
                data["stories"].append({k: s[k] for k in ("id", "title", "date", "label", "lesson")})
            for w in l["_widgets"]:
                all_widgets.append(dict(w, where=l["id"]))
            stats["lessons"] += 1
            stats["words"] += l["words"]
            stats["minutes"] += l["minutes"]
            stats["boards"] += len(l["_widgets"])
            stats["puzzles"] += len(l["_puzzles"])
            stats["games"] += sum(1 for w in l["_widgets"] if w["type"] == "line")
            stats["quizzes"] += sum(1 for w in l["_widgets"] if w["type"] in ("quiz", "pick"))
            stats["stories"] += len(l["_stories"])
            stats["true_stories"] += sum(1 for s in l["_stories"] if s["label"] == "True story")
            stats["quotes"] += len(l["_quotes"])
        data["modules"].append(entry)
    bank, bank_widgets = load_bank()
    for p in bank:
        p["lesson"] = None
    data["puzzles"].extend(bank)
    all_widgets.extend(dict(w, where="gym") for w in bank_widgets)
    stats["bank"] = len(bank)
    sids = [s["id"] for s in data["stories"]]
    for d in set(x for x in sids if sids.count(x) > 1):
        errors.append("duplicate story id " + d)
    ids = [p["id"] for p in data["puzzles"]]
    for d in set(x for x in ids if ids.count(x) > 1):
        errors.append("duplicate puzzle id " + d)

    OUTDIR.mkdir(parents=True, exist_ok=True)
    (OUTDIR / "guide.json").write_text(json.dumps({"widgets": all_widgets, "openings": data["openings"]}, ensure_ascii=False, indent=0), encoding="utf-8")

    css = "\n".join((SRC / "styles" / n).read_text(encoding="utf-8") for n in ("app.css",))
    core = (SRC / "scripts" / "chess-core.js").read_text(encoding="utf-8")
    other = "\n".join((SRC / "scripts" / n).read_text(encoding="utf-8") for n in ("pieces.js", "board.js", "widgets.js", "app.js"))
    shell = (SRC / "shell.html").read_text(encoding="utf-8")
    payload = json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    page = (shell.replace("/*CSS*/", css)
            .replace("/*CORE*/", core.replace("</script", "<\\/script"))
            .replace("/*JS*/", other.replace("</script", "<\\/script"))
            .replace("/*DATA*/", payload))
    OUT.write_text(page, encoding="utf-8")
    print("lessons %(lessons)d | %(minutes)d min | %(words)d words | %(boards)d interactive elements | %(puzzles)d lesson puzzles + %(bank)d gym puzzles | %(games)d games/lines | %(quizzes)d questions | %(stories)d stories (%(true_stories)d true) | %(quotes)d quotes" % stats)
    print("openings %d | glossary %d | output %.0f KB" % (len(data["openings"]), len(data["glossary"]), OUT.stat().st_size / 1024))
    if errors:
        print("\nERRORS:")
        for e in errors:
            print("  " + e)
        sys.exit(1)


if __name__ == "__main__":
    main()

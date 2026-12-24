/* app.js: the guide shell: routing, progress, home, gym, explorer, analysis, glossary. */
(function () {
  'use strict';
  var GUIDE = window.GUIDE = JSON.parse(document.getElementById('guide-data').textContent);
  var Core = window.ChessCore;
  var KEY = 'chess-guide-v1';
  var main = document.getElementById('main');

  // ---------- flat lesson index ----------
  var ORDER = [], MOD_OF = {}, LESSON_META = {};
  GUIDE.modules.forEach(function (m) {
    m.lessons.forEach(function (l, i) { ORDER.push(l.id); MOD_OF[l.id] = m; LESSON_META[l.id] = l; l.index = i; });
  });
  var PUZZLES = {}; GUIDE.puzzles.forEach(function (p) { PUZZLES[p.id] = p; });

  function today(offset) { var d = new Date(); d.setDate(d.getDate() + (offset || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function h(tag, cls, parent, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; if (parent) parent.appendChild(e); return e; }
  function plain(s) { var d = document.createElement('div'); d.innerHTML = s; return d.textContent; }

  // ---------- state ----------
  var state = (function () {
    var d = null;
    try { d = JSON.parse(localStorage.getItem(KEY)); } catch (e) { d = null; }
    d = d && typeof d === 'object' ? d : {};
    var defaults = { done: {}, current: null, scroll: {}, days: [], puzzles: {}, rating: 800, ratingHist: [], quiz: {}, drills: {}, plays: {}, guesses: {}, review: {}, rushBest: 0, settings: {} };
    Object.keys(defaults).forEach(function (k) { if (d[k] === undefined || d[k] === null) d[k] = defaults[k]; });
    return d;
  })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage full or blocked */ } }

  var Settings = window.ChessSettings = {
    sound: function () { return state.settings.sound !== false; },
    apply: function () {
      var s = state.settings;
      document.documentElement.dataset.theme = s.theme || 'light';
      document.documentElement.dataset.board = s.board || 'walnut';
    }
  };
  Settings.apply();

  function practiced() {
    var t = today();
    if (state.days.indexOf(t) < 0) { state.days.push(t); state.days = state.days.slice(-400); }
    save(); renderStatus();
  }
  function streak() {
    var n = 0, set = {}; state.days.forEach(function (d) { set[d] = 1; });
    var off = set[today()] ? 0 : -1;
    while (set[today(off - n)]) n++;
    return n;
  }
  var REVIEW_STEPS = [1, 3, 7, 16];
  function dueReviews() {
    var t = today();
    return Object.keys(state.review).filter(function (id) { return state.review[id].due <= t && PUZZLES[id]; });
  }

  window.GuideProgress = {
    puzzle: function (cfg, clean, opts) {
      var rec = state.puzzles[cfg.id], res = {};
      if (!rec && !(opts && opts.rush)) {
        var r = state.rating, pr = cfg.rating || 1000;
        var exp = 1 / (1 + Math.pow(10, (pr - r) / 400));
        var k = state.ratingHist.length < 20 ? 40 : 24;
        var delta = Math.round(k * ((clean ? 1 : 0) - exp));
        state.rating = Math.max(100, r + delta);
        state.ratingHist.push(state.rating); state.ratingHist = state.ratingHist.slice(-300);
        res = { rating: state.rating, delta: delta };
        state.puzzles[cfg.id] = { solved: clean, first: clean, t: today(), n: 1 };
        if (!clean) state.review[cfg.id] = { due: today(1), step: 0 };
      } else if (rec) {
        rec.n = (rec.n || 1) + 1;
        if (clean) rec.solved = true;
        var rv = state.review[cfg.id];
        if (rv && rv.due <= today()) {
          if (clean) { rv.step++; if (rv.step >= REVIEW_STEPS.length) delete state.review[cfg.id]; else rv.due = today(REVIEW_STEPS[rv.step]); }
          else { rv.step = 0; rv.due = today(1); }
        }
      } else {
        state.puzzles[cfg.id] = { solved: clean, first: clean, t: today(), n: 1 };
      }
      practiced();
      checkBadges();
      return res;
    },
    puzzleState: function (id) { return state.puzzles[id]; },
    quiz: function (id, ok) { if (state.quiz[id] === undefined) state.quiz[id] = ok; practiced(); },
    quizState: function (id) { return state.quiz[id]; },
    drill: function (id, score) { state.drills[id] = Math.max(state.drills[id] || 0, score); practiced(); checkBadges(); },
    drillBest: function (id) { return state.drills[id] || 0; },
    play: function (id, ok) { if (ok) state.plays[id] = true; practiced(); checkBadges(); },
    guess: function (id, pct) { state.guesses[id] = Math.max(state.guesses[id] || 0, pct); practiced(); checkBadges(); },
    rating: function () { return state.rating; },
    practiced: practiced
  };

  // ---------- badges ----------
  var PIECE_FOR_LEVEL = {}; GUIDE.levels.forEach(function (l) { PIECE_FOR_LEVEL[l.n] = l.piece; });
  function moduleDone(m) { return m.lessons.filter(function (l) { return !l.optional; }).every(function (l) { return state.done[l.id]; }); }
  function badgeList() {
    var b = [];
    GUIDE.modules.forEach(function (m) { b.push({ id: 'mod-' + m.id, name: m.title, how: 'Finish every core lesson in ' + m.title, got: moduleDone(m), piece: m.icon || PIECE_FOR_LEVEL[m.level] }); });
    var solved = Object.keys(state.puzzles).filter(function (k) { return state.puzzles[k].solved; }).length;
    var plays = Object.keys(state.plays).length, guessBest = Math.max.apply(null, [0].concat(Object.keys(state.guesses).map(function (k) { return state.guesses[k]; })));
    var sqBest = 0; Object.keys(state.drills).forEach(function (k) { if (k.indexOf('~s') > 0) sqBest = Math.max(sqBest, state.drills[k]); });
    [[1, 'First checkmate', 'Win any "play it out" exercise', plays >= 1, 'k'],
      [3, 'Hat-trick', 'Win 3 "play it out" exercises', plays >= 3, 'q'],
      [0, 'Square seer', 'Score 20 or more in a square-finding drill', sqBest >= 20, 'p'],
      [0, 'Time traveller', 'Predict 70% of the moves in a famous game', guessBest >= 70, 'b'],
      [0, 'Ten puzzles', 'Solve 10 puzzles cleanly', solved >= 10, 'n'],
      [0, 'Fifty puzzles', 'Solve 50 puzzles cleanly', solved >= 50, 'n'],
      [0, 'A hundred puzzles', 'Solve 100 puzzles cleanly', solved >= 100, 'r'],
      [0, 'Rated 1200', 'Reach a puzzle rating of 1200', state.rating >= 1200, 'b'],
      [0, 'Rated 1600', 'Reach a puzzle rating of 1600', state.rating >= 1600, 'r'],
      [0, 'Rated 2000', 'Reach a puzzle rating of 2000', state.rating >= 2000, 'q'],
      [0, 'Rush 10', 'Score 10 in Puzzle Rush', state.rushBest >= 10, 'n'],
      [0, 'Rush 20', 'Score 20 in Puzzle Rush', state.rushBest >= 20, 'q'],
      [0, 'Three-day streak', 'Practise three days running', streak() >= 3, 'p'],
      [0, 'Seven-day streak', 'Practise seven days running', streak() >= 7, 'k']
    ].forEach(function (x, i) { b.push({ id: 'x' + i, name: x[1], how: x[2], got: x[3], piece: x[4] }); });
    return b;
  }
  function checkBadges() {
    var known = state.badges || {}, list = badgeList(), fresh = [];
    list.forEach(function (b) { if (b.got && !known[b.id]) { known[b.id] = today(); fresh.push(b); } });
    state.badges = known; save();
    if (fresh.length && state._badgesInit) toast('Badge earned: <b>' + esc(plain(fresh[0].name)) + '</b>');
    state._badgesInit = true;
  }

  // ---------- toast ----------
  var toastEl = document.getElementById('toast'), toastT = null;
  function toast(html) { toastEl.innerHTML = html; toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('show'); }, 2800); }

  // ---------- sidebar ----------
  function pieceIcon(p, color) { return '<span class="pi pi-' + (color || 'w') + '">' + window.ChessPieces.get(color || 'w', p) + '</span>'; }
  function lessonDoneCount(m) { return m.lessons.filter(function (l) { return state.done[l.id]; }).length; }
  function overallPct() { var core = ORDER.filter(function (id) { return !LESSON_META[id].optional; }); var d = core.filter(function (id) { return state.done[id]; }).length; return core.length ? Math.round(100 * d / core.length) : 0; }

  function renderStatus() {
    var el = document.getElementById('sideStatus'), pct = overallPct(), s = streak(), due = dueReviews().length;
    el.innerHTML = '<div class="ring" style="--p:' + pct + '"><span>' + pct + '%</span></div>' +
      '<div class="ss-lines"><div class="ss-streak"><svg viewBox="0 0 24 24" class="flame"><path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/></svg><b>' + s + '</b> day' + (s === 1 ? '' : 's') + (state.days.indexOf(today()) >= 0 ? ' · done today ✓' : '') + '</div>' +
      '<div class="ss-rating">Puzzle rating <b>' + state.rating + '</b>' + (due ? ' · <a href="#/gym/review">' + due + ' review' + (due > 1 ? 's' : '') + '</a>' : '') + '</div></div>';
  }

  function renderSidebar(activeId) {
    var tools = document.getElementById('sideTools');
    var route = location.hash || '#/';
    var links = [['#/', 'Home', '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>'],
      ['#/gym', 'Puzzle gym', '<path d="M4 9h3v6H4zM17 9h3v6h-3zM7 11h10v2H7z"/>'],
      ['#/explorer', 'Opening explorer', '<path d="M12 3v18M12 8l-6 5M12 8l6 5M6 13v5M18 13v5"/>'],
      ['#/analysis', 'Analysis board', '<path d="M4 4h16v16H4zM4 12h16M12 4v16"/>'],
      ['#/progress', 'Your progress', '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'],
      ['#/stories', 'True stories', '<path d="M12 6c-2-1.6-5-2-8-2v14c3 0 6 .4 8 2 2-1.6 5-2 8-2V4c-3 0-6 .4-8 2zM12 6v14"/>'],
      ['#/glossary', 'Glossary', '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11"/>']];
    tools.innerHTML = links.map(function (l) {
      var on = (l[0] === '#/' ? (route === '#/' || route === '#') : route.indexOf(l[0]) === 0);
      return '<a class="tool-link' + (on ? ' on' : '') + '" href="' + l[0] + '"><svg viewBox="0 0 24 24">' + l[2] + '</svg><span>' + l[1] + '</span></a>';
    }).join('');
    var lv = document.getElementById('sideLevels');
    var html = '';
    var activeMod = activeId ? MOD_OF[activeId] : null;
    GUIDE.levels.forEach(function (L) {
      var mods = GUIDE.modules.filter(function (m) { return m.level === L.n; });
      if (!mods.length) return;
      html += '<div class="lvl"><div class="lvl-head">' + pieceIcon(L.piece, 'b') + '<span>' + L.name + '</span></div>';
      mods.forEach(function (m) {
        var d = lessonDoneCount(m), tot = m.lessons.length, open = activeMod === m, mins = m.lessons.reduce(function (a, l) { return a + l.minutes; }, 0);
        html += '<div class="mod' + (open ? ' open' : '') + (d === tot ? ' complete' : '') + '"><a class="mod-link" href="#/lesson/' + m.lessons[0].id + '"><span class="mod-icon">' + pieceIcon(m.icon || L.piece, 'w') + '</span><span class="mod-text"><span class="mod-title">' + m.title + '</span><span class="mod-meta">' + tot + ' lessons · ~' + mins + ' min</span></span><span class="mod-check" style="--p:' + Math.round(100 * d / tot) + '">' + (d === tot ? '✓' : '') + '</span></a>';
        if (open) {
          html += '<div class="mod-lessons">' + m.lessons.map(function (l) {
            return '<a class="les' + (l.id === activeId ? ' on' : '') + (state.done[l.id] ? ' done' : '') + (l.optional ? ' opt' : '') + '" href="#/lesson/' + l.id + '">' + l.title + '</a>';
          }).join('') + '</div>';
        }
        html += '</div>';
      });
      html += '</div>';
    });
    lv.innerHTML = html;
    renderStatus();
    var on = lv.querySelector('.les.on');
    if (on && on.scrollIntoView) { var r = on.getBoundingClientRect(), sr = document.getElementById('sidebar').getBoundingClientRect(); if (r.top < sr.top || r.bottom > sr.bottom) on.scrollIntoView({ block: 'center' }); }
  }

  function renderSettings() {
    var el = document.getElementById('sideSettings'), s = state.settings;
    el.innerHTML = '<details><summary>Settings</summary><div class="set-row"><span>Theme</span><div class="seg" data-k="theme">' +
      ['light', 'dark'].map(function (v) { return '<button type="button" data-v="' + v + '" class="' + ((s.theme || 'light') === v ? 'on' : '') + '">' + v + '</button>'; }).join('') + '</div></div>' +
      '<div class="set-row"><span>Board</span><div class="seg" data-k="board">' + ['walnut', 'green', 'ocean', 'slate'].map(function (v) { return '<button type="button" data-v="' + v + '" class="sw sw-' + v + ((s.board || 'walnut') === v ? ' on' : '') + '" title="' + v + '"></button>'; }).join('') + '</div></div>' +
      '<div class="set-row"><span>Sound</span><div class="seg" data-k="sound">' + ['on', 'off'].map(function (v) { return '<button type="button" data-v="' + v + '" class="' + (((s.sound !== false) ? 'on' : 'off') === v ? 'on' : '') + '">' + v + '</button>'; }).join('') + '</div></div>' +
      '<button type="button" class="reset-link" id="resetAll">Reset all progress</button></details>';
    el.querySelectorAll('.seg').forEach(function (seg) {
      seg.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        var k = seg.dataset.k, v = b.dataset.v;
        state.settings[k] = k === 'sound' ? v === 'on' : v;
        save(); Settings.apply(); renderSettings();
        el.querySelector('details').open = true;
      });
    });
    var armed = null;
    document.getElementById('resetAll').onclick = function () {
      var bt = this;
      if (!armed) {
        bt.textContent = 'Click again to erase all progress';
        armed = setTimeout(function () { armed = null; bt.textContent = 'Reset all progress'; }, 4000);
        return;
      }
      clearTimeout(armed); armed = null;
      try { localStorage.removeItem(KEY); } catch (e) { /* storage unavailable */ }
      window.removeEventListener('beforeunload', save);
      location.hash = '#/'; location.reload();
    };
  }

  // ---------- pages ----------
  function setPage(cls) { main.className = 'main ' + cls; main.innerHTML = ''; window.scrollTo(0, 0); main.scrollTop = 0; }

  function nextLesson() {
    if (state.current && !state.done[state.current]) return state.current;
    for (var i = 0; i < ORDER.length; i++) if (!state.done[ORDER[i]] && !LESSON_META[ORDER[i]].optional) return ORDER[i];
    return null;
  }

  function dailyPuzzle() {
    var list = GUIDE.puzzles.filter(function (p) { return Math.abs((p.rating || 1000) - state.rating) < 350; });
    if (!list.length) list = GUIDE.puzzles;
    var t = today(), n = 0; for (var i = 0; i < t.length; i++) n = (n * 31 + t.charCodeAt(i)) >>> 0;
    return list[n % list.length];
  }
  function dailyQuote() {
    var q = GUIDE.quotes; if (!q.length) return null;
    var t = today(), n = 7; for (var i = 0; i < t.length; i++) n = (n * 17 + t.charCodeAt(i)) >>> 0;
    return q[n % q.length];
  }

  function miniBoard(parent, fen) {
    var host = h('div', 'mini-board', parent);
    var b = new window.ChessBoard(host, { movable: 'none', coords: false, orientation: new Core.Chess(fen).turn() });
    b.setFen(fen);
    return b;
  }

  function home() {
    setPage('page-home');
    renderSidebar(null);
    var nl = nextLesson(), started = Object.keys(state.done).length > 0;
    var wrap = h('div', 'home', main);
    h('header', 'home-hero', wrap,
      '<div class="kicker">A learning guide to chess</div>' +
      '<h1>From your first move to a grandmaster\'s eye.</h1>' +
      '<p class="lede">Six levels, from how the knight jumps to how Capablanca simplified and Tal set the board on fire. Every idea comes with a board you can play on: puzzles, drills, famous games to step through and guess, endings to win against the computer, and the true stories behind it all.</p>');
    if (nl) {
      var m = MOD_OF[nl], l = LESSON_META[nl], lvl = GUIDE.levels[m.level - 1];
      h('a', 'continue-card', wrap, '<div><div class="cc-kicker">' + (started ? 'Continue where you left off' : 'Start here') + '</div><div class="cc-title">' + pieceIcon(m.icon || lvl.piece, 'w') + m.title + ': ' + l.title + '</div><div class="cc-meta">' + lvl.name + ' · lesson ' + (l.index + 1) + ' of ' + m.lessons.length + ' · about ' + l.minutes + ' min</div></div><span class="cc-go">' + (started ? 'Continue' : 'Begin') + ' →</span>').href = '#/lesson/' + nl;
    }
    var row = h('section', 'today', wrap);
    var s = streak();
    var days = ''; for (var i = 6; i >= 0; i--) { var d = today(-i); days += '<span class="day' + (state.days.indexOf(d) >= 0 ? ' on' : '') + (i === 0 ? ' now' : '') + '">' + 'SMTWTFS'[new Date(d + 'T12:00').getDay()] + '</span>'; }
    h('div', 'today-card', row, '<div class="tc-kicker">Streak</div><div class="tc-big"><svg viewBox="0 0 24 24" class="flame"><path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/></svg>' + s + ' day' + (s === 1 ? '' : 's') + '</div><div class="days">' + days + '</div><p>Any lesson, puzzle, drill or review counts as a day of practice.</p>');
    var due = dueReviews().length;
    h('div', 'today-card', row, '<div class="tc-kicker">Puzzle rating</div><div class="tc-big">' + state.rating + '</div>' + sparkline(state.ratingHist) + '<p>' + (due ? '<a href="#/gym/review"><b>' + due + ' puzzle' + (due > 1 ? 's' : '') + ' to review</b></a>: missed puzzles come back after 1, 3, 7 and 16 days.' : 'Every puzzle you solve first time, without hints, raises it. Missed ones come back for review.') + '</p>');
    var pz = dailyPuzzle();
    var pc = h('div', 'today-card puzzle-card', row, '<div class="tc-kicker">Puzzle of the day</div>');
    if (pz) {
      miniBoard(pc, pz.fen);
      h('div', 'pc-goal', pc, esc(plain(pz.goal || (new Core.Chess(pz.fen).turn() === 'w' ? 'White' : 'Black') + ' to move')) + (state.puzzles[pz.id] ? ' · ✓' : ''));
      h('a', 'btn primary small', pc, 'Solve it').href = '#/gym/daily';
    }
    var q = dailyQuote();
    if (q) h('figure', 'quote home-quote', wrap, '<blockquote>' + esc(q.q) + '</blockquote><figcaption>' + esc(q.by) + '</figcaption>');

    var place = h('section', 'placement', wrap, '<div><b>Already play?</b> Jump in at your level. Earlier lessons stay open, and you can come back any time.</div>');
    var pb = h('div', 'place-btns', place);
    GUIDE.levels.forEach(function (L) {
      var first = GUIDE.modules.filter(function (m) { return m.level === L.n; })[0];
      if (!first) return;
      var a = h('a', 'place-btn', pb, pieceIcon(L.piece, 'w') + '<span>' + L.name + '</span>');
      a.href = '#/lesson/' + first.lessons[0].id;
    });

    h('h2', 'home-h2', wrap, 'Your path');
    var path = h('div', 'path', wrap);
    GUIDE.levels.forEach(function (L) {
      var mods = GUIDE.modules.filter(function (m) { return m.level === L.n; });
      if (!mods.length) return;
      var tot = 0, d = 0; mods.forEach(function (m) { tot += m.lessons.length; d += lessonDoneCount(m); });
      var card = h('div', 'level-card', path, '<div class="lc-head">' + pieceIcon(L.piece, L.n % 2 ? 'w' : 'b') + '<div><div class="lc-kicker">Level ' + L.n + '</div><div class="lc-name">' + L.name + '</div><div class="lc-tag">' + L.tag + '</div></div></div><div class="bar"><span style="width:' + (tot ? Math.round(100 * d / tot) : 0) + '%"></span></div>');
      var ul = h('div', 'lc-mods', card);
      mods.forEach(function (m) {
        var md = lessonDoneCount(m);
        var a = h('a', 'lc-mod' + (md === m.lessons.length ? ' done' : ''), ul, '<span>' + m.title + '</span><span class="lc-n">' + md + '/' + m.lessons.length + '</span>');
        a.href = '#/lesson/' + m.lessons[0].id;
        if (m.blurb) a.title = plain(m.blurb);
      });
    });
    h('h2', 'home-h2', wrap, 'Tools');
    var tools = h('div', 'tool-grid', wrap);
    [['#/gym', 'Puzzle gym', GUIDE.puzzles.length + ' puzzles: adaptive training, review, daily puzzle and a 3-minute Puzzle Rush.', 'n'],
      ['#/explorer', 'Opening explorer', GUIDE.openings.length + ' named lines. Click through the tree and read what each opening is about.', 'b'],
      ['#/analysis', 'Analysis board', 'Set up any position, play it out and ask the built-in engine for its opinion.', 'q'],
      ['#/stories', 'True stories', GUIDE.stories.length + ' stories about the people behind the moves, in one place.', 'k'],
      ['#/glossary', 'Glossary', GUIDE.glossary.length + ' terms, from "absolute pin" to "zwischenzug".', 'r']].forEach(function (t) {
      var a = h('a', 'tool-card', tools, pieceIcon(t[3], 'b') + '<div><b>' + t[1] + '</b><p>' + t[2] + '</p></div>'); a.href = t[0];
    });
    h('h2', 'home-h2', wrap, 'Badges');
    badgeShelf(wrap, 14);
    h('details', 'howto', wrap, '<summary>How this guide works</summary><ul>' +
      '<li><b>Every board is live.</b> Drag or click pieces. Right-click and drag to draw arrows, right-click a square to circle it (hold Shift for red). The grid button shows which side controls each square, and the magnifier opens the position on the analysis board.</li>' +
      '<li><b>Puzzles have hints.</b> The first hint names the idea, the second points at the piece, the third shows the move. A puzzle solved first time with no hints raises your rating; a missed one comes back for review.</li>' +
      '<li><b>Famous games can be guessed.</b> Press <i>Guess the moves</i> and play one side of a historic game, predicting each move before the master plays it.</li>' +
      '<li><b>Play it out.</b> Endgames and attacks end with a position to win (or hold) against the built-in engine. Take back moves freely.</li>' +
      '<li><b>Your progress stays on this device</b>, in your browser\'s storage. Nothing is sent anywhere.</li></ul>');
  }

  function sparkline(hist) {
    if (!hist || hist.length < 2) return '<div class="spark empty"></div>';
    var pts = hist.slice(-40), mn = Math.min.apply(null, pts), mx = Math.max.apply(null, pts), w = 200, hh = 36;
    var d = pts.map(function (v, i) { return (i ? 'L' : 'M') + (i * w / (pts.length - 1)).toFixed(1) + ',' + (mx === mn ? hh / 2 : (hh - 4 - (v - mn) / (mx - mn) * (hh - 8))).toFixed(1); }).join('');
    return '<svg class="spark" viewBox="0 0 ' + w + ' ' + hh + '" preserveAspectRatio="none"><path d="' + d + '"/></svg>';
  }

  function badgeShelf(parent, limit) {
    checkBadges();
    var list = badgeList(), shelf = h('div', 'badges', parent);
    var got = list.filter(function (b) { return b.got; }), rest = list.filter(function (b) { return !b.got; });
    got.concat(rest).slice(0, limit || 999).forEach(function (b) {
      h('div', 'badge' + (b.got ? ' got' : ''), shelf, pieceIcon(b.piece, b.got ? 'w' : 'b') + '<div><b>' + b.name + '</b><span>' + b.how + '</span></div>');
    });
    if (limit && list.length > limit) h('a', 'more-link', parent, 'See all ' + list.length + ' badges →').href = '#/progress';
  }

  // ---------- lesson ----------
  function lesson(id) {
    var meta = LESSON_META[id], data = GUIDE.lessons[id];
    if (!meta || !data) return home();
    var m = MOD_OF[id], L = GUIDE.levels[m.level - 1], idx = ORDER.indexOf(id);
    state.current = id; save();
    setPage('page-lesson');
    renderSidebar(id);
    var art = h('article', 'lesson', main);
    var dots = m.lessons.map(function (l) { return '<a class="dot' + (state.done[l.id] ? ' done' : '') + (l.id === id ? ' on' : '') + '" href="#/lesson/' + l.id + '" title="' + esc(plain(l.title)) + '"></a>'; }).join('');
    h('div', 'les-top', art, '<div class="les-kicker">' + pieceIcon(m.icon || L.piece, 'w') + '<span>' + L.name + ' · ' + m.title + '</span><span class="les-n">Lesson ' + (meta.index + 1) + ' of ' + m.lessons.length + ' · ~' + meta.minutes + ' min' + (meta.optional ? ' · optional' : '') + '</span></div><div class="dots">' + dots + '</div>');
    h('h1', 'les-title', art, meta.title);
    if (meta.summary) h('p', 'lede', art, meta.summary);
    var body = h('div', 'les-body', art, data.html);
    window.Widgets.mount(body);
    var foot = h('div', 'les-foot', art);
    var prev = ORDER[idx - 1], next = ORDER[idx + 1];
    var doneBtn = h('button', 'btn primary big', foot, state.done[id] ? 'Lesson complete ✓ · Next →' : 'Complete lesson');
    doneBtn.type = 'button';
    doneBtn.onclick = function () {
      var first = !state.done[id];
      state.done[id] = today(); practiced(); checkBadges();
      if (first) win(id); else if (next) location.hash = '#/lesson/' + next;
    };
    var nav = h('div', 'les-nav', foot);
    if (prev) h('a', 'les-prev', nav, '← ' + LESSON_META[prev].title).href = '#/lesson/' + prev;
    if (next) h('a', 'les-next', nav, LESSON_META[next].title + ' →').href = '#/lesson/' + next;
    var sc = state.scroll[id];
    if (sc) setTimeout(function () { window.scrollTo(0, sc); }, 30);
  }

  function win(id) {
    var meta = LESSON_META[id], data = GUIDE.lessons[id], m = MOD_OF[id], next = ORDER[ORDER.indexOf(id) + 1];
    var ov = h('div', 'win-ov', document.body);
    var card = h('div', 'win-card', ov);
    var modDone = moduleDone(m);
    h('div', 'win-kicker', card, modDone ? 'Module complete!' : 'Lesson complete');
    h('h2', '', card, meta.title);
    if (data.keys && data.keys.length) {
      h('div', 'win-sub', card, 'Take these with you');
      h('ul', 'win-keys', card, data.keys.slice(0, 4).map(function (k) { return '<li>' + esc(k) + '</li>'; }).join(''));
    }
    h('div', 'win-stats', card, '<span><b>' + streak() + '</b> day streak</span><span><b>' + overallPct() + '%</b> of the guide</span><span><b>' + state.rating + '</b> puzzle rating</span>');
    var row = h('div', 'win-btns', card);
    if (next) { var a = h('a', 'btn primary', row, 'Next: ' + LESSON_META[next].title + ' →'); a.href = '#/lesson/' + next; a.onclick = function () { ov.remove(); }; }
    var c = h('button', 'btn ghost', row, 'Stay here'); c.type = 'button'; c.onclick = function () { ov.remove(); };
    ov.onclick = function (e) { if (e.target === ov) ov.remove(); };
    renderSidebar(id);
  }

  // ---------- puzzle gym ----------
  function gym(mode) {
    setPage('page-gym');
    renderSidebar(null);
    var wrap = h('div', 'gym', main);
    h('div', 'kicker', wrap, 'Puzzle gym');
    h('h1', '', wrap, 'Train your tactical eye');
    h('p', 'lede', wrap, 'Tactics win games at every level. Puzzles are chosen near your rating (' + state.rating + '). Solve first time without hints to gain rating; misses come back for review.');
    var tabs = h('div', 'gym-tabs', wrap);
    var due = dueReviews();
    [['train', 'Adaptive training'], ['review', 'Review (' + due.length + ')'], ['rush', 'Puzzle Rush'], ['daily', 'Daily puzzle'], ['themes', 'By theme']].forEach(function (t) {
      var a = h('a', 'gym-tab' + ((mode || 'train') === t[0] ? ' on' : ''), tabs, t[1]); a.href = '#/gym/' + t[0];
    });
    var stage = h('div', 'gym-stage', wrap);
    h('p', 'gym-credit muted', wrap, 'Many of these puzzles come from the open <a href="https://database.lichess.org/#puzzles" target="_blank" rel="noopener">Lichess puzzle database</a> (CC0), taken from real games.');
    var m = mode || 'train';
    if (m === 'rush') return rush(stage);
    if (m === 'themes') return themes(stage);
    if (m === 'daily') { var dp = dailyPuzzle(); return runPuzzle(stage, dp, function () { gymNext(stage, null, 'Back to training', '#/gym/train'); }); }
    if (m === 'review') {
      if (!due.length) { h('div', 'empty-note', stage, 'Nothing to review right now. Missed puzzles come back here after 1, 3, 7 and 16 days.'); return; }
      return runPuzzle(stage, PUZZLES[due[0]], function () { gymNext(stage, function () { gym('review'); }); });
    }
    var th = m.indexOf('theme:') === 0 ? m.slice(6) : null;
    var p = pickPuzzle(th);
    if (!p) { h('div', 'empty-note', stage, 'You have solved every puzzle here. Try Puzzle Rush, or review.'); return; }
    runPuzzle(stage, p, function () { gymNext(stage, function () { gym(m); }); });
  }
  function gymNext(stage, fn, label, href) {
    var b = h(href ? 'a' : 'button', 'btn primary gym-next', stage, label || 'Next puzzle →');
    if (href) b.href = href; else { b.type = 'button'; b.onclick = fn; }
  }
  function pickPuzzle(theme) {
    var pool = GUIDE.puzzles.filter(function (p) { return !state.puzzles[p.id] && (!theme || (p.themes || []).indexOf(theme) >= 0); });
    if (!pool.length) pool = GUIDE.puzzles.filter(function (p) { return (!state.puzzles[p.id] || !state.puzzles[p.id].solved) && (!theme || (p.themes || []).indexOf(theme) >= 0); });
    if (!pool.length) return null;
    pool.sort(function (a, b) { return Math.abs(a.rating - state.rating - 50) - Math.abs(b.rating - state.rating - 50); });
    var top = pool.slice(0, Math.min(6, pool.length));
    return top[Math.floor(Math.random() * top.length)];
  }
  function runPuzzle(stage, p, after, opts) {
    var host = h('div', 'cw cw-puzzle gym-puzzle', stage);
    if (p.lesson && LESSON_META[p.lesson]) h('div', 'gym-from', stage, 'From the lesson <a href="#/lesson/' + p.lesson + '">' + LESSON_META[p.lesson].title + '</a>' + (p.themes && p.themes.length ? ' · ' + p.themes.map(themeName).join(', ') : ''));
    else if (p.themes && p.themes.length) h('div', 'gym-from', stage, 'Themes: ' + p.themes.map(themeName).join(', '));
    host.classList.add('cw-ready');
    window.Widgets.puzzle(host, p, Object.assign({ onDone: function (ok) { if (after) after(ok); } }, opts || {}));
  }
  var THEME_NAMES = {};
  function themeName(t) { return THEME_NAMES[t] || t.replace(/-/g, ' '); }
  function themes(stage) {
    var counts = {};
    GUIDE.puzzles.forEach(function (p) { (p.themes || []).forEach(function (t) { counts[t] = (counts[t] || 0) + 1; }); });
    var grid = h('div', 'theme-grid', stage);
    Object.keys(counts).sort().forEach(function (t) {
      var solved = GUIDE.puzzles.filter(function (p) { return (p.themes || []).indexOf(t) >= 0 && state.puzzles[p.id] && state.puzzles[p.id].solved; }).length;
      var a = h('a', 'theme-chip', grid, '<b>' + esc(themeName(t)) + '</b><span>' + solved + ' / ' + counts[t] + '</span>');
      a.href = '#/gym/theme:' + t;
    });
  }
  function rush(stage) {
    var intro = h('div', 'rush-intro', stage, '<h2>Puzzle Rush</h2><p>Three minutes. Puzzles start easy and get harder. A wrong move costs a life, and three lives are all you get. Your best: <b>' + state.rushBest + '</b>.</p>');
    var b = h('button', 'btn primary', intro, 'Start the clock'); b.type = 'button';
    b.onclick = function () {
      stage.innerHTML = '';
      var hud = h('div', 'rush-hud', stage), area = h('div', 'rush-area', stage);
      var score = 0, lives = 3, t0 = Date.now(), over = false, used = {};
      var pool = GUIDE.puzzles.slice().sort(function (a, b) { return a.rating - b.rating; });
      var tick = setInterval(draw, 250);
      function draw() {
        var left = Math.max(0, 180 - Math.floor((Date.now() - t0) / 1000));
        hud.innerHTML = '<span class="rh-time">' + Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0') + '</span><span class="rh-score">' + score + '</span><span class="rh-lives">' + '♥'.repeat(lives) + '<i>' + '♥'.repeat(3 - lives) + '</i></span>';
        if (left <= 0 || !document.body.contains(hud)) end();
      }
      function nextP() {
        if (over) return;
        var target = 600 + score * 90;
        var cands = pool.filter(function (p) { return !used[p.id]; });
        if (!cands.length) return end();
        cands.sort(function (a, b) { return Math.abs(a.rating - target) - Math.abs(b.rating - target); });
        var p = cands[Math.floor(Math.random() * Math.min(3, cands.length))];
        used[p.id] = 1;
        area.innerHTML = '';
        runPuzzle(area, p, function (ok) {
          if (over) return;
          if (ok) score++; else lives--;
          draw();
          if (lives <= 0) return end();
          setTimeout(nextP, ok ? 350 : 1100);
        }, { rush: true, hideRating: true, compact: false });
      }
      function end() {
        if (over) return; over = true; clearInterval(tick);
        var best = score > state.rushBest;
        state.rushBest = Math.max(state.rushBest, score); save(); practiced(); checkBadges();
        area.innerHTML = '';
        var e = h('div', 'rush-end', area, '<h2>' + score + ' solved</h2><p>' + (best ? 'A new personal best!' : 'Your best is ' + state.rushBest + '.') + '</p>');
        var again = h('button', 'btn primary', e, 'Go again'); again.type = 'button'; again.onclick = function () { gym('rush'); };
      }
      draw(); nextP();
    };
  }

  // ---------- explorer / analysis / glossary / progress ----------
  function explorerPage(moves) {
    setPage('page-tool'); renderSidebar(null);
    var w = h('div', 'tool-page', main);
    h('div', 'kicker', w, 'Opening explorer');
    h('h1', '', w, 'Walk the opening tree');
    h('p', 'lede', w, 'Every named line in the guide\'s opening book, as a tree. Make moves on the board or pick from the list; blue arrows show the book moves from here. The opening lessons explain the ideas behind the moves.');
    var host = h('div', 'cw cw-explorer', w);
    host.classList.add('cw-ready');
    window.Widgets.explorer(host, { moves: moves || '' });
  }
  function analysisPage(fen) {
    setPage('page-tool'); renderSidebar(null);
    var w = h('div', 'tool-page', main);
    h('div', 'kicker', w, 'Analysis board');
    h('h1', '', w, 'Try anything');
    h('p', 'lede', w, 'Play moves for both sides, go back and forth, load a FEN, and switch the engine on for an evaluation and its preferred line. Evaluations are in pawns: +1.00 means White is roughly a pawn better.');
    var host = h('div', 'cw cw-analysis', w);
    host.classList.add('cw-ready');
    var ok = fen && !Core.validateFen(fen);
    window.Widgets.analysis(host, { fen: ok ? fen : null });
  }
  // ---------- stories ----------
  function storiesPage() {
    setPage('page-tool'); renderSidebar(null);
    var w = h('div', 'tool-page', main);
    h('div', 'kicker', w, 'Stories');
    h('h1', '', w, 'The people behind the moves');
    var n = GUIDE.stories.filter(function (s) { return s.label === 'True story'; }).length;
    h('p', 'lede', w, n + ' true stories, and ' + (GUIDE.stories.length - n) + ' legends that are marked as such. Each one opens in its lesson, next to the board it belongs to.');
    var inp = h('input', 'gl-search', w); inp.placeholder = 'Search by title, place or year…'; inp.type = 'search'; inp.setAttribute('aria-label', 'Search the stories');
    var list = h('div', 'st-list', w);
    function draw() {
      var q = inp.value.trim().toLowerCase(), html = '';
      GUIDE.modules.forEach(function (m) {
        var hits = GUIDE.stories.filter(function (s) {
          return MOD_OF[s.lesson] === m && (!q || plain(s.title + ' ' + s.date + ' ' + LESSON_META[s.lesson].title).toLowerCase().indexOf(q) >= 0);
        });
        if (!hits.length) return;
        html += '<h2 class="st-mod">' + m.title + '</h2><ul class="st-items">' + hits.map(function (s) {
          return '<li><a href="#/stories/' + s.id + '"><b>' + s.title + '</b><span>' + (s.label === 'True story' ? '' : s.label + ' · ') + s.date + '</span></a></li>';
        }).join('') + '</ul>';
      });
      list.innerHTML = html || '<p class="muted">No matching stories.</p>';
    }
    inp.oninput = draw; draw();
  }
  function openStory(id) {
    var s = GUIDE.stories.filter(function (x) { return x.id === id; })[0];
    if (!s) return storiesPage();
    lesson(s.lesson);
    setTimeout(function () { var el = document.getElementById(id); if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 90); }, 60);
  }

  function glossaryPage() {
    setPage('page-tool'); renderSidebar(null);
    var w = h('div', 'tool-page', main);
    h('div', 'kicker', w, 'Glossary');
    h('h1', '', w, 'The language of chess');
    var inp = h('input', 'gl-search', w); inp.placeholder = 'Search ' + GUIDE.glossary.length + ' terms…'; inp.type = 'search'; inp.setAttribute('aria-label', 'Search the glossary');
    var list = h('dl', 'gl-list', w);
    function draw() {
      var q = inp.value.trim().toLowerCase();
      list.innerHTML = GUIDE.glossary.filter(function (g) { return !q || g.t.toLowerCase().indexOf(q) >= 0 || plain(g.d).toLowerCase().indexOf(q) >= 0; })
        .map(function (g) { return '<dt>' + esc(g.t) + '</dt><dd>' + g.d + '</dd>'; }).join('') || '<p class="muted">No matching terms.</p>';
    }
    inp.oninput = draw; draw();
  }
  function progressPage() {
    setPage('page-tool'); renderSidebar(null);
    var w = h('div', 'tool-page', main);
    h('div', 'kicker', w, 'Your progress');
    h('h1', '', w, 'How far you have come');
    var solved = Object.keys(state.puzzles).filter(function (k) { return state.puzzles[k].solved; }).length;
    var done = Object.keys(state.done).length;
    h('div', 'stat-row', w, '<div><b>' + done + '</b><span>lessons of ' + ORDER.length + '</span></div><div><b>' + solved + '</b><span>puzzles solved</span></div><div><b>' + state.rating + '</b><span>puzzle rating</span></div><div><b>' + streak() + '</b><span>day streak</span></div><div><b>' + state.rushBest + '</b><span>best Rush</span></div>');
    h('h2', 'home-h2', w, 'Puzzle rating');
    h('div', 'rating-chart', w, sparkline(state.ratingHist.length > 1 ? state.ratingHist : [state.rating, state.rating]));
    h('h2', 'home-h2', w, 'Levels');
    GUIDE.levels.forEach(function (L) {
      var mods = GUIDE.modules.filter(function (m) { return m.level === L.n; });
      var tot = 0, d = 0; mods.forEach(function (m) { tot += m.lessons.length; d += lessonDoneCount(m); });
      h('div', 'lvl-row', w, pieceIcon(L.piece, 'w') + '<span class="lr-name">' + L.name + '</span><div class="bar"><span style="width:' + (tot ? Math.round(100 * d / tot) : 0) + '%"></span></div><span class="lr-n">' + d + '/' + tot + '</span>');
    });
    h('h2', 'home-h2', w, 'Badges');
    badgeShelf(w);
  }

  window.GuideApp = { openAnalysis: function (fen) { location.hash = '#/analysis/' + encodeURIComponent(fen); } };

  // ---------- router ----------
  var lastRoute = null;
  function route() {
    if (lastRoute && lastRoute.indexOf('#/lesson/') === 0) { state.scroll[lastRoute.slice(9)] = window.scrollY; save(); }
    var hsh = location.hash || '#/';
    lastRoute = hsh;
    document.body.classList.remove('nav-open');
    var m;
    if ((m = /^#\/lesson\/(.+)$/.exec(hsh))) return lesson(decodeURIComponent(m[1]));
    if ((m = /^#\/gym(?:\/(.+))?$/.exec(hsh))) return gym(m[1] ? decodeURIComponent(m[1]) : null);
    if ((m = /^#\/explorer(?:\/(.+))?$/.exec(hsh))) return explorerPage(m[1] ? decodeURIComponent(m[1]) : '');
    if ((m = /^#\/analysis(?:\/(.+))?$/.exec(hsh))) return analysisPage(m[1] ? decodeURIComponent(m[1]) : null);
    if (hsh === '#/stories') return storiesPage();
    if ((m = /^#\/stories\/(.+)$/.exec(hsh))) return openStory(decodeURIComponent(m[1]));
    if (hsh === '#/glossary') return glossaryPage();
    if (hsh === '#/progress') return progressPage();
    return home();
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('scroll', function () { var hs = location.hash; if (hs.indexOf('#/lesson/') === 0) state.scroll[hs.slice(9)] = window.scrollY; });
  window.addEventListener('beforeunload', save);
  document.getElementById('navToggle').onclick = function () { var open = document.body.classList.toggle('nav-open'); this.setAttribute('aria-expanded', open); };
  renderSettings();
  checkBadges();
  route();
})();

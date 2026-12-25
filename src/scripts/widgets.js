/* widgets.js: interactive lesson elements built on ChessBoard + ChessCore.
   Each element <div class="cw" data-w="TYPE" data-cfg='JSON'> is mounted by Widgets.mount(root). */
(function (root) {
  'use strict';
  var Core = root.ChessCore, Board = root.ChessBoard, Sound = root.ChessSound;
  var Chess = Core.Chess;

  function P() { return root.GuideProgress || { puzzle: function () {}, quiz: function () {}, drill: function () {}, play: function () {}, guess: function () {}, rating: function () { return 1000; }, practiced: function () {} }; }
  function h(tag, cls, parent, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    if (parent) parent.appendChild(e);
    return e;
  }
  function btn(parent, label, cls, onclick, title) {
    var b = h('button', 'cw-btn ' + (cls || ''), parent, label);
    b.type = 'button';
    if (title) { b.title = title; b.setAttribute('aria-label', title); }
    if (onclick) b.addEventListener('click', onclick);
    return b;
  }
  function stripSan(s) { return String(s || '').replace(/[+#!?=]/g, '').replace(/0/g, 'O').trim(); }
  function sameMove(a, b) { return stripSan(a) === stripSan(b); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var ICON = {
    first: '<svg viewBox="0 0 24 24"><path d="M6 5v14M18 6l-8 6 8 6z"/></svg>',
    prev: '<svg viewBox="0 0 24 24"><path d="M15 6l-7 6 7 6z"/></svg>',
    next: '<svg viewBox="0 0 24 24"><path d="M9 6l7 6-7 6z"/></svg>',
    last: '<svg viewBox="0 0 24 24"><path d="M18 5v14M6 6l8 6-8 6z"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24"><path d="M7 5h3v14H7zM14 5h3v14h-3z"/></svg>',
    flip: '<svg viewBox="0 0 24 24"><path d="M7 4v13M4 14l3 3 3-3M17 20V7M14 10l3-3 3 3"/></svg>',
    heat: '<svg viewBox="0 0 24 24"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/></svg>',
    lens: '<svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6"/><path d="M15 15l5 5"/></svg>',
    reset: '<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 3-6.2M4 4v5h5"/></svg>',
    bulb: '<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>',
    eye: '<svg viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    undo: '<svg viewBox="0 0 24 24"><path d="M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/></svg>'
  };

  // ---------- engine service (Web Worker when possible) ----------
  var Engine = (function () {
    var worker = null, failed = false, reqId = 0, pending = {};
    function init() {
      if (worker || failed) return;
      try {
        var tag = document.getElementById('chess-core-src');
        var src = tag && tag.textContent;
        if (!src || src.length < 2000) { failed = true; return; }
        var glue = '\nself.onmessage=function(e){var d=e.data;try{var c=new self.ChessCore.Chess(d.fen);(d.moves||[]).forEach(function(m){c.move(m);});self.postMessage({id:d.id,r:c.think(d.opts)});}catch(err){self.postMessage({id:d.id,err:String(err)});}};';
        worker = new Worker(URL.createObjectURL(new Blob([src + glue], { type: 'text/javascript' })));
        worker.onmessage = function (e) {
          var p = pending[e.data.id]; delete pending[e.data.id];
          if (!p) return;
          if (e.data.err) p.fallback(); else p.resolve(e.data.r);
        };
        worker.onerror = function () {
          failed = true; worker = null;
          var ps = pending; pending = {};
          Object.keys(ps).forEach(function (k) { ps[k].fallback(); });
        };
      } catch (e) { failed = true; worker = null; }
    }
    function think(fen, moves, opts) {
      init();
      return new Promise(function (resolve, reject) {
        function run() {
          setTimeout(function () {
            try {
              var c = new Chess(fen); (moves || []).forEach(function (m) { c.move(m); });
              resolve(c.think({ timeMs: Math.min(opts.timeMs || 500, 900), depth: opts.depth, analyse: opts.analyse }));
            } catch (e) { reject(e); }
          }, 30);
        }
        if (!worker) return run();
        var id = ++reqId;
        pending[id] = { resolve: resolve, reject: reject, fallback: run };
        worker.postMessage({ id: id, fen: fen, moves: moves || [], opts: opts });
      });
    }
    return { think: think };
  })();

  function evalText(r) {
    if (!r) return '';
    if (r.mate) return (r.mate > 0 ? '#' : '#-') + Math.abs(r.mate);
    var v = r.score / 100;
    return (v > 0 ? '+' : '') + v.toFixed(2);
  }

  function heatMap(game) {
    var out = {}, pos = game.pos;
    for (var i = 0; i < 64; i++) {
      var w = pos.attackersOf(i, 0).length, b = pos.attackersOf(i, 1).length;
      var n = Core.sqName(i);
      if (w > b) out[n] = 'w' + Math.min(3, w - b);
      else if (b > w) out[n] = 'b' + Math.min(3, b - w);
      else if (w) out[n] = 'c';
    }
    return out;
  }

  function frame(el, opts) {
    el.classList.add('cw-ready');
    var wrap = h('div', 'cw-frame' + (opts && opts.side ? ' has-side' : ''), el);
    var left = h('div', 'cw-left', wrap);
    var boardHost = h('div', 'cw-boardhost', left);
    var side = opts && opts.side ? h('div', 'cw-side', wrap) : null;
    return { wrap: wrap, left: left, boardHost: boardHost, side: side };
  }

  function toolbar(parent, board, extra) {
    var tb = h('div', 'cw-toolbar', parent);
    btn(tb, ICON.flip, 'icon', function () { board.flip(); }, 'Flip board');
    var heatOn = false;
    btn(tb, ICON.heat, 'icon', function () {
      heatOn = !heatOn; this.classList.toggle('on', heatOn);
      board.setHeat(heatOn ? heatMap(board.game) : null);
      board._heatOn = heatOn;
    }, 'Show which side controls each square');
    btn(tb, ICON.lens, 'icon', function () {
      if (root.GuideApp) root.GuideApp.openAnalysis(board.game.fen());
    }, 'Open this position on the analysis board');
    if (extra) extra(tb);
    return tb;
  }
  function refreshHeat(board) { if (board._heatOn) board.setHeat(heatMap(board.game)); }

  function parseArrows(list) {
    return (list || []).map(function (a) {
      var parts = a.split(':');
      return { from: parts[0].slice(0, 2), to: parts[0].slice(2, 4), color: parts[1] || 'green' };
    });
  }

  // ---------- VIEW: a static position with marks ----------
  function view(el, cfg) {
    var game = new Chess(cfg.fen || Core.START_FEN, { lenient: !!cfg.lenient });
    var last = null;
    (cfg.moves || []).forEach(function (m) { var mo = game.move(m); if (mo) last = { from: mo.from, to: mo.to }; });
    var f = frame(el, {});
    if (cfg.small) el.classList.add('cw-small');
    var board = new Board(f.boardHost, { orientation: cfg.flip ? 'b' : 'w', movable: 'none' });
    board.setGame(game, { lastMove: last });
    board.setArrows(parseArrows(cfg.arrows));
    board.setMarks(cfg.marks || {});
    if (cfg.heat) { board._heatOn = true; board.setHeat(heatMap(game)); }
    var tb = toolbar(f.left, board);
    if (cfg.heat) tb.children[1].classList.add('on');
    if (cfg.caption) h('div', 'cw-caption', f.left, cfg.caption);
  }

  // ---------- LINE: step through a game or opening line ----------
  function line(el, cfg) {
    var f = frame(el, { side: true });
    var start = cfg.fen || Core.START_FEN;
    var g = new Chess(start), fens = [g.fen()], lasts = [null], sans = [], bad = null;
    (cfg.moves || []).forEach(function (mv, i) {
      if (bad !== null) return;
      var mo = g.move(mv.san);
      if (!mo) { bad = i; return; }
      fens.push(g.fen()); lasts.push({ from: mo.from, to: mo.to }); sans.push(mo.san);
    });
    if (bad !== null) h('div', 'cw-error', f.side, 'Move list error at ' + esc(cfg.moves[bad].san));
    var startTurn = new Chess(start).turn(), startNo = new Chess(start).pos.fullmove;
    var ply = cfg.startAt === 'end' ? sans.length : (cfg.startAt || 0);
    var orientation = cfg.flip ? 'b' : 'w';
    var board = new Board(f.boardHost, { orientation: orientation, movable: 'both', onMove: onUserMove });
    var tb = toolbar(f.left, board);
    var nav = h('div', 'cw-nav', f.left);
    btn(nav, ICON.first, 'icon', function () { go(0); }, 'Start');
    btn(nav, ICON.prev, 'icon', function () { go(ply - 1); }, 'Previous move');
    var playBtn = btn(nav, ICON.play, 'icon', togglePlay, 'Auto-play');
    btn(nav, ICON.next, 'icon', function () { go(ply + 1); }, 'Next move');
    btn(nav, ICON.last, 'icon', function () { go(sans.length); }, 'End');

    if (cfg.title || cfg.white) {
      var head = h('div', 'cw-gamehead', f.side);
      if (cfg.title) h('div', 'cw-gametitle', head, cfg.title);
      if (cfg.white) h('div', 'cw-players', head, '<span class="pw">' + cfg.white + '</span> <span class="vs">vs</span> <span class="pb">' + cfg.black + '</span>');
      if (cfg.event) h('div', 'cw-event', head, cfg.event + (cfg.result ? ' · <b>' + cfg.result + '</b>' : ''));
    }
    var guessBar = h('div', 'cw-guessbar', f.side);
    var guessFb = h('div', 'cw-guessfb', f.side);
    guessFb.hidden = true;
    var comment = h('div', 'cw-comment', f.side);
    var list = h('div', 'cw-movelist', f.side);
    var explore = h('div', 'cw-explore', f.side);
    explore.hidden = true;

    // guess-the-move mode
    var guess = null;
    if (cfg.guess) {
      var gb = btn(guessBar, 'Guess the moves', 'primary small', function () { startGuess(); });
      h('span', 'cw-guesshint', guessBar, 'Play as ' + (cfg.guess === 'b' ? 'Black' : 'White') + ': predict each move before it happens.');
    } else guessBar.hidden = true;

    var moveEls = [], numEls = [];
    function buildList() {
      list.innerHTML = '';
      moveEls = []; numEls = [];
      var no = startNo, white = startTurn === 'w';
      if (!white) h('span', 'mv-no', list, no + '…');
      sans.forEach(function (s, i) {
        if (white) numEls[i] = h('span', 'mv-no', list, no + '.');
        var b = h('button', 'mv', list, s);
        b.type = 'button';
        if (cfg.moves[i].c) b.classList.add('has-c');
        b.addEventListener('click', function () { if (!guess) go(i + 1); });
        moveEls.push(b);
        if (!white) no++;
        white = !white;
      });
      if (cfg.result) h('span', 'mv-result', list, cfg.result);
    }
    buildList();

    var exploring = null;
    function go(n, anim) {
      if (n < 0 || n > sans.length) return;
      exploring = null; explore.hidden = true;
      var animate = anim !== false && n === ply + 1;
      ply = n;
      board.setFen(fens[ply], { lastMove: lasts[ply], animate: animate });
      var mv = ply > 0 ? cfg.moves[ply - 1] : null;
      board.setArrows(parseArrows(mv ? mv.a : cfg.introArrows));
      board.setMarks(mv && mv.m ? mv.m : {});
      refreshHeat(board);
      var text = ply === 0 ? (cfg.intro || '') : (mv.c || '');
      if (guess) text = guess.msg || '';
      comment.innerHTML = text ? text : '<span class="muted">' + (ply === 0 ? 'Press ▶ or use the arrow keys to step through the moves. You can also make your own moves on the board to explore.' : '') + '</span>';
      comment.classList.toggle('empty', !text);
      moveEls.forEach(function (b, i) {
        b.classList.toggle('cur', i === ply - 1);
        b.classList.toggle('future', !!guess && i >= ply);
        if (numEls[i]) numEls[i].classList.toggle('future', !!guess && i >= ply);
      });
      list.classList.toggle('guessing', !!guess);
      if (moveEls[ply - 1]) {
        var lr = list.getBoundingClientRect(), br = moveEls[ply - 1].getBoundingClientRect();
        if (br.top < lr.top || br.bottom > lr.bottom) list.scrollTop += br.top - lr.top - 40;
      }
      if (animate && sans[ply - 1]) { if (/x/.test(sans[ply - 1])) Sound.capture(); else Sound.move(); }
    }

    var timer = null;
    function togglePlay() {
      if (timer) { clearInterval(timer); timer = null; playBtn.innerHTML = ICON.play; return; }
      if (ply >= sans.length) go(0);
      playBtn.innerHTML = ICON.pause;
      timer = setInterval(function () {
        if (ply >= sans.length || !document.body.contains(el)) { clearInterval(timer); timer = null; playBtn.innerHTML = ICON.play; return; }
        go(ply + 1);
      }, 1300);
    }

    function onUserMove(mo) {
      if (guess) return guessMove(mo);
      if (!exploring && ply < sans.length && sameMove(mo.san, sans[ply])) { go(ply + 1); return 'handled'; }
      if (!exploring) { exploring = { base: ply, moves: [] }; }
      exploring.moves.push(mo.san);
      explore.hidden = false;
      explore.innerHTML = '';
      h('div', 'cw-explore-title', explore, 'Your line: <b>' + esc(exploring.moves.join(' ')) + '</b>');
      btn(explore, 'Back to the game', 'small', function () { go(exploring ? exploring.base : ply, false); });
      var evalBox = h('span', 'cw-evalbox', explore);
      btn(explore, 'Ask the engine', 'small ghost', function () {
        evalBox.textContent = 'thinking…';
        var gg = board.game;
        Engine.think(gg.fen(), [], { timeMs: 900, analyse: true }).then(function (r) {
          if (!r) { evalBox.textContent = gg.isCheckmate() ? 'Checkmate.' : 'Game over.'; return; }
          evalBox.innerHTML = '<b>' + evalText(r) + '</b> best: ' + esc(r.pv.slice(0, 5).join(' '));
          board.setArrows([{ from: r.from, to: r.to, color: 'blue' }]);
        });
      });
      setTimeout(function () { refreshHeat(board); }, 0);
      board.setArrows([]);
      return true;
    }

    function startGuess() {
      if (timer) togglePlay();
      var side = cfg.guess === 'b' ? 'b' : 'w';
      board.setOrientation(side);
      guess = { side: side, right: 0, total: 0, msg: 'Your move: what would you play here?' };
      guessFb.hidden = true;
      board.movable = side;
      var from = cfg.guessFrom || 0;
      go(from, false);
      advanceOpponent();
      guessBar.innerHTML = '';
      guess.score = h('span', 'cw-guessscore', guessBar, '0 / 0');
      btn(guessBar, 'Stop guessing', 'small ghost', stopGuess);
    }
    function stopGuess() {
      guess = null; board.movable = 'both'; guessFb.hidden = true;
      guessBar.innerHTML = '';
      btn(guessBar, 'Guess the moves', 'primary small', startGuess);
      go(ply, false);
    }
    function advanceOpponent() {
      if (!guess) return;
      if (ply >= sans.length) return finishGuess();
      var turnSide = new Chess(fens[ply]).turn();
      if (turnSide !== guess.side) {
        setTimeout(function () { if (!guess) return; go(ply + 1); guess.msg = (cfg.moves[ply - 1].c || '') + '<div class="cw-yourmove">Your move.</div>'; comment.innerHTML = guess.msg; if (ply >= sans.length) finishGuess(); }, 650);
      }
    }
    function guessMove(mo) {
      var want = sans[ply];
      guess.total++;
      var ok = sameMove(mo.san, want);
      if (ok) { guess.right++; Sound.good(); }
      else Sound.bad();
      var c = cfg.moves[ply].c || '';
      guessFb.hidden = false;
      guessFb.innerHTML = ok ? '<div class="cw-good">Yes! ' + esc(want) + ' was played.</div>' : '<div class="cw-bad">You chose ' + esc(mo.san) + '. The game went <b>' + esc(want) + '</b>.</div>';
      guess.msg = c;
      guess.score.textContent = guess.right + ' / ' + guess.total;
      go(ply + 1, false);
      board.lastMove = lasts[ply];
      board.render(lasts[ply]);
      if (ply >= sans.length) finishGuess(); else advanceOpponent();
      return 'handled';
    }
    function finishGuess() {
      if (!guess) return;
      var pct = guess.total ? Math.round(100 * guess.right / guess.total) : 0;
      comment.innerHTML = (cfg.moves[sans.length - 1].c || '') + '<div class="cw-good">Finished: you found ' + guess.right + ' of ' + guess.total + ' moves (' + pct + '%).</div>';
      P().guess(cfg.id, pct);
      board.movable = 'none';
    }

    el.tabIndex = 0;
    el.addEventListener('keydown', function (e) {
      if (guess) return;
      if (e.key === 'ArrowRight') { go(ply + 1); e.preventDefault(); }
      else if (e.key === 'ArrowLeft') { go(ply - 1); e.preventDefault(); }
      else if (e.key === 'Home') { go(0); e.preventDefault(); }
      else if (e.key === 'End') { go(sans.length); e.preventDefault(); }
    });
    if (cfg.flip) board.setOrientation('b');
    go(ply, false);
    void tb;
  }

  // ---------- PUZZLE ----------
  function minMate(game, maxN) {
    for (var n = 1; n <= maxN; n++) { var r = game.pos.mateIn(n, 150000); if (r === -1) return 99; if (r) return n; }
    return 99;
  }
  function puzzle(el, cfg, opts) {
    opts = opts || {};
    var f = frame(el, { side: !opts.compact });
    var game = new Chess(cfg.fen), side = game.turn();
    var sol = cfg.solution || [];
    var ply = 0, dynamic = false, userMoves = 0, mistakes = 0, hints = 0, finished = false, busy = false;
    var board = new Board(f.boardHost, { orientation: side, movable: side, onMove: onMove });
    board.setGame(game, {});
    var panel = f.side || h('div', 'cw-side compact', f.left);
    var head = h('div', 'cw-pzhead', panel);
    var turnDot = h('span', 'turn-dot ' + side, head);
    void turnDot;
    h('span', 'cw-pzgoal', head, cfg.goal || ((side === 'w' ? 'White' : 'Black') + ' to move'));
    if (cfg.rating && !opts.hideRating) h('span', 'cw-pzrating', head, cfg.rating);
    var status = h('div', 'cw-status', panel, cfg.prompt || 'Find the best move.');
    var ctr = h('div', 'cw-ctrls', panel);
    var hintBtn = btn(ctr, ICON.bulb + ' Hint', 'small', hint);
    var showBtn = btn(ctr, ICON.eye + ' Solution', 'small ghost', showSolution);
    btn(ctr, ICON.reset + ' Retry', 'small ghost', reset);
    var expl = h('div', 'cw-explain', panel);
    expl.hidden = true;
    toolbar(f.left, board);
    var prior = P().puzzleState ? P().puzzleState(cfg.id) : null;
    if (prior && prior.solved && !opts.rush) h('div', 'cw-solvedbadge', head, '✓ solved');

    function say(html, kind) { status.innerHTML = html; status.className = 'cw-status' + (kind ? ' ' + kind : ''); }
    function remaining() { return (cfg.mate || 0) - userMoves; }

    // is this move in cfg.alts / cfg.also for the solver's current turn? ('Rxc4@2' = at the second move)
    function listed(list, san) {
      var turnNo = Math.floor(ply / 2) + 1;
      return !dynamic && !!list && list.some(function (a) { var p = a.split('@'); return (+p[1] || 1) === turnNo && sameMove(p[0], san); });
    }
    function missText() {
      var th = cfg.themes || [], has = function (t) { return th.indexOf(t) >= 0; };
      if (ply > 0) return 'Not the follow-up. What did your last move make possible?';
      if (has('defence')) return 'Not quite. What is your opponent attacking, and does your move deal with it?';
      if (/draw|hold/i.test(cfg.goal || '')) return 'Not quite. Look for the move that saves the game.';
      return 'Not quite. Look again: checks, captures and threats first.';
    }

    function onMove(mo) {
      if (finished || busy) return false;
      var expected = dynamic ? null : sol[ply];
      var ok = false, altDone = false;
      if (expected && sameMove(mo.san, expected)) ok = true;
      else if (listed(cfg.alts, mo.san)) { ok = true; altDone = true; }
      else if (cfg.mate) {
        var t = new Chess(game.fen());
        t.move(mo.san);
        if (t.isCheckmate()) ok = true;
        else if (remaining() > 1) {
          var replies = t.moves(), good = replies.length > 0, per = Math.max(5000, Math.floor(300000 / Math.max(1, replies.length)));
          for (var i = 0; i < replies.length && good; i++) {
            t.move(replies[i].san);
            var r = t.pos.mateIn(remaining() - 1, per);
            if (!r || r === -1) good = false;
            t.undo();
          }
          if (good) { ok = true; dynamic = true; }
        }
      }
      if (!ok && listed(cfg.also, mo.san)) {
        say('<b>' + mo.san + '</b> is playable too, but this puzzle is after a different move. No miss counted. Try again.', '');
        return false;
      }
      if (!ok) {
        mistakes++;
        Sound.bad();
        board.flash(mo.to, 'bad');
        say(cfg.mate && new Chess(game.fen()).move(mo.san) ? 'Not that one: it lets the king escape. Try again.' : missText(), 'bad');
        if (opts.rush) { finish(false); }
        return false;
      }
      game.move(mo.san);
      userMoves++;
      board.setGame(game, { lastMove: { from: mo.from, to: mo.to } });
      if (mo.captured) Sound.capture(); else Sound.move();
      ply++;
      if (game.isCheckmate() || altDone || (!dynamic && ply >= sol.length)) { success(); return 'handled'; }
      if (dynamic && remaining() <= 0) { success(); return 'handled'; }
      busy = true;
      say('Good move!', 'good');
      setTimeout(reply, 420);
      return 'handled';
    }

    function reply() {
      busy = false;
      var mv;
      if (!dynamic) mv = sol[ply];
      else {
        var best = null, bestLen = -1;
        game.moves().forEach(function (m) {
          game.move(m.san);
          var len = minMate(game, remaining());
          game.undo();
          if (len > bestLen) { bestLen = len; best = m.san; }
        });
        mv = best;
      }
      if (!mv) { success(); return; }
      var mo = game.move(mv);
      if (!mo) { say('Puzzle data error.', 'bad'); return; }
      ply++;
      board.setGame(game, { lastMove: { from: mo.from, to: mo.to }, animate: true });
      if (mo.captured) Sound.capture(); else Sound.move();
      say((cfg.mate ? 'Your opponent replied ' + mo.san + '. Keep going.' : 'Opponent replied ' + mo.san + '. Keep going.'), 'good');
      refreshHeat(board);
    }

    function success() {
      finished = true;
      board.movable = 'none';
      Sound.good();
      var clean = mistakes === 0 && hints === 0;
      say(clean ? '<b>Solved!</b> ' + (game.isCheckmate() ? 'Checkmate.' : '') : '<b>Solved</b>, with ' + (mistakes ? mistakes + ' miss' + (mistakes > 1 ? 'es' : '') : '') + (mistakes && hints ? ' and ' : '') + (hints ? hints + ' hint' + (hints > 1 ? 's' : '') : '') + '.', 'good');
      if (cfg.explain) { expl.hidden = false; expl.innerHTML = cfg.explain; }
      hintBtn.disabled = true; showBtn.disabled = true;
      finish(true);
    }

    var reported = false;
    function finish(solved) {
      if (reported) return;
      reported = true;
      var res = P().puzzle(cfg, solved && mistakes === 0 && hints === 0, { rush: !!opts.rush });
      if (res && res.delta !== undefined && !opts.rush) h('div', 'cw-ratingdelta ' + (res.delta >= 0 ? 'up' : 'down'), panel, 'Puzzle rating ' + res.rating + ' (' + (res.delta >= 0 ? '+' : '') + res.delta + ')');
      if (opts.onDone) opts.onDone(solved && mistakes === 0 && hints === 0);
    }

    function hint() {
      if (finished) return;
      hints++;
      var target = dynamic ? game.mateIn(remaining(), 300000) : sol[ply];
      var mo = target && target !== -1 ? game.findMove(target) : null;
      if (!mo) return;
      if (hints === 1 && cfg.hint) say(cfg.hint, 'hint');
      else if (hints <= 1) { board.flash(mo.from, 'hint'); board.setMarks((function () { var o = {}; o[mo.from] = 'hint'; return o; })()); say('Look at the piece on ' + mo.from + '.', 'hint'); }
      else { board.setArrows([{ from: mo.from, to: mo.to, color: 'yellow' }]); say('Try ' + mo.from + ' to ' + mo.to + '.', 'hint'); }
    }

    function showSolution() {
      if (finished) return;
      hints += 2; mistakes++;
      finish(false);
      finished = true; board.movable = 'none';
      var steps = dynamic ? [] : sol.slice(ply), i = 0;
      (function step() {
        if (i >= steps.length) { say('That was the solution. Press Retry to play it yourself.', 'hint'); if (cfg.explain) { expl.hidden = false; expl.innerHTML = cfg.explain; } return; }
        var mo = game.move(steps[i++]);
        if (!mo) return;
        board.setGame(game, { lastMove: { from: mo.from, to: mo.to }, animate: true });
        Sound.move();
        setTimeout(step, 700);
      })();
      if (!steps.length && dynamic) say('Keep mating: the engine says ' + (game.mateIn(remaining(), 300000) || '…'), 'hint');
    }

    function reset() {
      game = new Chess(cfg.fen); ply = 0; dynamic = false; userMoves = 0; finished = false; busy = false;
      board.movable = side; board.setGame(game, {}); board.setArrows([]); board.setMarks({});
      hintBtn.disabled = false; showBtn.disabled = false;
      expl.hidden = true;
      say(cfg.prompt || 'Find the best move.');
    }
    return { reset: reset };
  }

  // ---------- PLAY against the engine ----------
  function play(el, cfg) {
    var f = frame(el, { side: true });
    var startFen = cfg.fen || Core.START_FEN;
    var game = new Chess(startFen), side = cfg.side || game.turn(), moves = [], over = false, thinking = false;
    var board = new Board(f.boardHost, { orientation: side, movable: side, onMove: onMove });
    board.setGame(game, {});
    toolbar(f.left, board);
    if (cfg.title) h('div', 'cw-gametitle', f.side, cfg.title);
    var goalText = cfg.goalText || ({ mate: 'Checkmate the computer', draw: 'Hold the draw', promote: 'Promote a pawn safely', win: 'Win decisive material' })[cfg.goal] || 'Play it out';
    h('div', 'cw-goal', f.side, '<b>Goal:</b> ' + goalText + (cfg.limit ? ' within ' + cfg.limit + ' moves.' : '.'));
    var status = h('div', 'cw-status', f.side, 'You are ' + (side === 'w' ? 'White' : 'Black') + '. Your move.');
    var counter = h('div', 'cw-counter', f.side);
    var ctr = h('div', 'cw-ctrls', f.side);
    btn(ctr, ICON.undo + ' Take back', 'small ghost', takeback);
    btn(ctr, ICON.bulb + ' Hint', 'small', hint);
    btn(ctr, ICON.reset + ' Restart', 'small ghost', restart);
    var level = cfg.level || 600;
    function say(html, kind) { status.innerHTML = html; status.className = 'cw-status' + (kind ? ' ' + kind : ''); }
    var firstMover = new Chess(startFen).turn();
    function myMoves() { return moves.filter(function (m, i) { return (i % 2 === 0) === (firstMover === side); }).length; }
    function updateCounter() { var n = myMoves(); counter.textContent = 'Your moves: ' + n + (cfg.limit ? ' / ' + cfg.limit : ''); }
    updateCounter();

    function onMove(mo) {
      if (over || thinking) return false;
      game.move(mo.san); moves.push(mo.san);
      board.setGame(game, { lastMove: { from: mo.from, to: mo.to } });
      if (mo.captured) Sound.capture(); else Sound.move();
      updateCounter(); refreshHeat(board);
      if (mo.promotion && cfg.goal === 'promote') {
        var safe = !game.isAttacked(mo.to, game.turn()) || game.attackers(mo.to, side).length > 0;
        if (safe) return done(true, 'Promoted! The new ' + ({ q: 'queen', r: 'rook', b: 'bishop', n: 'knight' })[mo.promotion] + ' will decide the game.'), 'handled';
      }
      if (checkEnd()) return 'handled';
      if (cfg.limit && myMoves() >= cfg.limit && cfg.goal !== 'draw') { done(false, 'Out of moves. Restart and try a faster plan.'); return 'handled'; }
      if (cfg.goal === 'draw' && cfg.limit && myMoves() >= cfg.limit) { done(true, 'You held on for ' + cfg.limit + ' moves. That is a draw in any practical sense.'); return 'handled'; }
      computerMove();
      return 'handled';
    }
    function computerMove() {
      thinking = true;
      say('Computer is thinking…');
      Engine.think(startFen, moves, { timeMs: level }).then(function (r) {
        thinking = false;
        if (!r || over) return;
        var mo = game.move(r.san); moves.push(mo.san);
        board.setGame(game, { lastMove: { from: mo.from, to: mo.to }, animate: true });
        if (mo.captured) Sound.capture(); else Sound.move();
        refreshHeat(board);
        if (checkEnd()) return;
        if (cfg.goal === 'win' && r.score * (side === 'w' ? 1 : -1) <= -(cfg.threshold || 400) && moves.length > 4) { /* engine resigns? no: we judge by our eval */ }
        if (cfg.goal === 'win') {
          var adv = game.material(); var diff = side === 'w' ? adv.w - adv.b : adv.b - adv.w;
          if (diff >= (cfg.threshold || 5)) { done(true, 'You are up ' + diff + ' points of material: a winning position.'); return; }
        }
        say('Your move.');
      }).catch(function (e) { thinking = false; if (root.console) console.error(e); say('The engine stopped unexpectedly.', 'bad'); });
    }
    function checkEnd() {
      if (game.isCheckmate()) {
        var iWon = game.turn() !== side;
        if (cfg.goal === 'draw') return done(false, 'Checkmated. Restart and look for the drawing method.'), true;
        return done(iWon, iWon ? 'Checkmate! ' + (cfg.limit ? 'Done in ' + myMoves() + ' moves.' : '') : 'You were checkmated.'), true;
      }
      if (game.isDraw()) {
        var why = game.isStalemate() ? 'Stalemate' : game.isThreefold() ? 'Draw by repetition' : game.isInsufficientMaterial() ? 'Draw: not enough material to mate' : 'Draw by the fifty-move rule';
        if (cfg.goal === 'draw') return done(true, why + '. You saved the game!'), true;
        return done(false, why + '. ' + (game.isStalemate() ? 'Careful: the defending king must always have a move.' : 'Restart and try again.')), true;
      }
      return false;
    }
    function done(ok, msg) {
      over = true; board.movable = 'none';
      say(msg, ok ? 'good' : 'bad');
      if (ok) Sound.good(); else Sound.bad();
      P().play(cfg.id, ok);
      return true;
    }
    function takeback() {
      if (thinking || !moves.length) return;
      var mineFirst = new Chess(startFen).turn() === side;
      var n = (moves.length % 2 === (mineFirst ? 0 : 1)) ? 2 : 1;
      if (over) n = game.turn() === side ? 2 : 1;
      for (var i = 0; i < n && moves.length; i++) { game.undo(); moves.pop(); }
      over = false; board.movable = side;
      board.setGame(game, {}); updateCounter();
      say('Your move.');
    }
    function hint() {
      if (over || thinking || game.turn() !== side) return;
      say('Thinking about a hint…');
      Engine.think(startFen, moves, { timeMs: 900 }).then(function (r) {
        if (!r) return;
        board.setArrows([{ from: r.from, to: r.to, color: 'yellow' }]);
        say('Consider ' + r.san + '.', 'hint');
        setTimeout(function () { board.setArrows([]); }, 4000);
      });
    }
    function restart() {
      game = new Chess(startFen); moves = []; over = false; thinking = false;
      board.movable = side; board.setGame(game, {}); board.setArrows([]);
      updateCounter(); say('Your move.');
      if (game.turn() !== side) computerMove();
    }
    if (game.turn() !== side) computerMove();
  }

  // ---------- DRILLS ----------
  function drillSquares(el, cfg) {
    var f = frame(el, { side: true });
    var game = new Chess('8/8/8/8/8/8/8/8 w - - 0 1', { lenient: true });
    var board = new Board(f.boardHost, { movable: 'none', coords: cfg.coords === true, onSquare: onSquare });
    board.setGame(game, {});
    var secs = cfg.seconds || 30;
    h('div', 'cw-gametitle', f.side, cfg.title || 'Find the square');
    var big = h('div', 'cw-bigtarget', f.side, '—');
    var info = h('div', 'cw-status', f.side, 'Click the square shown above, as many as you can in ' + secs + ' seconds.');
    var score = h('div', 'cw-counter', f.side);
    var ctr = h('div', 'cw-ctrls', f.side);
    var startBtn = btn(ctr, 'Start', 'primary small', start);
    btn(ctr, ICON.flip + ' Black\'s view', 'small ghost', function () { board.flip(); });
    var target = null, right = 0, wrong = 0, running = false, t0 = 0, tick = null;
    var best = P().drillBest ? P().drillBest(cfg.id) : 0;
    score.textContent = best ? 'Your best: ' + best : '';
    function pick() { var n; do { n = 'abcdefgh'[Math.floor(Math.random() * 8)] + (1 + Math.floor(Math.random() * 8)); } while (n === target); target = n; big.textContent = n; }
    function start() {
      right = 0; wrong = 0; running = true; t0 = Date.now(); pick();
      startBtn.disabled = true;
      tick = setInterval(function () {
        var left = secs - Math.floor((Date.now() - t0) / 1000);
        info.textContent = left + 's left · ' + right + ' correct' + (wrong ? ', ' + wrong + ' missed' : '');
        if (left <= 0 || !document.body.contains(el)) stop();
      }, 200);
    }
    function stop() {
      clearInterval(tick); running = false; startBtn.disabled = false; startBtn.textContent = 'Again';
      big.textContent = right;
      info.innerHTML = '<b>' + right + ' squares</b> in ' + secs + ' seconds' + (wrong ? ' (' + wrong + ' misses)' : '') + '. ' + (right >= 20 ? 'Excellent board vision.' : right >= 12 ? 'Good. Keep practising and the squares will name themselves.' : 'Try saying the file letter first, then the rank number.');
      P().drill(cfg.id, right);
      best = Math.max(best, right); score.textContent = 'Your best: ' + best;
    }
    function onSquare(name) {
      if (!running) return;
      if (name === target) { right++; board.flash(name, 'good'); pick(); }
      else { wrong++; board.flash(name, 'bad'); }
    }
  }

  function drillQuest(el, cfg) {
    var f = frame(el, { side: true });
    var game, moves, guards;
    var board = new Board(f.boardHost, { movable: 'free', onMove: onMove, freeTargets: targets });
    h('div', 'cw-gametitle', f.side, cfg.title || 'Collect the pawns');
    h('div', 'cw-goal', f.side, cfg.goal || 'Capture every black pawn' + (cfg.guarded ? ' without ever landing on a square a black piece attacks (shaded red)' : '') + '. Fewer moves is better' + (cfg.par ? ': par is ' + cfg.par + '.' : '.'));
    var status = h('div', 'cw-status', f.side, '');
    var ctr = h('div', 'cw-ctrls', f.side);
    btn(ctr, ICON.reset + ' Restart', 'small ghost', reset);
    function pieceSq() {
      for (var i = 0; i < 64; i++) { var p = game.get(i); if (p && p.color === 'w') return Core.sqName(i); }
      return null;
    }
    function computeGuards() {
      guards = {};
      if (!cfg.guarded) return;
      for (var i = 0; i < 64; i++) {
        var p = game.get(i);
        if (p && p.color === 'b' && p.type !== 'p') game.controlled(Core.sqName(i)).forEach(function (s) { guards[s] = 1; });
      }
    }
    function targets(from) {
      game.setTurn('w');
      return game.moves({ square: from }).map(function (m) { return m.to; }).filter(function (s) {
        var occ = game.get(s);
        if (occ && occ.type !== 'p') return false;
        return !guards[s];
      });
    }
    function pawnsLeft() { var n = 0; for (var i = 0; i < 64; i++) { var p = game.get(i); if (p && p.color === 'b' && p.type === 'p') n++; } return n; }
    function marks() { var m = {}; Object.keys(guards).forEach(function (s) { m[s] = 'guard'; }); return m; }
    function reset() {
      game = new Chess(cfg.fen, { lenient: true }); moves = 0; computeGuards();
      board.movable = 'free';
      board.setGame(game, {}); board.setMarks(marks());
      status.innerHTML = pawnsLeft() + ' pawns to collect. Moves: 0';
      status.className = 'cw-status';
    }
    function onMove(mv) {
      var from = mv.from, to = mv.to;
      game.setTurn('w');
      var mo = game.move(from + to);
      if (!mo) return;
      moves++;
      game.setTurn('w');
      board.lastMove = { from: from, to: to };
      board.setGame(game, { lastMove: { from: from, to: to }, animate: true });
      board.setMarks(marks());
      if (mo.captured) Sound.capture(); else Sound.move();
      var left = pawnsLeft();
      if (!left) {
        board.movable = 'none';
        var par = cfg.par || moves;
        status.innerHTML = '<b>All collected in ' + moves + ' moves.</b> ' + (moves <= par ? (moves < par ? 'Better than par!' : 'That is par: the fewest possible.') : 'Par is ' + par + '. Can you find a shorter route?');
        status.className = 'cw-status good';
        Sound.good();
        P().drill(cfg.id, moves <= par ? 100 : Math.round(100 * par / moves));
      } else status.textContent = left + ' to go. Moves: ' + moves;
      void pieceSq;
    }
    reset();
  }

  function drillAttacks(el, cfg) {
    var f = frame(el, { side: true });
    var game = new Chess(cfg.fen, { lenient: true });
    var picked = {}, checked = false;
    var board = new Board(f.boardHost, { movable: 'none', onSquare: onSquare });
    board.setGame(game, {});
    var p = game.get(cfg.square);
    var name = p ? (p.color === 'w' ? 'white ' : 'black ') + root.ChessPieces.NAMES[p.type] : 'piece';
    h('div', 'cw-gametitle', f.side, cfg.title || 'Where can it go?');
    h('div', 'cw-goal', f.side, cfg.q || 'Click every square the ' + name + ' on ' + cfg.square + ' can move to. Then press Check.');
    var status = h('div', 'cw-status', f.side, '');
    var ctr = h('div', 'cw-ctrls', f.side);
    btn(ctr, 'Check', 'primary small', check);
    btn(ctr, ICON.reset + ' Clear', 'small ghost', function () { picked = {}; checked = false; draw(); status.textContent = ''; });
    function truth() { game.setTurn(p.color); return game.moves({ square: cfg.square }).map(function (m) { return m.to; }).filter(function (v, i, a) { return a.indexOf(v) === i; }); }
    function draw(extra) { var m = {}; Object.keys(picked).forEach(function (s) { m[s] = 'pick'; }); m[cfg.square] = 'origin'; if (extra) Object.keys(extra).forEach(function (s) { m[s] = extra[s]; }); board.setMarks(m); }
    function onSquare(s) { if (checked) { checked = false; } if (s === cfg.square) return; if (picked[s]) delete picked[s]; else picked[s] = 1; draw(); }
    function check() {
      var t = truth(), missed = t.filter(function (s) { return !picked[s]; }), wrong = Object.keys(picked).filter(function (s) { return t.indexOf(s) < 0; });
      var extra = {}; missed.forEach(function (s) { extra[s] = 'missed'; }); wrong.forEach(function (s) { extra[s] = 'wrongpick'; });
      t.forEach(function (s) { if (picked[s]) extra[s] = 'rightpick'; });
      draw(extra); checked = true;
      if (!missed.length && !wrong.length) { status.innerHTML = '<b>Perfect:</b> all ' + t.length + ' squares.'; status.className = 'cw-status good'; Sound.good(); P().drill(cfg.id, 100); }
      else { status.innerHTML = (missed.length ? missed.length + ' missed (gold). ' : '') + (wrong.length ? wrong.length + ' wrong (red). ' : '') + 'The answer has ' + t.length + ' squares.'; status.className = 'cw-status bad'; Sound.bad(); }
    }
    draw();
  }

  // ---------- PICK a square ----------
  function pick(el, cfg) {
    var f = frame(el, { side: true });
    var game = new Chess(cfg.fen, { lenient: true });
    var board = new Board(f.boardHost, { movable: 'none', onSquare: onSquare, orientation: cfg.flip ? 'b' : 'w' });
    board.setGame(game, {});
    board.setArrows(parseArrows(cfg.arrows));
    h('div', 'cw-goal', f.side, cfg.q);
    var status = h('div', 'cw-status', f.side, cfg.mode === 'all' ? 'Click all the squares, then press Check.' : 'Click a square.');
    var expl = h('div', 'cw-explain', f.side); expl.hidden = true;
    var picked = {}, done = false, tries = 0;
    var ctr = h('div', 'cw-ctrls', f.side);
    if (cfg.mode === 'all') btn(ctr, 'Check', 'primary small', checkAll);
    btn(ctr, ICON.eye + ' Show answer', 'small ghost', reveal);
    function marks(extra) { var m = {}; Object.keys(picked).forEach(function (s) { m[s] = 'pick'; }); Object.keys(extra || {}).forEach(function (s) { m[s] = extra[s]; }); board.setMarks(m); }
    function finish(ok) {
      done = true;
      var m = {}; cfg.answer.forEach(function (s) { m[s] = 'rightpick'; }); marks(m);
      status.innerHTML = ok ? '<b>Correct.</b>' : 'Here is the answer.';
      status.className = 'cw-status ' + (ok ? 'good' : 'hint');
      if (cfg.explain) { expl.hidden = false; expl.innerHTML = cfg.explain; }
      if (ok) Sound.good();
      P().quiz(cfg.id, ok && tries <= 1);
    }
    function onSquare(s) {
      if (done) return;
      if (cfg.mode === 'all') { if (picked[s]) delete picked[s]; else picked[s] = 1; marks(); return; }
      tries++;
      if (cfg.answer.indexOf(s) >= 0) finish(true);
      else { board.flash(s, 'bad'); Sound.bad(); status.innerHTML = 'Not ' + s + '. Try again.'; status.className = 'cw-status bad'; }
    }
    function checkAll() {
      if (done) return;
      tries++;
      var keys = Object.keys(picked);
      var ok = keys.length === cfg.answer.length && keys.every(function (s) { return cfg.answer.indexOf(s) >= 0; });
      if (ok) finish(true);
      else { status.innerHTML = 'Not yet: ' + keys.filter(function (s) { return cfg.answer.indexOf(s) >= 0; }).length + ' of your ' + keys.length + ' are right, and the answer has ' + cfg.answer.length + '.'; status.className = 'cw-status bad'; Sound.bad(); }
    }
    function reveal() { if (!done) { tries = 99; finish(false); } }
  }

  // ---------- QUIZ ----------
  function quiz(el, cfg) {
    el.classList.add('cw-ready');
    var box = h('div', 'cw-quiz', el);
    h('div', 'cw-quiz-kicker', box, cfg.kicker || 'Quick check');
    var inner = h('div', 'cw-quiz-inner' + (cfg.fen ? ' with-board' : ''), box);
    if (cfg.fen) {
      var bh = h('div', 'cw-quiz-board', inner);
      var b = new Board(bh, { movable: 'none', orientation: cfg.flip ? 'b' : 'w' });
      b.setGame(new Chess(cfg.fen, { lenient: true }), {});
      b.setArrows(parseArrows(cfg.arrows));
      if (cfg.marks) b.setMarks(cfg.marks);
    }
    var body = h('div', 'cw-quiz-body', inner);
    h('div', 'cw-quiz-q', body, cfg.q);
    var opts = h('div', 'cw-quiz-opts', body);
    var expl = h('div', 'cw-explain', body); expl.hidden = true;
    var answered = false, prior = P().quizState ? P().quizState(cfg.id) : undefined;
    cfg.opts.forEach(function (o) {
      var b = btn(opts, o.t, 'cw-opt', function () {
        if (answered) return;
        answered = true;
        b.classList.add(o.ok ? 'right' : 'wrong');
        if (!o.ok) opts.querySelectorAll('.cw-opt').forEach(function (x, i) { if (cfg.opts[i].ok) x.classList.add('right'); });
        if (o.ok) Sound.good(); else Sound.bad();
        if (cfg.explain || o.why) { expl.hidden = false; expl.innerHTML = (o.why ? '<p>' + o.why + '</p>' : '') + (cfg.explain || ''); }
        P().quiz(cfg.id, !!o.ok);
      });
    });
    if (prior !== undefined) h('div', 'cw-prior', body, prior ? 'You answered this correctly before.' : 'You missed this one before. Try it again.');
  }

  // ---------- OPENING EXPLORER ----------
  function explorer(el, cfg) {
    var book = (root.GUIDE && root.GUIDE.openings) || [];
    var trie = { kids: {}, op: null };
    book.forEach(function (o) {
      var node = trie, g = new Chess();
      o.m.split(/\s+/).filter(Boolean).forEach(function (s) {
        var mo = g.move(s); if (!mo) return;
        node = node.kids[mo.san] || (node.kids[mo.san] = { kids: {}, op: null, san: mo.san });
      });
      if (!node.op) node.op = o;
    });
    function firstOp(node) { if (node.op) return node.op; var k = Object.keys(node.kids); for (var i = 0; i < k.length; i++) { var r = firstOp(node.kids[k[i]]); if (r) return r; } return null; }
    function countOps(node) { var n = node.op ? 1 : 0; Object.keys(node.kids).forEach(function (k) { n += countOps(node.kids[k]); }); return n; }
    var f = frame(el, { side: true });
    var game = new Chess(), path = [];
    var board = new Board(f.boardHost, { movable: 'both', onMove: onMove });
    toolbar(f.left, board);
    var nav = h('div', 'cw-nav', f.left);
    btn(nav, ICON.first, 'icon', function () { setPath([]); }, 'Start position');
    btn(nav, ICON.prev, 'icon', function () { setPath(path.slice(0, -1)); }, 'Back one move');
    var name = h('div', 'cw-opname', f.side);
    var desc = h('div', 'cw-opdesc', f.side);
    var seq = h('div', 'cw-opseq', f.side);
    h('div', 'cw-subhead', f.side, 'Book moves from here');
    var kids = h('div', 'cw-opkids', f.side);
    function nodeAt(p) { var n = trie; for (var i = 0; i < p.length; i++) { n = n.kids[p[i]]; if (!n) return null; } return n; }
    function named(p) { var n = trie, best = null; for (var i = 0; i < p.length; i++) { n = n.kids[p[i]]; if (!n) break; if (n.op) best = n.op; } return best; }
    function setPath(p) {
      path = p; game = new Chess(); var last = null;
      p.forEach(function (s) { var mo = game.move(s); last = { from: mo.from, to: mo.to }; });
      board.setGame(game, { lastMove: last });
      refreshHeat(board);
      var op = named(p), node = nodeAt(p);
      name.innerHTML = op ? (op.e ? '<span class="eco">' + op.e + '</span> ' : '') + esc(op.n) : (p.length ? 'Out of the book' : 'Starting position');
      desc.innerHTML = op && op.d && node && node.op === op ? op.d : (op && op.d && !node ? '<span class="muted">You have left the named lines. ' + esc(op.n) + ' was the last named position.</span>' : (op && op.d ? op.d : (p.length ? '' : 'Make a move on the board or pick one of the book moves below. Each named opening has a short description.')));
      var html = '', no = 1;
      p.forEach(function (s, i) { if (i % 2 === 0) html += '<span class="mv-no">' + no + '.</span>'; else no++; html += '<span class="mv">' + esc(s) + '</span> '; });
      seq.innerHTML = html || '<span class="muted">No moves yet.</span>';
      kids.innerHTML = '';
      var arrows = [];
      if (node) {
        Object.keys(node.kids).sort(function (a, b) { return countOps(node.kids[b]) - countOps(node.kids[a]); }).forEach(function (k) {
          var child = node.kids[k], o = child.op || firstOp(child), n = countOps(child);
          var b = btn(kids, '<span class="k-san">' + esc(k) + '</span><span class="k-name">' + (o ? esc(o.n) : '') + '</span>' + (n > 1 ? '<span class="k-n">' + n + ' lines</span>' : ''), 'cw-kid', function () { setPath(path.concat([k])); });
          void b;
          var mo = game.findMove(k); if (mo && arrows.length < 6) arrows.push({ from: mo.from, to: mo.to, color: 'blue' });
        });
      }
      if (!kids.children.length) h('div', 'muted', kids, 'No more book moves here. Keep playing on the board, or go back.');
      board.setArrows(arrows);
    }
    function onMove(mo) { setPath(path.concat([mo.san])); return 'handled'; }
    var startLine = cfg && cfg.moves ? cfg.moves.split(/\s+/).filter(Boolean) : [];
    setPath([]);
    if (startLine.length) { var g2 = new Chess(), ok = []; startLine.forEach(function (s) { var mo = g2.move(s); if (mo) ok.push(mo.san); }); setPath(ok); }
  }

  // ---------- ANALYSIS BOARD ----------
  function analysis(el, cfg) {
    var f = frame(el, { side: true });
    var startFen = (cfg && cfg.fen) || Core.START_FEN;
    var game = new Chess(startFen), line = [], cursor = 0, engineOn = false, token = 0;
    var board = new Board(f.boardHost, { movable: 'both', onMove: onMove });
    var bar = h('div', 'cw-evalbar', f.left); var barFill = h('div', 'fill', bar); var barTxt = h('span', 'txt', bar);
    toolbar(f.left, board);
    var nav = h('div', 'cw-nav', f.left);
    btn(nav, ICON.first, 'icon', function () { go(0); }, 'Start');
    btn(nav, ICON.prev, 'icon', function () { go(cursor - 1); }, 'Back');
    btn(nav, ICON.next, 'icon', function () { go(cursor + 1); }, 'Forward');
    btn(nav, ICON.last, 'icon', function () { go(line.length); }, 'End');
    var top = h('div', 'cw-ctrls', f.side);
    var engBtn = btn(top, 'Engine: off', 'small', function () { engineOn = !engineOn; engBtn.textContent = 'Engine: ' + (engineOn ? 'on' : 'off'); engBtn.classList.toggle('on', engineOn); analyse(); });
    btn(top, 'Reset', 'small ghost', function () { startFen = Core.START_FEN; line = []; go(0); });
    var engOut = h('div', 'cw-engout', f.side, '<span class="muted">Turn the engine on to see its evaluation and best line. It searches for about a second: strong enough to catch tactics, not a grandmaster.</span>');
    var list = h('div', 'cw-movelist', f.side);
    var fenRow = h('div', 'cw-fenrow', f.side);
    var fenIn = h('input', 'cw-fen', fenRow); fenIn.spellcheck = false; fenIn.setAttribute('aria-label', 'FEN');
    btn(fenRow, 'Load FEN', 'small ghost', function () {
      var v = fenIn.value.trim(), err = Core.validateFen(v);
      if (err) { fenIn.classList.add('bad'); fenIn.title = err; return; }
      try { new Chess(v); } catch (e) { fenIn.classList.add('bad'); return; }
      fenIn.classList.remove('bad'); startFen = v; line = []; go(0);
    });
    function rebuild() {
      game = new Chess(startFen); var last = null;
      for (var i = 0; i < cursor; i++) { var mo = game.move(line[i]); last = { from: mo.from, to: mo.to }; }
      board.setGame(game, { lastMove: last });
      board.setArrows([]);
      refreshHeat(board);
      fenIn.value = game.fen();
      var html = '', g = new Chess(startFen), no = g.pos.fullmove, white = g.turn() === 'w';
      if (!white && line.length) html += '<span class="mv-no">' + no + '…</span>';
      line.forEach(function (s, i) { if (white) html += '<span class="mv-no">' + no + '.</span>'; html += '<button type="button" class="mv' + (i === cursor - 1 ? ' cur' : '') + '" data-i="' + (i + 1) + '">' + esc(s) + '</button>'; if (!white) no++; white = !white; });
      list.innerHTML = html || '<span class="muted">Make moves for both sides. Right-click and drag to draw arrows; right-click a square to circle it.</span>';
      list.querySelectorAll('.mv').forEach(function (b) { b.onclick = function () { go(+b.dataset.i); }; });
      var st = game.isCheckmate() ? 'Checkmate.' : game.isStalemate() ? 'Stalemate.' : game.isDraw() ? 'Draw.' : '';
      if (st) engOut.innerHTML = '<b>' + st + '</b>';
      analyse();
    }
    function go(n) { if (n < 0 || n > line.length) return; cursor = n; rebuild(); }
    function onMove(mo) { line = line.slice(0, cursor); line.push(mo.san); cursor++; rebuild(); if (mo.captured) Sound.capture(); else Sound.move(); return 'handled'; }
    function analyse() {
      var my = ++token;
      if (!engineOn || game.isGameOver()) { bar.classList.toggle('off', !engineOn); return; }
      bar.classList.remove('off');
      engOut.innerHTML = '<span class="muted">Thinking…</span>';
      Engine.think(startFen, line.slice(0, cursor), { timeMs: 1000, analyse: true }).then(function (r) {
        if (my !== token || !r) return;
        var s = r.mate ? (r.mate > 0 ? 1000 : -1000) : Math.max(-1000, Math.min(1000, r.score));
        barFill.style.width = (50 + s / 20) + '%';
        barTxt.textContent = evalText(r);
        engOut.innerHTML = '<div><b class="ev">' + evalText(r) + '</b> <span class="muted">depth ' + r.depth + '</span></div><div class="pv">' + esc(r.pv.join(' ')) + '</div>';
        board.setArrows([{ from: r.from, to: r.to, color: 'blue' }]);
      });
    }
    go(0);
  }

  // ---------- SANDBOX: free play for both sides ----------
  function sandbox(el, cfg) {
    var f = frame(el, {});
    var start = cfg.fen || Core.START_FEN, game = new Chess(start), hist = [];
    var board = new Board(f.boardHost, { movable: 'both', orientation: cfg.flip ? 'b' : 'w', onMove: onMove });
    board.setGame(game, {});
    board.setArrows(parseArrows(cfg.arrows));
    var tb = toolbar(f.left, board, function (t) {
      btn(t, ICON.undo, 'icon', function () { if (!hist.length) return; game.undo(); hist.pop(); board.setGame(game, {}); say(); refreshHeat(board); }, 'Take back');
      btn(t, ICON.reset, 'icon', function () { game = new Chess(start); hist = []; board.setGame(game, {}); board.setArrows(parseArrows(cfg.arrows)); say(); refreshHeat(board); }, 'Reset');
    });
    void tb;
    var status = h('div', 'cw-status', f.left);
    if (cfg.caption) h('div', 'cw-caption', f.left, cfg.caption);
    function say(mo) {
      var t = mo ? 'You played <b>' + esc(mo.san) + '</b>. ' : (cfg.prompt || 'Move the pieces for both sides.');
      if (game.isCheckmate()) t += ' Checkmate!';
      else if (game.isStalemate()) t += ' Stalemate: a draw.';
      else if (game.inCheck()) t += ' Check.';
      else if (mo) t += (game.turn() === 'w' ? 'White' : 'Black') + ' to move.';
      status.innerHTML = t;
    }
    function onMove(mo) { game.move(mo.san); hist.push(mo.san); board.setGame(game, { lastMove: { from: mo.from, to: mo.to } }); board.setArrows([]); if (mo.captured) Sound.capture(); else Sound.move(); say(mo); refreshHeat(board); return 'handled'; }
    say();
  }

  // ---------- RECALL: the de Groot memory experiment ----------
  function recall(el, cfg) {
    var f = frame(el, { side: true });
    var real = new Chess(cfg.fen, { lenient: true });
    var pieces = [];
    for (var i = 0; i < 64; i++) { var p = real.get(i); if (p) pieces.push({ sq: Core.sqName(i), p: p }); }
    var shown = real;
    if (cfg.random) {
      var free = [], board = new Chess('8/8/8/8/8/8/8/8 w - - 0 1', { lenient: true });
      for (var k = 0; k < 64; k++) free.push(Core.sqName(k));
      pieces = pieces.map(function (o) {
        var cand = free.filter(function (s) { return o.p.type !== 'p' || (s[1] !== '1' && s[1] !== '8'); });
        var sq = cand[Math.floor(Math.random() * cand.length)];
        free.splice(free.indexOf(sq), 1);
        board.put(sq, o.p);
        return { sq: sq, p: o.p };
      });
      shown = board;
    }
    var empty = new Chess('8/8/8/8/8/8/8/8 w - - 0 1', { lenient: true });
    var b = new Board(f.boardHost, { movable: 'none', onSquare: onSquare });
    b.setGame(empty, {});
    h('div', 'cw-gametitle', f.side, cfg.title || (cfg.random ? 'A random position' : 'A position from a master game'));
    var status = h('div', 'cw-status', f.side, 'Press Start. You will see a position for ' + (cfg.seconds || 5) + ' seconds. Then find the key pieces from memory.');
    var ctr = h('div', 'cw-ctrls', f.side);
    var startBtn = btn(ctr, 'Start', 'primary small', start);
    var order = ['k', 'q', 'r'], targets = [];
    ['w', 'b'].forEach(function (c) { order.forEach(function (t) { pieces.forEach(function (o) { if (o.p.color === c && o.p.type === t && targets.filter(function (x) { return x.p.type === t && x.p.color === c; }).length < (t === 'r' ? 1 : 1)) targets.push(o); }); }); });
    var qi = -1, right = 0, marks = {};
    function start() {
      startBtn.disabled = true; qi = -1; right = 0; marks = {};
      b.setGame(shown, {}); b.setMarks({});
      var left = cfg.seconds || 5;
      status.textContent = 'Memorise! ' + left;
      var t = setInterval(function () {
        left--;
        if (left > 0) { status.textContent = 'Memorise! ' + left; return; }
        clearInterval(t); b.setGame(empty, {}); next();
      }, 1000);
    }
    function name(o) { return (o.p.color === 'w' ? 'white ' : 'black ') + root.ChessPieces.NAMES[o.p.type]; }
    function next() {
      qi++;
      if (qi >= targets.length) return finish();
      status.innerHTML = 'Click the square where the <b>' + name(targets[qi]) + '</b> stood. (' + (qi + 1) + ' of ' + targets.length + ')';
    }
    function onSquare(sq) {
      if (qi < 0 || qi >= targets.length) return;
      var ok = sq === targets[qi].sq;
      if (ok) right++;
      marks[targets[qi].sq] = ok ? 'rightpick' : 'missed';
      if (!ok) marks[sq] = 'wrongpick';
      b.setMarks(marks);
      next();
    }
    function finish() {
      b.setGame(shown, {}); b.setMarks(marks);
      status.innerHTML = '<b>' + right + ' of ' + targets.length + '</b> found. ' + (cfg.random ? 'Random positions are hard for everyone, masters included: there are no familiar patterns to hold on to.' : 'Master games contain familiar patterns (a castled king, a fianchetto, a pawn chain) that make them easier to remember.');
      status.className = 'cw-status ' + (right >= targets.length - 1 ? 'good' : 'hint');
      startBtn.disabled = false; startBtn.textContent = 'Try again';
      P().drill(cfg.id, Math.round(100 * right / Math.max(1, targets.length)));
    }
  }

  // ---------- ELO calculator ----------
  function elo(el) {
    el.classList.add('cw-ready');
    var box = h('div', 'cw-quiz cw-elo', el);
    h('div', 'cw-quiz-kicker', box, 'Elo calculator');
    var row = h('div', 'elo-row', box);
    function field(label, val) { var l = h('label', 'elo-field', row, '<span>' + label + '</span>'); var i = h('input', '', l); i.type = 'number'; i.value = val; i.step = 10; return i; }
    var a = field('Your rating', 1500), o = field('Opponent', 1700), k = field('K-factor', 20);
    k.step = 1;
    var out = h('div', 'elo-out', box);
    function calc() {
      var ra = +a.value || 0, rb = +o.value || 0, kk = +k.value || 20;
      var e = 1 / (1 + Math.pow(10, (rb - ra) / 400));
      function d(sc) { var v = Math.round(kk * (sc - e)); return (v > 0 ? '+' : '') + v; }
      out.innerHTML = '<div><b>Expected score: ' + (e * 100).toFixed(1) + '%</b> (out of every 100 games, about ' + Math.round(e * 100) + ' points)</div>' +
        '<div class="elo-res"><span>Win <b>' + d(1) + '</b></span><span>Draw <b>' + d(0.5) + '</b></span><span>Loss <b>' + d(0) + '</b></span></div>';
    }
    [a, o, k].forEach(function (i) { i.addEventListener('input', calc); });
    calc();
  }

  var TYPES = { recall: recall, elo: elo, sandbox: sandbox, view: view, line: line, puzzle: puzzle, play: play, squares: drillSquares, quest: drillQuest, attacks: drillAttacks, pick: pick, quiz: quiz, explorer: explorer, analysis: analysis };

  function mount(rootEl) {
    var els = rootEl.querySelectorAll('.cw[data-w]:not(.cw-ready)');
    Array.prototype.forEach.call(els, function (el) {
      var type = el.dataset.w, cfg = {};
      try { cfg = JSON.parse(el.dataset.cfg || '{}'); } catch (e) { el.textContent = 'Widget config error'; return; }
      var fn = TYPES[type];
      if (!fn) return;
      try { fn(el, cfg); } catch (e) { el.classList.add('cw-ready'); h('div', 'cw-error', el, 'This board could not load: ' + esc(e.message)); if (root.console) console.error(e); }
    });
  }

  root.Widgets = { mount: mount, puzzle: puzzle, explorer: explorer, analysis: analysis, Engine: Engine, heatMap: heatMap, sameMove: sameMove };
})(typeof window !== 'undefined' ? window : this);

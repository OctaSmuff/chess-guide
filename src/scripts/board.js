/* board.js: an interactive chessboard view.
   new ChessBoard(el, {fen, orientation, movable, onMove, onSquare, coords, drawable})
   The board shows a position; the caller decides what a move means (onMove returns false to refuse). */
(function (root) {
  'use strict';
  var Core = root.ChessCore, Pieces = root.ChessPieces;
  var FILES = 'abcdefgh';

  function el(tag, cls, parent) { var e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.appendChild(e); return e; }

  var sound = (function () {
    var ctx = null;
    function tone(freq, dur, vol, type) {
      try {
        if (!root.ChessSettings || !root.ChessSettings.sound()) return;
        ctx = ctx || new (root.AudioContext || root.webkitAudioContext)();
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = type || 'triangle'; o.frequency.value = freq;
        g.gain.setValueAtTime(vol, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
        o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + dur);
      } catch (e) { /* audio unavailable */ }
    }
    return {
      move: function () { tone(220, 0.07, 0.18, 'square'); },
      capture: function () { tone(160, 0.1, 0.22, 'square'); tone(320, 0.05, 0.1); },
      good: function () { tone(660, 0.12, 0.12); setTimeout(function () { tone(880, 0.16, 0.12); }, 90); },
      bad: function () { tone(200, 0.2, 0.12, 'sawtooth'); }
    };
  })();

  function ChessBoard(container, opts) {
    opts = opts || {};
    this.opts = opts;
    this.orientation = opts.orientation || 'w';
    this.movable = opts.movable || 'none'; // 'w' | 'b' | 'both' | 'none' | 'free'
    this.onMove = opts.onMove || null;
    this.onSquare = opts.onSquare || null;
    this.game = new Core.Chess(opts.fen && opts.fen !== 'start' ? opts.fen : Core.START_FEN);
    this.lastMove = null;
    this.arrows = []; this.marks = {}; this.userArrows = []; this.userCircles = {};
    this.selected = null; this.legalTargets = [];
    this.root = el('div', 'cb-wrap', container);
    this.board = el('div', 'cb-board', this.root);
    this.board.setAttribute('role', 'grid');
    this.board.setAttribute('aria-label', 'Chessboard');
    this.squares = {};
    this.overlay = null;
    this.build();
    this.render();
    this.bindEvents();
  }

  ChessBoard.prototype.build = function () {
    this.board.innerHTML = '';
    this.squares = {};
    for (var vr = 0; vr < 8; vr++) {
      for (var vf = 0; vf < 8; vf++) {
        var f = this.orientation === 'w' ? vf : 7 - vf, r = this.orientation === 'w' ? 7 - vr : vr;
        var name = FILES[f] + (r + 1);
        var sq = el('div', 'cb-sq ' + (((f + r) & 1) ? 'light' : 'dark'), this.board);
        sq.dataset.sq = name;
        sq.setAttribute('role', 'gridcell');
        if (this.opts.coords !== false) {
          if (vf === 0) { var rk = el('span', 'cb-coord cb-rank', sq); rk.textContent = r + 1; }
          if (vr === 7) { var fl = el('span', 'cb-coord cb-file', sq); fl.textContent = FILES[f]; }
        }
        this.squares[name] = sq;
      }
    }
    this.svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    this.svg.setAttribute('class', 'cb-arrows');
    this.svg.setAttribute('viewBox', '0 0 800 800');
    this.board.appendChild(this.svg);
  };

  ChessBoard.prototype.sqCenter = function (name) {
    var f = name.charCodeAt(0) - 97, r = +name[1] - 1;
    var vf = this.orientation === 'w' ? f : 7 - f, vr = this.orientation === 'w' ? 7 - r : r;
    return { x: vf * 100 + 50, y: vr * 100 + 50 };
  };

  ChessBoard.prototype.setFen = function (fen, opts) {
    this.game.load(fen === 'start' ? Core.START_FEN : fen);
    this.lastMove = opts && opts.lastMove || null;
    this.clearSelection();
    this.render(opts && opts.animate ? opts.lastMove : null);
  };

  ChessBoard.prototype.setGame = function (game, opts) {
    this.game = game;
    this.lastMove = opts && opts.lastMove || null;
    this.clearSelection();
    this.render(opts && opts.animate ? opts.lastMove : null);
  };

  ChessBoard.prototype.flip = function () {
    this.orientation = this.orientation === 'w' ? 'b' : 'w';
    this.build(); this.render();
  };

  ChessBoard.prototype.setOrientation = function (o) { if (o !== this.orientation) this.flip(); };

  ChessBoard.prototype.render = function (animateMove) {
    var g = this.game, check = g.inCheck() ? g.kingSquare(g.turn()) : null;
    for (var name in this.squares) {
      var sq = this.squares[name];
      var piece = g.get(name);
      var cls = sq.className.split(' ').filter(function (c) { return c === 'cb-sq' || c === 'light' || c === 'dark'; });
      if (this.lastMove && (this.lastMove.from === name || this.lastMove.to === name)) cls.push('last');
      if (check === name) cls.push('check');
      if (this.selected === name) cls.push('sel');
      if (this.legalTargets.indexOf(name) >= 0) cls.push(piece ? 'target-cap' : 'target');
      var mk = this.marks[name];
      if (mk) mk.split(/\s+/).forEach(function (m) { cls.push('mk-' + m); });
      if (this.heat && this.heat[name]) cls.push('heat-' + this.heat[name]);
      sq.className = cls.join(' ');
      var pEl = sq.querySelector('.cb-piece');
      var want = piece ? piece.color + piece.type : '';
      if (!want) { if (pEl) pEl.remove(); }
      else if (!pEl || pEl.dataset.p !== want) {
        if (pEl) pEl.remove();
        pEl = el('div', 'cb-piece', null);
        pEl.dataset.p = want;
        pEl.innerHTML = Pieces.get(piece.color, piece.type);
        pEl.setAttribute('aria-label', (piece.color === 'w' ? 'white ' : 'black ') + Pieces.NAMES[piece.type]);
        sq.insertBefore(pEl, sq.firstChild);
      }
      sq.setAttribute('aria-label', name + (piece ? ', ' + (piece.color === 'w' ? 'white ' : 'black ') + Pieces.NAMES[piece.type] : ''));
    }
    if (animateMove) this.animate(animateMove);
    this.drawArrows();
  };

  ChessBoard.prototype.animate = function (mv) {
    var to = this.squares[mv.to], from = this.squares[mv.from];
    if (!to || !from) return;
    var p = to.querySelector('.cb-piece');
    if (!p) return;
    var a = this.sqCenter(mv.from), b = this.sqCenter(mv.to);
    p.style.transition = 'none';
    p.style.transform = 'translate(' + (a.x - b.x) + '%,' + (a.y - b.y) + '%)';
    p.style.zIndex = 5;
    void p.offsetWidth;
    p.style.transition = 'transform 180ms ease-out';
    p.style.transform = '';
    setTimeout(function () { p.style.zIndex = ''; p.style.transition = ''; }, 200);
  };

  ChessBoard.prototype.setArrows = function (list) { this.arrows = list || []; this.drawArrows(); };
  ChessBoard.prototype.setMarks = function (marks) { this.marks = marks || {}; this.render(); };
  ChessBoard.prototype.setHeat = function (heat) { this.heat = heat; this.render(); };
  ChessBoard.prototype.clearUserDrawings = function () { this.userArrows = []; this.userCircles = {}; this.drawArrows(); };

  var COLORS = { green: '#15803d', red: '#c2410c', blue: '#1d4ed8', yellow: '#ca8a04', grey: '#57534e' };

  ChessBoard.prototype.drawArrows = function () {
    var svg = this.svg, self = this;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var defs = document.createElementNS(svg.namespaceURI, 'defs');
    Object.keys(COLORS).forEach(function (c) {
      var m = document.createElementNS(svg.namespaceURI, 'marker');
      m.setAttribute('id', 'ah-' + c + '-' + self.uid());
      m.setAttribute('viewBox', '0 0 10 10'); m.setAttribute('refX', '5'); m.setAttribute('refY', '5');
      m.setAttribute('markerWidth', '3.2'); m.setAttribute('markerHeight', '3.2'); m.setAttribute('orient', 'auto');
      var p = document.createElementNS(svg.namespaceURI, 'path');
      p.setAttribute('d', 'M0,0 L10,5 L0,10 z'); p.setAttribute('fill', COLORS[c]);
      m.appendChild(p); defs.appendChild(m);
    });
    svg.appendChild(defs);
    var all = this.arrows.concat(this.userArrows);
    all.forEach(function (a) {
      var c = COLORS[a.color] ? a.color : 'green';
      var p1 = self.sqCenter(a.from), p2 = self.sqCenter(a.to);
      var dx = p2.x - p1.x, dy = p2.y - p1.y, len = Math.sqrt(dx * dx + dy * dy);
      if (!len) return;
      var ux = dx / len, uy = dy / len;
      var sx = p1.x + ux * 22, sy = p1.y + uy * 22, ex = p2.x - ux * 30, ey = p2.y - uy * 30;
      var isKnight = Math.abs(dx) !== Math.abs(dy) && dx !== 0 && dy !== 0 && (Math.abs(dx) === 100 || Math.abs(dy) === 100) && (Math.abs(dx) === 200 || Math.abs(dy) === 200);
      var path = document.createElementNS(svg.namespaceURI, 'path');
      var d;
      if (isKnight) {
        var mx, my;
        if (Math.abs(dx) > Math.abs(dy)) { mx = p2.x; my = p1.y; } else { mx = p1.x; my = p2.y; }
        var v1x = mx - p1.x, v1y = my - p1.y, l1 = Math.sqrt(v1x * v1x + v1y * v1y);
        var v2x = p2.x - mx, v2y = p2.y - my, l2 = Math.sqrt(v2x * v2x + v2y * v2y);
        d = 'M' + (p1.x + v1x / l1 * 22) + ',' + (p1.y + v1y / l1 * 22) + ' L' + mx + ',' + my + ' L' + (p2.x - v2x / l2 * 30) + ',' + (p2.y - v2y / l2 * 30);
      } else d = 'M' + sx + ',' + sy + ' L' + ex + ',' + ey;
      path.setAttribute('d', d);
      path.setAttribute('stroke', COLORS[c]); path.setAttribute('stroke-width', '15');
      path.setAttribute('fill', 'none'); path.setAttribute('stroke-linejoin', 'round');
      path.setAttribute('opacity', a.user ? '0.8' : '0.72');
      path.setAttribute('marker-end', 'url(#ah-' + c + '-' + self.uid() + ')');
      svg.appendChild(path);
    });
    Object.keys(this.userCircles).forEach(function (sq) {
      var p = self.sqCenter(sq), circ = document.createElementNS(svg.namespaceURI, 'circle');
      circ.setAttribute('cx', p.x); circ.setAttribute('cy', p.y); circ.setAttribute('r', 44);
      circ.setAttribute('fill', 'none'); circ.setAttribute('stroke', COLORS[self.userCircles[sq]] || COLORS.green);
      circ.setAttribute('stroke-width', 7); circ.setAttribute('opacity', 0.8);
      svg.appendChild(circ);
    });
  };

  ChessBoard.prototype.uid = function () {
    if (!this._uid) this._uid = 'b' + Math.random().toString(36).slice(2, 8);
    return this._uid;
  };

  ChessBoard.prototype.canMovePiece = function (name) {
    var p = this.game.get(name);
    if (!p) return false;
    if (this.movable === 'none') return false;
    if (this.movable === 'free') return true;
    if (p.color !== this.game.turn()) return false;
    return this.movable === 'both' || this.movable === p.color;
  };

  ChessBoard.prototype.targetsFor = function (name) {
    if (this.movable === 'free' && this.opts.freeTargets) return this.opts.freeTargets(name);
    return this.game.moves({ square: name }).map(function (m) { return m.to; });
  };

  ChessBoard.prototype.select = function (name) {
    this.selected = name;
    this.legalTargets = this.opts.showLegal === false ? [] : this.targetsFor(name);
    this._allTargets = this.targetsFor(name);
    this.render();
  };

  ChessBoard.prototype.clearSelection = function () {
    this.selected = null; this.legalTargets = []; this._allTargets = [];
  };

  ChessBoard.prototype.tryMove = function (from, to) {
    var self = this;
    if (this.movable === 'free') {
      this.clearSelection();
      if (this.onMove) this.onMove({ from: from, to: to });
      return;
    }
    var cands = this.game.moves({ square: from }).filter(function (m) { return m.to === to; });
    if (!cands.length) { this.clearSelection(); this.render(); return false; }
    if (cands.length > 1) { // promotion
      this.askPromotion(to, this.game.turn(), function (piece) {
        if (!piece) { self.clearSelection(); self.render(); return; }
        self.commit({ from: from, to: to, promotion: piece });
      });
      return;
    }
    this.commit({ from: from, to: to });
  };

  ChessBoard.prototype.commit = function (mv) {
    this.clearSelection();
    var mo = this.game.findMove(mv);
    if (!mo) { this.render(); return; }
    var accept = this.onMove ? this.onMove(mo) : true;
    if (accept === false) { this.render(); return; }
    if (accept === 'handled') return;
    this.game.move(mo.san);
    this.lastMove = { from: mo.from, to: mo.to };
    this.render(this._dragged ? null : this.lastMove);
    if (mo.captured) sound.capture(); else sound.move();
  };

  ChessBoard.prototype.askPromotion = function (to, color, cb) {
    var self = this;
    var ov = el('div', 'cb-promo', this.root);
    var box = el('div', 'cb-promo-box', ov);
    var t = el('div', 'cb-promo-title', box); t.textContent = 'Promote to';
    ['q', 'r', 'b', 'n'].forEach(function (p) {
      var bt = el('button', 'cb-promo-btn', box);
      bt.type = 'button';
      bt.innerHTML = Pieces.get(color, p);
      bt.setAttribute('aria-label', Pieces.NAMES[p]);
      bt.onclick = function (e) { e.stopPropagation(); ov.remove(); cb(p); };
    });
    ov.onclick = function () { ov.remove(); cb(null); };
  };

  ChessBoard.prototype.squareAt = function (x, y) {
    var r = this.board.getBoundingClientRect();
    var vf = Math.floor((x - r.left) / r.width * 8), vr = Math.floor((y - r.top) / r.height * 8);
    if (vf < 0 || vf > 7 || vr < 0 || vr > 7) return null;
    var f = this.orientation === 'w' ? vf : 7 - vf, rr = this.orientation === 'w' ? 7 - vr : vr;
    return FILES[f] + (rr + 1);
  };

  ChessBoard.prototype.bindEvents = function () {
    var self = this, drag = null, rdown = null;
    this.board.addEventListener('contextmenu', function (e) { if (self.opts.drawable !== false) e.preventDefault(); });
    this.board.addEventListener('pointerdown', function (e) {
      var name = self.squareAt(e.clientX, e.clientY);
      if (!name) return;
      if (e.button === 2) { rdown = name; return; }
      if (e.button !== 0) return;
      if (self.userArrows.length || Object.keys(self.userCircles).length) self.clearUserDrawings();
      if (self.onSquare) { self.onSquare(name, e); if (self.movable === 'none') return; }
      if (self.selected && self.selected !== name && self._allTargets && self._allTargets.indexOf(name) >= 0) {
        self._dragged = false;
        self.tryMove(self.selected, name);
        return;
      }
      if (self.canMovePiece(name)) {
        if (self.selected === name) { self.clearSelection(); self.render(); return; }
        self.select(name);
        var pEl = self.squares[name].querySelector('.cb-piece');
        if (pEl) {
          e.preventDefault();
          drag = { from: name, el: pEl, startX: e.clientX, startY: e.clientY, moved: false };
          try { self.board.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ }
        }
      } else if (self.selected) { self.clearSelection(); self.render(); }
    });
    this.board.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.startX, dy = e.clientY - drag.startY;
      if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 4) return;
      drag.moved = true;
      drag.el.classList.add('dragging');
      drag.el.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      var over = self.squareAt(e.clientX, e.clientY);
      Object.keys(self.squares).forEach(function (n) { self.squares[n].classList.toggle('hover', n === over && self._allTargets.indexOf(n) >= 0); });
    });
    function endDrag(e) {
      if (!drag) return;
      var d = drag; drag = null;
      d.el.classList.remove('dragging');
      d.el.style.transform = '';
      Object.keys(self.squares).forEach(function (n) { self.squares[n].classList.remove('hover'); });
      if (!d.moved) return;
      var to = self.squareAt(e.clientX, e.clientY);
      if (to && to !== d.from && self._allTargets.indexOf(to) >= 0) { self._dragged = true; self.tryMove(d.from, to); self._dragged = false; }
      else { self.clearSelection(); self.render(); }
    }
    this.board.addEventListener('pointerup', function (e) {
      if (e.button === 2 && rdown) {
        var to = self.squareAt(e.clientX, e.clientY), color = e.shiftKey ? 'red' : e.altKey ? 'blue' : e.ctrlKey ? 'yellow' : 'green';
        if (to && to !== rdown) {
          var idx = -1;
          self.userArrows.forEach(function (a, i) { if (a.from === rdown && a.to === to) idx = i; });
          if (idx >= 0) self.userArrows.splice(idx, 1); else self.userArrows.push({ from: rdown, to: to, color: color, user: true });
        } else if (to) {
          if (self.userCircles[to]) delete self.userCircles[to]; else self.userCircles[to] = color;
        }
        rdown = null; self.drawArrows(); return;
      }
      endDrag(e);
    });
    this.board.addEventListener('pointercancel', endDrag);
  };

  ChessBoard.prototype.flash = function (name, kind) {
    var sq = this.squares[name]; if (!sq) return;
    sq.classList.add('flash-' + kind);
    setTimeout(function () { sq.classList.remove('flash-' + kind); }, 700);
  };

  ChessBoard.prototype.destroy = function () { this.root.remove(); };

  root.ChessBoard = ChessBoard;
  root.ChessSound = sound;
})(typeof window !== 'undefined' ? window : this);

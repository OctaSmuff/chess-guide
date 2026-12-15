/* chess-core.js: rules, notation and a small search engine.
   Works in the browser (window.ChessCore), in a Web Worker and in Node (module.exports). */
(function (root) {
  'use strict';

  var FILES = 'abcdefgh';
  var WHITE = 0, BLACK = 1;
  var EMPTY = 0, PAWN = 1, KNIGHT = 2, BISHOP = 3, ROOK = 4, QUEEN = 5, KING = 6;
  var PIECE_CHARS = ' pnbrqk';
  var START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

  // Move flags
  var F_NORMAL = 0, F_DOUBLE = 1, F_EP = 2, F_CASTLE_K = 3, F_CASTLE_Q = 4;

  function sqName(i) { return FILES[i & 7] + ((i >> 3) + 1); }
  function sqIndex(s) {
    if (typeof s !== 'string' || s.length !== 2) return -1;
    var f = s.charCodeAt(0) - 97, r = s.charCodeAt(1) - 49;
    if (f < 0 || f > 7 || r < 0 || r > 7) return -1;
    return r * 8 + f;
  }
  function colorOf(p) { return p >> 3; }
  function typeOf(p) { return p & 7; }
  function makePiece(color, type) { return (color << 3) | type; }

  // ---------- precomputed tables ----------
  var KNIGHT_T = [], KING_T = [], RAYS = [];
  var DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]; // 0-3 orthogonal, 4-7 diagonal
  (function () {
    var kn = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];
    for (var s = 0; s < 64; s++) {
      var f = s & 7, r = s >> 3;
      KNIGHT_T[s] = []; KING_T[s] = []; RAYS[s] = [];
      kn.forEach(function (d) { var nf = f + d[0], nr = r + d[1]; if (nf >= 0 && nf < 8 && nr >= 0 && nr < 8) KNIGHT_T[s].push(nr * 8 + nf); });
      DIRS.forEach(function (d, di) {
        var nf = f + d[0], nr = r + d[1];
        if (nf >= 0 && nf < 8 && nr >= 0 && nr < 8) KING_T[s].push(nr * 8 + nf);
        var ray = [];
        nf = f + d[0]; nr = r + d[1];
        while (nf >= 0 && nf < 8 && nr >= 0 && nr < 8) { ray.push(nr * 8 + nf); nf += d[0]; nr += d[1]; }
        RAYS[s][di] = ray;
      });
    }
  })();

  // ---------- Zobrist hashing (two 32-bit halves) ----------
  var ZSEED = 0x9e3779b9;
  function rnd32() { ZSEED ^= ZSEED << 13; ZSEED ^= ZSEED >>> 17; ZSEED ^= ZSEED << 5; return ZSEED >>> 0; }
  var Z_PIECE_LO = [], Z_PIECE_HI = [];
  for (var zp = 0; zp < 15; zp++) { Z_PIECE_LO[zp] = []; Z_PIECE_HI[zp] = []; for (var zs = 0; zs < 64; zs++) { Z_PIECE_LO[zp][zs] = rnd32(); Z_PIECE_HI[zp][zs] = rnd32(); } }
  var Z_SIDE_LO = rnd32(), Z_SIDE_HI = rnd32();
  var Z_CASTLE_LO = [], Z_CASTLE_HI = [];
  for (var zc = 0; zc < 16; zc++) { Z_CASTLE_LO[zc] = rnd32(); Z_CASTLE_HI[zc] = rnd32(); }
  var Z_EP_LO = [], Z_EP_HI = [];
  for (var ze = 0; ze < 8; ze++) { Z_EP_LO[ze] = rnd32(); Z_EP_HI[ze] = rnd32(); }

  // Castling-rights masks: moving from/to these squares clears rights
  var CASTLE_MASK = [];
  for (var cm = 0; cm < 64; cm++) CASTLE_MASK[cm] = 15;
  CASTLE_MASK[0] = 15 & ~2; CASTLE_MASK[7] = 15 & ~1; CASTLE_MASK[4] = 15 & ~3;
  CASTLE_MASK[56] = 15 & ~8; CASTLE_MASK[63] = 15 & ~4; CASTLE_MASK[60] = 15 & ~12;

  // Move encoding: from | to<<6 | promo<<12 | flag<<15
  function encode(from, to, promo, flag) { return from | (to << 6) | (promo << 12) | (flag << 15); }
  function mFrom(m) { return m & 63; }
  function mTo(m) { return (m >> 6) & 63; }
  function mPromo(m) { return (m >> 12) & 7; }
  function mFlag(m) { return (m >> 15) & 7; }

  // ---------- Position ----------
  function Position(fen, lenient) {
    this.board = new Array(64);
    this.stack = [];
    this.keys = [];
    this.lenient = !!lenient;
    this.load(fen || START_FEN);
  }

  Position.prototype.clear = function () {
    for (var i = 0; i < 64; i++) this.board[i] = EMPTY;
    this.turn = WHITE; this.castling = 0; this.ep = -1; this.halfmove = 0; this.fullmove = 1;
    this.kings = [-1, -1]; this.stack = []; this.keys = [];
    this.hlo = 0; this.hhi = 0;
  };

  Position.prototype.computeHash = function () {
    var lo = 0, hi = 0;
    for (var i = 0; i < 64; i++) { var p = this.board[i]; if (p) { lo ^= Z_PIECE_LO[p][i]; hi ^= Z_PIECE_HI[p][i]; } }
    if (this.turn === BLACK) { lo ^= Z_SIDE_LO; hi ^= Z_SIDE_HI; }
    lo ^= Z_CASTLE_LO[this.castling]; hi ^= Z_CASTLE_HI[this.castling];
    if (this.ep >= 0) { lo ^= Z_EP_LO[this.ep & 7]; hi ^= Z_EP_HI[this.ep & 7]; }
    this.hlo = lo >>> 0; this.hhi = hi >>> 0;
  };

  Position.prototype.load = function (fen) {
    var err = validateFen(fen, this.lenient);
    if (err) throw new Error('Bad FEN "' + fen + '": ' + err);
    this.clear();
    var parts = fen.trim().split(/\s+/);
    var rows = parts[0].split('/');
    for (var r = 0; r < 8; r++) {
      var f = 0, row = rows[7 - r];
      for (var k = 0; k < row.length; k++) {
        var ch = row[k];
        if (ch >= '1' && ch <= '8') { f += +ch; continue; }
        var lower = ch.toLowerCase();
        var type = PIECE_CHARS.indexOf(lower);
        var color = ch === lower ? BLACK : WHITE;
        var sq = r * 8 + f;
        this.board[sq] = makePiece(color, type);
        if (type === KING) this.kings[color] = sq;
        f++;
      }
    }
    this.turn = (parts[1] || 'w') === 'w' ? WHITE : BLACK;
    var c = parts[2] || '-';
    if (c.indexOf('K') >= 0 && this.board[4] === makePiece(WHITE, KING) && this.board[7] === makePiece(WHITE, ROOK)) this.castling |= 1;
    if (c.indexOf('Q') >= 0 && this.board[4] === makePiece(WHITE, KING) && this.board[0] === makePiece(WHITE, ROOK)) this.castling |= 2;
    if (c.indexOf('k') >= 0 && this.board[60] === makePiece(BLACK, KING) && this.board[63] === makePiece(BLACK, ROOK)) this.castling |= 4;
    if (c.indexOf('q') >= 0 && this.board[60] === makePiece(BLACK, KING) && this.board[56] === makePiece(BLACK, ROOK)) this.castling |= 8;
    var ep = parts[3] && parts[3] !== '-' ? sqIndex(parts[3]) : -1;
    // keep ep only if a capture is actually possible (keeps hashes / FENs canonical)
    this.ep = -1;
    if (ep >= 0) {
      var us = this.turn, pawnSq = us === WHITE ? ep - 8 : ep + 8;
      var them = 1 - us;
      if (this.board[pawnSq] === makePiece(them, PAWN)) {
        var f0 = ep & 7, from1 = pawnSq - 1, from2 = pawnSq + 1;
        if ((f0 > 0 && this.board[from1] === makePiece(us, PAWN)) || (f0 < 7 && this.board[from2] === makePiece(us, PAWN))) this.ep = ep;
      }
    }
    this.halfmove = parts[4] ? parseInt(parts[4], 10) || 0 : 0;
    this.fullmove = parts[5] ? Math.max(1, parseInt(parts[5], 10) || 1) : 1;
    this.computeHash();
    this.keys = [((this.hhi & 0x1fffff) * 4294967296 + this.hlo)];
  };

  Position.prototype.fen = function () {
    var out = [];
    for (var r = 7; r >= 0; r--) {
      var row = '', empty = 0;
      for (var f = 0; f < 8; f++) {
        var p = this.board[r * 8 + f];
        if (!p) { empty++; continue; }
        if (empty) { row += empty; empty = 0; }
        var ch = PIECE_CHARS[typeOf(p)];
        row += colorOf(p) === WHITE ? ch.toUpperCase() : ch;
      }
      if (empty) row += empty;
      out.push(row);
    }
    var c = '';
    if (this.castling & 1) c += 'K'; if (this.castling & 2) c += 'Q';
    if (this.castling & 4) c += 'k'; if (this.castling & 8) c += 'q';
    return out.join('/') + ' ' + (this.turn === WHITE ? 'w' : 'b') + ' ' + (c || '-') + ' ' +
      (this.ep >= 0 ? sqName(this.ep) : '-') + ' ' + this.halfmove + ' ' + this.fullmove;
  };

  Position.prototype.isAttacked = function (sq, by) {
    var b = this.board, i, t, ray, p;
    // pawns
    var f = sq & 7;
    if (by === WHITE) {
      if (f > 0 && sq - 9 >= 0 && b[sq - 9] === 1) return true;
      if (f < 7 && sq - 7 >= 0 && b[sq - 7] === 1) return true;
    } else {
      if (f > 0 && sq + 7 < 64 && b[sq + 7] === 9) return true;
      if (f < 7 && sq + 9 < 64 && b[sq + 9] === 9) return true;
    }
    var kn = makePiece(by, KNIGHT), kg = makePiece(by, KING);
    t = KNIGHT_T[sq]; for (i = 0; i < t.length; i++) if (b[t[i]] === kn) return true;
    t = KING_T[sq]; for (i = 0; i < t.length; i++) if (b[t[i]] === kg) return true;
    var rq1 = makePiece(by, ROOK), bq1 = makePiece(by, BISHOP), qq = makePiece(by, QUEEN);
    for (var d = 0; d < 8; d++) {
      ray = RAYS[sq][d];
      for (i = 0; i < ray.length; i++) {
        p = b[ray[i]];
        if (!p) continue;
        if (p === qq || (d < 4 ? p === rq1 : p === bq1)) return true;
        break;
      }
    }
    return false;
  };

  // all squares (indices) of pieces of colour `by` attacking sq
  Position.prototype.attackersOf = function (sq, by) {
    var b = this.board, res = [], i, t, ray, p, f = sq & 7;
    if (by === WHITE) {
      if (f > 0 && sq - 9 >= 0 && b[sq - 9] === 1) res.push(sq - 9);
      if (f < 7 && sq - 7 >= 0 && b[sq - 7] === 1) res.push(sq - 7);
    } else {
      if (f > 0 && sq + 7 < 64 && b[sq + 7] === 9) res.push(sq + 7);
      if (f < 7 && sq + 9 < 64 && b[sq + 9] === 9) res.push(sq + 9);
    }
    t = KNIGHT_T[sq]; for (i = 0; i < t.length; i++) if (b[t[i]] === makePiece(by, KNIGHT)) res.push(t[i]);
    t = KING_T[sq]; for (i = 0; i < t.length; i++) if (b[t[i]] === makePiece(by, KING)) res.push(t[i]);
    for (var d = 0; d < 8; d++) {
      ray = RAYS[sq][d];
      for (i = 0; i < ray.length; i++) {
        p = b[ray[i]];
        if (!p) continue;
        if (colorOf(p) === by && (typeOf(p) === QUEEN || (d < 4 ? typeOf(p) === ROOK : typeOf(p) === BISHOP))) res.push(ray[i]);
        break;
      }
    }
    return res;
  };

  // squares a piece on sq attacks/controls (regardless of whose turn), used by drills and heatmaps
  Position.prototype.controlledFrom = function (sq) {
    var b = this.board, p = b[sq], res = [], i, ray;
    if (!p) return res;
    var c = colorOf(p), t = typeOf(p), f = sq & 7;
    if (t === PAWN) {
      var fw = c === WHITE ? 8 : -8;
      if (f > 0 && sq + fw - 1 >= 0 && sq + fw - 1 < 64) res.push(sq + fw - 1);
      if (f < 7 && sq + fw + 1 >= 0 && sq + fw + 1 < 64) res.push(sq + fw + 1);
      return res;
    }
    if (t === KNIGHT) return KNIGHT_T[sq].slice();
    if (t === KING) return KING_T[sq].slice();
    for (var d = 0; d < 8; d++) {
      if (t === ROOK && d >= 4) continue;
      if (t === BISHOP && d < 4) continue;
      ray = RAYS[sq][d];
      for (i = 0; i < ray.length; i++) { res.push(ray[i]); if (b[ray[i]]) break; }
    }
    return res;
  };

  Position.prototype.inCheck = function (color) {
    if (color === undefined) color = this.turn;
    var k = this.kings[color];
    return k >= 0 && this.isAttacked(k, 1 - color);
  };

  // pseudo-legal moves. capturesOnly for quiescence.
  Position.prototype.genPseudo = function (capturesOnly) {
    var b = this.board, us = this.turn, them = 1 - us, moves = [], i, t, ray, sq, p, to, q;
    for (sq = 0; sq < 64; sq++) {
      p = b[sq];
      if (!p || colorOf(p) !== us) continue;
      var type = typeOf(p);
      if (type === PAWN) {
        var dir = us === WHITE ? 8 : -8, rank = sq >> 3, f = sq & 7;
        var promoRank = us === WHITE ? 6 : 1, startRank = us === WHITE ? 1 : 6;
        to = sq + dir;
        if (!b[to]) {
          if (rank === promoRank) {
            for (q = QUEEN; q >= KNIGHT; q--) moves.push(encode(sq, to, q, F_NORMAL));
          } else if (!capturesOnly) {
            moves.push(encode(sq, to, 0, F_NORMAL));
            if (rank === startRank && !b[to + dir]) moves.push(encode(sq, to + dir, 0, F_DOUBLE));
          }
        }
        var caps = [];
        if (f > 0) caps.push(sq + dir - 1);
        if (f < 7) caps.push(sq + dir + 1);
        for (i = 0; i < caps.length; i++) {
          to = caps[i];
          if (b[to] && colorOf(b[to]) === them) {
            if (rank === promoRank) { for (q = QUEEN; q >= KNIGHT; q--) moves.push(encode(sq, to, q, F_NORMAL)); }
            else moves.push(encode(sq, to, 0, F_NORMAL));
          } else if (to === this.ep) {
            moves.push(encode(sq, to, 0, F_EP));
          }
        }
        continue;
      }
      if (type === KNIGHT || type === KING) {
        t = type === KNIGHT ? KNIGHT_T[sq] : KING_T[sq];
        for (i = 0; i < t.length; i++) {
          to = t[i];
          if (!b[to]) { if (!capturesOnly) moves.push(encode(sq, to, 0, F_NORMAL)); }
          else if (colorOf(b[to]) === them) moves.push(encode(sq, to, 0, F_NORMAL));
        }
        if (type === KING && !capturesOnly) this.genCastles(sq, moves);
        continue;
      }
      for (var d = 0; d < 8; d++) {
        if (type === ROOK && d >= 4) continue;
        if (type === BISHOP && d < 4) continue;
        ray = RAYS[sq][d];
        for (i = 0; i < ray.length; i++) {
          to = ray[i];
          if (!b[to]) { if (!capturesOnly) moves.push(encode(sq, to, 0, F_NORMAL)); continue; }
          if (colorOf(b[to]) === them) moves.push(encode(sq, to, 0, F_NORMAL));
          break;
        }
      }
    }
    return moves;
  };

  Position.prototype.genCastles = function (ksq, moves) {
    var us = this.turn, them = 1 - us, b = this.board;
    if (us === WHITE && ksq === 4) {
      if ((this.castling & 1) && !b[5] && !b[6] && b[7] === makePiece(WHITE, ROOK) &&
        !this.isAttacked(4, them) && !this.isAttacked(5, them) && !this.isAttacked(6, them)) moves.push(encode(4, 6, 0, F_CASTLE_K));
      if ((this.castling & 2) && !b[3] && !b[2] && !b[1] && b[0] === makePiece(WHITE, ROOK) &&
        !this.isAttacked(4, them) && !this.isAttacked(3, them) && !this.isAttacked(2, them)) moves.push(encode(4, 2, 0, F_CASTLE_Q));
    } else if (us === BLACK && ksq === 60) {
      if ((this.castling & 4) && !b[61] && !b[62] && b[63] === makePiece(BLACK, ROOK) &&
        !this.isAttacked(60, them) && !this.isAttacked(61, them) && !this.isAttacked(62, them)) moves.push(encode(60, 62, 0, F_CASTLE_K));
      if ((this.castling & 8) && !b[59] && !b[58] && !b[57] && b[56] === makePiece(BLACK, ROOK) &&
        !this.isAttacked(60, them) && !this.isAttacked(59, them) && !this.isAttacked(58, them)) moves.push(encode(60, 58, 0, F_CASTLE_Q));
    }
  };

  Position.prototype.makeMove = function (m) {
    var b = this.board, from = mFrom(m), to = mTo(m), promo = mPromo(m), flag = mFlag(m);
    var us = this.turn, them = 1 - us, p = b[from], captured = b[to], capSq = to;
    if (flag === F_EP) { capSq = us === WHITE ? to - 8 : to + 8; captured = b[capSq]; }
    this.stack.push({ m: m, captured: captured, castling: this.castling, ep: this.ep, halfmove: this.halfmove, fullmove: this.fullmove, hlo: this.hlo, hhi: this.hhi });
    var lo = this.hlo, hi = this.hhi;
    lo ^= Z_CASTLE_LO[this.castling]; hi ^= Z_CASTLE_HI[this.castling];
    if (this.ep >= 0) { lo ^= Z_EP_LO[this.ep & 7]; hi ^= Z_EP_HI[this.ep & 7]; }
    if (captured) { b[capSq] = EMPTY; lo ^= Z_PIECE_LO[captured][capSq]; hi ^= Z_PIECE_HI[captured][capSq]; }
    b[from] = EMPTY; lo ^= Z_PIECE_LO[p][from]; hi ^= Z_PIECE_HI[p][from];
    var placed = promo ? makePiece(us, promo) : p;
    b[to] = placed; lo ^= Z_PIECE_LO[placed][to]; hi ^= Z_PIECE_HI[placed][to];
    if (flag === F_CASTLE_K || flag === F_CASTLE_Q) {
      var rf = flag === F_CASTLE_K ? to + 1 : to - 2, rt = flag === F_CASTLE_K ? to - 1 : to + 1, rook = b[rf];
      b[rf] = EMPTY; b[rt] = rook;
      lo ^= Z_PIECE_LO[rook][rf] ^ Z_PIECE_LO[rook][rt]; hi ^= Z_PIECE_HI[rook][rf] ^ Z_PIECE_HI[rook][rt];
    }
    if (typeOf(p) === KING) this.kings[us] = to;
    this.castling &= CASTLE_MASK[from] & CASTLE_MASK[to];
    this.ep = -1;
    if (flag === F_DOUBLE) {
      var epSq = us === WHITE ? from + 8 : from - 8, tf = to & 7;
      var ep1 = tf > 0 ? b[to - 1] : 0, ep2 = tf < 7 ? b[to + 1] : 0, enemyPawn = makePiece(them, PAWN);
      if (ep1 === enemyPawn || ep2 === enemyPawn) this.ep = epSq;
    }
    lo ^= Z_CASTLE_LO[this.castling]; hi ^= Z_CASTLE_HI[this.castling];
    if (this.ep >= 0) { lo ^= Z_EP_LO[this.ep & 7]; hi ^= Z_EP_HI[this.ep & 7]; }
    lo ^= Z_SIDE_LO; hi ^= Z_SIDE_HI;
    this.hlo = lo >>> 0; this.hhi = hi >>> 0;
    this.halfmove = (typeOf(p) === PAWN || captured) ? 0 : this.halfmove + 1;
    if (us === BLACK) this.fullmove++;
    this.turn = them;
    this.keys.push(((this.hhi & 0x1fffff) * 4294967296 + this.hlo));
  };

  Position.prototype.unmakeMove = function () {
    var st = this.stack.pop();
    if (!st) return;
    this.keys.pop();
    var m = st.m, b = this.board, from = mFrom(m), to = mTo(m), promo = mPromo(m), flag = mFlag(m);
    var them = this.turn, us = 1 - them;
    var p = b[to];
    b[from] = promo ? makePiece(us, PAWN) : p;
    b[to] = EMPTY;
    if (flag === F_EP) { b[us === WHITE ? to - 8 : to + 8] = st.captured; }
    else if (st.captured) b[to] = st.captured;
    if (flag === F_CASTLE_K || flag === F_CASTLE_Q) {
      var rf = flag === F_CASTLE_K ? to + 1 : to - 2, rt = flag === F_CASTLE_K ? to - 1 : to + 1;
      b[rf] = b[rt]; b[rt] = EMPTY;
    }
    if (typeOf(b[from]) === KING) this.kings[us] = from;
    this.turn = us; this.castling = st.castling; this.ep = st.ep; this.halfmove = st.halfmove; this.fullmove = st.fullmove;
    this.hlo = st.hlo; this.hhi = st.hhi;
  };

  Position.prototype.legalMoves = function (capturesOnly) {
    var pseudo = this.genPseudo(capturesOnly), legal = [], us = this.turn;
    for (var i = 0; i < pseudo.length; i++) {
      this.makeMove(pseudo[i]);
      if (this.kings[us] < 0 || !this.isAttacked(this.kings[us], 1 - us)) legal.push(pseudo[i]);
      this.unmakeMove();
    }
    return legal;
  };

  Position.prototype.hasLegalMove = function () {
    var pseudo = this.genPseudo(false), us = this.turn;
    for (var i = 0; i < pseudo.length; i++) {
      this.makeMove(pseudo[i]);
      var ok = this.kings[us] < 0 || !this.isAttacked(this.kings[us], 1 - us);
      this.unmakeMove();
      if (ok) return true;
    }
    return false;
  };

  Position.prototype.isCheckmate = function () { return this.inCheck() && !this.hasLegalMove(); };
  Position.prototype.isStalemate = function () { return !this.inCheck() && !this.hasLegalMove(); };

  Position.prototype.isInsufficientMaterial = function () {
    var minors = [], b = this.board;
    for (var i = 0; i < 64; i++) {
      var p = b[i]; if (!p) continue; var t = typeOf(p);
      if (t === KING) continue;
      if (t === PAWN || t === ROOK || t === QUEEN) return false;
      minors.push({ t: t, c: colorOf(p), sqColor: ((i >> 3) + (i & 7)) & 1 });
    }
    if (minors.length <= 1) return true;
    // only bishops, all on the same square colour
    var allB = minors.every(function (m) { return m.t === BISHOP; });
    if (allB && minors.every(function (m) { return m.sqColor === minors[0].sqColor; })) return true;
    return false;
  };

  Position.prototype.repetitionCount = function () {
    var key = this.keys[this.keys.length - 1], n = 0;
    for (var i = this.keys.length - 1; i >= 0; i--) if (this.keys[i] === key) n++;
    return n;
  };

  // ---------- SAN ----------
  Position.prototype.san = function (m, legal) {
    var b = this.board, from = mFrom(m), to = mTo(m), flag = mFlag(m), promo = mPromo(m), p = b[from], t = typeOf(p);
    var s;
    if (flag === F_CASTLE_K) s = 'O-O';
    else if (flag === F_CASTLE_Q) s = 'O-O-O';
    else {
      var capture = !!b[to] || flag === F_EP;
      if (t === PAWN) {
        s = capture ? FILES[from & 7] + 'x' + sqName(to) : sqName(to);
        if (promo) s += '=' + PIECE_CHARS[promo].toUpperCase();
      } else {
        s = PIECE_CHARS[t].toUpperCase();
        legal = legal || this.legalMoves();
        var same = legal.filter(function (o) { return o !== m && mTo(o) === to && b[mFrom(o)] === p; });
        if (same.length) {
          var sameFile = same.some(function (o) { return (mFrom(o) & 7) === (from & 7); });
          var sameRank = same.some(function (o) { return (mFrom(o) >> 3) === (from >> 3); });
          if (!sameFile) s += FILES[from & 7];
          else if (!sameRank) s += String((from >> 3) + 1);
          else s += sqName(from);
        }
        if (capture) s += 'x';
        s += sqName(to);
      }
    }
    this.makeMove(m);
    if (this.inCheck()) s += this.hasLegalMove() ? '+' : '#';
    this.unmakeMove();
    return s;
  };

  function stripSan(s) {
    return s.replace(/[+#!?]+/g, '').replace(/e\.p\.?/i, '').replace(/0/g, 'O').replace(/=/g, '').trim();
  }

  Position.prototype.parseMove = function (input) {
    if (typeof input !== 'string') return null;
    var raw = input.trim();
    if (!raw) return null;
    var legal = this.legalMoves(), i;
    // UCI
    var uci = /^([a-h][1-8])([a-h][1-8])([qrbn])?$/.exec(raw);
    if (uci) {
      var f0 = sqIndex(uci[1]), t0 = sqIndex(uci[2]), pr = uci[3] ? PIECE_CHARS.indexOf(uci[3]) : 0;
      for (i = 0; i < legal.length; i++) if (mFrom(legal[i]) === f0 && mTo(legal[i]) === t0 && mPromo(legal[i]) === pr) return legal[i];
    }
    var want = stripSan(raw);
    for (i = 0; i < legal.length; i++) if (stripSan(this.san(legal[i], legal)) === want) return legal[i];
    // loose parse (over-disambiguation, missing x, lowercase promotion piece)
    var mm = /^([NBRQK])?([a-h])?([1-8])?x?([a-h][1-8])([NBRQnbrq])?$/.exec(want);
    if (!mm) return null;
    var ptype = mm[1] ? PIECE_CHARS.indexOf(mm[1].toLowerCase()) : PAWN;
    var to = sqIndex(mm[4]), promo = mm[5] ? PIECE_CHARS.indexOf(mm[5].toLowerCase()) : 0;
    var b = this.board, found = [];
    for (i = 0; i < legal.length; i++) {
      var m = legal[i], fr = mFrom(m);
      if (mTo(m) !== to || typeOf(b[fr]) !== ptype) continue;
      if (mm[2] && FILES[fr & 7] !== mm[2]) continue;
      if (mm[3] && String((fr >> 3) + 1) !== mm[3]) continue;
      if (ptype === PAWN && mPromo(m) !== (promo || (mPromo(m) ? -1 : 0))) continue;
      found.push(m);
    }
    return found.length === 1 ? found[0] : null;
  };

  // ---------- evaluation ----------
  var VAL = [0, 100, 320, 330, 500, 900, 0];
  // piece-square tables from White's point of view, index a1=0 .. h8=63
  function pst(rows) { var out = []; for (var r = 0; r < 8; r++) for (var f = 0; f < 8; f++) out[r * 8 + f] = rows[7 - r][f]; return out; }
  var PST = [];
  PST[PAWN] = pst([
    [0, 0, 0, 0, 0, 0, 0, 0], [50, 50, 50, 50, 50, 50, 50, 50], [10, 10, 20, 30, 30, 20, 10, 10], [5, 5, 10, 25, 25, 10, 5, 5],
    [0, 0, 0, 20, 20, 0, 0, 0], [5, -5, -10, 0, 0, -10, -5, 5], [5, 10, 10, -20, -20, 10, 10, 5], [0, 0, 0, 0, 0, 0, 0, 0]]);
  PST[KNIGHT] = pst([
    [-50, -40, -30, -30, -30, -30, -40, -50], [-40, -20, 0, 0, 0, 0, -20, -40], [-30, 0, 10, 15, 15, 10, 0, -30], [-30, 5, 15, 20, 20, 15, 5, -30],
    [-30, 0, 15, 20, 20, 15, 0, -30], [-30, 5, 10, 15, 15, 10, 5, -30], [-40, -20, 0, 5, 5, 0, -20, -40], [-50, -40, -30, -30, -30, -30, -40, -50]]);
  PST[BISHOP] = pst([
    [-20, -10, -10, -10, -10, -10, -10, -20], [-10, 0, 0, 0, 0, 0, 0, -10], [-10, 0, 5, 10, 10, 5, 0, -10], [-10, 5, 5, 10, 10, 5, 5, -10],
    [-10, 0, 10, 10, 10, 10, 0, -10], [-10, 10, 10, 10, 10, 10, 10, -10], [-10, 5, 0, 0, 0, 0, 5, -10], [-20, -10, -10, -10, -10, -10, -10, -20]]);
  PST[ROOK] = pst([
    [0, 0, 0, 0, 0, 0, 0, 0], [5, 10, 10, 10, 10, 10, 10, 5], [-5, 0, 0, 0, 0, 0, 0, -5], [-5, 0, 0, 0, 0, 0, 0, -5],
    [-5, 0, 0, 0, 0, 0, 0, -5], [-5, 0, 0, 0, 0, 0, 0, -5], [-5, 0, 0, 0, 0, 0, 0, -5], [0, 0, 0, 5, 5, 0, 0, 0]]);
  PST[QUEEN] = pst([
    [-20, -10, -10, -5, -5, -10, -10, -20], [-10, 0, 0, 0, 0, 0, 0, -10], [-10, 0, 5, 5, 5, 5, 0, -10], [-5, 0, 5, 5, 5, 5, 0, -5],
    [0, 0, 5, 5, 5, 5, 0, -5], [-10, 5, 5, 5, 5, 5, 0, -10], [-10, 0, 5, 0, 0, 0, 0, -10], [-20, -10, -10, -5, -5, -10, -10, -20]]);
  var PST_KING_MG = pst([
    [-30, -40, -40, -50, -50, -40, -40, -30], [-30, -40, -40, -50, -50, -40, -40, -30], [-30, -40, -40, -50, -50, -40, -40, -30], [-30, -40, -40, -50, -50, -40, -40, -30],
    [-20, -30, -30, -40, -40, -30, -30, -20], [-10, -20, -20, -20, -20, -20, -20, -10], [20, 20, 0, 0, 0, 0, 20, 20], [20, 30, 10, 0, 0, 10, 30, 20]]);
  var PST_KING_EG = pst([
    [-50, -40, -30, -20, -20, -30, -40, -50], [-30, -20, -10, 0, 0, -10, -20, -30], [-30, -10, 20, 30, 30, 20, -10, -30], [-30, -10, 30, 40, 40, 30, -10, -30],
    [-30, -10, 30, 40, 40, 30, -10, -30], [-30, -10, 20, 30, 30, 20, -10, -30], [-30, -30, 0, 0, 0, 0, -30, -30], [-50, -30, -30, -30, -30, -30, -30, -50]]);
  var PASSED = [0, 5, 10, 20, 35, 60, 100, 0];
  var CENTER_DIST = [];
  for (var cd = 0; cd < 64; cd++) { var fx = cd & 7, ry = cd >> 3; CENTER_DIST[cd] = Math.max(3 - fx, fx - 4) + Math.max(3 - ry, ry - 4); }
  function mirror(sq) { return sq ^ 56; }

  // static evaluation from the side to move's point of view (centipawns)
  Position.prototype.evaluate = function () {
    var b = this.board, score = [0, 0], nonPawn = [0, 0], bishops = [0, 0], pawnsF = [[0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0]];
    var pawnList = [[], []], counts = [0, 0], i, p, c, t;
    for (i = 0; i < 64; i++) {
      p = b[i]; if (!p) continue; c = colorOf(p); t = typeOf(p);
      if (t === PAWN) { pawnsF[c][i & 7]++; pawnList[c].push(i); }
      else if (t !== KING) { nonPawn[c] += VAL[t]; counts[c]++; }
      if (t === BISHOP) bishops[c]++;
    }
    var phaseMat = nonPawn[0] + nonPawn[1];
    var eg = phaseMat <= 2600 ? 1 : 0; // crude endgame switch
    var egw = Math.max(0, Math.min(1, (6200 - phaseMat) / 4400)); // 0 = middlegame, 1 = endgame
    for (i = 0; i < 64; i++) {
      p = b[i]; if (!p) continue; c = colorOf(p); t = typeOf(p);
      var s = c === WHITE ? i : mirror(i);
      if (t === KING) score[c] += Math.round(PST_KING_MG[s] * (1 - egw) + PST_KING_EG[s] * egw);
      else score[c] += VAL[t] + PST[t][s];
    }
    // pawn structure
    for (c = 0; c < 2; c++) {
      var them = 1 - c;
      for (var k = 0; k < pawnList[c].length; k++) {
        var sq = pawnList[c][k], f = sq & 7, r = sq >> 3, rel = c === WHITE ? r : 7 - r;
        if (pawnsF[c][f] > 1) score[c] -= 12;
        var iso = (f === 0 || !pawnsF[c][f - 1]) && (f === 7 || !pawnsF[c][f + 1]);
        if (iso) score[c] -= 14;
        // passed?
        var passed = true;
        for (var j = 0; j < pawnList[them].length && passed; j++) {
          var e = pawnList[them][j], ef = e & 7, er = e >> 3;
          if (Math.abs(ef - f) <= 1 && (c === WHITE ? er > r : er < r)) passed = false;
        }
        if (passed) {
          var bonus = PASSED[rel] * (1 + egw);
          // unstoppable pawn vs bare king (rule of the square)
          if (nonPawn[them] === 0) {
            var promoSq = c === WHITE ? 56 + f : f, dist = 7 - rel;
            if (rel === 1) dist--; // double step
            var ek = this.kings[them];
            var kd = Math.max(Math.abs((ek & 7) - f), Math.abs((ek >> 3) - (promoSq >> 3)));
            var tempo = this.turn === them ? 1 : 0;
            if (kd - tempo > dist) bonus += 700;
          }
          score[c] += Math.round(bonus);
        }
      }
      if (bishops[c] >= 2) score[c] += 30;
    }
    // mop-up: drive a lone king to the edge and bring the kings together
    var total = score[0] - score[1];
    for (c = 0; c < 2; c++) {
      var o = 1 - c;
      if (counts[o] === 0 && pawnList[o].length === 0 && (nonPawn[c] >= 500 || pawnList[c].length) && nonPawn[c] > 0) {
        var ok = this.kings[o], mk = this.kings[c];
        var kdist = Math.abs((ok & 7) - (mk & 7)) + Math.abs((ok >> 3) - (mk >> 3));
        var mop = CENTER_DIST[ok] * 10 + (14 - kdist) * 4;
        // KBN: drive toward a corner of the bishop's colour
        if (nonPawn[c] === 650 && bishops[c] === 1 && counts[c] === 2 && pawnList[c].length === 0) {
          var bsq = -1; for (i = 0; i < 64; i++) if (b[i] === makePiece(c, BISHOP)) bsq = i;
          var light = (((bsq >> 3) + (bsq & 7)) & 1) === 1;
          var corners = light ? [7, 56] : [0, 63];
          var dc = Math.min.apply(null, corners.map(function (q) { return Math.max(Math.abs((q & 7) - (ok & 7)), Math.abs((q >> 3) - (ok >> 3))); }));
          mop = (7 - dc) * 25 + (14 - kdist) * 4;
        }
        total += c === WHITE ? mop : -mop;
      }
    }
    if (eg && this.isInsufficientMaterial()) return 0;
    // a lone minor piece cannot win: scale down
    for (c = 0; c < 2; c++) {
      if (pawnList[c].length === 0 && nonPawn[c] <= 330 && ((c === WHITE && total > 0) || (c === BLACK && total < 0))) total = Math.round(total / 8);
    }
    total += this.turn === WHITE ? 10 : -10;
    return this.turn === WHITE ? total : -total;
  };

  // ---------- search ----------
  var MATE = 100000, INF = 1000000;

  function Searcher(pos) {
    this.pos = pos;
    this.tt = new Map();
    this.killers = [];
    this.history = {};
    this.nodes = 0;
    this.stopped = false;
  }

  Searcher.prototype.timeUp = function () {
    if ((this.nodes & 1023) === 0 && Date.now() > this.deadline) this.stopped = true;
    if (this.nodes > this.maxNodes) this.stopped = true;
    return this.stopped;
  };

  Searcher.prototype.order = function (moves, ttMove, ply) {
    var b = this.pos.board, killers = this.killers[ply] || [], hist = this.history, scored = [];
    for (var i = 0; i < moves.length; i++) {
      var m = moves[i], s = 0, cap = b[mTo(m)];
      if (m === ttMove) s = 1e7;
      else if (cap) s = 1e6 + VAL[typeOf(cap)] * 10 - VAL[typeOf(b[mFrom(m)])] / 10;
      else if (mFlag(m) === F_EP) s = 1e6 + 1000;
      else if (mPromo(m)) s = 9e5 + VAL[mPromo(m)];
      else if (m === killers[0]) s = 8e5;
      else if (m === killers[1]) s = 7e5;
      else s = hist[m] || 0;
      scored.push([s, m]);
    }
    scored.sort(function (a, c) { return c[0] - a[0]; });
    return scored.map(function (x) { return x[1]; });
  };

  Searcher.prototype.quiesce = function (alpha, beta, ply) {
    this.nodes++;
    if (this.timeUp()) return 0;
    var pos = this.pos;
    var standPat = pos.evaluate();
    if (standPat >= beta) return beta;
    if (standPat > alpha) alpha = standPat;
    if (ply > 40) return standPat;
    var moves = this.order(pos.genPseudo(true), 0, ply), us = pos.turn;
    for (var i = 0; i < moves.length; i++) {
      pos.makeMove(moves[i]);
      if (pos.isAttacked(pos.kings[us], 1 - us)) { pos.unmakeMove(); continue; }
      var score = -this.quiesce(-beta, -alpha, ply + 1);
      pos.unmakeMove();
      if (this.stopped) return 0;
      if (score >= beta) return beta;
      if (score > alpha) alpha = score;
    }
    return alpha;
  };

  Searcher.prototype.negamax = function (depth, alpha, beta, ply) {
    var pos = this.pos;
    this.nodes++;
    if (this.timeUp()) return 0;
    if (ply > 0) {
      if (pos.halfmove >= 100 || pos.isInsufficientMaterial()) return 0;
      // repetition: any earlier occurrence counts as a draw inside the search
      var key = pos.keys[pos.keys.length - 1];
      for (var r = pos.keys.length - 3; r >= 0 && r >= pos.keys.length - 1 - pos.halfmove; r -= 2) if (pos.keys[r] === key) return 0;
    }
    var inCheck = pos.inCheck();
    if (inCheck) depth++;
    if (depth <= 0) return this.quiesce(alpha, beta, ply);
    var ttKey = ((pos.hhi & 0x1fffff) * 4294967296 + pos.hlo), tte = this.tt.get(ttKey), ttMove = 0;
    if (tte) {
      ttMove = tte.move;
      if (tte.depth >= depth && ply > 0) {
        var ts = tte.score;
        if (ts > MATE - 1000) ts -= ply; else if (ts < -MATE + 1000) ts += ply;
        if (tte.flag === 0) return ts;
        if (tte.flag === 1 && ts >= beta) return ts;
        if (tte.flag === 2 && ts <= alpha) return ts;
      }
    }
    var moves = this.order(pos.genPseudo(false), ttMove, ply), us = pos.turn;
    var best = -INF, bestMove = 0, legalCount = 0, origAlpha = alpha;
    for (var i = 0; i < moves.length; i++) {
      var m = moves[i];
      pos.makeMove(m);
      if (pos.isAttacked(pos.kings[us], 1 - us)) { pos.unmakeMove(); continue; }
      legalCount++;
      var score;
      if (legalCount === 1) score = -this.negamax(depth - 1, -beta, -alpha, ply + 1);
      else {
        var reduce = (depth >= 3 && legalCount > 4 && !inCheck && !pos.board[mTo(m)] && !mPromo(m) && !pos.inCheck()) ? 1 : 0;
        score = -this.negamax(depth - 1 - reduce, -alpha - 1, -alpha, ply + 1);
        if (score > alpha && score < beta) score = -this.negamax(depth - 1, -beta, -alpha, ply + 1);
      }
      pos.unmakeMove();
      if (this.stopped) return 0;
      if (score > best) { best = score; bestMove = m; }
      if (score > alpha) {
        alpha = score;
        if (ply === 0) { this.rootBest = m; this.rootScore = score; }
      }
      if (alpha >= beta) {
        if (!pos.board[mTo(m)]) {
          var k = this.killers[ply] || (this.killers[ply] = [0, 0]);
          if (k[0] !== m) { k[1] = k[0]; k[0] = m; }
          this.history[m] = (this.history[m] || 0) + depth * depth;
        }
        break;
      }
    }
    if (legalCount === 0) return inCheck ? -MATE + ply : 0;
    var store = best;
    if (store > MATE - 1000) store += ply; else if (store < -MATE + 1000) store -= ply;
    this.tt.set(ttKey, { depth: depth, score: store, flag: best >= beta ? 1 : (best <= origAlpha ? 2 : 0), move: bestMove });
    if (this.tt.size > 400000) this.tt.clear();
    return best;
  };

  // returns {move (encoded), score (cp, side to move), depth, pv:[encoded], mate: n or null}
  Searcher.prototype.search = function (opts) {
    opts = opts || {};
    var maxDepth = opts.depth || 64, timeMs = opts.timeMs || 1000;
    this.deadline = Date.now() + timeMs;
    this.maxNodes = opts.maxNodes || 5e7;
    this.stopped = false; this.nodes = 0;
    var legal = this.pos.legalMoves();
    if (!legal.length) return null;
    var result = { move: legal[0], score: 0, depth: 0 };
    if (legal.length === 1 && !opts.analyse) { result.move = legal[0]; result.score = 0; result.pv = [legal[0]]; result.nodes = 0; return result; }
    for (var d = 1; d <= maxDepth; d++) {
      this.rootBest = 0;
      var score = this.negamax(d, -INF, INF, 0);
      if (this.stopped && d > 1) break;
      if (this.rootBest) { result = { move: this.rootBest, score: score, depth: d }; }
      if (Math.abs(score) > MATE - 1000 && d > 2) break;
      if (this.stopped) break;
    }
    result.pv = this.pv(result.move, 12);
    if (Math.abs(result.score) > MATE - 1000) {
      var plies = MATE - Math.abs(result.score);
      result.mate = (result.score > 0 ? 1 : -1) * Math.ceil(plies / 2);
    }
    result.nodes = this.nodes;
    return result;
  };

  Searcher.prototype.pv = function (first, n) {
    var pos = this.pos, line = [], m = first, made = 0, seen = {};
    while (m && line.length < n) {
      var legal = pos.legalMoves();
      if (legal.indexOf(m) < 0) break;
      line.push(m); pos.makeMove(m); made++;
      var key = ((pos.hhi & 0x1fffff) * 4294967296 + pos.hlo);
      if (seen[key]) break; seen[key] = 1;
      var e = this.tt.get(key); m = e ? e.move : 0;
    }
    while (made--) pos.unmakeMove();
    return line;
  };

  // exact "side to move mates in <= n" search. Returns first mating move or 0.
  Position.prototype.mateIn = function (n, budget) {
    var self = this;
    var counter = { nodes: 0, limit: budget || 3e6 };
    function attack(k) {
      var moves = self.legalMoves();
      // checks first
      var scored = moves.map(function (m) { self.makeMove(m); var c = self.inCheck(); self.unmakeMove(); return [c ? 1 : 0, m]; });
      scored.sort(function (a, b) { return b[0] - a[0]; });
      for (var i = 0; i < scored.length; i++) {
        var m = scored[i][1];
        if (++counter.nodes > counter.limit) throw new Error('budget');
        self.makeMove(m);
        var replies = self.legalMoves(), ok;
        if (!replies.length) ok = self.inCheck();
        else if (k <= 1) ok = false;
        else ok = defend(replies, k - 1);
        self.unmakeMove();
        if (ok) return m;
      }
      return 0;
    }
    function defend(replies, k) {
      for (var i = 0; i < replies.length; i++) {
        self.makeMove(replies[i]);
        var r = attack(k);
        self.unmakeMove();
        if (!r) return false;
      }
      return true;
    }
    try { return attack(n); } catch (e) { return -1; }
  };

  // all first moves that force mate in <= n
  Position.prototype.mateMoves = function (n, budget) {
    var res = [], moves = this.legalMoves();
    for (var i = 0; i < moves.length; i++) {
      this.makeMove(moves[i]);
      var replies = this.legalMoves(), ok;
      if (!replies.length) ok = this.inCheck();
      else if (n <= 1) ok = false;
      else {
        ok = true;
        for (var j = 0; j < replies.length && ok; j++) {
          this.makeMove(replies[j]);
          var r = this.mateIn(n - 1, budget);
          if (r === -1) { this.unmakeMove(); this.unmakeMove(); return null; }
          if (!r) ok = false;
          this.unmakeMove();
        }
      }
      this.unmakeMove();
      if (ok) res.push(moves[i]);
    }
    return res;
  };

  Position.prototype.perft = function (depth) {
    if (depth === 0) return 1;
    var moves = this.legalMoves(), n = 0;
    if (depth === 1) return moves.length;
    for (var i = 0; i < moves.length; i++) { this.makeMove(moves[i]); n += this.perft(depth - 1); this.unmakeMove(); }
    return n;
  };

  // ---------- FEN validation ----------
  function validateFen(fen, lenient) {
    if (typeof fen !== 'string') return 'not a string';
    var parts = fen.trim().split(/\s+/);
    if (parts.length < 1 || parts.length > 6) return 'wrong number of fields';
    var rows = parts[0].split('/');
    if (rows.length !== 8) return 'need 8 ranks';
    var kings = { K: 0, k: 0 };
    for (var r = 0; r < 8; r++) {
      var n = 0;
      for (var i = 0; i < rows[r].length; i++) {
        var ch = rows[r][i];
        if (/[1-8]/.test(ch)) n += +ch;
        else if (/[pnbrqkPNBRQK]/.test(ch)) {
          n++;
          if (ch === 'K' || ch === 'k') kings[ch]++;
          if ((ch === 'p' || ch === 'P') && (r === 0 || r === 7)) return 'pawn on first or last rank';
        } else return 'bad character ' + ch;
      }
      if (n !== 8) return 'rank ' + (8 - r) + ' has ' + n + ' squares';
    }
    if (!lenient && (kings.K !== 1 || kings.k !== 1)) return 'need exactly one king each';
    if (kings.K > 1 || kings.k > 1) return 'too many kings';
    if (parts[1] && !/^[wb]$/.test(parts[1])) return 'bad side to move';
    if (parts[2] && !/^(-|[KQkq]{1,4})$/.test(parts[2])) return 'bad castling field';
    if (parts[3] && !/^(-|[a-h][36])$/.test(parts[3])) return 'bad en passant field';
    return null;
  }

  // ---------- friendly wrapper ----------
  function moveObj(pos, m, legal) {
    var from = mFrom(m), to = mTo(m), p = pos.board[from], flag = mFlag(m);
    var cap = flag === F_EP ? makePiece(1 - pos.turn, PAWN) : pos.board[to];
    return {
      from: sqName(from), to: sqName(to), color: colorOf(p) === WHITE ? 'w' : 'b',
      piece: PIECE_CHARS[typeOf(p)], captured: cap ? PIECE_CHARS[typeOf(cap)] : null,
      promotion: mPromo(m) ? PIECE_CHARS[mPromo(m)] : null,
      flags: flag === F_DOUBLE ? 'double' : flag === F_EP ? 'ep' : flag === F_CASTLE_K ? 'castleK' : flag === F_CASTLE_Q ? 'castleQ' : (cap ? 'capture' : 'normal'),
      san: pos.san(m, legal), uci: sqName(from) + sqName(to) + (mPromo(m) ? PIECE_CHARS[mPromo(m)] : ''), code: m
    };
  }

  function Chess(fen, opts) {
    this.pos = new Position(fen || START_FEN, opts && opts.lenient);
    this.startFen = this.pos.fen();
    this.sanHistory = [];
  }
  Chess.prototype.load = function (fen) { this.pos.load(fen); this.startFen = this.pos.fen(); this.sanHistory = []; return this; };
  Chess.prototype.fen = function () { return this.pos.fen(); };
  Chess.prototype.turn = function () { return this.pos.turn === WHITE ? 'w' : 'b'; };
  Chess.prototype.get = function (sq) {
    var i = typeof sq === 'number' ? sq : sqIndex(sq); if (i < 0) return null;
    var p = this.pos.board[i]; if (!p) return null;
    return { type: PIECE_CHARS[typeOf(p)], color: colorOf(p) === WHITE ? 'w' : 'b' };
  };
  Chess.prototype.boardArray = function () {
    var out = []; for (var i = 0; i < 64; i++) out.push(this.get(i)); return out;
  };
  Chess.prototype.moves = function (opts) {
    var legal = this.pos.legalMoves(), self = this;
    var list = legal.map(function (m) { return moveObj(self.pos, m, legal); });
    if (opts && opts.square) list = list.filter(function (o) { return o.from === opts.square; });
    return list;
  };
  Chess.prototype.findMove = function (input) {
    var m = typeof input === 'object' && input ? this.pos.parseMove(input.from + input.to + (input.promotion || '')) : this.pos.parseMove(input);
    if (!m) return null;
    return moveObj(this.pos, m);
  };
  Chess.prototype.move = function (input) {
    var mo = this.findMove(input);
    if (!mo) return null;
    this.pos.makeMove(mo.code);
    this.sanHistory.push(mo.san);
    return mo;
  };
  Chess.prototype.undo = function () {
    if (!this.pos.stack.length) return null;
    this.pos.unmakeMove(); this.sanHistory.pop(); return true;
  };
  Chess.prototype.history = function () { return this.sanHistory.slice(); };
  Chess.prototype.inCheck = function () { return this.pos.inCheck(); };
  Chess.prototype.isCheckmate = function () { return this.pos.isCheckmate(); };
  Chess.prototype.isStalemate = function () { return this.pos.isStalemate(); };
  Chess.prototype.isInsufficientMaterial = function () { return this.pos.isInsufficientMaterial(); };
  Chess.prototype.isThreefold = function () { return this.pos.repetitionCount() >= 3; };
  Chess.prototype.isFiftyMove = function () { return this.pos.halfmove >= 100; };
  Chess.prototype.isDraw = function () { return this.isStalemate() || this.isInsufficientMaterial() || this.isThreefold() || this.isFiftyMove(); };
  Chess.prototype.isGameOver = function () { return this.isCheckmate() || this.isDraw(); };
  Chess.prototype.result = function () {
    if (this.isCheckmate()) return this.turn() === 'w' ? '0-1' : '1-0';
    if (this.isDraw()) return '1/2-1/2';
    return '*';
  };
  Chess.prototype.kingSquare = function (color) { return sqName(this.pos.kings[color === 'w' ? WHITE : BLACK]); };
  Chess.prototype.attackers = function (sq, color) { return this.pos.attackersOf(sqIndex(sq), color === 'w' ? WHITE : BLACK).map(sqName); };
  Chess.prototype.controlled = function (sq) { return this.pos.controlledFrom(sqIndex(sq)).map(sqName); };
  Chess.prototype.isAttacked = function (sq, color) { return this.pos.isAttacked(sqIndex(sq), color === 'w' ? WHITE : BLACK); };
  // put/remove pieces freely (used by drills); keeps kings table right
  Chess.prototype.put = function (sq, piece) {
    var i = sqIndex(sq); if (i < 0) return false;
    if (!piece) { this.pos.board[i] = EMPTY; this.pos.computeHash(); return true; }
    var t = PIECE_CHARS.indexOf(piece.type), c = piece.color === 'w' ? WHITE : BLACK;
    this.pos.board[i] = makePiece(c, t);
    if (t === KING) this.pos.kings[c] = i;
    this.pos.computeHash();
    return true;
  };
  Chess.prototype.material = function () {
    var w = 0, b = 0, vals = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
    for (var i = 0; i < 64; i++) { var o = this.get(i); if (!o) continue; if (o.color === 'w') w += vals[o.type]; else b += vals[o.type]; }
    return { w: w, b: b };
  };
  // engine search. returns {san, uci, from, to, score (White's view, cp), mate (White's view), depth, pv:[san]}
  Chess.prototype.think = function (opts) {
    var pos = new Position(this.pos.fen());
    pos.keys = this.pos.keys.slice(); // keep repetition history
    var s = new Searcher(pos), r = s.search(opts);
    if (!r) return null;
    var sign = pos.turn === WHITE ? 1 : -1, pvSan = [], i;
    for (i = 0; i < r.pv.length; i++) { pvSan.push(pos.san(r.pv[i])); pos.makeMove(r.pv[i]); }
    for (i = 0; i < r.pv.length; i++) pos.unmakeMove();
    var mo = moveObj(pos, r.move);
    return { san: mo.san, uci: mo.uci, from: mo.from, to: mo.to, promotion: mo.promotion, score: r.score * sign, mate: r.mate ? r.mate * sign : null, depth: r.depth, pv: pvSan, nodes: r.nodes };
  };
  Chess.prototype.setTurn = function (c) { this.pos.turn = c === 'w' ? WHITE : BLACK; this.pos.ep = -1; this.pos.computeHash(); };
  Chess.prototype.mateIn = function (n, budget) { var m = this.pos.mateIn(n, budget); if (m === -1) return -1; return m ? moveObj(this.pos, m).san : null; };
  Chess.prototype.mateMoves = function (n, budget) { var self = this, r = this.pos.mateMoves(n, budget); return r ? r.map(function (m) { return moveObj(self.pos, m).san; }) : null; };
  Chess.prototype.perft = function (d) { return this.pos.perft(d); };
  Chess.prototype.evaluate = function () { var e = this.pos.evaluate(); return this.pos.turn === WHITE ? e : -e; };

  var api = { Chess: Chess, Position: Position, validateFen: validateFen, START_FEN: START_FEN, sqName: sqName, sqIndex: sqIndex };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ChessCore = api;
})(typeof self !== 'undefined' ? self : this);

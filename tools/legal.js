// Could this position come up in a real game? Used by verify.js.
// Returns a list of reasons why not (empty = nothing wrong found).
//   1. the side that has just moved may not have left its king in check
//   2. no more pieces and pawns than promotion allows, no more pawn captures than pieces missing
//   3. castling rights need king and rook at home
//   4. the side that has just moved must have had a legal last move
// This is a filter, not a full proof game: deeper retro-analysis is out of scope.
const { Chess } = require('../src/scripts/chess-core.js');
const name = (f, r) => 'abcdefgh'[f] + (r + 1);
const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR';

function read(fen) {
  const b = {};
  fen.split(' ')[0].split('/').forEach((row, i) => {
    let f = 0;
    for (const ch of row) {
      if (/\d/.test(ch)) { f += +ch; continue; }
      b[name(f, 7 - i)] = { type: ch.toLowerCase(), color: ch === ch.toUpperCase() ? 'w' : 'b' };
      f++;
    }
  });
  return b;
}
function write(b, turn) {
  const rows = [];
  for (let r = 7; r >= 0; r--) {
    let s = '', e = 0;
    for (let f = 0; f < 8; f++) {
      const p = b[name(f, r)];
      if (!p) { e++; continue; }
      if (e) { s += e; e = 0; }
      s += p.color === 'w' ? p.type.toUpperCase() : p.type;
    }
    rows.push(s + (e || ''));
  }
  return rows.join('/') + ' ' + turn + ' - - 0 1';
}
function kingHit(b, color) { // is the king of this colour attacked?
  const k = Object.keys(b).find(s => b[s].type === 'k' && b[s].color === color);
  return !!k && new Chess(write(b, color), { lenient: true }).isAttacked(k, color === 'w' ? 'b' : 'w');
}
// smallest number of captures that brings pawns from their own files to these files
function pawnCaptures(squares, color) {
  const ps = squares.map(s => ({ f: s.charCodeAt(0) - 97, up: color === 'w' ? +s[1] - 2 : 7 - s[1] }));
  let best = Infinity;
  (function go(i, used, sum) {
    if (sum >= best) return;
    if (i === ps.length) { best = sum; return; }
    for (let f = 0; f < 8; f++) {
      const d = Math.abs(f - ps[i].f);
      if (!(used & (1 << f)) && d <= ps[i].up) go(i + 1, used | (1 << f), sum + d);
    }
  })(0, 0, 0);
  return best;
}
function countProblems(b) {
  const out = [], full = { q: 1, r: 2, b: 2, n: 2 };
  const total = { w: 0, b: 0 };
  Object.values(b).forEach(p => total[p.color]++);
  for (const c of ['w', 'b']) {
    const who = c === 'w' ? 'White' : 'Black', other = c === 'w' ? 'b' : 'w';
    const sq = Object.keys(b).filter(s => b[s].color === c), pawns = sq.filter(s => b[s].type === 'p');
    if (pawns.some(s => s[1] === '1' || s[1] === '8')) out.push(who + ' has a pawn on the first or last rank');
    let promoted = 0;
    for (const t in full) promoted += Math.max(0, sq.filter(s => b[s].type === t).length - full[t]);
    if (pawns.length + promoted > 8) out.push(who + ' has too many pieces');
    else if (pawnCaptures(pawns, c) > 16 - total[other]) out.push(who + "'s pawns would need more captures than there are missing pieces");
  }
  return out;
}
// every position one move earlier, with the same side to have moved
function hasLastMove(b, turn, ep) {
  const X = turn === 'w' ? 'b' : 'w';
  const fwd = X === 'w' ? 1 : -1, home = X === 'w' ? 1 : 6, last = X === 'w' ? 7 : 0;
  const total = Object.values(b).filter(p => p.color === turn).length;
  const at = (f, r) => (f < 0 || f > 7 || r < 0 || r > 7 ? null : name(f, r));
  const ok = nb => !kingHit(nb, turn) && !countProblems(nb).length;
  const tryBack = (from, to, before) => { // the piece now on `to` came from `from`
    const nb = Object.assign({}, b); delete nb[to]; nb[from] = before;
    return nb;
  };
  const uncapture = (nb, to) => total < 16 && ['q', 'r', 'b', 'n', 'p'].some(t => {
    if (t === 'p' && (to[1] === '1' || to[1] === '8')) return false;
    return ok(Object.assign({}, nb, { [to]: { type: t, color: turn } }));
  });
  if (ep && ep !== '-') {
    const f = ep.charCodeAt(0) - 97, to = at(f, home + 2 * fwd), from = at(f, home);
    return !!b[to] && b[to].type === 'p' && b[to].color === X && !b[from] && !b[ep] && ok(tryBack(from, to, b[to]));
  }
  const D = { r: [[1, 0], [-1, 0], [0, 1], [0, -1]], b: [[1, 1], [1, -1], [-1, 1], [-1, -1]], n: [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]] };
  D.q = D.k = D.r.concat(D.b);
  for (const to of Object.keys(b)) {
    const p = b[to]; if (p.color !== X) continue;
    const f = to.charCodeAt(0) - 97, r = +to[1] - 1;
    if (p.type !== 'p') {
      for (const [df, dr] of D[p.type]) {
        for (let i = 1; i < 8; i++) {
          const from = at(f + df * i, r + dr * i);
          if (!from || b[from]) break;
          const nb = tryBack(from, to, p);
          if (ok(nb) || uncapture(nb, to)) return true;
          if (p.type === 'k' || p.type === 'n') break;
        }
      }
    }
    if (p.type === 'p' || (r === last && p.type !== 'k')) { // pawn moves and promotions
      const pawn = { type: 'p', color: X };
      if (p.type === 'p' && r === home) continue;
      const one = at(f, r - fwd);
      if (one && !b[one]) {
        if (ok(tryBack(one, to, pawn))) return true;
        const two = at(f, r - 2 * fwd);
        if (p.type === 'p' && r === home + 2 * fwd && !b[two] && ok(tryBack(two, to, pawn))) return true;
      }
      for (const df of [-1, 1]) {
        const from = at(f + df, r - fwd);
        if (!from || b[from]) continue;
        const nb = tryBack(from, to, pawn);
        if (uncapture(nb, to)) return true;
        const victim = at(f, r - fwd); // en passant
        if (p.type === 'p' && r === home + 4 * fwd && !b[victim] && !b[at(f, r + fwd)] && total < 16 &&
          ok(Object.assign({}, nb, { [victim]: { type: 'p', color: turn } }))) return true;
      }
    }
  }
  const rk = X === 'w' ? '1' : '8', is = (s, t) => b[s] && b[s].type === t && b[s].color === X;
  for (const [k, ro, ko, rb, empty] of [['g', 'f', 'e', 'h', ['e', 'h']], ['c', 'd', 'e', 'a', ['e', 'a', 'b']]]) {
    if (!is(k + rk, 'k') || !is(ro + rk, 'r') || empty.some(s => b[s + rk])) continue;
    const nb = Object.assign({}, b); delete nb[k + rk]; delete nb[ro + rk];
    nb[ko + rk] = { type: 'k', color: X }; nb[rb + rk] = { type: 'r', color: X };
    if (ok(nb)) return true;
  }
  return false;
}

function whyImpossible(fen) {
  const [board, turn, castle, ep] = fen.split(' '), b = read(fen);
  if (board === START && turn === 'w') return [];
  if (kingHit(b, turn === 'w' ? 'b' : 'w')) return ['the side NOT to move is in check'];
  const out = countProblems(b);
  const need = { K: ['e1', 'h1'], Q: ['e1', 'a1'], k: ['e8', 'h8'], q: ['e8', 'a8'] };
  for (const c of (castle || '-').replace('-', '')) {
    const col = c === c.toUpperCase() ? 'w' : 'b', [k, r] = need[c] || [];
    if (!k || !b[k] || b[k].type !== 'k' || b[k].color !== col || !b[r] || b[r].type !== 'r' || b[r].color !== col) out.push('castling right ' + c + ' without king and rook at home');
  }
  if (!out.length && !hasLastMove(b, turn, ep)) out.push('no legal last move could lead here');
  return out;
}
module.exports = { whyImpossible };

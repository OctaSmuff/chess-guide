// Verify every chess position, line and puzzle in the built guide.
//   node tools/verify.js            (run after python tools/build.py)
//   node tools/verify.js --fresh    (ignore the cache of engine checks)
//   node tools/verify.js --shard=1/3   (one third of the work, to run side by side; then once without)
// Errors (illegal moves, bad FENs, mates that are not mates) fail the run.
// Warnings flag puzzles where the engine prefers a different first move: read them and decide.
const fs = require('fs');
const path = require('path');
const { Chess, validateFen } = require('../src/scripts/chess-core.js');
const { whyImpossible } = require('./legal.js');

const OUT = path.join(__dirname, 'out');
const data = JSON.parse(fs.readFileSync(path.join(OUT, 'guide.json'), 'utf8'));
const cacheFile = path.join(OUT, 'verify-cache.json');
const fresh = process.argv.includes('--fresh');
const cache = !fresh && fs.existsSync(cacheFile) ? JSON.parse(fs.readFileSync(cacheFile, 'utf8')) : {};
const only = (process.argv.find(a => a.startsWith('--only=')) || '').slice(7);
const [shard, shards] = ((process.argv.find(a => a.startsWith('--shard=')) || '').slice(8) || '1/1').split('/').map(Number);
if (!fresh && shards === 1) {
  for (const f of fs.readdirSync(OUT)) if (/^verify-cache-\d+\.json$/.test(f)) Object.assign(cache, JSON.parse(fs.readFileSync(path.join(OUT, f), 'utf8')));
}
const saveTo = shards > 1 ? path.join(OUT, 'verify-cache-' + shard + '.json') : cacheFile;
if (shards > 1 && fs.existsSync(saveTo)) Object.assign(cache, JSON.parse(fs.readFileSync(saveTo, 'utf8')));
let widgetNo = 0;
const errors = [], warnings = [], info = [];
let lichess = 0, reachable = 0;
const DRILLS = ['quest', 'attacks', 'recall', 'squares']; // boards that are not meant to be game positions
const SQ = /^[a-h][1-8]$/;

function strip(s) { return String(s).replace(/[+#!?=]/g, '').replace(/0/g, 'O'); }
function mk(fen, lenient) {
  const err = validateFen(fen, lenient);
  if (err) throw new Error('bad FEN ' + fen + ': ' + err);
  return new Chess(fen, { lenient });
}
function play(c, moves, where) {
  for (const m of moves) {
    const mo = c.move(m);
    if (!mo) throw new Error(where + ': illegal move ' + m + ' in ' + c.fen());
  }
}
function questPar(fen) {
  const c = new Chess(fen, { lenient: true });
  let start = null; const pawns = [], guards = {};
  for (let i = 0; i < 64; i++) {
    const p = c.get(i); if (!p) continue;
    const n = 'abcdefgh'[i & 7] + ((i >> 3) + 1);
    if (p.color === 'w') { if (start) throw new Error('quest with two white pieces'); start = { sq: n, type: p.type }; }
    else if (p.type === 'p') pawns.push(n);
    else c.controlled(n).forEach(s => { guards[s] = 1; });
  }
  if (!start) throw new Error('quest without a white piece');
  const pidx = {}; pawns.forEach((s, i) => { pidx[s] = i; });
  const full = (1 << pawns.length) - 1;
  const key = (sq, mask) => sq + ':' + mask;
  const seen = new Set([key(start.sq, 0)]);
  let frontier = [[start.sq, 0]], depth = 0;
  while (frontier.length && depth < 60) {
    depth++;
    const next = [];
    for (const [sq, mask] of frontier) {
      // rebuild board for this state
      const b = new Chess('8/8/8/8/8/8/8/8 w - - 0 1', { lenient: true });
      b.put(sq, { type: start.type, color: 'w' });
      pawns.forEach((s, i) => { if (!(mask & (1 << i))) b.put(s, { type: 'p', color: 'b' }); });
      for (let i = 0; i < 64; i++) { const p = c.get(i); if (p && p.color === 'b' && p.type !== 'p') b.put(i === undefined ? null : 'abcdefgh'[i & 7] + ((i >> 3) + 1), p); }
      b.setTurn('w');
      for (const m of b.moves({ square: sq })) {
        const occ = b.get(m.to);
        if (occ && occ.type !== 'p') continue;
        if (guards[m.to]) continue;
        const nm = pidx[m.to] !== undefined && occ ? mask | (1 << pidx[m.to]) : mask;
        if (nm === full) return depth;
        const k = key(m.to, nm);
        if (!seen.has(k)) { seen.add(k); next.push([m.to, nm]); }
      }
    }
    frontier = next;
  }
  return -1;
}

// Is another move as good as the one the puzzle asks for? Then it has to be in alts (accepted) or also (no miss counted).
const listedAt = (c, no) => (c.alts || []).concat(c.also || []).filter(a => (+a.split('@')[1] || 1) === no).map(a => strip(a.split('@')[0]));
function rivals(fen, sol) {
  const key = 'rivals ' + fen + ' ' + sol;
  if (cache[key]) return cache[key];
  const side = new Chess(fen).turn() === 'w' ? 1 : -1;
  const scored = new Chess(fen).moves().map(m => {
    const san = m.san || m, h = new Chess(fen); h.move(san);
    if (h.isCheckmate()) return [san, 9999];
    if (h.isGameOver()) return [san, 0];
    const r = h.think({ timeMs: 130, analyse: true });
    return [san, r ? (r.mate ? Math.sign(r.mate) * side * 9000 : r.score * side) : 0];
  });
  engineChecks++;
  const s = scored.find(x => strip(x[0]) === strip(sol))[1];
  // when the solver is winning anyway, quiet moves always score close: only checks and captures are rivals then
  return (cache[key] = scored.filter(x => strip(x[0]) !== strip(sol) && x[1] >= s - 60 && (Math.abs(s) < 250 || /[x+#]/.test(x[0]))).map(x => x[0]));
}
function checkRivals(c, where) {
  const g = new Chess(c.fen);
  c.solution.forEach((m, i) => {
    if (i % 2 === 0) {
      const no = i / 2 + 1, known = listedAt(c, no);
      const legal = g.moves().map(x => strip(x.san || x));
      known.forEach(a => { if (!legal.includes(a)) errors.push(where + ': listed move ' + a + '@' + no + ' is not legal'); });
      // famous games ask for the move that was played; 'development' puzzles ask for a principle, and their lists name the developing moves
      const skip = (c.themes || []).some(t => ['famous-game', 'rules', 'development'].includes(t));
      if (!skip && !c.tb) rivals(g.fen(), m).filter(r => !known.includes(strip(r))).forEach(r => warnings.push(where + ': ' + r + ' at move ' + no + ' scores as well as ' + m + ': list it in alts or also  fen ' + g.fen()));
    }
    g.move(m);
  });
}

let engineChecks = 0;
for (const w of data.widgets) {
  const c = w.cfg, where = w.where + ' [' + w.type + (c.id ? ' ' + c.id : '') + ']';
  if (only && !where.includes(only)) continue;
  if (shards > 1 && widgetNo++ % shards !== shard - 1) continue;
  if (engineChecks && engineChecks % 10 === 0) fs.writeFileSync(saveTo, JSON.stringify(cache));
  try {
    // a board shown as a game position has to be one that a game could reach
    if (c.fen && !c.lenient && !DRILLS.includes(w.type) && /K/.test(c.fen.split(' ')[0]) && /k/.test(c.fen.split(' ')[0])) {
      reachable++;
      whyImpossible(c.fen).forEach(r => errors.push(where + ': impossible position, ' + r + '  fen ' + c.fen));
    }
    if (w.type === 'view') {
      const g = mk(c.fen, c.lenient); if (c.moves) play(g, c.moves, where);
      (c.arrows || []).forEach(a => { if (!/^[a-h][1-8][a-h][1-8](:\w+)?$/.test(a)) errors.push(where + ': bad arrow ' + a); });
      Object.keys(c.marks || {}).forEach(s => { if (!SQ.test(s)) errors.push(where + ': bad mark ' + s); });
    } else if (w.type === 'line') {
      const g = mk(c.fen || 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
      play(g, c.moves.map(m => m.san), where);
      c.moves.forEach(m => { (m.a || []).forEach(a => { if (!/^[a-h][1-8][a-h][1-8](:\w+)?$/.test(a)) errors.push(where + ': bad arrow ' + a); }); });
      const last = c.moves[c.moves.length - 1];
      if (last && /#/.test(last.san) && !g.isCheckmate()) errors.push(where + ': last move marked # but no mate');
      if (g.isCheckmate() && c.result && c.result !== g.result()) errors.push(where + ': result ' + c.result + ' but board says ' + g.result());
      if (c.guess && !['w', 'b'].includes(c.guess)) errors.push(where + ': guess must be w or b');
    } else if (w.type === 'puzzle') {
      const g = mk(c.fen);
      if (!c.solution.length) throw new Error(where + ': empty solution');
      const key = JSON.stringify([c.fen, c.solution, c.mate || 0]);
      // Lichess has checked its puzzles with Stockfish at depth and has one winning move at every step.
      // Here only legality, the mate and short mating searches are repeated.
      const fromLichess = /^lichess-/.test(c.id || '');
      play(g, c.solution, where);
      if (!fromLichess && !c.mate && w.where !== 'gym') checkRivals(Object.assign({ tb: w.tb }, c), where);
      if (c.mate) {
        if (c.solution.length !== 2 * c.mate - 1) errors.push(where + ': mate in ' + c.mate + ' needs ' + (2 * c.mate - 1) + ' plies, has ' + c.solution.length);
        if (!g.isCheckmate()) errors.push(where + ': solution does not end in mate');
        if (fromLichess && c.mate > 2) { lichess++; continue; }
        if (cache[key] === undefined) {
          const s = mk(c.fen); engineChecks++;
          for (let n = 1; n < c.mate; n++) { const r = s.mateIn(n, 2e6); if (r && r !== -1) { warnings.push(where + ': there is a faster mate in ' + n + ' (' + r + ')'); break; } }
          const all = s.mateMoves(c.mate, 2e6);
          if (all === null) cache[key] = { note: 'mate search budget exceeded' };
          else {
            if (!all.some(m => strip(m) === strip(c.solution[0]))) errors.push(where + ': ' + c.solution[0] + ' is not a mate in ' + c.mate + ' (engine: ' + all.join(' ') + ')');
            cache[key] = { alts: all.filter(m => strip(m) !== strip(c.solution[0])) };
          }
        }
        if (cache[key].alts && cache[key].alts.length) info.push(where + ': other mating first moves are accepted too: ' + cache[key].alts.join(' '));
      } else if (fromLichess) {
        lichess++;
      } else if ((c.themes || []).includes('rules')) {
        // rule demonstrations: the move only has to be legal
      } else {
        if (cache[key] === undefined) {
          const s = mk(c.fen); engineChecks++;
          const r = s.think({ timeMs: 2500, analyse: true });
          const t = mk(c.fen); t.move(c.solution[0]);
          const r2 = t.think({ timeMs: 1500, analyse: true });
          const side = s.turn() === 'w' ? 1 : -1;
          cache[key] = { best: r.san, bestScore: r.mate ? 'M' + r.mate : r.score, solScore: r2 ? (r2.mate ? 'M' + r2.mate : r2.score) : (t.isCheckmate() ? 'mate' : 'draw'), side };
        }
        const k = cache[key];
        const solOk = k.solScore === 'mate' || (typeof k.solScore === 'string' && k.solScore.startsWith('M') && Number(k.solScore.slice(1)) * k.side > 0) || (typeof k.solScore === "number" && k.solScore * k.side >= 80);
        const goal = String(c.goal || '').toLowerCase();
        const drawGoal = /draw|hold|save|stop|defend|meet|escape/.test(goal) || (c.themes || []).some(t => ['defence', 'development', 'opening'].includes(t));
        const historic = (c.themes || []).includes('famous-game');
        if (w.tb) info.push(where + ': endgame verdict is checked by tools/tablebase.js');
        else if (historic) info.push(where + ': historic move ' + c.solution[0] + ' (engine at this depth prefers ' + k.best + ')');
        else if (strip(k.best) !== strip(c.solution[0]) && !listedAt(c, 1).includes(strip(k.best)))
          warnings.push(where + ': engine prefers ' + k.best + ' (' + k.bestScore + ') over ' + c.solution[0] + ' (' + k.solScore + ')  fen ' + c.fen);
        if (!solOk && !drawGoal && !historic && !w.tb) warnings.push(where + ': solution ' + c.solution[0] + ' only scores ' + k.solScore + ' for the solver  fen ' + c.fen);
      }
      if (!c.rating) warnings.push(where + ': no rating');
    } else if (w.type === 'recall') {
      mk(c.fen, true);
    } else if (w.type === 'sandbox') {
      mk(c.fen);
    } else if (w.type === 'play') {
      const g = mk(c.fen);
      if (c.side && g.turn() !== c.side && !c.fen.includes(' ' + c.side + ' ')) info.push(where + ': computer moves first');
    } else if (w.type === 'quest') {
      const par = questPar(c.fen);
      if (par < 0) errors.push(where + ': quest cannot be completed');
      else if (c.par && c.par !== par) errors.push(where + ': par is ' + par + ', not ' + c.par);
      else if (!c.par) errors.push(where + ': add "par: ' + par + '"');
    } else if (w.type === 'attacks') {
      const g = mk(c.fen, true); if (!g.get(c.square)) errors.push(where + ': no piece on ' + c.square);
    } else if (w.type === 'pick') {
      mk(c.fen, true);
      if (!c.answer.length || c.answer.some(s => !SQ.test(s))) errors.push(where + ': bad answer squares ' + c.answer.join(' '));
      (c.arrows || []).forEach(a => { if (!/^[a-h][1-8][a-h][1-8](:\w+)?$/.test(a)) errors.push(where + ': bad arrow ' + a); });
    } else if (w.type === 'quiz') {
      if (c.fen) mk(c.fen, true);
    } else if (w.type === 'explorer') {
      if (c.moves) play(new Chess(), c.moves.split(/\s+/).filter(Boolean), where);
    }
  } catch (e) { errors.push(where + ': ' + e.message); }
}

const seenLines = {};
for (const o of data.openings) {
  try {
    const g = new Chess(); play(g, o.m.split(/\s+/).filter(Boolean), 'opening ' + o.n);
    const k = g.history().join(' ');
    if (seenLines[k]) warnings.push('opening line repeated: ' + o.n + ' / ' + seenLines[k]);
    seenLines[k] = o.n;
  } catch (e) { errors.push(e.message); }
}

fs.writeFileSync(saveTo, JSON.stringify(cache));
console.log('checked ' + data.widgets.length + ' elements and ' + data.openings.length + ' openings (' + engineChecks + ' new engine checks, ' + lichess + ' puzzles already checked by Lichess, ' + reachable + ' boards could occur in a game or are listed below)');
if (process.argv.includes('--info')) info.forEach(x => console.log('info  ' + x));
warnings.forEach(x => console.log('WARN  ' + x));
errors.forEach(x => console.log('ERROR ' + x));
console.log(errors.length + ' errors, ' + warnings.length + ' warnings');
process.exit(errors.length ? 1 : 0);

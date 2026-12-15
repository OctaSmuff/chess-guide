const { Chess } = require('../src/scripts/chess-core.js');
const cases = [
  ['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', [20, 400, 8902, 197281, 4865609]],
  ['r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1', [48, 2039, 97862, 4085603]],
  ['8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1', [14, 191, 2812, 43238, 674624]],
  ['r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1', [6, 264, 9467, 422333]],
  ['rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8', [44, 1486, 62379, 2103487]],
  ['r4rk1/1pp1qppp/p1np1n2/2b1p1B1/2B1P1b1/P1NP1N2/1PP1QPPP/R4RK1 w - - 0 10', [46, 2079, 89890, 3894594]],
];
let ok = true; const t0 = Date.now();
for (const [fen, counts] of cases) {
  const c = new Chess(fen);
  counts.forEach((n, i) => { const got = c.perft(i + 1); if (got !== n) { ok = false; console.log('FAIL', fen, 'd' + (i + 1), got, '!=', n); } });
}
console.log(ok ? 'perft OK' : 'perft FAILED', (Date.now() - t0) + 'ms');
const c = new Chess();
['e4','e5','Nf3','Nc6','Bb5','a6','Ba4','Nf6','O-O','Be7'].forEach(m => { if (!c.move(m)) console.log('bad', m); });
console.log(c.fen(), c.history().join(' '));
const m = new Chess('6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1'); console.log('mate1', m.mateIn(1));
const t = new Chess('r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4'); console.log('scholar', t.mateIn(1));
let t1 = Date.now(); const e = new Chess(); const r = e.think({ timeMs: 2000 }); console.log('think start', r.san, r.score, r.depth, r.nodes, (Date.now() - t1) + 'ms', r.pv.join(' '));
t1 = Date.now(); const kq = new Chess('8/8/8/4k3/8/8/8/4K2Q w - - 0 1'); const r2 = kq.think({ timeMs: 2000 }); console.log('KQK', r2.san, r2.score, r2.depth, (Date.now() - t1) + 'ms');

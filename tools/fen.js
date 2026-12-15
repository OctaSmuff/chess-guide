// Print the FEN after a move list:  node tools/fen.js "e4 e5 Nf3" ["optional start fen"] [--think]
const { Chess } = require('../src/scripts/chess-core.js');
const args = process.argv.slice(2).filter(a => !a.startsWith('--'));
const moves = (args[0] || '').split(/\s+/).map(t => t.replace(/^\d+\.+/, '')).filter(Boolean);
const c = new Chess(args[1] || undefined);
for (const m of moves) { if (!c.move(m)) { console.log('ILLEGAL', m, 'in', c.fen()); process.exit(1); } }
console.log(c.fen());
if (process.argv.includes('--think')) {
  const r = c.think({ timeMs: 3000, analyse: true });
  console.log(r ? 'engine: ' + r.san + ' ' + (r.mate ? 'M' + r.mate : r.score) + ' | ' + r.pv.join(' ') : 'game over: ' + c.result());
}

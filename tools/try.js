// Quick engine check of candidate puzzles: node tools/try.js "fen|line" ...
const { Chess } = require('../src/scripts/chess-core.js');
for (const arg of process.argv.slice(2)) {
  const [fen, line] = arg.split('|');
  try {
    const c = new Chess(fen);
    const r = c.think({ timeMs: 2500, analyse: true });
    let note = '';
    if (line) { const t = new Chess(fen); for (const m of line.split(' ')) { if (!t.move(m)) { note = ' ILLEGAL ' + m; break; } } if (!note) note = ' line ok' + (t.isCheckmate() ? ' (mate)' : ''); }
    console.log((r.mate ? 'M' + r.mate : r.score) + '\t' + r.san + '\t' + r.pv.slice(0, 6).join(' ') + '\t|' + note + '\t' + fen);
  } catch (e) { console.log('ERR ' + e.message); }
}

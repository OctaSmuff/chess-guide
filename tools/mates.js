// node tools/mates.js "fen|n" ...  -> lists all first moves that force mate in n
const { Chess } = require('../src/scripts/chess-core.js');
for (const a of process.argv.slice(2)) {
  const [fen, n] = a.split('|');
  try { const c = new Chess(fen); const t = Date.now(); const all = c.mateMoves(+n, 5e6); let faster = null; for (let k = 1; k < +n; k++) { const r = c.mateIn(k, 5e6); if (r && r !== -1) { faster = k + ':' + r; break; } } console.log((all ? all.join(',') : 'BUDGET') + (faster ? ' FASTER ' + faster : '') + '  (' + (Date.now() - t) + 'ms)  ' + fen); }
  catch (e) { console.log('ERR', e.message); }
}

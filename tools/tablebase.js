// Check every position that carries a "tb:" verdict against the Lichess endgame tablebase.
//   node tools/tablebase.js          (after python tools/build.py; needs the internet)
// The verdict is for the side to move. In a puzzle every move of the solver must keep it.
const fs = require('fs');
const path = require('path');
const { Chess } = require('../src/scripts/chess-core.js');

const OUT = path.join(__dirname, 'out');
const cacheFile = path.join(OUT, 'tablebase-cache.json');
const cache = fs.existsSync(cacheFile) ? JSON.parse(fs.readFileSync(cacheFile, 'utf8')) : {};
const wait = ms => new Promise(r => setTimeout(r, ms));

let asked = 0; // the cache is saved as it grows, so a stopped run can be continued
async function verdict(fen) {
  const f = fen.split(' ').slice(0, 4).join(' ') + ' 0 1';
  if (cache[f]) return cache[f];
  for (let i = 0; i < 4; i++) {
    const r = await fetch('https://tablebase.lichess.ovh/standard?fen=' + f.replace(/ /g, '_'), { headers: { 'User-Agent': 'chess-guide-build' } });
    if (r.ok) { const c = (await r.json()).category; await wait(100); cache[f] = c.replace(/^(maybe|syzygy)-/, ''); if (++asked % 20 === 0) fs.writeFileSync(cacheFile, JSON.stringify(cache)); return cache[f]; }
    await wait(1500 * (i + 1));
  }
  throw new Error('tablebase did not answer for ' + f);
}

(async () => {
  const data = JSON.parse(fs.readFileSync(path.join(OUT, 'guide.json'), 'utf8'));
  const errors = [];
  let n = 0;
  for (const w of data.widgets.filter(x => x.tb || (x.cfg && x.cfg.tb))) {
    const want = w.tb || w.cfg.tb, c = w.cfg, where = w.where + ' ' + (c.id || c.fen);
    const got = await verdict(c.fen); n++;
    if (got !== want) errors.push(where + ': guide says ' + want + ', tablebase says ' + got);
    if (w.type !== 'puzzle') continue;
    const opposite = { win: 'loss', loss: 'win', draw: 'draw' }[want];
    for (const first of [c.solution[0]].concat((c.alts || []).filter(a => !a.includes('@')))) {
      const g = new Chess(c.fen); g.move(first);
      if (!g.isGameOver()) { n++; const v = await verdict(g.fen()); if (v !== opposite) errors.push(where + ': after ' + first + ' the tablebase says ' + v); }
    }
    const g = new Chess(c.fen);
    for (let i = 0; i < c.solution.length; i++) {
      if (i % 2 === 0 && !c.mate && w.where !== 'gym') { // every move that keeps the result has to be listed in alts or also (the gym copies follow the lesson)
        const plain = s => s.replace(/[+#]/g, ''), no = i / 2 + 1;
        const known = [c.solution[i]].concat((c.alts || []).concat(c.also || []).filter(a => (+a.split('@')[1] || 1) === no).map(a => a.split('@')[0])).map(plain);
        for (const m of g.moves()) {
          const san = m.san || m, h = new Chess(g.fen()); h.move(san);
          if (known.includes(plain(san))) continue;
          const v = h.isCheckmate() ? 'loss' : h.isGameOver() ? 'draw' : (n++, await verdict(h.fen()));
          if (v === opposite) errors.push(where + ': ' + san + ' at move ' + no + ' is just as good and is not listed');
        }
      }
      g.move(c.solution[i]);
      if (i % 2 === 0 && !g.isGameOver()) { n++; const v = await verdict(g.fen()); if (v !== opposite) errors.push(where + ': after ' + c.solution.slice(0, i + 1).join(' ') + ' the tablebase says ' + v); }
    }
  }
  fs.writeFileSync(cacheFile, JSON.stringify(cache));
  errors.forEach(e => console.log('ERROR ' + e));
  console.log('tablebase: ' + n + ' positions, ' + errors.length + ' errors');
  process.exit(errors.length ? 1 : 0);
})();

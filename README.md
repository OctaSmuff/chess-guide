# Chess: from first move to grandmaster

**Read it online: https://octasmuff.github.io/chess-guide/**

An interactive learning guide to chess in six levels, from how the pieces move to grandmaster strategy. The finished guide is one file, **`index.html`**: open it in a browser, or serve this folder:

```
python -m http.server 8000
```

and visit http://127.0.0.1:8000. Fonts load from Google Fonts; without a connection the guide still works with system fonts. Serving over http (rather than opening the file directly) lets the built-in engine run in a Web Worker, which keeps the page responsive while it thinks.

## What is in it

| | |
| --- | --- |
| Levels | Beginner, Novice, Club player, Expert, Master, Grandmaster |
| Modules / lessons | 28 modules, 209 lessons, about 1,005 minutes of core reading and practice |
| Interactive elements | 560: puzzles, drills, playable positions, square-picking questions, quizzes, game viewers, explorers |
| Puzzles | 233 in lessons plus 822 in the Puzzle Gym bank, with hints, a puzzle rating, spaced review and Puzzle Rush |
| Games and lines | 105 move-by-move games and opening lines, many with a *Guess the moves* mode |
| Play against the computer | basic mates, king and pawn endings, Lucena, Philidor, queen against pawn, bishop and knight mate |
| Opening explorer | 168 named lines with ECO codes and descriptions |
| Stories and quotes | 140 true stories, 5 legends labelled as such, and 40 quotes. `#/stories` lists them all |
| Glossary | 124 terms |

Every board is live: drag or click pieces, right-click and drag to draw arrows, switch on the control map, or open any position on the analysis board.

## Layout

| Path | What it is |
| --- | --- |
| `src/modules.json` | The course map: module ids, level (1 to 6), icon piece, title and blurb. |
| `src/content/<module>/*.md` | The lessons. Each `# Title` starts a lesson; `summary:` (and optionally `id:`, `optional: yes`) follow it. |
| `src/data/openings.txt` | The opening book: `ECO \| Name \| moves \| description`. |
| `src/data/glossary.md` | `Term :: definition` lines. |
| `src/data/puzzles.md` | Gym puzzles made from the lesson puzzles. **Generated** by `tools/gen_bank.js`: do not edit by hand. |
| `src/data/lichess-puzzles.json` | 1,941 puzzles from the [Lichess puzzle database](https://database.lichess.org/#puzzles), released under CC0. Position, solution, rating and themes only, no player names. |
| `src/data/puzzles-lichess.md`, `src/content/m28-gymnasium/01-ladders.md` | Gym puzzles and graded ladders picked from that file. **Generated** by `tools/gen_lichess.py`. |
| `src/scripts/chess-core.js` | Rules, notation (FEN, SAN) and the search engine. Works in the browser, a Web Worker and Node. |
| `src/scripts/pieces.js` | The piece artwork (original SVG). |
| `src/scripts/board.js` | The chessboard component: moves, promotion, arrows, marks, animation, sound. |
| `src/scripts/widgets.js` | Every interactive element type (see below). |
| `src/scripts/app.js` | Routing, progress, streaks, puzzle rating, badges, home, Puzzle Gym, explorer, analysis board, glossary. |
| `src/styles/app.css` | All styles, with light and dark themes and four board colour schemes. |
| `src/shell.html` | The page template the build fills in. |
| `tools/build.py` | Builds `src/` into `index.html` and `tools/out/guide.json`. |
| `tools/verify.js` | Replays every position, move, game, puzzle and opening line through the engine. |
| `tools/legal.js` | Used by `verify.js`: could this position come up in a real game? Checks the side not to move is not in check, piece counts, pawn captures, castling rights, and that a legal last move exists. |
| `tools/gen_bank.js` | Generates the gym bank from the lesson puzzles (colours reversed, and mirror images of the mates). |
| `tools/fetch_puzzles.py` | Fetches the Lichess puzzles by theme and difficulty. |
| `tools/gen_lichess.py` | Picks the ladders and the Lichess part of the gym bank, spread over themes and ratings. |
| `tools/tablebase.js` | Checks every endgame verdict (`tb:`) against the seven-piece tablebase. Needs the internet. |
| `tools/perft-test.js` | Move-generator correctness test against the standard perft positions. |
| `tools/fen.js`, `tools/try.js`, `tools/mates.js` | Authoring helpers: FEN after a move list, quick engine opinion, exact mate search. |
| `tests/test_guide.py` | Browser tests (Playwright). |

## Writing lessons

Lessons are Markdown with `:::` blocks. Plain paragraphs, `**bold**`, `*italic*`, lists and `## headings` work as usual. A block looks like this:

```
::: puzzle
fen: r5k1/pp3ppp/2q5/3N4/8/8/PP3PPP/3Q1RK1 w - - 0 1
solution: Ne7+ Kh8 Nxc6
rating: 700
themes: fork knight-fork
goal: White to move and win material
hint: Which square is a knight's move from both the king and the queen?

Text after the blank line is the explanation shown once the puzzle is solved.
:::
```

Block types:

| Block | Purpose | Main keys |
| --- | --- | --- |
| `view` | A position with arrows and marks | `fen` (or `start`), `moves`, `arrows: e2e4 g1f3:red`, `marks: d5:green e5:red f7`, `heat`, `flip`, `small`, `lenient` |
| `line` | Step through a game or line, with comments | `moves` (PGN-like, `{comments}`, `[[e2e4 d5:red]]` annotations), `title`, `white`, `black`, `event`, `guess: w\|b`, `guessFrom`, `fen`, `startAt` |
| `puzzle` | Find the move(s) | `fen`, `solution`, `mate: N` (any mate in N is accepted), `alts` (other right answers; `Rxc4@2` means at the solver's second move), `also` (playable, but not the point: no miss is counted), `rating`, `themes`, `goal`, `hint`, `prompt`, `id`; or just `lichess: ID` to use a puzzle from the Lichess file |
| `tb: win\|draw\|loss` | Key for `view`, `puzzle` and `play`: the tablebase verdict for the side to move | checked by `tools/tablebase.js` |
| `play` | Play a position out against the engine | `fen`, `side`, `goal: mate\|draw\|promote\|win`, `limit`, `level` (ms), `threshold`, `title`, `goaltext` |
| `sandbox` | Free moves for both sides | `fen`, `prompt`, `arrows` |
| `squares` / `quest` / `attacks` | Drills: name squares; collect pawns with one piece (`par`, `guarded`); click every square a piece reaches | |
| `pick` | Click the right square(s) | `fen`, `q`, `answer`, `mode: any\|all` |
| `quiz` | Multiple choice, optionally with a board | `q`, `fen`, lines starting `+ ` (correct) or `- ` |
| `explorer` | The opening tree | `moves` to start from |
| `recall` | De Groot's memory experiment | `fen`, `seconds`, `random` |
| `elo` | Elo calculator | |
| `story` | A true story | `title`, `dateline`, `label` (for example `Legend`) |
| `quote` | A quotation | `by`, `source` |
| `key` | The lesson's takeaway (shown on the win card) | |
| `tip`, `warn`, `deeper`, `fact`, `try`, `rule`, `think` | Call-out boxes | `label` |

## Build and check

```
python tools/gen_lichess.py
python tools/build.py
node tools/gen_bank.js
python tools/build.py
node tools/verify.js
node tools/tablebase.js
python tests/test_guide.py
```

- `build.py` prints a summary and fails on malformed blocks.
- `gen_bank.js` regenerates the gym bank whenever lesson puzzles change (then build again).
- `verify.js` fails on any illegal move, invalid FEN, position that could not come up in a game (see `tools/legal.js`), claimed mate that is not mate, or mate puzzle whose first move does not force mate. It warns when the engine prefers a different first move. Engine results are cached in `tools/out/verify-cache.json`; `--fresh` ignores the cache. Puzzles taken from famous games carry the theme `famous-game`: they keep the move that was played, even where the built-in engine (searching only a second or two) prefers another.
- Puzzles from Lichess have already been checked by Stockfish there, so `verify.js` repeats only the legality, the final mate and short mate searches for them.
- `verify.js` also scores every legal move in the lesson puzzles and warns when another one is as good as the solution but is not listed in `alts` or `also`. `tablebase.js` does the same for endings.
- To split slow runs: `node tools/verify.js --shard=1/3` (then once without), and `python tests/test_guide.py --only lessons --part 1/3`.
- `test_guide.py` opens every lesson in Chromium and checks that each interactive element mounts, then exercises puzzles, guess mode, play against the engine, the explorer, the analysis board, the gym and progress saving. Requires `pip install playwright` and `python -m playwright install chromium`.

## Learner progress

Stored in the browser's localStorage under `chess-guide-v1`: completed lessons, the current lesson and scroll position, practice days, puzzle results and rating history, review queue, quiz answers, drill scores, Puzzle Rush best, earned badges and settings. *Reset all progress* in the sidebar settings clears it.

## The engine

`chess-core.js` is a complete rules implementation (castling, en passant, promotion, check, mate, stalemate, repetition, fifty moves, insufficient material), checked against the standard perft counts. Its search is a compact alpha-beta with transposition table, quiescence search, killer and history ordering, and a mop-up evaluation for basic mates. It is strong enough to defend endgames and spot tactics a few moves deep, and it is deliberately modest: the analysis board says so.

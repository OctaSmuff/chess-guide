# Castling
summary: Once per game, the king and a rook can move together. Castling tucks the king away and brings a rook into play in a single move.

**Castling** is the only move in which two pieces move at once, and the only time the king moves two squares. The king steps **two squares towards a rook**, and that rook jumps over to the square **on the king's other side**.

- **Kingside castling** (written **O-O**): the white king goes e1→g1 and the h1 rook goes to f1. For Black, e8→g8 and h8→f8.
- **Queenside castling** (written **O-O-O**): the white king goes e1→c1 and the a1 rook goes to d1. For Black, e8→c8 and a8→d8.

::: view
fen: r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R w KQkq - 0 1
arrows: e1g1 h1f1:blue e8c8 a8d8:blue
caption: White castling kingside (king to g1, rook to f1) and Black castling queenside (king to c8, rook to d8).
:::

::: rule
You may castle only if **all** of these are true:

1. Neither the king nor that rook has moved before in the game.
2. Every square between the king and the rook is empty.
3. The king is **not in check** right now.
4. The king does not **pass through** a square attacked by the enemy.
5. The king does not **land on** an attacked square (that would be moving into check, which is never allowed).

The rook may be attacked, and on the queenside the rook may pass over an attacked square (b1 or b8). Only the king's path matters.
:::

To castle on the board, move the king two squares; the rook follows automatically. Try it below. The black bishop on c4 is watching f1.

::: sandbox
fen: r3k2r/8/8/8/2b5/8/8/R3K2R w KQkq - 0 1
prompt: Try to castle on each side by moving the white king two squares. One works and one does not.
:::

::: quiz
fen: r3k2r/8/8/8/2b5/8/8/R3K2R w KQkq - 0 1
q: In this position, which castling moves are legal for White?
- Both O-O and O-O-O
+ Only O-O-O
- Only O-O
- Neither

The bishop on c4 attacks f1, a square the king must pass through to castle kingside. On the queenside, the king passes d1 and lands on c1, neither of which is attacked.
:::

::: quiz
fen: 4k3/8/8/5b2/8/8/8/R3K3 w Q - 0 1
q: The black bishop attacks b1. Can White castle queenside?
+ Yes
- No, because b1 is attacked
- No, because the king is in check
- Only after moving the rook first

The king goes e1→d1→c1 and never touches b1. Only the rook passes b1, and the rook is allowed to cross an attacked square. Many club players get this one wrong.
:::

::: story
title: A loophole in the rule book
dateline: Amsterdam · 1972

Castling took its modern form slowly. For centuries different regions had their own versions of the "king's leap", and in Italy a freer kind of castling survived into the nineteenth century.

Even the modern rule had a hole in it. In the early 1970s the Dutch writer **Tim Krabbé** published a joke problem in which White promotes a pawn to a rook on e8, then "castles" with it vertically: the king on e1 goes to e3 and the new rook lands on e2. The rule book at the time only said that neither the king nor the rook could have moved, and this rook never had. FIDE soon rewrote the rule to say the rook must be on the same rank as the king.
:::

::: story
title: Castling on move forty-eight
dateline: 1994 and 2002

Most players castle in the first ten moves. The rules only say that king and rook must not have moved, and that the way must be free and safe. In a game between Neshewat and Garrison in 1994, one player castled on **move 48**. In 2002 it happened again on the same move in a game between Somogyi and Black.

As far as anyone has found, those are the latest castling moves in serious play.
:::

::: key
Castling moves the king two squares toward a rook and puts the rook on the other side. It is illegal if either piece has moved, if anything is in between, or if the king is in check, passes through check, or lands in check.
:::

# En passant
summary: The strangest rule in chess: a pawn can capture an enemy pawn that has just rushed past it.

When a pawn moves **two squares** from its starting position and lands **right beside** an enemy pawn, the enemy pawn may capture it **as if it had moved only one square**. This is called capturing *en passant*, French for "in passing".

::: line
fen: 4k3/3p4/8/4P3/8/8/8/4K3 b - - 0 1
moves: {White's pawn on e5 has reached the fifth rank. Black's d-pawn has not moved yet.} 1... d5 {Black pushes two squares, landing on d5, right beside the white pawn. It has passed through d6, a square the e5 pawn attacks. [[e5d6:red d6]]} 2. exd6 {White captures en passant: the pawn moves diagonally to d6, the square the black pawn passed over, and the black pawn on d5 is removed.}
:::

The rules are precise:

- Only a **pawn** can capture en passant, and only an **enemy pawn** that has just made a **two-square** move.
- The capturing pawn must be on its **fifth rank** (White) or **fourth rank** (Black).
- It must be done **immediately**, on the very next move. If you wait one move, the right is gone.

::: puzzle
fen: 4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 2
solution: exd6
rating: 500
themes: rules en-passant
goal: White to move: capture en passant
prompt: Black has just played ...d7-d5. Capture the pawn en passant.

The pawn lands on d6 and the black pawn on d5 disappears. On the board, you make the move by moving your pawn diagonally to the empty square behind the enemy pawn.
:::

::: quiz
q: Black played ...d7-d5 beside your e5 pawn last move. You played a knight move instead of capturing. Two moves later, can you still take on d6 en passant?
- Yes, any time while the pawns stay side by side
+ No: the right lasts only for the move immediately after
- Only if the d5 pawn is undefended
- Only if you announce it

En passant is a now-or-never right. If you do not use it at once, it is gone for good.
:::

::: story
title: Why en passant exists
dateline: Europe · late Middle Ages

In early chess a pawn only ever moved one square. When Europeans added the two-square first move to speed the game up, it created a problem: a pawn could now jump straight past an enemy pawn that was waiting to capture it. En passant was the fix. It preserves the capture the defender would have had if the pawn had moved one square.

Not everyone accepted it. In Italy, players long followed a rule called *passar battaglia*, "passing the battle", under which a pawn could slip past without being taken. Italy fell into line with the rest of Europe only around 1880.
:::

::: key
A pawn that moves two squares and lands beside an enemy pawn can be captured as if it had moved one, but only on the very next move.
:::

# Promotion
summary: A pawn that reaches the last rank becomes a queen, or a rook, bishop or knight if you prefer. Most endgames are about this one rule.

When a pawn reaches the far end of the board (the 8th rank for White, the 1st for Black) it must be **promoted**: replaced at once by a queen, rook, bishop or knight of the same colour. You choose, and you are not limited by what has been captured: you can have two or even three queens.

Almost always the choice is a **queen**. Choosing anything else is called **underpromotion**, and it happens for two reasons: to avoid stalemate, or because a knight can give a check or fork that a queen cannot.

::: play
fen: 4k3/8/4PK2/8/8/8/8/8 w - - 0 1
side: w
goal: promote
limit: 4
level: 400
title: Promote the pawn
goaltext: Promote the e-pawn without letting the black king capture it

Your king on f6 already guards e7. Push the pawn, then use your king to guard the promotion square.
:::

::: puzzle
fen: 8/4P1k1/3q4/8/8/8/7P/7K w - - 0 1
solution: e8=N+ Kf8 Nxd6
rating: 900
themes: underpromotion fork
goal: White to move and win
hint: Which piece would give check from e8 and attack the queen at the same time?

Promoting to a queen gives White nothing special: Black's queen starts checking. But **e8=N+** is a fork: the new knight checks the king on g7 and attacks the queen on d6. After the king moves, Nxd6 wins the queen.
:::

::: fact
Promoting to a queen is so common that players simply call it *queening*. Promoting to a knight, the most useful underpromotion, has decided famous games and many endgame studies; you will meet the most famous of all, the Saavedra position, in the rook endgame lessons.
:::

::: key
A pawn reaching the last rank must become a queen, rook, bishop or knight. Choose a queen unless a knight wins by force or a queen would stalemate.
:::

# How games are drawn
summary: Not every game has a winner. Here are the five ways a game ends in a draw.

A game of chess can end in a **draw**, worth half a point to each player. There are five ways:

1. **Stalemate**: the player to move has no legal move and is not in check.
2. **Agreement**: one player offers a draw and the other accepts.
3. **Threefold repetition**: the same position occurs three times, with the same player to move and the same possible moves. It does not have to be on consecutive moves. The player to move can claim the draw.
4. **The fifty-move rule**: fifty moves by each side pass without any capture or pawn move. Either player can claim a draw. (Since 2014, after seventy-five such moves the game is drawn automatically.)
5. **Insufficient material**: neither side has enough pieces to deliver checkmate, for example king against king, or king and bishop against king.

The most common route to repetition is **perpetual check**: one side cannot win, but can keep giving check forever. Here is the simplest repetition of all.

::: line
title: Back where we started
moves: {Each side moves a knight out and back.} 1. Nf3 Nf6 2. Ng1 Ng8 {The starting position has now occurred twice.} 3. Nf3 Nf6 4. Ng1 Ng8 {And a third time, with White to move each time. Either player may now claim a draw by threefold repetition.}
:::

::: quiz
q: Which of these material balances can **never** produce a checkmate, however badly the defender plays?
- King and rook against king
- King and two bishops against king
+ King and knight against king
- King and pawn against king

A single knight (or a single bishop) cannot mate a lone king even with the defender's help. A rook can force mate, two bishops can force mate, and a pawn might promote. Two knights against a lone king cannot *force* mate, but a mate is possible if the defender blunders, so it is not an automatic draw.
:::

::: story
title: The longest game
dateline: Belgrade · 1989

At a tournament in Belgrade in 1989, Ivan Nikolić and Goran Arsović sat down to a game that would last 269 moves and more than twenty hours of play. It ended in a draw. It is still the longest tournament game ever recorded. Under the fifty-move rule they could have claimed a draw much earlier in some stretches, but both kept trying to win.
:::

::: fact
Short "grandmaster draws", agreed after a handful of moves, became such a problem that some tournaments now forbid draw offers before move 30 or 40. The idea is called the **Sofia rule**, after the 2005 tournament in Sofia, Bulgaria, that introduced it.
:::

::: story
title: Seven hours and forty-five minutes
dateline: Dubai · 2021

Five games of the 2021 world championship match between **Magnus Carlsen** and **Ian Nepomniachtchi** had been drawn, and people were complaining that modern chess was too perfect to produce a winner. Then came game six.

It lasted 136 moves and seven hours and forty-five minutes, the longest game in the history of the championship. Carlsen had a rook, a knight and two pawns against a queen, and won after midnight. Nepomniachtchi never recovered, and lost three of the next five games.
:::

::: key
Games are drawn by stalemate, agreement, threefold repetition, the fifty-move rule, or insufficient material to mate. A lone knight or bishop can never checkmate.
:::

# Reading and writing chess
summary: Algebraic notation lets you record, replay and study any game ever played. It takes five minutes to learn.

Chess players record games in **algebraic notation**. Each move is written as the **piece letter** followed by the **square it moves to**:

- **K** king, **Q** queen, **R** rook, **B** bishop, **N** knight (because K is taken). Pawns get no letter: **e4** means a pawn moved to e4.
- **x** means a capture: **Bxf7** is a bishop capturing on f7. A pawn capture names the file the pawn came from: **exd5**.
- **+** means check, **#** means checkmate.
- **O-O** is kingside castling, **O-O-O** queenside castling.
- **e8=Q** is a pawn promoting to a queen.
- If two identical pieces could reach the same square, add the file (or rank) they came from: **Nbd2** means the knight on the b-file goes to d2; **R1e2** means the rook on the 1st rank goes to e2.

Moves are numbered in pairs: **1. e4 e5** means White played e4 and Black replied e5. When a comment interrupts, Black's move is written with three dots: **1... e5**.

Commentators also add punctuation: **!** a good move, **!!** a brilliant one, **?** a mistake, **??** a blunder, **!?** interesting, **?!** dubious.

::: line
title: Fool's Mate, the fastest checkmate there is
moves: {White makes the two worst moves possible, opening the diagonal to the king.} 1. f3? e5 2. g4?? Qh4# {Checkmate in two moves. The queen attacks e1 along the e1–h4 diagonal, which White has opened by moving the f- and g-pawns. Nothing can block or capture, and the king cannot move.}
:::

::: quiz
q: What does **Nxe5+** mean?
- A knight moves to e5 and gives checkmate
+ A knight captures on e5 and gives check
- A pawn on the knight's file captures on e5
- The knight on e5 is attacked

N is the knight, x a capture, e5 the square, and + means the move gives check.
:::

::: quiz
q: Two white rooks stand on a1 and f1. One of them moves to d1. How is the move written?
- Rd1
+ Rad1
- R1d1
- Rfd1 or Rad1, it does not matter

Both rooks could reach d1, so the notation must say which one moved: Rad1 if it was the a1 rook, Rfd1 if it was the f1 rook. They stand on the same rank, so the file is what tells them apart.
:::

::: fact
For most of the twentieth century, books in English used **descriptive notation**, in which 1.e4 was written "P-K4" (pawn to king four) and every square had two names, one from each player's side. Algebraic notation, long standard in most of Europe, took over the English-speaking world in the 1970s and 1980s. If you find an old book full of "N-KB3", that is what you are looking at.
:::

::: story
title: Letters the FBI wanted to read
dateline: Hollywood · 1940s

**Humphrey Bogart** was a strong amateur. As an unknown young actor in New York he had played strangers for a dollar a game. During the war he played chess by post with American soldiers overseas.

The letters were full of strange groups of letters and numbers, and that made the FBI nervous. They were intercepted, in case the moves were a code. They were moves.
:::

::: key
Algebraic notation writes the piece letter and the destination square: K, Q, R, B, N, no letter for pawns, x for captures, + for check, # for mate, O-O and O-O-O for castling.
:::

# Checkmate with king and queen
summary: The first checkmate every player must know. Box the king in, shrink the box, bring your king, and mate without stalemating.

With a queen against a lone king, you will always win, as long as you know the method and avoid stalemate. Any position can be won in at most ten moves.

**The method**

1. **Make a box.** Put your queen a knight's move away from the enemy king. The queen then cuts off whole files and ranks, and the king is trapped in a rectangle.
2. **Shrink the box.** Each time the king moves, follow it with the queen, staying a knight's move away, until the king is pushed onto the edge of the board.
3. **Stop and bring the king.** Once the enemy king is on the edge, the queen holds it there. Do not keep chasing: walk your own king over.
4. **Mate.** Deliver mate with the queen, protected by your king, or along the edge with your king facing the enemy king.

::: view
fen: 8/8/8/3k4/8/2Q5/8/4K3 b - - 0 1
marks: a4:red b4:red c4:red d4:red e4:red f4:red g4:red h4:red c5:red c6:red c7:red c8:red b5:red a5:red
caption: The queen on c3 is a knight's move from the king on d5. It cuts off the 4th rank and the c-file: the king is boxed into the upper right of the board.
:::

The two most common mating patterns:

::: view
fen: 3k4/3Q4/3K4/8/8/8/8/8 b - - 0 1
small: true
caption: **The kiss of death.** The queen sits right in front of the king, protected by its own king.
:::

::: view
fen: 3k3Q/8/3K4/8/8/8/8/8 b - - 0 1
small: true
caption: **The edge mate.** The kings face each other, and the queen checks along the edge.
:::

::: warn
**Stalemate is the only way to lose this.** When the enemy king is in a corner and your queen is a knight's move away, every move you make must leave it a square. If in doubt, check: after my move, can the king move anywhere?
:::

Now win it yourself against the computer, which will run to the centre and look for stalemates. You have fifteen moves; the method needs ten at most.

::: play
fen: 8/8/8/4k3/8/8/8/4K2Q w - - 0 1
side: w
goal: mate
limit: 15
level: 300
title: King and queen against king
:::

::: quote
by: José Raúl Capablanca, *Chess Fundamentals* (1921)

In order to improve your game, you must study the endgame before everything else.
:::

::: key
Against a lone king, keep the queen a knight's move away to shrink the box, push the king to the edge, then bring your own king and mate. Always check for stalemate.
:::

# The two-rook ladder
summary: Two rooks mate a lone king without any help from their own king. Watch them climb the board like a ladder.

Two rooks (or a queen and a rook) can mate a lone king on their own. One rook **cuts off** a rank, the other **checks** on the next rank, and they leapfrog each other up the board. The only danger is the defending king attacking a rook: when it gets close, move that rook to the far side of the board and carry on.

::: line
title: The ladder
fen: 8/8/8/3k4/8/8/R7/1R4K1 w - - 0 1
moves: {The black king is in the centre. The white king will not move at all.} 1. Rb4 {The b-rook cuts the king off along the 4th rank.} Kc5 {The king attacks the rook.} 2. Rh4 {So the rook simply steps to the far side, still guarding the 4th rank.} Kd5 3. Ra5+ {The other rook checks on the 5th rank. The king must climb.} Ke6 4. Rh6+ {Leapfrog: the h-rook checks on the 6th.} Kf7 5. Ra7+ {Up again.} Kg8 {The king is on the edge, and it is next to h7, close to the h-rook.} 6. Rb6 {Not Rh8+?, when the king takes the rook. Switch the rook to the other side first.} Kf8 7. Rb8# {The a-rook guards the 7th rank, the b-rook checks on the 8th.}
:::

::: play
fen: 8/8/8/8/3k4/8/8/RR4K1 w - - 0 1
side: w
goal: mate
limit: 12
level: 300
title: Climb the ladder
:::

::: key
Two rooks mate by alternating: one guards a rank, the other checks on the next. If the king attacks a rook, shift that rook far away along its rank.
:::

# Checkmate with king and rook
summary: The rook mate needs the king's help and a little patience. It is the most useful basic mate, because rook endings are the most common endings of all.

A rook alone cannot mate. With the king's help it always can, in at most sixteen moves. The final picture is always the same: **the enemy king on the edge, your king facing it, and the rook checking along the edge.**

::: view
fen: R3k3/8/4K3/8/8/8/8/8 b - - 0 1
caption: The rook mate. The black king is on the back rank, the white king stands directly opposite it (this is called **opposition**), and the rook checks along the rank. The white king covers d7, e7 and f7; the rook covers the whole 8th rank.
:::

**The method**

1. Use the rook to **cut off** the enemy king along a file or rank, like a wall.
2. Bring your king towards the enemy king, so that the kings stand **a knight's move apart** or face each other.
3. When the kings face each other with the enemy king against the wall, **check** with the rook: the king is pushed back one line. Move the wall up.
4. When the kings are not facing each other, make a **waiting move** with the rook (along the wall, far from the enemy king) to force the defender to step into opposition.
5. Repeat until the king reaches the edge, then mate.

::: play
fen: 8/8/8/4k3/8/8/8/R3K3 w - - 0 1
side: w
goal: mate
limit: 25
level: 300
title: King and rook against king
:::

::: tip
If you get stuck going round in circles, look for the moment when the enemy king **must** step in front of your king. That is when the rook checks. A spare "tempo move" with the rook, sliding along the wall, is often what creates that moment.
:::

::: fact
Computers have solved these endings completely. The longest possible king-and-queen mate takes 10 moves, the longest king-and-rook mate 16. Fifty moves is the legal limit before the defender can claim a draw, so with good technique there is plenty of time.
:::

::: story
title: The machine that could mate
dateline: Madrid and Paris · 1912–1914

Long before computers, the Spanish engineer **Leonardo Torres Quevedo** built a machine that played this very ending. *El Ajedrecista*, the chess player, was finished in 1912 and shown in Paris in 1914. It had a white king and rook, and its human opponent moved the black king.

There was no person hidden inside, as there had been in the Turk. An electrical mechanism found the black king and answered. It did not always mate in the fewest moves, but it always mated.
:::

::: key
King and rook mate by cutting the enemy king off with the rook, bringing the king into opposition, checking to push the defender back, and using waiting moves when needed.
:::

# Four-move traps and how to stop them
summary: Scholar's Mate catches thousands of beginners every day. It is easy to stop once you see it coming.

The f7 square (f2 for White) is the weakest point in the starting position: at the beginning of the game it is defended only by the king. Early attacks often aim straight at it.

::: line
title: Scholar's Mate
moves: 1. e4 e5 2. Bc4 {The bishop aims at f7.} Nc6 3. Qh5 {Now the queen joins in: queen and bishop both attack f7. [[h5f7:red c4f7:red]]} Nf6?? {Black attacks the queen but ignores the threat.} 4. Qxf7# {Checkmate. The queen is protected by the bishop, so the king cannot capture it.}
:::

The trap is easy to stop. Here is the same start with Black defending properly. Notice how White's early queen sortie ends up wasting time.

::: line
title: Stopping Scholar's Mate
moves: 1. e4 e5 2. Bc4 Nc6 3. Qh5 g6! {Blocks the queen's path to f7 and attacks the queen.} 4. Qf3 {Renewing the threat on f7.} Nf6! {Blocks the f-file. Now f7 is safe, and Black has developed a knight while White has moved the queen twice.} 5. Ne2 Bg7 {Black is comfortable. The g7 bishop on the long diagonal is a fine piece, and Black can castle next.}
:::

::: puzzle
fen: rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2
solution: Nc6
alts: d6 Qe7 Qf6 Bd6
also: Nf6
rating: 650
themes: defence opening
goal: Black to move: your e5 pawn is attacked. Defend it
hint: White threatens Qxe5+. Which moves protect e5? One of them also develops a knight.

After 1.e4 e5 2.Qh5 the white queen attacks two pawns: f7, which your king defends, and e5, which nothing defends. So protect e5. **Nc6** is the most natural way, because it also develops a piece. **d6** is just as good, and ...Qe7, ...Qf6 and ...Bd6 hold the pawn too.

The move to avoid is **...g6??** It attacks the queen, but Qxe5+ then checks the king and attacks the rook on h8 at the same time. Once e5 is protected, ...g6 becomes a good answer to Bc4.
:::

::: warn
Do not copy the queen attack yourself. Against a careful opponent, bringing the queen out early wastes moves while the opponent develops with gain of time, attacking the queen as they go. Develop the knights and bishops first.
:::

::: key
f7 and f2 are defended only by the king at the start. Against Bc4 plus Qh5 or Qf3, block the attack with ...g6 or ...Nf6 and keep developing.
:::

# How to choose a move
summary: A simple thinking routine catches most blunders and most chances: checks, captures and threats, then a final blunder check.

Strong players do not look at every move. They look at the **forcing** moves first, because forcing moves limit the opponent's replies and are where the tactics are. Use this routine on every move:

1. **What does my opponent want?** Look at their last move. What does it attack? What does it threaten next?
2. **Checks, captures, threats.** List every check you can give, every capture you can make, and every move that creates a threat. Look at them first, for both sides.
3. **Pick a candidate** and imagine the position after it. What is the opponent's best reply?
4. **Blunder check.** Before you touch the piece: does my move leave anything hanging? Does it allow a check, a capture or a mate?

::: quote
by: Savielly Tartakower

The blunders are all there on the board, waiting to be made.
:::

Try the routine on the positions below. Each one has a forcing solution.

::: puzzle
fen: r3k2r/pp3ppp/8/1N4q1/8/8/PPP2PPP/R2QK2R w KQkq - 0 1
solution: Nc7+ Ke7 Nxa8
also: Qe2+@2 Nd5+@2
rating: 700
themes: fork
goal: White to move and win material
hint: Checks first. Which check also attacks something else?

**Nc7+** checks the king and attacks the rook on a8 at the same time, a *fork*. The king must move, and the knight takes the rook. A check that also attacks a second target is the most common way to win material in chess.
:::

::: puzzle
fen: 6k1/1p3ppp/8/8/8/8/1r3PPP/R5K1 w - - 0 1
solution: Ra8#
mate: 1
rating: 550
themes: mate-in-1 back-rank
goal: White to move: find the best move

Checks first! **Ra8** is mate along Black's back rank. Black's rook on b2 went pawn-grabbing instead of guarding the 8th rank, and its own pawn on b7 stops it from coming back to block.
:::

::: quote
by: attributed to Emanuel Lasker

When you see a good move, look for a better one.
:::

::: story
title: Two hours and twenty minutes
dateline: Vigo, Spain · 1980

In 1980 the Brazilian master **Francisco Trois** thought for two hours and twenty minutes over his seventh move against Luis Santos. He had only two sensible moves to choose from.

Afterwards somebody asked him what on earth he had been thinking about. He said that he did not know either. A good thinking routine is mostly there to stop this from happening to you.
:::

::: key
Before each move: what does my opponent threaten? Then look at checks, captures and threats for both sides, choose, and blunder-check before you touch the piece.
:::

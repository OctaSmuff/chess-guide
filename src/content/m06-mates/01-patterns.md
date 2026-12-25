# Why mating patterns matter
summary: Strong players do not calculate every mate from scratch. They recognise a picture they have seen a hundred times. Here is the gallery.

Grandmasters spot mates in seconds not because they calculate faster, but because they **recognise patterns**: a particular arrangement of attacking pieces against a particular king position. Each pattern has a name, often of the player or the book that made it famous. Once you have the pictures in your head, you will see the mates, and the threats against your own king, without searching for them.

Every pattern in this module has three parts:

1. **The cage**: what stops the king from escaping. Often its own pawns or pieces.
2. **The checking piece**: the one that delivers mate.
3. **The guard**: the piece that protects the checker or covers the last escape square.

::: view
fen: 6k1/5ppp/8/8/8/8/8/3R2K1 w - - 0 1
moves: Rd8#
caption: The simplest pattern of all. Cage: the pawns on f7, g7 and h7. Checking piece: the rook. Guard: none needed, because the rook controls the whole rank.
:::

::: quote
by: Rudolf Spielmann

Play the opening like a book, the middlegame like a magician, and the endgame like a machine.
:::

::: key
A mating pattern has a cage, a checking piece and a guard. Learning the named patterns lets you recognise mates instead of calculating them.
:::

# The back-rank mate
summary: The king's own pawns become its prison. The most common mate in practical play.

When a castled king still has its three pawns in front of it, the **back rank** is its only line of escape and its greatest weakness. A rook or queen landing on that rank, unopposed, mates.

::: puzzle
fen: 3r2k1/5ppp/1q6/8/8/8/3Q1PPP/3R2K1 w - - 0 1
solution: Qxd8+ Qxd8 Rxd8#
mate: 2
rating: 900
themes: back-rank mate-in-2
goal: White to move: mate in 2
hint: The black rook on d8 is defended only by the queen.

**Qxd8+!** gives up the queen to pull Black's queen onto d8, and **Rxd8** mates. The black queen could defend the back rank, or it could defend the d8 rook, but it could not do both and survive.
:::

::: tip
**Luft** (German for "air") is the cure: an early h3 or g3 (h6 or g6 for Black) gives the king an escape square. Strong players make luft at a quiet moment, before the back rank becomes a problem.
:::

::: key
A king behind an unbroken row of pawns can be mated on the back rank. Watch the back rank in every middlegame, yours and theirs, and make luft in time.
:::

# Smothered mate and Philidor's Legacy
summary: A knight mates a king that is surrounded by its own pieces. The most beautiful version starts with a queen sacrifice.

A **smothered mate** is delivered by a knight against a king that cannot move because every neighbouring square is filled with its own pieces. You met one in the Blackburne Shilling trap. The most famous version is called **Philidor's Legacy**, though it was known long before Philidor: Lucena described it in 1497.

::: line
title: Philidor's Legacy
fen: 4r2k/ppp3pp/8/q5N1/8/1Q6/PPP2PPP/6K1 w - - 0 1
moves: {Queen and knight against a king in the corner.} 1. Nf7+ {Check from the knight.} Kg8 {The only move.} 2. Nh6+ {Double check! The knight checks from h6 and the queen from b3.} Kh8 {2...Kf8 3.Qf7# also mates.} 3. Qg8+!! {The queen sacrifice: the black rook must take, and fills the last free square.} Rxg8 4. Nf7# {Smothered.}
:::

::: puzzle
fen: 4r2k/ppp3pp/8/q5N1/8/1Q6/PPP2PPP/6K1 w - - 0 1
solution: Nf7+ Kg8 Nh6+ Kh8 Qg8+ Rxg8 Nf7#
mate: 4
rating: 1500
themes: smothered-mate mate-in-4 queen-sacrifice
goal: White to move: mate in 4
hint: Checks only. The knight and the queen take turns.
:::

::: key
A king surrounded by its own pieces can be mated by a knight alone. Look for the queen sacrifice that fills the last escape square.
:::

# Anastasia's, Arabian and Damiano's mates
summary: Three patterns against the castled king: knight and rook, rook and knight in the corner, and queen supported by a pawn.

**Anastasia's mate**: a knight on e7 covers g8 and g6, while a rook or queen checks along the h-file. Named after a 1803 German novel, *Anastasia und das Schachspiel*, in which it occurs.

::: puzzle
fen: 1q3r1k/pp2Nppp/8/7Q/8/3R4/PP3PPP/6K1 w - - 0 1
solution: Qxh7+ Kxh7 Rh3#
mate: 2
rating: 1300
themes: anastasia-mate queen-sacrifice mate-in-2
goal: White to move: mate in 2
hint: The h-file is the key, but the h7 pawn is in the way.

**Qxh7+!** Kxh7 **Rh3#**. The knight on e7 covers both g6 and g8, and the rook checks along the open h-file.
:::

**The Arabian mate** is one of the oldest known patterns: it appears in Arabic manuscripts on shatranj from over a thousand years ago. A rook next to the cornered king, protected by a knight that also covers the remaining square.

::: puzzle
fen: 5r1k/1p1R4/p4N2/8/8/8/5PPP/6K1 w - - 0 1
solution: Rh7#
mate: 1
rating: 800
themes: arabian-mate mate-in-1
goal: White to move: mate in 1

The rook on h7 checks and covers g7; the knight on f6 protects the rook and covers g8.
:::

**Damiano's mate**: the queen lands on h7 (or h2), supported by a pawn on g6 (or g3). Pedro Damiano published it in 1512.

::: puzzle
fen: 5rk1/pp3p2/6P1/7Q/8/8/PP3PP1/6K1 w - - 0 1
solution: Qh7#
mate: 1
rating: 750
themes: damiano-mate mate-in-1
goal: White to move: mate in 1
:::

::: key
Anastasia's mate: knight on e7, rook or queen on the h-file. Arabian: rook beside the cornered king, defended by a knight. Damiano's: queen on h7 supported by a pawn on g6.
:::

# Boden's, Greco's and the epaulette mate
summary: Two bishops on crossing diagonals; bishop and queen against the cornered king; a king hemmed in by its own rooks.

**Boden's mate**: two bishops on criss-crossing diagonals mate a king castled on the queenside. Samuel Boden of England played it in 1853.

::: puzzle
fen: 2kr3r/pp1n1ppp/2p5/7q/4QB2/8/PPP1BPPP/R3K2R w KQ - 0 1
solution: Qxc6+ bxc6 Ba6#
mate: 2
rating: 1300
themes: boden-mate queen-sacrifice mate-in-2
goal: White to move: mate in 2
hint: The f4 bishop already covers b8 and c7. Open a diagonal for the other one.

**Qxc6+!** bxc6 **Ba6#**. The a6 bishop checks along a6–c8, the f4 bishop covers b8 and c7, and the knight on d7 blocks the king's own escape.
:::

**Greco's mate**: a bishop on the a2–g8 diagonal takes g8 away from a king on h8, and a queen or rook mates on the h-file. Gioachino Greco recorded it in the 1620s.

::: puzzle
fen: 5r1k/pp4p1/8/8/2B5/8/PP3PPP/3Q2K1 w - - 0 1
solution: Qh5#
mate: 1
rating: 800
themes: greco-mate mate-in-1
goal: White to move: mate in 1
:::

**The epaulette mate**: the king is flanked by its own rooks, like the epaulettes on a uniform's shoulders, and a queen checks from directly in front.

::: puzzle
fen: 3rkr2/pp4pp/8/8/8/1Q6/PP3PPP/6K1 w - - 0 1
solution: Qe6#
mate: 1
rating: 800
themes: epaulette-mate mate-in-1
goal: White to move: mate in 1
:::

::: key
Boden's: two bishops on crossing diagonals. Greco's: bishop takes g8, queen or rook mates on the h-file. Epaulette: the king's own rooks block its sideways escape.
:::

# Lolli's and Morphy's mates
summary: A pawn on f6 is a dagger at the king's throat. And a bishop on the long diagonal with a rook on the g-file cuts the corner off completely.

**Lolli's mate**: a white pawn on f6 supports the queen on g7. Named after the 18th-century Italian writer Giambattista Lolli. When an enemy pawn reaches f6 (or f3 against White) next to your fianchettoed or castled king, alarm bells should ring.

::: puzzle
fen: 5rk1/pp3p1p/5PpQ/8/8/8/PP4PP/6K1 w - - 0 1
solution: Qg7#
mate: 1
rating: 750
themes: lolli-mate mate-in-1
goal: White to move: mate in 1
:::

**Morphy's mate**: a bishop checks along the long diagonal while a rook on the g-file covers g8. The king's own h-pawn blocks h7.

::: puzzle
fen: r6k/pp5p/8/8/8/8/PP1B1P1P/6RK w - - 0 1
solution: Bc3#
mate: 1
rating: 800
themes: morphy-mate mate-in-1
goal: White to move: mate in 1
:::

::: story
title: Anastasia's lost novel
dateline: Germany · 1803

The mate on the h-file with a knight on e7 is named after *Anastasia und das Schachspiel*, a German novel by Wilhelm Heinse, published in 1803. The book mixes a romantic story with long chess discussions and annotated positions. The novel is almost forgotten; the mate is played every day around the world.
:::

::: key
A pawn on f6 next to the king supports a queen mate on g7. A bishop on the long diagonal plus a rook on the g-file mates a king on h8.
:::

# Mating practice
summary: The patterns, unlabelled and mixed, as they appear in real games.

Each of these is a mate in one or two. No names this time: find the cage, the checking piece and the guard. For mates in two, consider every check first, including the ones that give up material.

::: puzzle
fen: 6k1/5ppp/8/8/8/8/8/3R2K1 w - - 0 1
solution: Rd8#
mate: 1
rating: 450
themes: back-rank mate-in-1
goal: White to move: find the best move
:::

::: puzzle
fen: 5rk1/pp3p1p/5PpQ/8/8/8/PP4PP/6K1 w - - 0 1
solution: Qg7#
mate: 1
rating: 700
themes: lolli-mate mate-in-1
goal: White to move: find the best move
id: m06-practice-lolli
:::

::: puzzle
fen: 2kr3r/pp1n1ppp/2p5/7q/4QB2/8/PPP1BPPP/R3K2R w KQ - 0 1
solution: Qxc6+ bxc6 Ba6#
mate: 2
rating: 1300
themes: boden-mate mate-in-2
goal: White to move: find the best move
id: m06-practice-boden
:::

::: puzzle
fen: 1q3r1k/pp2Nppp/8/7Q/8/3R4/PP3PPP/6K1 w - - 0 1
solution: Qxh7+ Kxh7 Rh3#
mate: 2
rating: 1300
themes: anastasia-mate mate-in-2
goal: White to move: find the best move
id: m06-practice-anastasia
:::
::: story
title: Boxing gloves and bishops
dateline: Berlin and Amsterdam · 2003

A French comic book of 1992 by **Enki Bilal** showed a future in which champions box and play chess against each other. The Dutch artist **Iepe Rubingh** read it and decided to try. In 2003 he put on the first real match, and boxed in it himself.

In **chess boxing** the rounds alternate: a few minutes of fast chess, then a round in the ring. You win by checkmate or by knockout, whichever comes first.
:::


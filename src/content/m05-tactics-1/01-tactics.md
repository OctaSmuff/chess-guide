# Why tactics decide games
summary: A tactic is a short, forcing sequence that wins material or mates. At every level below master, tactics decide most games.

A **tactic** is a short sequence of moves, usually forcing ones like checks, captures and threats, that achieves something concrete: winning material or delivering mate. Tactics are built from a small set of recurring patterns called **motifs**. Learn to recognise the motifs and you will start to see tactics that used to be invisible.

::: quote
by: Richard Teichmann

Chess is 99 percent tactics.
:::

Teichmann was exaggerating, but not by much. Most games between club players are decided by a tactic that one side saw and the other did not. Strategy, the long-term planning you will study at the Expert level, decides what you aim for; tactics decide whether you get there.

The motifs in this module:

- **The fork**: one piece attacks two targets at once.
- **The pin**: a piece cannot move without exposing a more valuable piece behind it.
- **The skewer**: a valuable piece is attacked and, when it moves, exposes a piece behind it.
- **The discovered attack**: one piece moves out of the way and uncovers an attack by another.
- **The double check**: two pieces give check at once.
- **Removing the defender**: capture or chase away the piece that guards something.

::: tip
The secret behind almost every tactic is a **double attack**: two threats at once, so that the opponent can parry only one. When you look for tactics, look for targets first: undefended pieces, the king, pieces on the same line, and squares only one piece defends.
:::

::: key
Tactics are short forcing sequences built from a handful of motifs. Look for loose pieces and lined-up pieces, and for moves that make two threats at once.
:::

# The fork
summary: One piece attacks two enemy pieces at the same time. The opponent can only save one.

A **fork** is a move that attacks two or more enemy pieces at once. Every piece can fork, but the **knight** is the great forking piece: it attacks in a pattern the other pieces do not share, so its targets often cannot strike back. A knight fork of king and queen is called a *royal fork*; a fork of king, queen and rook is sometimes called a *family fork*.

::: view
fen: r5k1/pp2Nppp/2q5/8/8/8/PP3PPP/3Q1RK1 b - - 0 1
arrows: e7g8:red e7c6:red
caption: Forks are easiest to spot from the target's point of view: a king on g8 and a queen on c6 are a knight's move apart from e7. A knight that can land on e7 forks them.
:::

::: puzzle
fen: r5k1/pp3ppp/2q5/3N4/8/8/PP3PPP/3Q1RK1 w - - 0 1
solution: Ne7+ Kh8 Nxc6
rating: 700
themes: fork knight-fork
goal: White to move and win material
hint: Which square is a knight's move from both the king and the queen?

**Ne7+** is a royal fork: the knight checks the king and attacks the queen. After the king steps aside, Nxc6.
:::

::: puzzle
fen: r1bqk2r/ppp2ppp/2nb1n2/8/3PP3/2N5/PP3PPP/R1BQKBNR w KQkq - 0 7
solution: e5
also: Nge2 Bb5 Nf3 d5 Be2
rating: 800
themes: fork pawn-fork
goal: White to move and win material
hint: The humblest piece makes the best forks.

**e5!** The pawn attacks both the bishop on d6 and the knight on f6. One of them will fall. A pawn fork is especially strong because a pawn is worth less than anything it attacks.
:::

::: puzzle
fen: r5k1/p5pp/8/8/8/8/6PP/3Q2K1 w - - 0 1
solution: Qd5+ Kh8 Qxa8#
rating: 750
themes: fork queen-fork
goal: White to move and win
hint: Find a check that also attacks the rook.

**Qd5+** checks along the a2–g8 diagonal and attacks the rook on a8 along the other diagonal. After Kh8, Qxa8 is even mate on the back rank. The queen, moving in eight directions, is a natural forking piece.
:::

::: puzzle
fen: r3k2r/pp3ppp/8/1N4q1/8/8/PPP2PPP/R2QK2R w KQkq - 0 1
solution: Nc7+ Ke7 Nxa8
also: Qe2+@2 Nd5+@2
rating: 700
themes: fork knight-fork
goal: White to move and win material

Nc7+ forks king and rook. You met this one in "How to choose a move": checks first.
:::

::: story
title: Taught by a psychiatrist
dateline: Los Angeles · 1965

When **Ray Charles** went into hospital in 1965 to end his heroin addiction, his psychiatrist Friedrich Hacker taught him to play chess. The singer was blind. He used a board with raised squares and holes for the pieces, and read the position with his fingers.

He played for the rest of his life. When somebody asked if people tried to cheat him, he laughed and said that you cannot cheat in chess: "I'm gonna see that!"
:::

::: key
A fork attacks two targets at once. Look for squares from which one of your pieces could hit two loose or valuable enemy pieces, especially the king.
:::

# The pin
summary: A pinned piece cannot move, or should not, because a more valuable piece stands behind it. Pinned pieces are targets.

A **pin** happens when a long-range piece (bishop, rook or queen) attacks an enemy piece that stands in front of a more valuable one.

- An **absolute pin** is a pin against the king: the pinned piece cannot legally move off the line.
- A **relative pin** is a pin against something else, like the queen: the pinned piece may move, but it would cost material.

::: view
fen: r2qkb1r/ppp2ppp/2np1n2/1B2p1B1/4P3/2NP1N2/PPP2PPP/R2QK2R b KQkq - 0 6
arrows: b5e8:red g5d8:red
caption: Two pins at once. The bishop on b5 pins the c6 knight to the king (absolute: the knight cannot move). The bishop on g5 pins the f6 knight to the queen (relative: it may move, but then Bxd8).
:::

::: quote
by: Fred Reinfeld

The pin is mightier than the sword.
:::

The way to exploit a pin is to **attack the pinned piece again**, especially with a pawn: it cannot run away.

::: puzzle
fen: 5rk1/pp4pp/8/3q4/8/1P6/P3BPPP/2R2RK1 w - - 0 1
solution: Bc4 Qxc4 bxc4
alts: Rxc4@2
rating: 800
themes: pin
goal: White to move and win material
hint: The black queen and king stand on the same diagonal.

**Bc4!** pins the queen to the king along the a2–g8 diagonal. The queen cannot leave the diagonal, and the bishop is protected by the b3 pawn, so Black must give the queen for the bishop.
:::

::: puzzle
fen: 4kb2/ppp2ppp/3p4/4n3/8/8/PPP2PPP/2B1R1K1 w - - 0 1
solution: f4
rating: 950
themes: pin pawn
goal: White to move and win material
hint: The e5 knight cannot leave the e-file. What can attack it?

The rook pins the knight to the king. **f4** attacks the pinned knight with a pawn. It cannot move, and defending it does not help: the pawn takes a knight worth three times as much.
:::

::: puzzle
fen: rn1qkbnr/ppp2ppp/3p4/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 2 4
solution: Nxe5
rating: 1100
themes: pin relative-pin
goal: White to move and win material
hint: Your knight is pinned to the queen, but only relatively. What happens if you simply ignore the pin?

**Nxe5!** breaks the pin by force, because taking the queen is a trap: 1...Bxd1? 2.Bxf7+ Ke7 3.Nd5# is Légal's Mate. And 1...dxe5 2.Qxg4 leaves White a clean pawn up with the better position. A relative pin is not a wall; it is a price, and sometimes the price is worth paying.
:::

::: key
A pinned piece is frozen. Attack it again, ideally with a pawn. And when you are pinned, look for a way to break the pin with tempo, such as a check.
:::

# The skewer
summary: A skewer is a pin in reverse: the valuable piece is in front, and when it moves, the piece behind it falls.

In a **skewer**, a long-range piece attacks a valuable piece (often the king), and when that piece moves out of the way, the piece behind it on the same line is captured. A pin keeps the front piece frozen; a skewer forces it to move.

::: puzzle
fen: 8/8/8/2k4r/8/8/8/R5K1 w - - 0 1
solution: Ra5+ Kb4 Rxh5
rating: 700
themes: skewer endgame
goal: White to move and win
hint: The king and the rook are on the same rank.

**Ra5+** checks the king along the 5th rank. The king must leave, and the rook on h5 is lost. Skewers like this one decide many rook endings.
:::

::: puzzle
fen: 7q/8/5k2/8/8/8/2Q5/6K1 w - - 0 1
solution: Qc3+ Ke6 Qxh8
alts: Qb2+
rating: 750
themes: skewer
goal: White to move and win
hint: Look at the long diagonal.

**Qc3+** (or Qb2+) checks along the a1–h8 diagonal, with the black queen behind the king. The king cannot stay on the diagonal, and the queen falls.
:::

::: puzzle
fen: r6q/pp6/5k2/8/8/4B3/PP3PPP/3Q2K1 w - - 0 1
solution: Bd4+ Ke6 Bxh8
rating: 800
themes: skewer
goal: White to move and win material

**Bd4+** skewers king and queen on the long diagonal. A bishop for a queen.
:::

::: key
In a skewer the front piece must move and the piece behind it is lost. When the enemy king and another piece share a line, look for a check along it.
:::

# Discovered attacks
summary: When one piece moves out of another's line, two attacks happen at once. If the uncovered attack is a check, the moving piece can go almost anywhere.

A **discovered attack** happens when you move a piece and thereby **uncover** an attack by another piece behind it. The moving piece can make its own threat, so the opponent faces two at once. When the uncovered attack is on the king, it is a **discovered check**, the most dangerous kind: the opponent must deal with the check, so the piece that moved is free to capture or attack anything.

::: puzzle
fen: 5r2/p2q1ppk/8/8/4N3/8/PP3PPP/1B4K1 w - - 0 1
solution: Nc5+ Kh8 Nxd7
alts: Nf6+
rating: 900
themes: discovered-check
goal: White to move and win material
hint: The bishop on b1 is aimed at the king. Which knight move also attacks the queen?

**Nc5+** uncovers check from the b1 bishop and attacks the queen. Black must answer the check, and the queen falls. (Nf6+ also works: it is a double check, which you will meet next.)
:::

::: puzzle
fen: 4k2r/pp3ppp/8/4B3/1q6/8/PPPP1PPP/4R1K1 w k - 0 1
solution: Bd6+ Kd8 Bxb4
rating: 950
themes: discovered-check
goal: White to move and win material
hint: The rook on e1 is aimed at the king through the bishop.

**Bd6+** moves the bishop with a discovered check from the rook, and the bishop itself attacks the queen on b4. Black has no time to save her.
:::

::: story
title: The windmill
dateline: Moscow · 1925

At the great Moscow tournament of 1925, the young Mexican master **Carlos Torre** faced the former world champion **Emanuel Lasker**. Torre sacrificed his queen with 25.Bf6!!, and when Lasker took it, Torre's rook and bishop went to work: the rook gave check from g7, then captured on f7 with a discovered check from the bishop, then returned to g7 with check, then captured on b7 with discovered check again, sweeping up pawns and pieces like the arms of a windmill. Finally it took back the queen.

It is the most famous example of the *windmill*, a repeated discovered check. Torre was twenty years old. Not long afterwards illness ended his career, and he never played at the top level again, but this game made him immortal.
:::

::: line
title: Torre vs Lasker: the windmill
white: Carlos Torre
black: Emanuel Lasker
event: Moscow, 1925
fen: r3rnk1/pb3pp1/3pp2p/1q4BQ/1P1P4/4N1R1/P4PPP/4R1K1 w - - 4 25
moves: {The position after 24...Qb5. White's queen is attacked. Torre answers with a queen sacrifice.} 25. Bf6!! {Threatening Rxg7+ and mate. Lasker takes the queen.} Qxh5 26. Rxg7+ Kh8 27. Rxf7+ {Discovered check from the bishop on f6.} Kg8 28. Rg7+ Kh8 29. Rxb7+ {Another discovered check, picking up the bishop.} Kg8 30. Rg7+ Kh8 31. Rg5+ {Now the rook checks itself, and uncovers an attack on the queen.} Kh7 32. Rxh5 {White has got the queen back and is two pawns ahead. Torre won the endgame.}
:::

::: key
A discovered attack makes two threats with one move. With a discovered check, the moving piece is free to grab anything, because the opponent must answer the check.
:::

# Double check
summary: Two pieces check at once. Blocking and capturing are both impossible, so the king must move.

A **double check** is a discovered check in which the moving piece also gives check. Because two pieces are checking from different directions, the defender cannot block both lines or capture both attackers. **The only legal reply is a king move.** If the king has no safe square, it is mate, however much material the defender has.

::: view
fen: start
moves: e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Qd3 e5 dxe5 Qa5+ Bd2 Qxe5 O-O-O Nxe4 Qd8+ Kxd8 Bg5+
arrows: g5d8:red d1d8:red
caption: Double check from Réti–Tartakower, Vienna 1910: the bishop on g5 and the rook on d1 both check the king on d8. Black cannot block or capture both, so the king must move.
:::

::: puzzle
fen: rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 9
solution: Qd8+ Kxd8 Bg5+ Kc7 Bd8#
mate: 3
rating: 1500
themes: double-check queen-sacrifice mate-in-3
goal: White to move: mate in 3
hint: The d-file is open to the black king, and your bishop on d2 is behind your queen. Sacrifice.

The famous finish of **Réti–Tartakower**, Vienna 1910. **9.Qd8+!!** Kxd8 **10.Bg5+**, a double check from bishop and rook. If 10...Ke8, 11.Rd8#. If 10...Kc7, **11.Bd8#**.
:::

::: story
title: A game in eleven moves
dateline: Vienna · 1910

**Richard Réti** would become one of the founders of the hypermodern school, and **Savielly Tartakower** one of the wittiest writers chess has known. In 1910 they played a casual game in Vienna that lasted eleven moves and has appeared in almost every book of brilliancies since.

Tartakower took a pawn with his queen early in the game and made a natural-looking knight capture with his king still in the centre. Réti punished him with a queen sacrifice and a double check. Tartakower later had his revenge in the form of aphorisms, many of which you will read in this guide.
:::

::: key
Against a double check, only a king move is legal. Look for double checks whenever two of your pieces aim at the enemy king along different lines.
:::

# Removing the defender
summary: If a piece is guarding something important, capture it, chase it, or lure it away. What it defended falls.

Many targets are safe only because one enemy piece is guarding them. **Removing the defender** means eliminating that guard: capture it (even at a cost), attack it so that it must move, or force it to move with a check. Then the target is undefended.

::: puzzle
fen: r2q1rk1/pp3ppp/3p1n2/8/7Q/3B1R2/PP4PP/R5K1 w - - 0 1
solution: Rxf6 gxf6 Qxh7#
rating: 1100
themes: removing-the-defender attack
goal: White to move and win
hint: Queen and bishop both aim at h7. What is stopping Qxh7 from being mate?

Only the knight on f6 defends h7. **Rxf6!** removes it. If 1...gxf6, 2.Qxh7#. If Black does not recapture, White is simply a piece up and keeps the attack. Black's best is 1...g6, giving up the knight to block the bishop.
:::

::: view
fen: 3rkb1r/p2nqppp/5n2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR3R w k - 3 13
arrows: d1d7:red
caption: Morphy's 13.Rxd7! in the Opera Game was also a removal of the defender: the knight on d7 guarded b8 and d8, the squares where White's queen and rook later delivered mate.
:::

::: key
Ask what each enemy piece is defending. If one piece guards something vital, capture it, attack it, or force it away, and the target falls.
:::

# Tactics test
summary: Mixed positions, in no particular order, as they come in real games. Name the motif before you solve.

You have met the basic weapons. Now they come unannounced, as they do in real games. Before you move, try to name the motif: fork, pin, skewer, discovery, double check, or removing the defender.

::: puzzle
fen: r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4
solution: Qxf7#
mate: 1
rating: 500
themes: mate-in-1 f7
goal: White to move: find the best move
:::

::: puzzle
fen: 2r3k1/5ppp/8/8/8/8/1q3PPP/1R1Q2K1 w - - 0 1
solution: Rxb2
rating: 450
themes: hanging-piece
goal: White to move and win material
:::

::: puzzle
fen: 4r1k1/5ppp/8/8/8/2N5/5PPP/2B1R1K1 w - - 0 1
solution: Rxe8#
mate: 1
rating: 500
themes: mate-in-1 back-rank
goal: White to move: find the best move
:::

::: story
title: The world's youngest grandmaster
dateline: Budapest · 2021

In 2002 **Sergey Karjakin** became a grandmaster at the age of twelve years and seven months, and for nineteen years nobody could beat that record. Then the American **Abhimanyu Mishra** moved to Budapest with his father and played one tournament after another.

On 30 June 2021 he had the title, aged twelve years, four months and twenty-five days.
:::


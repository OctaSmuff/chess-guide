# Deflection
summary: Force a defender away from the square or piece it is guarding, usually by attacking it or offering it something it must take.

You met *removing the defender* in Tactics I: capture the guard. **Deflection** is its subtler cousin: you leave the guard alive but force it to **move away** from its post, usually by attacking it with something cheaper, or by offering it material it cannot refuse.

::: puzzle
fen: 3q1rk1/pp1p1ppp/5n2/8/4P3/3Q4/PPB2PPP/5RK1 w - - 0 1
solution: e5
rating: 1100
themes: deflection
goal: White to move and win material
hint: The knight on f6 is the only piece guarding h7. Chase it away.

**e5!** attacks the knight. If it moves, Qxh7 is mate: the queen on d3 is backed by the bishop on c2. Black's best is to block with ...g6, but then exf6 wins the knight anyway.
:::

::: puzzle
fen: 3q1rk1/pp3ppp/5n2/6B1/7Q/3B4/PP3PPP/6K1 w - - 0 1
solution: Bxh7+ Nxh7 Bxd8
rating: 1200
themes: deflection discovered-attack
goal: White to move and win material
hint: The knight on f6 is doing two jobs. It defends h7, and it blocks a line. Which line?

**Bxh7+!** The knight must take (or the king walks into a mating net), and the moment it leaves f6 the bishop on g5 sees all the way to d8: **Bxd8**. A bishop sacrifice deflected the knight and opened a line in one go.
:::

::: tip
Deflection works because a piece can only stand on one square. When you notice an enemy piece doing an important job (guarding a mating square, a back rank, another piece), ask: *what can I attack it with, or offer it, to make it leave?*
:::

::: key
Deflection forces a defender away from its post, by attacking it or offering it material. What it guarded is then undefended.
:::

# Decoy
summary: A decoy lures an enemy piece, often the king, onto a particular square, where a second tactic awaits.

A **decoy** (also called *attraction*) is the mirror image of deflection: instead of driving a piece *away* from a square, you lure it *onto* one. Usually the target is the king, and the square is one where it can be forked, mated or skewered.

::: puzzle
fen: 6k1/1p4pp/1q6/4N3/8/8/PP4PP/5R1K w - - 0 1
solution: Rf8+ Kxf8 Nd7+ Ke7 Nxb6
rating: 1200
themes: decoy fork
goal: White to move and win material
hint: From which square could the knight fork the king and the queen? How can you get the king there?

The knight on d7 would fork b6 and f8. The king is on g8. **Rf8+!** decoys it: the king must take the rook, and **Nd7+** forks king and queen. A rook for a queen.
:::

::: line
title: Philidor's Legacy is a decoy too
fen: 4r2k/ppp3pp/8/q5N1/8/1Q6/PPP2PPP/6K1 w - - 0 1
moves: 1. Nf7+ Kg8 2. Nh6+ Kh8 3. Qg8+!! {The queen sacrifice is a decoy: it lures the black rook onto g8, where it blocks its own king's last escape square.} Rxg8 4. Nf7#
:::

::: key
A decoy lures a piece onto a fatal square, usually with a sacrifice it must accept. Ask: where would I like their king (or queen) to stand?
:::

# Overloading
summary: A piece with two jobs can do neither. Give it a reason to do one, and the other collapses.

A defender is **overloaded** when it has two defensive duties at once. Attack one of the things it guards, and when it deals with that, the other is undefended.

::: view
fen: 3r2k1/5ppp/1q6/8/8/8/3Q1PPP/3R2K1 w - - 0 1
arrows: b6d8:blue b6b1:blue
caption: The black queen guards the d8 rook and must also watch the back rank. White exploits it with Qxd8+!, after which Qxd8 Rxd8 is mate (you solved this in the Checkmate Patterns module). The queen could do one job, not both.
:::

::: key
When one piece guards two things, attack one of them. The overloaded defender can save only one.
:::

# The in-between move
summary: Before you recapture automatically, look for a stronger move in between. The Germans call it the Zwischenzug.

Most exchanges look forced: you take, I take back. But a recapture is not compulsory. A **zwischenzug** ("in-between move", also *intermezzo*) is a forcing move, usually a check or a bigger threat, inserted before the expected recapture. It often changes the result of the whole sequence.

::: line
title: A zwischenzug in the Elephant Trap
moves: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Nbd7 5. cxd5 exd5 6. Nxd5? Nxd5! 7. Bxd8 {White has taken the queen and expects Black to recapture on d8.} Bb4+! {The in-between move. Before recapturing, Black gives a check that wins White's queen.} 8. Qd2 Bxd2+ 9. Kxd2 Kxd8 {Only now does Black take back on d8. Net result: Black has won a knight.}
:::

::: think
Masters ask, every time an exchange begins: *must I recapture right now?* Checks, captures with tempo and mating threats can all come first. And when you start an exchange yourself, check whether your opponent has an in-between move before you count on getting your piece back.
:::

::: quiz
q: Your opponent has just captured your knight. Recapturing would win the piece back. When should you look for an in-between move?
+ Every time: a check or bigger threat first may win more
- Only when the recapture is impossible
- Never: recapturing at once is always correct
- Only in the endgame

Recapturing is usually right, but checking for a zwischenzug costs a few seconds and occasionally wins the game.
:::

::: key
Before an automatic recapture, look for a check or bigger threat first. Before you start an exchange, look for your opponent's in-between moves.
:::

# Trapped pieces
summary: A piece with no safe squares can be won even if it is not attacked yet. Bishops on the edge and greedy queens are the usual victims.

Sometimes a piece is not attacked but has **no safe squares** to go to. Then a single attack wins it. Bishops that grab rook pawns (Bxa7 or Bxh7) and queens that grab b-pawns are classic victims.

::: puzzle
fen: 2kr4/Bpp2ppp/8/8/8/7P/5PP1/6K1 b - - 0 1
solution: b6
alts: Rd1+
rating: 1000
themes: trapped-piece
goal: Black to move and win material
hint: The bishop on a7 has only two ways out.

The bishop has just taken a pawn on a7. **...b6!** shuts the door: the b6 pawn is protected by c7, and b8 is covered by the king. Next comes ...Kb7, and the bishop is lost. Starting with 1...Rd1+ 2.Kh2 and only then 2...b6 works as well.
:::

::: view
fen: r2qkbnr/3b1ppp/p2p4/1p1Q4/2p1P3/1B6/PPP2PPP/RNB1K2R w KQkq - 0 12
arrows: b3a4:red b3c2:red b3a2:red
marks: b3:red
caption: Noah's Ark again: the bishop on b3 is caged by the pawns on a6, b5 and c4. Pawns are the best trappers, because nothing is cheaper.
:::

::: key
Count a piece's escape squares, not just its attackers. A piece with nowhere to go can be won by a single attack, often by a pawn.
:::

# Famous combinations
summary: Two of the most celebrated combinations ever played, one built on a queen sacrifice and the other on a queen offer that nothing could accept.

A **combination** is a forcing sequence, often with a sacrifice, that uses several motifs together. The great combinations of chess history are worth knowing move by move: they show how motifs chain into each other.

::: story
title: Rubinstein's Immortal
dateline: Łódź · 1907

**Akiba Rubinstein** grew up in a poor family in Poland and was meant to become a rabbi before chess took over his life. By 1912 he was winning one great tournament after another and was widely seen as the man to challenge Emanuel Lasker. The match never happened; money could not be found, and then the First World War intervened. Rubinstein is often called the greatest player never to play for the world title.

His win against Georg Rotlewi in 1907 is known as *Rubinstein's Immortal*: a rook sacrifice, a queen sacrifice, and a final position in which White's extra queen is helpless against two rooks and two bishops.
:::

::: line
title: Rubinstein's Immortal
white: Georg Rotlewi
black: Akiba Rubinstein
event: Łódź, 1907
guess: b
guessFrom: 30
moves: 1. d4 d5 2. Nf3 e6 3. e3 c5 4. c4 Nc6 5. Nc3 Nf6 6. dxc5 Bxc5 7. a3 a6 8. b4 Bd6 9. Bb2 O-O 10. Qd2? {Better 10.cxd5. White's development is slow.} Qe7! 11. Bd3 dxc4 12. Bxc4 b5 13. Bd3 Rd8 14. Qe2 Bb7 15. O-O Ne5 16. Nxe5 Bxe5 17. f4? {Weakening the long diagonal and the king.} Bc7 18. e4 Rac8 19. e5? Bb6+ 20. Kh1 Ng4! {Now every black piece is aimed at White's king.} 21. Be4 Qh4 22. g3 {White attacks the queen.} Rxc3!! {Ignoring it. If 23.gxh4, the rook will strike on d2.} 23. gxh4 Rd2!! {Another sacrifice: the rook blocks the second rank and deflects the queen from defending.} 24. Qxd2 Bxe4+ 25. Qg2 Rh3 {Mate on h2 cannot be stopped. White resigned.} 0-1
:::

::: story
label: Legend says
title: A shower of gold
dateline: Breslau · 1912

**Frank Marshall**, the American champion, was famous for his swindles and for the tricks he invented. Against Stefan Levitsky in Breslau in 1912, he finished the game with one of the most astonishing moves ever made: he put his queen on a square where it could be taken in three different ways, and every capture lost.

The story, told by Marshall himself, is that the spectators were so delighted that they showered the board with gold coins. Whether or not it happened exactly so, the move has been known ever since as the "gold coins" move.
:::

::: puzzle
fen: 5rk1/pp4pp/4p3/2R3Q1/3n4/2q4r/P1P2PPP/5RK1 b - - 1 23
solution: Qg3
also: Qb4 Qa3 Qe3 Qb2
rating: 1800
themes: queen-sacrifice interference famous-game
goal: Black to move: Black is winning already. Find the knockout blow
hint: Your queen can go to a square where it is attacked three times. Can White afford to take it?

**23...Qg3!!** If 24.hxg3, Ne2# (the knight mates, the rook on h3 covers the h-file). If 24.fxg3, Ne2+ 25.Kh1 Rxf1#. If 24.Qxg3, Ne2+ 25.Kh1 Nxg3+ and Black wins a piece. Levitsky resigned on the spot.
:::

::: line
title: Levitsky vs Marshall: the gold coins game
white: Stefan Levitsky
black: Frank Marshall
event: Breslau, 1912
guess: b
guessFrom: 30
moves: 1. d4 e6 2. e4 d5 3. Nc3 c5 4. Nf3 Nc6 5. exd5 exd5 6. Be2 Nf6 7. O-O Be7 8. Bg5 O-O 9. dxc5 Be6 10. Nd4 Bxc5 11. Nxe6 fxe6 12. Bg4 Qd6 13. Bh3 Rae8 14. Qd2 Bb4 15. Bxf6 Rxf6 16. Rad1 Qc5 17. Qe2 Bxc3 18. bxc3 Qxc3 19. Rxd5 Nd4 20. Qh5 Ref8 21. Re5 Rh6 22. Qg5 Rxh3 23. Rc5 Qg3!! {The queen offers itself three ways, and every capture loses.} 0-1
:::

::: quote
by: Mikhail Tal

You must take your opponent into a deep dark forest where 2+2=5, and the path leading out is only wide enough for one.
:::

::: key
Combinations chain motifs together: a sacrifice to deflect, a check to gain time, a fork or mate to finish. Study the classics move by move until the chain feels natural.
:::

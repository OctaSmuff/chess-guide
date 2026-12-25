# Rook endings: the rules of thumb
summary: Rook endings are the most common endings in chess, and among the most drawish. A handful of principles cover most of them.

More games reach a rook ending than any other kind, so rook endings repay study more than any other. Their main principles:

- **Activity above all.** An active rook, attacking pawns or cutting off the enemy king, is often worth a pawn. A passive rook, tied to defending, loses slowly.
- **Rooks belong behind passed pawns**, both your own and the opponent's (Tarrasch's rule).
- **Cut off the enemy king.** A rook on a file or rank between the defending king and a passed pawn is often decisive.
- **Activate your king.** In rook endings the king supports passed pawns and attacks enemy ones.
- **Know two positions**: the Lucena (a win) and the Philidor (a draw). Most rook and pawn against rook endings head for one of them.

::: quote
by: attributed to Savielly Tartakower

All rook endings are drawn.
:::

Tartakower's joke is a warning: even a pawn up, rook endings are notoriously hard to win, because the defending rook is so good at checking and attacking from behind.

::: key
In rook endings: keep your rook active, put it behind passed pawns, cut off the enemy king, use your own king, and know the Lucena and Philidor positions.
:::

# The Lucena position: building a bridge
summary: Your pawn is on the seventh, your king in front of it, the enemy king cut off. The winning method is called building a bridge.

In the **Lucena position**, the attacking side has a pawn on the seventh rank with its king on the queening square in front of it; the defending king is cut off by at least one file, and the defending rook checks from the side. The king cannot get out without being checked forever... unless White **builds a bridge**: brings the rook to the fourth rank to block the checks.

::: line
title: Building a bridge
fen: 1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1
moves: {White's king is stuck in front of the pawn on b8; Black's king is cut off on the d-file by the rook on c1.} 1. Rd1+ {First drive the black king one file further away.} Ke7 2. Rd4! {The bridge: the rook goes to the fourth rank.} Ra1 {Black waits.} 3. Kc7 {The king comes out.} Rc1+ 4. Kb6 Rb1+ 5. Kc6 Rc1+ 6. Kb5 Rb1+ 7. Rb4 {The bridge blocks the checks. The pawn queens.}
:::

::: play
fen: 1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1
side: w
goal: promote
limit: 15
level: 600
title: Build the bridge
goaltext: Promote the b-pawn

Check the king one file further away, put your rook on the fourth rank, then walk your king out and block the checks with the rook.
:::

::: fact
The position is named after **Luis Ramírez de Lucena**, whose 1497 book you met in the first module, though the winning method does not actually appear in his book. It was first published by Alessandro Salvio in 1634.
:::

::: key
In the Lucena, check the king away, put your rook on the fourth rank (the bridge), bring your king out, and block the checks with the rook.
:::

# The Philidor position: the third-rank defence
summary: The defender's rook stays on the third rank until the pawn advances, then checks from behind. The most important drawing method in rook endings.

When the defending king stands in front of the pawn, the **Philidor defence** draws easily:

1. Keep your rook on **your third rank** (the sixth rank for Black), so the attacking king cannot advance to it.
2. When the pawn steps onto that rank, the attacking king loses its shelter. Now move your rook to **the far end of the board** and check from behind. The king has nowhere to hide.

::: line
title: The Philidor defence
fen: 4k3/7R/1r6/3PK3/8/8/8/8 w - - 0 1
moves: {Black's rook holds the sixth rank. The white king cannot advance.} 1. d6 {The only try: the pawn takes the sixth rank...} Rb1! {...and now the rook drops to the back. The white king has no shelter from checks from behind.} 2. Ke6 Re1+ 3. Kd5 Rd1+ 4. Kc6 Rc1+ 5. Kd5 Rd1+ {White cannot escape the checks. Draw.}
:::

::: play
fen: 4k3/7R/1r6/3PK3/8/8/8/8 b - - 0 1
side: b
goal: draw
limit: 15
level: 600
title: Hold the Philidor
goaltext: You are Black. Survive 15 moves without losing

Keep your rook on the sixth rank. The moment the pawn arrives there, swing the rook to the first rank and check from behind.
:::

::: story
title: The composer who wrote the endgame book
dateline: Paris · 1777

**Philidor**, whom you met as the author of *Pawns are the soul of chess*, analysed this defence in the 1777 edition of his book. He was the best player of his century, and also one of the most popular opera composers in Paris; his comic opera *Tom Jones* was a great success. Two and a half centuries later, his rook-ending defence is still the first thing every coach teaches about rook endings.
:::

::: key
In the Philidor, keep the rook on the third rank until the pawn arrives there, then check from behind.
:::

# Minor piece endings
summary: Bishop against knight, the wrong rook pawn, and opposite-coloured bishops: three ideas that decide many endgames.

**Bishop against knight.** With pawns on both wings, the long-range bishop is usually better. With pawns on one wing only, or in blocked positions, the knight often holds its own or is stronger. A knight is at its worst against a passed rook pawn, which it finds hard to stop.

**The wrong rook pawn.** King, bishop and rook pawn against a lone king is a **draw** if the bishop does not control the queening square and the defending king reaches the corner. The attacking king cannot drive it out, and the bishop cannot help.

::: view
fen: k7/8/P1K5/4B3/8/8/8/8 w - - 0 1
caption: The **wrong bishop**. White's bishop is dark-squared, but the queening square a8 is light. Black's king sits in the corner and cannot be driven out: if the white king comes too close, it is stalemate. A whole extra bishop and pawn, and it is only a draw.
:::

::: quiz
fen: k7/8/P1K5/4B3/8/8/8/8 w - - 0 1
q: Which change would turn this draw into a win for White?
+ Give White a light-squared bishop instead
- Move the white king to b6
- Advance the pawn to a7
- Give Black the move

With a light-squared bishop, White controls a8 and can drive the black king out of the corner. With the wrong bishop, no king move or pawn move helps: the defender's king never leaves the corner, and stalemate looms.
:::

**Opposite-coloured bishops.** When each side has one bishop and they move on different colours, endings are extremely drawish: the defender blockades the pawns on the squares its bishop controls, and the attacker's bishop can never challenge them. Even two extra pawns are sometimes not enough to win. In the middlegame, though, opposite-coloured bishops favour the **attacker**, because each bishop attacks squares the other cannot defend.

::: key
Bishops beat knights with pawns on both wings. A rook pawn with the wrong-coloured bishop is a draw. Opposite-coloured bishops draw endgames and sharpen middlegames.
:::

# Fortresses
summary: Sometimes the side with less material builds a position that simply cannot be broken. Recognising a fortress saves lost games.

A **fortress** is a defensive setup that the stronger side cannot break, however long it tries, even with a large material advantage. The defender just shuffles pieces back and forth, and the attacker cannot make progress.

Typical fortresses:

- **The wrong rook pawn**, which you have just seen.
- **Opposite-coloured bishops** with the pawns blockaded on the defender's colour.
- **Rook and pawn against queen** with the rook protected by the pawn next to the king, in some positions.
- **Blocked pawn chains** that no piece can get through.

::: think
When you are losing, ask: *is there a position I can reach where my opponent cannot make progress?* Players save dozens of "lost" games a year by steering into a known fortress. When you are winning, ask the reverse question, and avoid trades that let your opponent build one. Engines, which see the material count, are notoriously bad at recognising fortresses; humans often do it better.
:::

::: quiz
q: You are a bishop and a pawn ahead, but your pawn is on the h-file and your bishop is the wrong colour for h8. Your opponent's king is already in the corner. What should you do?
- Push the pawn to promote it
- Trade the bishop for one of your opponent's pawns
+ Recognise the fortress: it is a draw unless you can create another winning chance
- Resign

Against a king in the corner, the wrong bishop with a rook pawn cannot win. The only hope is to keep other material on the board (other pawns, other pieces) so that the fortress never arises.
:::

::: story
title: Hut 8
dateline: Bletchley Park · 1939–1945

When war broke out in 1939, the English team was playing the Olympiad in Buenos Aires. **Hugh Alexander**, **Stuart Milner-Barry** and **Harry Golombek** went home early. All three were soon at Bletchley Park, breaking German codes.

In 1941 Alexander and Milner-Barry signed a letter to Churchill together with Alan Turing and Gordon Welchman, asking for more staff. Milner-Barry took it to Downing Street himself. Churchill's order came back at once: they were to have everything they needed.
:::

::: key
A fortress is a position the stronger side cannot break. Steer towards one when losing; avoid allowing one when winning.
:::

# Bishop and knight mate
optional: yes
summary: The hardest of the basic mates: it can only be forced in a corner of the bishop's colour, and it takes up to 33 moves.

King, bishop and knight can force mate against a lone king, but only in a **corner of the same colour as the bishop**, and it can take up to **33 moves** with best defence. The fifty-move rule leaves little room for wandering. Many strong players have failed to win it in tournament games.

The standard method, sometimes called **Delétang's triangles** after the French problemist who described it, has three stages:

1. Drive the king to the edge, using all three pieces.
2. If it runs to the wrong corner, chase it along the edge to the right one. This is the famous **W manoeuvre** of the knight.
3. Mate in the bishop's corner.

::: view
fen: 7k/8/6KN/4B3/8/8/8/8 b - - 0 1
arrows: e5h8:red
caption: Checkmate in the right corner. h8 is a dark square and White's bishop runs on dark squares, so it can give the final check. The king covers g7 and h7, and the knight covers g8.
:::

::: play
fen: 8/8/8/4k3/8/8/8/2B1KN2 w - - 0 1
side: w
goal: mate
limit: 40
level: 400
title: The hardest basic mate
goaltext: Checkmate with king, bishop and knight

Optional, and difficult. Drive the king to the edge, then towards a dark corner (a1 or h8, the colour of your bishop). Use the knight to cut off escape squares the bishop cannot reach.
:::

::: key
King, bishop and knight mate only in a corner of the bishop's colour, in at most 33 moves. Drive the king to the edge, then along it to the right corner.
:::

# The Saavedra position
summary: The most famous endgame study in history: a pawn that must become a rook, not a queen.

::: story
title: The priest who found a rook
dateline: Glasgow · 1895

In 1895 a Glasgow newspaper published an endgame position from an 1875 game, with analysis showing a draw. A reader, **Fernando Saavedra**, a Spanish priest living in Glasgow, wrote in to say that the analysis was wrong. White did not have to promote to a queen. He could promote to a **rook**, and win.

The position has been called the most famous endgame study ever. Saavedra never composed another, but his single discovery made him immortal.
:::

::: puzzle
fen: 8/8/1KP5/3r4/8/8/8/k7 w - - 0 1
solution: c7 Rd6+ Kb5 Rd5+ Kb4 Rd4+ Kb3 Rd3+ Kc2 Rd4 c8=R Ra4 Kb3
also: Kb6@3 Kc3@4 Kb5@4 Kb3@6 Kc3@6
tb: win
rating: 2000
themes: endgame-study underpromotion rook-endgame
goal: White to move and win
hint: Push the pawn, walk the king down towards the black rook to escape the checks, and think twice before you promote.

**1.c7 Rd6+ 2.Kb5 Rd5+ 3.Kb4 Rd4+ 4.Kb3 Rd3+ 5.Kc2** and the checks are over. But **5...Rd4!** sets a trap: if 6.c8=Q?? Rc4+! 7.Qxc4 is stalemate. So **6.c8=R!!** Now Black has no stalemate, and White threatens Ra8#. After 6...Ra4, **7.Kb3** attacks the rook and still threatens mate on c1. White wins.
:::

::: line
title: Saavedra's study
fen: 8/8/1KP5/3r4/8/8/8/k7 w - - 0 1
moves: 1. c7 Rd6+ 2. Kb5 Rd5+ 3. Kb4 Rd4+ 4. Kb3 Rd3+ 5. Kc2 {The king has escaped the checks.} Rd4 {Black's last trick: if 6.c8=Q, then 6...Rc4+ 7.Qxc4 is stalemate.} 6. c8=R!! {Underpromotion! Now 6...Rc4+ 7.Rxc4 is no stalemate.} Ra4 {Stopping Ra8 mate.} 7. Kb3 {The rook is attacked, and Rc1 mate is threatened. Black loses the rook or is mated.}
:::

::: key
Before promoting, check for stalemate. The Saavedra position shows that a rook can be stronger than a queen when the queen would allow a stalemate trick.
:::

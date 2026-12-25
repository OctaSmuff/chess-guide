# What the tablebases know
summary: With seven pieces or fewer, chess is solved. The answers are perfect, sometimes beautiful, and occasionally absurd.

An **endgame tablebase** is a computer file that holds every possible position with a few pieces, and the exact result of each with best play. It is built backwards. The computer starts from all checkmates, finds every position one move before them, then two moves, and so on until nothing is left.

For all positions with up to seven pieces, kings included, there is nothing left to discover. Tablebases have confirmed most of the old theory. They have also corrected books that had been trusted for a century.

Many positions in this module carry a tablebase verdict, so when the guide says *draw* or *win* here, it is a fact, not an opinion.

::: view
fen: 8/4k3/8/3KP3/8/8/8/8 b - - 0 1
tb: draw
caption: Tablebase verdict: draw, and only by 1...Kd7. Every other move loses.
:::

::: story
title: Five hundred and forty-nine moves
dateline: Moscow · 2012

In 2012 the **Lomonosov tablebases**, calculated on a supercomputer at Moscow State University, covered every position with seven pieces. Among them was one that needs **549 moves** to force mate, with neither side making a single mistake.

Nobody can explain the moves. For hundreds of them nothing seems to happen. Grandmasters who looked at it said that they could not tell a good move from a bad one until quite near the end.
:::

::: story
title: A champion against a table
dateline: United States · 1977

The six-time United States champion **Walter Browne** was sure that a queen beats a rook. Every textbook said so. In 1977 Ken Thompson, the inventor of the computer *Belle* and of Unix, let him prove it against his new tablebase. The computer had the rook, and it defended perfectly.

It did not defend like a human being. It moved the rook far away from the king, which the books called a mistake. After forty-five moves Browne could see that he would not win within the fifty that were allowed. He studied the ending and asked to try again. The textbooks were right that the queen wins. They had not said how hard it is against perfect defence.
:::

::: play
fen: 1k6/1r6/2K5/Q7/8/8/8/8 w - - 0 1
side: w
goal: mate
limit: 50
level: 500
title: Browne's task, from the good end
goaltext: You have the queen. Win the rook or mate within fifty moves. Later in this module you will learn the key position
:::

::: key
Positions with seven pieces or fewer are solved. Learn the few that matter, and trust the verdict even when it looks strange.
:::

# Rook endings: the short side and the long side
summary: When you cannot reach the Philidor defence, put your king on the short side of the pawn and check from the long side.

You know the Lucena position (win) and the Philidor defence (draw). Between them lies the situation you will meet most: the attacking king has got in front of its pawn, and the defender is too late for the third-rank defence.

A pawn divides the board into two parts. For an e-pawn, the side with the f, g and h files is the **short side**, and the side with a, b, c and d the **long side**.

- The defending **king** goes to the **short side**.
- The defending **rook** checks from the **long side**, where it has more distance.

A rook needs three files between itself and the attacking king for its checks to work. On the short side there is not enough room for that.

::: puzzle
fen: 4k3/R7/4K3/4P3/8/8/8/1r6 b - - 0 1
solution: Kf8
alts: Rb6+
rating: 1700
themes: rook-endgame only-move
goal: Black to move and draw
hint: Mate is threatened on a8. Which side of the pawn is the short side?
id: m26-short-side
tb: draw

**1...Kf8!** goes to the short side and draws. **1...Kd8??** loses: the king takes the long side away from its own rook. (1...Rb6+ also holds here.)
:::

::: quiz
q: Against a **c-pawn**, which is the short side?
+ The a- and b-files
- The d- to h-files
- Both are equal
- It depends on the rooks

Two files on one side, five on the other. The king goes towards the a-file and the rook checks from the kingside.
:::

::: view
fen: 5k2/R7/4K3/4P3/8/8/8/1r6 b - - 0 1
arrows: b1b6:green b1e1:blue
tb: draw
caption: The king has arrived on f8. Black holds by checking on b6, by going behind the pawn on e1, or by waiting on the b-file. Moves like 1...Kg8 or 1...Rh1 still lose.
:::

::: story
title: The book without the position
dateline: Salamanca · 1497

The oldest printed chess book that survives was written by a Spanish student, **Luis Ramírez de Lucena**, and published in Salamanca around 1497. It is a strange mixture: one part about love, the other about chess, with openings and one hundred and fifty problems.

The most important winning position in all rook endings is called the *Lucena position* after him. It is not in his book. It first appeared in print in 1634, in a work by the Italian **Alessandro Salvio**. The wrong name has survived for so long that nobody will ever change it now.
:::

::: key
King to the short side, rook to the long side. Keep three files between your rook and the enemy king.
:::

# Rook endings: passive defence and the Vancura
summary: Two drawing methods that look hopeless. One works only against pawns near the edge, the other only against rook's pawns.

**Passive defence on the back rank.** Your rook stays on the first rank and waits. Against a **knight's pawn** or a rook's pawn it draws, because the attacker has no room to go round the other side. Against a bishop's or a centre pawn it loses.

::: view
fen: 1r4k1/R7/6K1/6P1/8/8/8/8 b - - 0 1
arrows: b8c8:green b8d8:green b8f8:green
tb: draw
caption: A knight's pawn. Black moves the rook along the back rank and draws. If the rook leaves the rank without check, White mates.
:::

::: view
fen: 1r4k1/7R/5PK1/8/8/8/8/8 b - - 0 1
arrows: h7g7
tb: loss
caption: A bishop's pawn: one file further from the edge, and passive defence loses. White threatens f7+ and Rh8 mate.
:::

**The Vancura defence.** With a rook's pawn, White often has the rook stuck **in front** of the pawn, on a8. Black attacks the pawn **from the side**, along the sixth rank. The white rook cannot leave without losing the pawn, and when the white king comes to protect it, Black checks from the side.

::: puzzle
fen: R7/6k1/P4r2/1K6/8/8/8/8 b - - 0 1
solution: Rf5+
rating: 1900
themes: rook-endgame only-move
goal: Black to move and draw
hint: White's king has come to protect the pawn and free the rook. You have one good answer.
id: m26-vancura
tb: draw

**1...Rf5+!** is the only move. Black checks from the side until the king leaves the pawn, then returns to the sixth rank: 2.Kb6 Rf6+ 3.Kb7 Rf7+. The black king stays on g7 or h7, where it cannot be hit by a check that wins a tempo.
:::

::: story
title: One idea, one short life
dateline: Prague · 1898–1921

**Josef Vančura** was a Czech clerk and notary who composed endgame studies and died in Prague at twenty-three. The defence that made his name immortal is usually dated to 1924, three years after his death. Chess historians are still looking for the original printing.

Almost every strong player has saved half a point with it at some time, and most of them know nothing about him but his surname.
:::

::: quiz
q: You defend against an a-pawn that has reached a6. White's rook is on a8, in front of the pawn. Where does your rook belong?
+ On the sixth rank, attacking the pawn from the side
- Behind the pawn on a1, always
- On the back rank next to the king
- In front of the pawn

Behind the pawn can also be enough in many positions. But the side attack, with checks ready, is the reliable method when the white king approaches.
:::

::: key
Back-rank passivity holds against knight's and rook's pawns only. Against a rook's pawn with the enemy rook in front of it, attack the pawn from the side.
:::

# Rook endings: practice
summary: Rook endings are the most common endings in chess. Solve these with the rules you know, and check the exceptions.

Savielly Tartakower is credited with the saying that all rook endings are drawn. It is a joke, and a good one. In practice they are won and lost all the time, by the player who is more active.

::: puzzle
lichess: YrWfD
hint: Black's pawn is about to queen. A capture is not enough on its own. What happens after it?

**Rxg7** Kh3 **Kf2!** h1=Q **Rh7+** wins the new queen by a skewer. Kf2 is the only move that keeps the king close enough.
:::

::: puzzle
lichess: YR8LK
hint: White is about to promote. Do you have to stop it, or is your own pawn more important?

**1...a2!** is the only winning move. Black threatens to move the rook with check and then queen the a-pawn. White can promote on c8 with check, as a queen or a bishop, but **Kxc8** takes the new piece and the threat remains.
:::

::: puzzle
lichess: cx5EO
hint: Compare the pawn ending after a trade of rooks.

**1...Rg4+!** is the only move that wins. The rooks come off and the king picks up the h-pawn in time: Rxg4 **Kxg4** h5 **Kxh5**.
:::

::: puzzle
lichess: uXGyf
hint: You have a passed pawn, but Black's rook stands behind it.

**Rd5!** cuts the black rook off from the pawn. If Black trades, **exd5** leaves a pawn that the king on h6 is too far away to catch.
:::

::: puzzle
lichess: qy5xZ
hint: Black's pawns are ready, but the order matters.

**1...Re2+!** Kd1 **f4** and the e-pawn, the f-pawn and the king work together. White's king has been pushed to the wrong side.
:::

::: puzzle
lichess: Nyn1y

**Ra8#**. After twenty moves of rook ending technique, it is easy to forget the simplest question of all.
:::

::: key
In rook endings, activity comes first. Before each trade of rooks, work out the pawn ending that follows.
:::

# Corresponding squares
summary: Some king endings are solved by pairs of squares. When their king is here, yours must be there.

The opposition is a special case of a more general idea. In a locked pawn ending each side has key squares to guard. For every square the attacking king can step to, there is a square where the defending king has to be. These pairs are called **corresponding squares**.

Method:

1. Find the points where the attacker could **break in**.
2. Find where the defender must stand to stop each of them.
3. Work backwards. If the attacker's king can go to A or B in one move, the defender must be able to reach both of the answers.
4. The attacker wins by reaching a square whose partner the defender cannot reach in time.

The most famous example was composed in 1901 by the world champion Emanuel Lasker and the American Gustavus Reichhelm. White wins, and each of White's first seven moves is the only one that does.

::: line
title: The Lasker–Reichhelm position
fen: 8/k7/3p4/p2P1p2/P2P1P2/8/8/K7 w - - 0 1
moves: 1.Kb1! {[[b5:yellow g5:yellow]] White wants to break in at b5 or at g5. Black must be able to guard both.} Kb7 2.Kc1 Kc7 3.Kd1 Kd8 4.Kc2! {Not towards the target. White takes the square whose partner Black cannot reach.} Kc8 5.Kd2 Kd7 6.Kc3 Kc7 7.Kd3 {[[c4:green e3:green]] Now Black has run out of answers. If the black king goes to b6 or b7, White's king marches to the kingside. Otherwise it goes to c4 and b5.} Kb6 8.Ke3 Kc7 9.Kf3 Kd7 10.Kg3 Ke7 11.Kh4 Kf6 12.Kh5 {The king gets round the side, and f5 falls.} 1-0
:::

::: story
title: The artist who gave up art for chess
dateline: Paris · 1923–1933

**Marcel Duchamp** had shocked the art world with a urinal signed *R. Mutt*. In the 1920s he let it be known that he had given up art, and he played chess. He represented France at four Olympiads. On his honeymoon he spent so much time on chess problems that his wife, one night, glued the pieces to the board. The marriage lasted a few months.

In 1932 he published a book with Vitaly Halberstadt about exactly the subject of this lesson, corresponding squares, with the Lasker–Reichhelm position in it. He remarked that the situations it dealt with hardly ever occurred in real games. He also said that while not all artists are chess players, all chess players are artists.
:::

::: quiz
q: In a position full of corresponding squares, what does the attacker try to do?
+ Reach a square when the defender cannot reach its partner
- Always take the direct opposition
- Move the king to the centre as fast as possible
- Avoid any repetition

The direct route is usually answered easily. The win comes from a detour that keeps two threats alive.
:::

::: key
Pair each square of the attacking king with the square the defender needs. Win by losing a move at the right moment.
:::

# Bishops: wrong corner, right colour
summary: A bishop and a rook's pawn may not be enough to win. Two extra pawns may not be enough either.

**The wrong bishop.** With a rook's pawn, your bishop must control the square where the pawn queens. If it does not, and the defending king reaches the corner, it is a draw, no matter what.

::: view
fen: 7k/8/8/6KP/8/8/4B3/8 w - - 0 1
marks: h8:red
tb: draw
caption: The h-pawn queens on h8, a dark square. White's bishop runs on light squares. Black's king steps between h8, g8, h7 and g7, and nobody can drive it out. Draw.
:::

::: view
fen: 7k/8/8/6KP/8/8/3B4/8 w - - 0 1
marks: h8:green
tb: win
caption: The same position with a dark-squared bishop is an easy win.
:::

**Opposite-coloured bishops.** One extra pawn is usually a draw, and often two are as well. The defender sets up a **blockade** on the squares of their own bishop. Two connected passed pawns win only if the attacker keeps them moving without allowing that blockade.

::: pick
fen: 8/2bk4/8/2PP4/2BK4/8/8/8 w - - 0 1
q: White to move wins with almost any sensible move, for example **Bb5+** or **Bb3**. Only two moves throw the win away, and both are pawn moves. On which squares do those pawns land?
answer: c6 d6
mode: any

**1.c6+?** and **1.d6?** are both draws according to the tablebase. As soon as one pawn advances too far, Black's king and bishop settle on the squares in front of the pawns and never leave. First the king and bishop take up good positions, then the pawns move.
:::

::: puzzle
lichess: 1rMvD
hint: The bishop has one diagonal. Can your pawn cross it in time?

**h6** g4 **h7** g3 **h8=Q**. Black's own pawns shut the bishop out: the one on g5 blocks the way to h6, and the one on e5 blocks the long diagonal to h8.
:::

::: puzzle
lichess: K2Z6G
hint: Give the bishop to gain the one tempo that matters.

**Bd4+!** Ke4 **Kxc6** Kxd4 **d7** a2 **d8=Q+**. White queens with check, one move before Black.
:::

::: key
With a rook's pawn, check the colour of the queening square. With opposite-coloured bishops, do not push the pawns until the blockade is impossible.
:::

# Queen against rook, and two knights
summary: Two theoretical endings that look simple and are not. One is a win that is hard to find, the other a draw that becomes a win if the defender has a pawn.

**Queen against rook** is a win. The key is **Philidor's position** from 1777. If Black is to move, it is zugzwang: the rook has to leave the king, and it is lost to a fork.

::: view
fen: 1k6/1r6/2K5/Q7/8/8/8/8 b - - 0 1
tb: loss
caption: Philidor's position with Black to move. Any rook move loses the rook to a series of checks. A king move loses at once.
:::

::: puzzle
fen: 1k6/1r6/2K5/Q7/8/8/8/8 w - - 0 1
solution: Qe5+ Ka7 Qa1+ Kb8 Qa5
also: Qd5 Qd8+ Qg5 Qa4 Kd6 Qe1 Qf5 Qa1 Qd2 Qa3 Qh5 Kc5 Qa2 Kd5 Qa6 Qe3+@2 Qd4+@2 Qe4@2 Qc5+@2 Qd5@2 Qa5+@2 Kc5@2 Qf4@2 Qe1@2 Qg3@2 Qe2@2 Qe8@2 Qf5@2 Qh8@2 Kd6@2 Qh2@2 Qc3@2 Qg5@2 Qh5@2 Qh8+@3 Qe5+@3 Qh1@3 Qd4@3 Qa4@3 Qe1@3 Kd6@3 Qd1@3 Qg1@3 Qa3@3 Qf6@3 Qf1@3 Qa2@3 Kc5@3 Kd5@3 Qa6@3
rating: 2100
themes: queen-endgame zugzwang
goal: White to move: in three moves, reach this same position with Black to move
hint: You want this same position with Black to move. Walk the queen round a triangle, starting on e5.
id: m26-philidor
tb: win

**Qe5+** Ka7 **Qa1+** Kb8 **Qa5!** and the same position is on the board with the other side to move. The queen has lost a move on purpose.
:::

**Two knights** cannot force mate against a bare king. The final step always leaves the defender stalemated one move too early. But if the defender has a **pawn**, they have a spare move, and stalemate disappears.

::: puzzle
fen: 7k/8/5NK1/8/3p2N1/8/8/8 w - - 0 1
solution: Ne5 d3 Nf7#
mate: 2
rating: 1500
themes: knight-endgame mate-in-2
goal: White to move: mate in 2
hint: Without the pawn on d4 this would be stalemate. With it, Black has to move.
id: m26-two-knights
tb: win

**Ne5** takes nothing and threatens Nf7 mate. Without the pawn Black would be stalemated and the game drawn. With the pawn Black has to play **d3**, and **Nf7#**.
:::

::: story
title: The line drawn by a forester
dateline: Russia · 1900s–1942

**Alexey Troitsky** trained at the forestry institute in St Petersburg and worked for years as a forester. He also composed hundreds of endgame studies, and he is often called the father of the modern study. He asked an old question again: when can two knights beat a pawn? He analysed it by hand for years and drew a line across the board. If the pawn is safely blocked behind that line, the knights win.

When computers checked his work decades later, the *Troitsky line* turned out to be essentially right. He did not live to see it. He died of hunger in the siege of Leningrad in 1942, and many of his notes were lost in the war.
:::

::: story
title: The champion who could not mate
dateline: Geneva · 2013

In 2013 **Anna Ushenina** was women's world champion. At the Grand Prix in Geneva she reached bishop and knight against the bare king of **Olga Girya**. It is a win that every manual explains, and one that most professionals have never needed.

The clock ran, the king slipped out of the corner, and after fifty moves without a capture the game was a draw. If it can happen to a world champion, it is worth twenty minutes of your time. The method is in the lesson on bishop and knight in Endgames II.
:::

::: key
Queen against rook: reach Philidor's position with the opponent to move. Two knights need the defender to have a pawn.
:::

# Endgame theory workout
summary: Twelve questions of technique. Decide the result first, then find the move.

::: quiz
fen: 7k/8/8/6KP/8/8/4B3/8 w - - 0 1
q: White is a bishop and a pawn up. What is the result with best play?
+ Draw
- White wins
- Black wins
- It depends on the clock

The bishop does not control h8. Remember this one: it saves hopeless positions every weekend.
:::

::: puzzle
lichess: 0JzQB

**Kg7!** Kd7 **f6** and the f-pawn is one move faster than the b-pawn. The king escorts from the side, not from in front.
:::

::: puzzle
lichess: 8fr4u

**Kxc7** and the b-pawn wins the race.
:::

::: puzzle
lichess: A1Ylr

**Nxc6** Ke4 **Kb1!** traps the knight on a2 in the corner. Two moves later the b-pawn has no opponent left.
:::

::: puzzle
lichess: VpJv5

**1...c4!** The pawn is a decoy: Nxc4 **a2** and the knight cannot get back.
:::

::: puzzle
lichess: AidVz

**a4!** Be7 **Kc7!** Bf6 **a5** and the bishop is overworked between two wings.
:::

::: puzzle
lichess: jxrb2

**1...Qd5+!** Kings and pawns only, and the a-pawn is the outside passed pawn.
:::

::: puzzle
lichess: Nvmuj

**1...Qh7+!** Kg5 **Qxf5+** Kxf5 **b3** and the b-pawn runs home.
:::

::: puzzle
lichess: dkDBO

**1...Qc3+!** Qxc3 **bxc3** and the white king is one step too far from c2.
:::

::: puzzle
lichess: 7SiUV

**1...Re3!** and the threat of ...Re2+ picks up the knight that was holding everything.
:::

::: key
Say the verdict before you move: win, draw or loss. Then find the move that proves it.
:::

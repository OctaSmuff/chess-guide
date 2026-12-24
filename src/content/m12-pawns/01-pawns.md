# The skeleton of the position
summary: Pieces move around; pawns stay. The pawn structure decides where the pieces belong and what each side should plan.

Pawns are the slowest pieces, and the only ones that cannot move backwards. Every pawn move is permanent: it gains space and controls new squares, but gives up the squares it used to guard. That is why the **pawn structure**, the arrangement of the pawns, is the skeleton of the position. It tells you:

- where the **weak squares** are, for both sides;
- which **files** are open for rooks;
- which **minor pieces** will be good or bad;
- on which side of the board each player should **attack**.

Grandmasters often look first at the pawns, and only then at the pieces. Before you choose a plan, describe the pawn structure to yourself in a sentence.

::: view
fen: r1bq1rk1/pp2bppp/2n1pn2/8/3P4/2NB1N2/PP3PPP/R1BQ1RK1 w - - 0 1
marks: d4:yellow d5:blue
caption: One pawn changes everything. White has an **isolated queen's pawn** on d4, with no white pawns on the c- or e-files to support it. It gives White space and outposts on e5 and c5; it also gives Black a perfect blockade square on d5.
:::

**Pawn islands** are groups of pawns separated by files with no pawns of the same colour. Fewer islands is usually better: each island needs its own defence. Capablanca liked to point out that the side with fewer pawn islands often has the better endgame.

::: pick
fen: 4k3/pp3ppp/2p1p3/8/3P4/8/PP3PPP/4K3 w - - 0 1
q: Click White's **isolated** pawn: the one with no friendly pawns on the files beside it.
answer: d4

White has three pawn islands (a-b, d, f-g-h) against Black's two (a-b-c, e-f-g-h). The d4 pawn is isolated: no white pawn on the c- or e-file can ever defend it.
:::

::: key
The pawn structure is the skeleton of the position. Describe it first: weak squares, open files, good and bad bishops, and where each side should attack.
:::

# Isolated, doubled and backward pawns
summary: Three kinds of pawn weakness. Each is a target, and each also has hidden strengths.

**An isolated pawn** has no friendly pawns on the adjacent files. It cannot be defended by a pawn, and the square in front of it is a perfect outpost for the enemy, because no pawn can ever attack it.

**Doubled pawns** are two pawns of the same colour on the same file. They cannot defend each other, and the front one blocks the back one. But the capture that created them usually opened a file for a rook, and they can control useful squares.

**A backward pawn** has fallen behind its neighbours: the pawns beside it have advanced, so nothing can support it from behind, and the square in front of it is controlled by the enemy, so it cannot advance safely.

::: pick
fen: r4rk1/2q1bppp/p2p1n2/1p2p3/4P3/5N2/PPPQBPPP/R4RK1 w - - 0 1
q: Click Black's **backward** pawn.
answer: d6

The d6 pawn cannot advance to d5, which White controls with the e4 pawn, and no black pawn can ever support it from behind: the c-pawn is gone and the e-pawn is ahead on e5. It sits on a half-open d-file where White's rooks can attack it.
:::

::: pick
fen: 4k3/pp3ppp/8/8/8/2P5/P1P2PPP/4K3 w - - 0 1
q: Click both of White's **doubled** pawns, then press Check.
answer: c2 c3
mode: all

The pawns on c2 and c3 stand on the same file. White also has an isolated pawn on a2 and three islands in total. A typical result of a capture like bxc3.
:::

::: quote
by: Siegbert Tarrasch

He who fears an isolated queen's pawn should give up chess.
:::

::: key
Isolated pawns can't be defended by pawns; doubled pawns can't defend each other; backward pawns can't advance safely. Each weakness also creates a hole: an outpost square for the enemy.
:::

# The isolated queen's pawn
summary: One of the most common structures in chess, with clear plans for both sides. The IQP is a strength in the middlegame and a weakness in the endgame.

The **isolated queen's pawn** (IQP) on d4 (or d5 for Black) arises from many openings: the Queen's Gambit, the Caro-Kann Panov, the French Tarrasch, the Nimzo-Indian, the Sicilian Alapin. Its plans are among the clearest in chess.

**The side with the IQP** should play actively, in the middlegame, while there are many pieces on the board:

- use the outposts on **e5** and **c5** for knights;
- aim the queen and bishop at the enemy king (Bd3 or Bb1 with Qd3 or Qc2);
- prepare the **d5 break**, opening lines when the pieces are ready;
- avoid piece exchanges.

**The side playing against it** should:

- **blockade** the pawn with a piece on the square in front of it, ideally a knight on d5;
- **exchange pieces**, especially attacking ones, to reach an endgame where the pawn is simply weak;
- attack it with rooks on the d-file.

::: pick
fen: r1bq1rk1/pp2bppp/2n1pn2/8/3P4/2NB1N2/PP3PPP/R1BQ1RK1 b - - 0 1
q: You are Black. Click the square where you want a blockading piece.
answer: d5

A knight on d5 cannot be driven away by any pawn, stops the pawn in its tracks, and is itself a strong piece. Nimzowitsch called this kind of square a blockade square.
:::

::: think
When you have the IQP, count the pieces. With many pieces on the board your activity compensates for the weakness. After two or three exchanges, the balance tips: the pawn becomes a target and the d5 square a permanent home for the enemy. So the side with the IQP avoids trades, and the defender seeks them.
:::

::: key
With an IQP, play actively: outposts on e5 and c5, kingside attack, the d5 break, no trades. Against it, blockade on d5 and exchange pieces until the pawn is a lonely target.
:::

# Passed pawns
summary: A pawn with no enemy pawns in front of it or on the neighbouring files is passed. It is the strongest pawn on the board, and in the endgame it often decides the game.

A **passed pawn** has no enemy pawn in front of it on its own file or on the files next to it. Only pieces can stop it. The closer it gets to promotion, the more of the enemy army it ties down.

- A **protected passed pawn** is defended by another pawn. It cannot be won by a king, and it ties the enemy down for good.
- An **outside passed pawn** is far from the other pawns. It lures the enemy king away, so your own king can feast on the other side.
- **Connected passed pawns** on neighbouring files support each other and are often stronger than a rook.

::: quote
by: Aron Nimzowitsch, *My System*

The passed pawn is a criminal, who should be kept under lock and key. Mild measures, such as police surveillance, are not sufficient.
:::

Nimzowitsch's point: a passed pawn must be **blockaded**, physically stopped by a piece on the square in front of it. The best blockader is usually a **knight**, which does not lose activity by standing in front of a pawn.

Passed pawns can also be **created by force**. When pawns face each other, a sacrifice can sometimes break through.

::: puzzle
fen: 7k/ppp5/8/PPP5/8/8/8/7K w - - 0 1
solution: b6 axb6 c6 bxc6 a6
rating: 1400
themes: breakthrough passed-pawn endgame
goal: White to move and win
hint: The kings are far away. Sacrifice to break through.

The classic **breakthrough**: **b6!** If 1...axb6 2.c6! bxc6 3.a6 and the a-pawn queens. If 1...cxb6 2.a6! bxa6 3.c6. Three pawns against three, and one of White's always gets through, because the black king is too far away to help.
:::

::: quote
by: chess proverb

Passed pawns must be pushed.
:::

::: story
title: Rook to f2
dateline: Singapore · 2024

After thirteen games the 2024 world championship between **Ding Liren** and **Gukesh Dommaraju** was level, and the fourteenth was heading for a draw. Then, on move 55, Ding offered a trade of rooks.

He had overlooked that the bishops would come off as well, and that the pawn ending was lost. Gukesh saw it, and a few moves later Ding resigned. Gukesh was eighteen, the youngest undisputed champion in history.
:::

::: key
A passed pawn has no enemy pawns ahead of it or beside it. Push it, support it and use it to tie down the enemy. Against a passed pawn, blockade it, ideally with a knight.
:::

# Pawn chains
summary: Diagonal chains of pawns lock the centre and point to where each side should attack. The rule: attack the base.

A **pawn chain** is a diagonal line of pawns, each defending the one in front: for example White's d4 and e5 against Black's e6 and d5 in the French Defence. When chains lock, the centre is closed and the play moves to the wings.

Nimzowitsch formulated the key rule: **attack the chain at its base**, the rearmost pawn, which is the only one not defended by a pawn. In the French Advance, Black's base target is White's d4 pawn (attacked with ...c5), and White's is Black's e6 pawn (attacked with f4-f5).

::: view
fen: r1bqkbnr/pp3ppp/2n1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R w KQkq - 0 5
arrows: c5d4:red f2f4:blue f4f5:blue
caption: The French Advance structure. Black hits the base of White's chain with ...c5 (red); White can hit Black's base with f4-f5 (blue). Each side's pawns also point to its natural attacking wing: White's chain points to the kingside, Black's to the queenside.
:::

::: quiz
fen: r1bqkbnr/pp3ppp/2n1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R w KQkq - 0 5
q: Black's whole strategy here (...c5, ...Nc6, ...Qb6) piles up on one white pawn. Which one, and why?
- e5, because it is the most advanced
+ d4, the base of the d4-e5 chain
- c3, because it is undefended
- f2, because it shields the king

The chain d4-e5 points into Black's position; e5 is defended by d4, so attacking e5 is pointless. Attack d4, the base, and the whole chain becomes unstable: if d4 falls or is exchanged, e5 is left hanging.

:::

::: key
Attack a pawn chain at its base. When the centre is locked by chains, attack on the wing your pawns point towards.
:::

# Hanging pawns, majorities and the minority attack
summary: Three more structures every strong player knows: a pair of pawns that must stay mobile, a majority that makes a passed pawn, and a minority that attacks.

**Hanging pawns** are two connected pawns on half-open files with no pawns beside them, typically c5 and d5 for Black. Side by side they control a lot of central squares and can advance; but if one is forced to advance, it leaves the other behind as a backward or isolated pawn. The side with hanging pawns wants dynamic play; the opponent wants to make them advance or to pile up on them.

A **pawn majority** is a group of pawns on one wing that outnumbers the enemy pawns there, like three against two on the queenside. A healthy majority can create a passed pawn, which is why majorities matter most in the endgame.

The **minority attack** turns that idea around. In the **Carlsbad structure** (from the Queen's Gambit Declined Exchange Variation), White advances the queenside pawns, b4-b5, *against* Black's larger queenside group, a minority against a majority, to create a weakness.

::: view
fen: r1bq1rk1/pp1nbppp/2p2n2/3p4/1P1P4/2NBPN2/P1Q2PPP/R3K2R w KQ - 0 10
arrows: b4b5 b5c6:red
caption: The minority attack in the Carlsbad structure. White's b-pawn advances to b5 and trades on c6. Whichever way Black recaptures, a weakness appears: a backward pawn on c6 on the half-open c-file, or an isolated pawn on d5.
:::

::: quiz
q: What is the goal of White's minority attack in the Carlsbad structure?
- To create a passed pawn on the queenside
- To checkmate Black's king on the queenside
+ To create a weak, fixed pawn in Black's queenside structure
- To win the bishop pair

The minority attack does not aim for a passed pawn: White has fewer pawns there. It aims to leave Black with a weak pawn (usually on c6 or d5) that White's pieces can attack for the rest of the game.
:::

::: key
Hanging pawns must stay mobile; a healthy majority makes a passed pawn; a minority attack creates a weakness in the enemy majority. Know the structure, and you know the plan.
:::

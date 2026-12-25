# What the pieces are worth
summary: A rough exchange rate for the pieces tells you whether a trade is good. It is the first tool of every chess decision.

Pieces are not equally strong, and players use a simple point scale to compare them:

- **Pawn = 1**
- **Knight = 3**
- **Bishop = 3**
- **Rook = 5**
- **Queen = 9**
- **King**: priceless, since losing it loses the game. As a fighting piece in the endgame it is worth about 3 or 4.

These numbers let you judge trades. Giving a knight (3) for a rook (5) gains 2 points: players call winning a rook for a minor piece **winning the exchange**. Giving a bishop for three pawns is roughly even. Giving a queen for a rook is a loss of 4, unless it leads to checkmate.

::: view
fen: 8/8/8/8/8/8/8/8 w - - 0 1
lenient: true
caption: A useful equivalence to remember: two rooks (10) are worth a little more than a queen (9), and three minor pieces (9) are about equal to a queen.
:::

::: quiz
q: White can capture a black rook with a knight, but the knight will then be captured. Is it a good trade for White?
+ Yes: White gives 3 and gets 5
- No: knights are worth more than rooks
- It is exactly even
- Only if the knight was attacked anyway

Knight for rook is winning the exchange, a gain of about two points. In most positions that is enough to win the game in the long run.
:::

::: quiz
q: Which trade is closest to even?
- A queen for a rook
- A rook for a pawn
+ A bishop for a knight
- A knight for a pawn

Bishop and knight are both worth about 3, so swapping one for the other is roughly even. Which of the two is better depends on the position, a big subject in the Expert level.
:::

The point values are a guide, not a law. A pawn about to promote can be worth more than a rook. A knight stuck in a corner may be worth less than a pawn. And no amount of material matters if your king is checkmated. Still, in the great majority of positions, **the side with more material wins**, which is why the next lessons are all about not giving it away.

::: fact
In a 1999 study of hundreds of thousands of master games, the American grandmaster **Larry Kaufman** estimated the values more precisely: pawn 1, knight and bishop about 3¼ each, rook 5, queen about 9¾, plus a bonus of about half a pawn for owning **both** bishops. The traditional 1-3-3-5-9 scale is a simplified version of the same picture.
:::

::: key
Pawn 1, knight 3, bishop 3, rook 5, queen 9. Use the scale to judge every trade, and remember that checkmate outranks everything.
:::

# Safe, attacked and hanging pieces
summary: Most games between beginners are decided by pieces left where they can be taken for free. Learn to see them, yours and your opponent's.

A piece is **attacked** if an enemy piece could capture it. It is **defended** if one of your own pieces could recapture. A piece that is attacked and **not defended** is **hanging**, or *en prise*: it can be taken for nothing.

Before every move, ask two questions:

1. **What did my opponent's last move attack?** Is any of my pieces now hanging?
2. **Can I take anything for free?** Is any enemy piece hanging?

::: puzzle
fen: rnb1kbnr/pppp1ppp/8/4p3/4P2q/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3
solution: Nxh4
rating: 400
themes: hanging-piece
goal: White to move and win material

Black's queen has wandered onto h4, where the knight on f3 attacks it and nothing defends it. Free queen.
:::

::: puzzle
fen: rnbqkbnr/ppp1pppp/3p4/8/4P1Q1/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2
solution: Bxg4
rating: 400
themes: hanging-piece
goal: Black to move and win material

After 1.e4 d6, White's queen jumped to g4, straight into the line of the c8 bishop, which the move ...d6 has opened. Always look along the open lines of your own pieces: diagonals and files are easy to miss.
:::

When a piece is attacked **and** defended, count. If the attacker has more pieces aimed at the target than the defender has guarding it, the target falls, as long as the pieces capturing are not worth more than what they win. Cheap attackers first: it is no use capturing a defended pawn with your queen.

::: view
fen: 4k3/8/2n5/4p3/8/5N2/8/4K3 w - - 0 1
arrows: f3e5 c6e5:red
caption: The e5 pawn is attacked once, by the knight on f3, and defended once, by the knight on c6. One attacker against one defender: the pawn is not hanging.
:::

::: quiz
fen: 4k3/8/2n5/4p3/8/5N2/8/4K3 w - - 0 1
q: White plays Nxe5 and Black recaptures Nxe5. How did White do?
- White won a pawn
+ White lost two points: a knight for a pawn
- It was an even trade
- White won the exchange

White captured a pawn (1) and lost the knight (3) to the recapture. The count was one attacker against one defender, and the attacker was worth more than the pawn. Capturing a defended piece only pays if what you take is worth at least as much as what you lose, or if you have more attackers than they have defenders.
:::

::: puzzle
fen: r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq - 3 3
solution: Nf6
alts: Qf6 Qe7 Nh6 f5
also: f6 d5
rating: 600
themes: defence
goal: Black to move: stop the threat
hint: What does White's queen threaten together with the bishop on c4?

White threatens **Qxf7#**: queen and bishop both hit f7, which only the king defends. **Nf6** blocks the queen's path along the f-file and develops a piece. Qf6, Qe7, Nh6 and even f5 also stop the mate, but Nf6 is the most natural.
:::

::: warn
The most common way to lose material is not missing your opponent's threat; it is **making a move that unprotects something**. When a piece moves, everything it used to defend is defended one time less. Before you move, check what your piece is currently guarding.
:::

::: key
A hanging piece is attacked and undefended. Before every move, ask what your opponent's last move attacks, and whether anything of theirs is free.
:::

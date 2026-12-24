# Check, and the three ways out
summary: When the king is attacked it is in check, and the threat must be answered at once. There are exactly three ways to do it.

When a piece attacks the enemy king, the king is in **check**. Players often say "check" aloud in casual games, but it is not required. What is required is that **the side in check must get out of it immediately**, on their very next move. Any move that leaves your king in check is illegal, and so is any move that puts your own king into check.

There are exactly three ways out of check. Remember them as **move, block, capture**:

1. **Move** the king to a square that is not attacked.
2. **Block** the check by putting a piece between the king and the attacker. This only works against a rook, bishop or queen checking from a distance. A knight's check, or a check from an adjacent piece, cannot be blocked.
3. **Capture** the checking piece, with any piece, including the king, as long as the king does not end up in check.

::: view
fen: 4k3/8/2n5/1b6/8/8/4R3/6K1 b - - 0 1
arrows: e2e8:red e8f7 c6e7:blue b5e2:green
caption: The white rook on e2 checks the black king along the e-file. Black can **move** the king (to d7, d8, f7 or f8), **block** with the knight on e7 or e5, or **capture** the rook with the bishop.
:::

::: pick
fen: 4k3/8/2n5/1b6/8/8/4R3/6K1 b - - 0 1
q: Click every square the black king could move to, to escape the check. Then press Check.
answer: d7 d8 f7 f8
mode: all

The king cannot go to e7: it is still on the e-file, in the rook's line of fire.
:::

::: quiz
fen: 4k3/8/2n5/1b6/8/8/4R3/6K1 b - - 0 1
q: Black to move. Which of these moves is **illegal**?
- Bxe2
- Ne5
- Kf7
+ Nb4

Nb4 does nothing about the check, so it is illegal. Bxe2 captures the checking piece, Ne5 blocks the line, and Kf7 moves the king out of it.
:::

::: tip
When you are in check, list all three options before you choose. Beginners tend to move the king out of habit, when blocking or capturing would be stronger, and the king walks into a worse spot.
:::

::: key
Check means the king is attacked, and it must be answered at once by moving the king, blocking the line, or capturing the checking piece.
:::

# Checkmate
summary: Checkmate is check with no way out. It ends the game immediately, whatever the material count.

If a king is in check and **none** of the three ways out works, the king is **checkmated** and the game is over. The player who delivered checkmate wins. The king is never actually captured: checkmate is the moment the capture becomes unstoppable.

::: view
fen: 3R2k1/5ppp/8/8/8/8/8/6K1 b - - 0 1
arrows: d8g8:red
marks: f8:red h8:red
caption: The classic **back-rank mate**. The rook checks along the 8th rank. Black cannot move the king (its own pawns block the escape squares and the rook covers f8 and h8), cannot block, and cannot capture the rook.
:::

To check that a position is mate, run the same three questions: can the king move? can the check be blocked? can the attacker be captured? Only if all three answers are *no* is it checkmate.

Now find some checkmates yourself. Each puzzle below is a **mate in one**: one move ends the game. If there is more than one mating move, any of them counts.

::: puzzle
fen: 6k1/5ppp/8/8/8/8/8/3R2K1 w - - 0 1
solution: Rd8#
mate: 1
rating: 450
themes: mate-in-1 back-rank
goal: White to move: mate in 1

The black king is walled in by its own pawns. One rook check along the back rank is enough.
:::

::: puzzle
fen: k7/7R/8/8/8/8/8/6RK w - - 0 1
solution: Rg8#
mate: 1
rating: 450
themes: mate-in-1
goal: White to move: mate in 1
hint: One rook already guards the 7th rank. The other can guard the 8th.

The rook on h7 cuts off the 7th rank, so the king has nowhere to go when the other rook checks on the 8th. Two rooks working on neighbouring ranks like this form a *ladder*, a pattern you will use in the next module.
:::

::: puzzle
fen: 7k/8/6K1/8/8/8/Q7/8 w - - 0 1
solution: Qa8#
mate: 1
rating: 500
themes: mate-in-1
goal: White to move: mate in 1
hint: The white king already takes away g7 and h7.

Qa8 checks along the back rank, so g8 is no escape, and the white king covers g7 and h7. The queen does the checking from far away, where the black king cannot touch it.
:::

::: puzzle
fen: 6k1/8/8/8/8/1q6/5PPP/6K1 b - - 0 1
solution: Qb1#
mate: 1
rating: 550
themes: mate-in-1 back-rank
goal: Black to move: mate in 1

White's own pawns trap the king on the back rank. Qb1 (or Qd1) checks along the first rank and the king has no square to run to.
:::

::: puzzle
fen: r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4
solution: Qxf7#
mate: 1
rating: 600
themes: mate-in-1 f7
goal: White to move: mate in 1
hint: Which black pawn is defended only by the king?

This is **Scholar's Mate**, the most common trap among beginners. The f7 pawn is defended only by the king, and the queen captures it with the bishop's support. You will learn how to stop it in the module on opening principles.
:::

::: quiz
fen: 7k/6Q1/8/8/8/8/8/K7 b - - 0 1
q: Black to move. The white queen gives check. Is it checkmate?
- Yes, the king has no squares
+ No: the king can capture the queen
- No: it is stalemate
- Yes, because the queen is next to the king

The queen on g7 is not protected, so Kxg7 is legal. A piece giving check right next to the king must be defended, or the king simply takes it.
:::

::: key
Checkmate is check with no escape: the king cannot move, the check cannot be blocked, and the checking piece cannot be captured. It ends the game at once.
:::

# Stalemate
summary: If the side to move has no legal move and is not in check, the game is a draw. Stalemate rescues more lost positions than any other rule.

**Stalemate** happens when the player to move has **no legal move** but is **not** in check. The game ends immediately as a **draw**, however much material the other side has.

::: view
fen: 7k/5Q2/6K1/8/8/8/8/8 b - - 0 1
marks: g8:red g7:red h7:red
caption: Black to move. The king is not in check, but every square around it is covered: g8 and h7 by the queen, g7 by queen and king. Black has no legal move, so the game is drawn, despite White's extra queen.
:::

Stalemate is the defender's last hope. When you are winning, especially with a queen against a lone king, always ask before each move: *after this, will my opponent have any legal move?*

::: puzzle
fen: 7k/8/4Q1K1/8/8/8/8/8 w - - 0 1
solution: Qe8#
mate: 1
rating: 550
themes: mate-in-1 stalemate
goal: White to move: mate in 1
hint: Some queen moves take away every square without giving check. That is stalemate. Give check.

Qe8 and Qc8 both mate. But **Qf7??** would be stalemate: the king on h8 would have no moves and no check. One square makes the difference between a win and a draw.
:::

::: quiz
fen: 8/8/8/8/8/6k1/7p/7K w - - 0 1
q: White to move. What is the result?
- White is checkmated
+ Stalemate, a draw
- White can take the pawn
- White moves the king to g2

The white king is not in check, but g1 is attacked by the pawn, g2 by the black king, and the pawn on h2 is protected by the king. No legal move: stalemate. This exact pattern saves many king-and-pawn endings.
:::

::: story
title: The Swindle of the Century
dateline: New York · U.S. Championship, 1963–64

Larry Evans, a former U.S. champion, was hopelessly lost against the great Samuel Reshevsky. But Evans noticed something: his king was boxed in by his own pawns and had no moves of its own. If his queen and rook disappeared, he would have no legal move at all.

So he threw them away. He offered his queen with check, and when Reshevsky took it, he offered his rook, giving check after check until White had no choice but to capture it. The moment the rook was gone, Black had no legal move and was not in check: stalemate. Chess writers have called it the *Swindle of the Century* ever since.
:::

::: fact
Stalemate has not always been a draw. Over the centuries, different countries counted it as a win for one side or the other, or as a lesser kind of win. The modern rule that it is simply a draw only became universal in the nineteenth century.
:::

::: key
Stalemate is no legal move while not in check, and it is a draw. When you are winning, always make sure your opponent still has a move.
:::

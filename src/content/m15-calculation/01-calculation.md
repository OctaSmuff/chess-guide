# Candidate moves and the tree
summary: Strong players do not calculate everything. They choose a few candidate moves, then examine each one carefully, once.

In 1971 the Soviet grandmaster **Alexander Kotov** published *Think Like a Grandmaster*, the first book to describe how strong players actually calculate. His method:

1. **List the candidate moves first**: the two to four moves worth considering in the position. Do it before calculating any of them deeply.
2. **Examine each candidate once**, as a branch of a tree: your move, the opponent's best replies, your answers. Do not jump back and forth between branches.
3. **Evaluate the position at the end of each branch**, then compare.
4. **Choose**, and play the move.

::: think
The biggest waste of thinking time is going round in circles: calculating move A, then B, then A again because you have forgotten what you concluded. Kotov's tree forces discipline: list, calculate each branch to a clear evaluation, then decide.
:::

::: story
title: The Kotov syndrome
dateline: Moscow · 1971

Kotov also described a famous failure of calculation that every tournament player recognises. You spend a long time calculating a complicated line, find it does not work, then calculate another and find that it does not work either. Now short of time and frustrated, you play a third move that you have not calculated at all, and it loses at once.

Chess players still call this the *Kotov syndrome*. The cure is to stop, list the candidates again calmly, and if all else fails, choose the safest one, not a random one.
:::

::: quiz
q: You are calculating a sharp position and have found that your first two candidate moves fail. Time is short. What is the best approach?
+ Choose the safest remaining candidate and check it for blunders
- Play an uncalculated aggressive move to surprise your opponent
- Calculate the first two lines again from the beginning
- Offer a draw and hope

This is exactly the moment the Kotov syndrome strikes. Under time pressure, a quickly checked safe move is better than a gamble you have not looked at.
:::

::: story
title: The memory man of Brooklyn
dateline: United States · around 1900

**Harry Nelson Pillsbury** travelled America giving shows in which he played chess, draughts and whist at the same time without seeing the boards. He would also have a long list of words read to him, among them *Antiphlogistine*, *plasmon* and *Piet Potgelter's Rost*, and then repeat it forwards and backwards.

The next day he could still recite it. Memory helped him, but he was one of the best players in the world for another reason. He saw what the positions meant.
:::

::: key
List the candidates first, calculate each branch once to a clear evaluation, then decide. Beware the Kotov syndrome: never play an uncalculated move out of frustration.
:::

# Forcing moves first
summary: Checks, captures and threats limit your opponent's replies, so they can be calculated far deeper than quiet moves. Look at them first, every time.

A **forcing move** leaves the opponent few choices: a check must be answered, a capture usually must be recaptured, a threat must be met. That is why forcing lines can be calculated deeply with confidence, while quiet moves branch out too fast to follow. Every combination you have studied is built mostly of forcing moves.

The discipline is simple: **in every position, look at all checks, all captures and all threats first**, for both sides, even the ones that look absurd. Sacrifices that "look impossible" are found exactly this way.

::: puzzle
fen: rq3rk1/pp3ppp/8/3N4/8/3QR3/5PP1/6K1 w - - 0 1
solution: Ne7+ Kh8 Qxh7+ Kxh7 Rh3#
mate: 3
rating: 1500
themes: forcing-moves queen-sacrifice anastasia-mate mate-in-3
goal: White to move: mate in 3
hint: Checks only. The first one is a knight check.

**Ne7+** Kh8 **Qxh7+!!** Kxh7 **Rh3#**: Anastasia's mate, reached through three checks. Every move was forcing, which is why it can be calculated to the end.
:::

::: puzzle
fen: r3rnk1/pb3pp1/3pp2p/1q4BQ/1P1P4/4N1R1/P4PPP/4R1K1 w - - 4 25
solution: Bf6 Qxh5 Rxg7+ Kh8 Rxf7+ Kg8 Rg7+ Kh8 Rxb7+ Kg8 Rg7+ Kh8 Rg5+ Kh7 Rxh5
rating: 2100
themes: windmill discovered-check queen-sacrifice famous-game
goal: White to move and win
hint: Your queen is attacked. Ignore it, and threaten mate instead.

Torre against Lasker, Moscow 1925: **25.Bf6!!** threatens Qxh6 and mate; after **Qxh5**, the windmill turns: **Rxg7+, Rxf7+** (discovered check), **Rg7+, Rxb7+** (discovered check), **Rg7+, Rg5+** (discovered attack on the queen), and **Rxh5**. White ends two pawns up.
:::

::: key
Look at checks, captures and threats first, for both sides, in every position. Forcing lines can be calculated to the end; quiet lines cannot.
:::

# Visualisation
summary: Calculation means seeing positions that are not on the board. It is a trainable skill.

When you calculate three moves ahead, the position you are evaluating exists only in your head. **Visualisation**, the ability to hold that position accurately, is what limits most players' calculation. Pieces get "left behind" on squares they have moved from; a square that a moved piece no longer guards is forgotten.

Train it the way strong players do: **read a line, then answer questions about the final position without moving the pieces.** Try these with the board covered, or just by reading.

::: quiz
fen: rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1
q: From the starting position: **1.e4 e5 2.Qh5 Ke7?? 3.Qxe5**. Picture the final position. What is the result?
+ Checkmate
- Check, but the king escapes to e8
- Check, but Black can capture the queen
- Stalemate

The queen on e5 checks along the e-file and covers d6, f6 and e6. The king cannot go back to e8 (still on the e-file), d7 and f7 hold its own pawns, d8 and f8 its own pieces, and nothing can take the queen. Mate in three moves.
:::

::: quiz
fen: rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1
q: From the start: **1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Bxc6 dxc6 5.Nxe5**. White has won a pawn. Can Black win it back?
+ Yes, with 5...Qd4, attacking the knight and the e4 pawn
- No, White simply stays a pawn up
- Yes, with 5...Bd6, attacking the knight
- Yes, with 5...Qg5, forking g2 and e5

5...Qd4! attacks the knight on e5 and the pawn on e4 at once. After 6.Nf3 Qxe4+ Black regains the pawn with a good game. This is why 5.Nxe5 is not a real threat in the Exchange Ruy Lopez, and why White usually castles first.
:::

::: quiz
q: Without looking at a board: what is the smallest number of moves a knight needs to go from a1 to h8?
- 4
- 5
+ 6
- 7

Each knight move changes the file and rank by three squares in total, at most. Getting from a1 to h8 means covering 7 files and 7 ranks, 14 in total, so at least 5 moves. But a1 and h8 are the same colour, and a knight changes colour on every move, so it needs an even number of moves: at least 6. And 6 is enough.
:::

::: tip
Two daily habits that build visualisation: (1) replay master games from a book without setting up a board, and check yourself every ten moves; (2) solve puzzles without moving the pieces, then play your whole solution out at once and see if it works.
:::

::: story
title: Forty-eight boards and an exercise bike
dateline: Las Vegas · 3 December 2016

**Timur Gareyev** put on a blindfold, sat down on an exercise bike and started forty-eight games at the same time. He saw no board for about nineteen hours. When it was over he had won thirty-five, drawn seven and lost six. He is thought to have cycled about eighty kilometres as well.

Guinness recognised it as a world record. Such exhibitions were banned in the Soviet Union in 1930, because they were thought to be bad for the health.
:::

::: key
Visualisation is the ability to hold a future position accurately in your head. Train it by solving puzzles and following games without moving the pieces.
:::

# Quiet moves and the end of the line
summary: The hardest moves to find are the quiet ones inside a combination. And every line must end with an evaluation, not just a stop.

Most combinations are made of checks and captures, but the deepest ones contain a **quiet move**: a move that gives no check and takes nothing, but creates a threat the opponent cannot meet. Because we instinctively look at forcing moves first, quiet moves are easy to miss, in our own calculation and in our opponent's.

::: puzzle
fen: r1q2rk1/pp3p1p/5Bp1/8/8/8/PPPQ1PPP/R5K1 w - - 0 1
solution: Qh6 Re8 Qg7#
mate: 2
rating: 1100
themes: quiet-move dark-squares mate-in-2
goal: White to move: mate in 2
id: m15-quiet-qh6

**Qh6!** is not a check, but it threatens Qg7# and nothing can stop it. You met it in the strategy module; here it is again because it is the purest example of a quiet move.
:::

When you stop calculating a line, you must **evaluate** the final position, honestly: count the material, check the king safety, look for the opponent's tactics. A line that "wins a pawn" but leaves your king open, or your queen trapped, is not a winning line. Strong players spend as much effort on the evaluation at the end of the line as on the moves that lead there.

::: quiz
q: You calculate a sequence that wins a knight for a pawn, but at the end your opponent has a check on your back rank followed by a fork. What should you do?
+ Continue the calculation one step further: check the opponent's forcing replies at the end of your line
- Play it: you are winning a knight
- Never play combinations
- Play it only if you have more time than your opponent

The end of a line is not the end of the game. Always look at the opponent's checks, captures and threats in the final position before concluding that a line works.
:::

::: key
Look for quiet moves inside combinations, and finish every line with an honest evaluation that includes the opponent's forcing replies.
:::

# The blunder check
summary: The last step before every move: what does my move allow? It saves more games than any opening theory.

Even world champions blunder. The **blunder check** is the last step of thinking before you play: imagine your move is on the board, then look at the opponent's checks, captures and threats. It takes a few seconds, and it catches most disasters.

::: story
title: A mate in one at the top
dateline: Bonn · 2006

In 2006 the reigning world champion **Vladimir Kramnik** played a six-game match against the computer program **Deep Fritz**. In the second game, in a position he was defending well, Kramnik made a natural-looking queen move and missed that it allowed the computer to mate in one move. He stood up, stared at the board, and resigned. The moment was described as one of the biggest blunders in championship-level history.

It was not the first. In 1892, in the final game of his world championship match against **Wilhelm Steinitz**, **Mikhail Chigorin** stood better and overlooked a simple mate in two. If the strongest players in the world can miss such things, so can we: hence the blunder check.
:::

::: think
**The blunder check, step by step.** (1) Put your intended move on the board in your mind. (2) What does it stop guarding? (3) What are all your opponent's checks, captures and threats now? (4) If any of them hurts, choose again.
:::

::: quote
by: Savielly Tartakower

The winner of the game is the player who makes the next-to-last mistake.
:::

::: key
Before every move, imagine it played and check your opponent's checks, captures and threats. Even world champions lose games by skipping this step.
:::

# Calculation practice
summary: Mixed positions requiring calculation two to four moves deep. Use the full method: candidates, forcing moves first, evaluation, blunder check.

These positions need real calculation. Before moving, write down (or say aloud) your candidate moves and the main line of each.

::: puzzle
fen: rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 9
solution: Qd8+ Kxd8 Bg5+ Kc7 Bd8#
mate: 3
rating: 1500
themes: double-check queen-sacrifice mate-in-3
goal: White to move: mate in 3
id: m15-practice-reti
:::

::: puzzle
fen: 4r2k/ppp3pp/8/q5N1/8/1Q6/PPP2PPP/6K1 w - - 0 1
solution: Nf7+ Kg8 Nh6+ Kh8 Qg8+ Rxg8 Nf7#
mate: 4
rating: 1600
themes: smothered-mate mate-in-4
goal: White to move: mate in 4
id: m15-practice-legacy
:::

::: puzzle
fen: 5rk1/pp3ppp/8/q2N4/8/3QR3/5PP1/6K1 w - - 0 1
solution: Ne7+ Kh8 Qxh7+ Kxh7 Rh3+ Qh5 Rxh5#
mate: 4
rating: 1700
themes: calculation anastasia-mate mate-in-4
goal: White to move: mate in 4
prompt: The same attack as before, but now Black's queen on a5 can run along the 5th rank to h5 and block the h-file. Does the attack still work? Calculate to the end before you move.
id: m15-practice-check

It still works, one move longer: after **Rh3+**, the queen blocks on h5 and **Rxh5#** is mate anyway. Calculating to the end, rather than stopping at "the queen can block", is what found it.
:::

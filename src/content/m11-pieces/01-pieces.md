# Activity: the hidden currency
summary: Piece values assume every piece has work to do. A passive rook can be worth less than an active knight. Learn to count activity, not just material.

The point values of the pieces are averages. In a real position, a piece's worth depends on what it does: how many squares it controls, whether it attacks anything, whether it can reach the important part of the board. Strong players constantly ask: **which of my pieces is doing nothing?**

::: view
fen: 2r3k1/pp3ppp/2n1p3/3pP3/3P4/P4N2/1P3PPP/R4BK1 w - - 0 1
heat: true
caption: Material is equal, but compare the rooks. Black's rook already owns the open c-file. White's rook on a1 and bishop on f1 are still asleep. Switch the control map off and on to see how much more of the board Black's pieces touch.
:::

A practical rule used by many coaches: **find your worst piece and improve it.** When no tactic is available and you do not know what to do, look for the piece that is doing the least, and bring it to a square where it does more. This simple habit is behind a huge number of grandmaster moves.

::: quiz
fen: 2r3k1/pp3ppp/2n1p3/3pP3/3P4/P4N2/1P3PPP/R4BK1 w - - 0 1
q: Which White piece is the best candidate for improvement here?
+ The rook on a1, which should come to c1 to contest the open file
- The king on g1
- The knight on f3, which is already well placed
- The pawn on e5

Rc1 brings the passive rook into play and challenges Black's control of the c-file. The bishop could also improve, to d3 or b5, but the rook is the piece doing least.
:::

::: key
A piece's true value depends on its activity. When you have no tactic, find your worst piece and improve it.
:::

# Knights and outposts
summary: A knight needs a safe home in enemy territory. An outpost, a square no enemy pawn can attack, can turn a knight into the best piece on the board.

Knights are short-range pieces: they must get close to the action to be useful, and they are easily chased away by pawns. That is why they love **outposts**: squares in or near the enemy camp that **no enemy pawn can ever attack**, ideally supported by one of your own pawns.

::: pick
fen: r4rk1/2q1bppp/p2p1n2/1p2p3/4P3/5N2/PPPQBPPP/R4RK1 w - - 0 1
q: Black's c-pawn is gone and the e-pawn has advanced to e5. Click the best outpost square for a white knight.
answer: d5

No black pawn can ever attack d5: the c-pawn has gone, and the e-pawn has passed by. The e4 pawn supports it. A knight on d5 will be a monster, and Black's best hope is to exchange it, usually with the light-squared bishop or the f6 knight.
:::

::: story
title: The octopus
dateline: Moscow · 1985

In the sixteenth game of their 1985 world championship match, **Garry Kasparov**, playing Black against **Anatoly Karpov**, planted a knight on **d3**, deep inside White's position. It was protected by a pawn and could not be attacked by any white pawn. From there it controlled squares in every direction, paralysing Karpov's pieces for move after move.

Commentators nicknamed it *the octopus*. Kasparov won the game, and went on to win the match and the title at the age of 22, the youngest undisputed world champion up to that time.
:::

::: tip
Outposts are created by pawn moves. Every pawn advance leaves squares behind it that it can no longer defend. Before pushing a pawn, ask which squares you are giving up for good, and whether an enemy knight could use them.
:::

::: key
An outpost is a square that no enemy pawn can attack. A knight on a supported outpost in the enemy half of the board is often worth more than a rook.
:::

# Good bishops and bad bishops
summary: A bishop is only as good as the diagonals its own pawns leave open. Put your pawns on the other colour.

A bishop's mobility depends heavily on **its own pawns**. If your pawns stand on the same colour as your bishop, they block its diagonals. Such a bishop is called **bad**. A bishop whose pawns stand on the opposite colour has open diagonals and is called **good**.

::: pick
fen: r4rk1/1b2bppp/p2p1n2/1p2p3/4P3/2N2N2/PPP1BPPP/R4RK1 w - - 0 1
q: Click Black's **bad** bishop.
answer: e7

Black's central pawns stand on d6 and e5, both dark squares, and the e7 bishop is dark-squared. It is hemmed in by its own pawns. The bishop on b7, by contrast, has the long light diagonal.
:::

::: quote
by: chess saying

A bad bishop protects good pawns.
:::

The saying is a reminder that "bad" is relative. A bad bishop may still be useful as a defender, standing behind its pawns. It becomes a real problem in the endgame, when it cannot attack anything and the enemy pieces can use the squares of the other colour.

**The bishop pair.** Two bishops together cover both colours, and in open positions they are formidable. Most masters reckon the pair to be worth about half a pawn extra. Giving up a bishop for a knight is a real concession, unless it gains something concrete, such as doubled pawns or a weak colour complex.

::: key
Put your pawns on the opposite colour to your remaining bishop. A bishop blocked by its own pawns is bad; two bishops in an open position are a lasting advantage.
:::

# Bishop against knight
summary: Which minor piece is better? It depends on the pawns. Open positions favour the bishop, closed ones the knight.

Bishop and knight are worth about the same on average, but rarely in a particular position.

- **Open positions** (few pawns, open diagonals, play on both wings) favour the **bishop**: it crosses the board in one move and can support passed pawns on either side.
- **Closed positions** (locked pawn chains, fixed pawns) favour the **knight**: it jumps over the pawns, and outposts are plentiful.
- A knight is especially strong against a **bad bishop** whose pawns are fixed on its own colour.

::: view
fen: 3b4/5k2/3p1p2/p2Np1p1/P1P1P1P1/5P2/5K2/8 w - - 0 1
caption: A textbook **good knight against bad bishop**. Black's pawns on d6, e5, f6 and g5 are all on dark squares, like the bishop. White's knight on d5 can never be dislodged by a pawn, and the black bishop has nothing to attack. White's king will march in via the light squares.
:::

::: quiz
q: Which pawn structure most favours a bishop over a knight?
- Locked pawn chains in the centre, with all pawns fixed
+ An open board with pawns on both wings
- Pawns only on one side of the board, close together
- Many pawns fixed on the bishop's own colour

A bishop's long range matters most when there is play on both sides of the board and lines are open. A knight is happiest in closed positions, and with pawns on just one wing, where its short range is not a handicap.
:::

::: fact
**Bobby Fischer** had a well-known preference for bishops and often played to obtain the bishop pair. Many of his most famous endgames feature a bishop outplaying a knight in open positions with pawns on both wings.
:::

::: key
Bishops thrive in open positions with play on both wings; knights thrive in closed positions, on outposts, and against bad bishops.
:::

# Rooks: open files and the seventh rank
summary: Rooks need open lines. Put them on open files, double them, and send them to the seventh rank.

Rooks start the game in the corners behind a wall of pawns, and they are often the last pieces to join in. They become strong once they reach **open files**: files with no pawns on them. From an open file, a rook can invade the enemy position, ideally on the **seventh rank** (the second rank for Black), where the enemy pawns stand unprotected and the enemy king is often trapped on the back rank.

::: pick
fen: r4rk1/pp2qppp/3bpn2/3p4/3P4/3BPN2/PP2QPPP/R4RK1 w - - 0 1
q: The c-file is the only open file. Click the square where White's a1 rook should go.
answer: c1

**Rac1** puts the rook on the open file first. Black will probably contest it with ...Rac8, and the fight for the file begins. Doubling rooks on an open file (both rooks on the same file) usually decides who controls it.
:::

Nimzowitsch taught that the goal of operating on an open file is not the file itself but **the entry square**: the point where the rook can penetrate to the seventh or eighth rank.

::: puzzle
fen: 4r1k1/1RR3pp/8/8/8/8/5PPP/6K1 w - - 0 1
solution: Rxg7+ Kh8 Rxh7+
rating: 1300
themes: seventh-rank rook-endgame
goal: White to move and win material
hint: Two rooks on the seventh rank can sweep along it, giving check.

**Rxg7+** Kh8 **Rxh7+**: the rooks sweep up the pawns with check. Two rooks on the seventh are sometimes called *pigs on the seventh*, because they gobble up everything in their path. Black can only shuffle the king back and forth.
:::

::: tip
**Tarrasch's rule**: rooks belong **behind passed pawns**, your own or the opponent's. Behind your own passed pawn, the rook supports it more strongly with every step it takes; behind the enemy's, it attacks it from behind as it advances. You will see this rule again in the rook-endgame lessons.
:::

::: key
Put rooks on open files, double them, and aim for the seventh rank. Rooks belong behind passed pawns.
:::

# The queen and the king
summary: The queen is strongest centralised and co-operating with other pieces. The king hides in the middlegame and fights in the endgame.

**The queen** is so powerful that she is easily chased: any attack by a lesser piece forces her to move. That is why she usually stays back in the opening and is at her best in the middlegame, centralised and working with other pieces. A queen on her own rarely mates; a queen with a knight is one of the most dangerous attacking teams in chess, because the knight covers exactly the squares the queen does not.

**The king** has two lives. In the opening and middlegame it hides behind its pawns. But in the endgame, with the queens gone, the danger of mate disappears and the king becomes a strong piece, worth about as much as a minor piece. It should march towards the centre at once.

::: view
fen: 8/5pk1/6p1/3K4/8/6P1/5P2/8 w - - 0 1
caption: In the endgame, the active king decides. White's king on d5 is ready to march to the queenside or attack the black pawns; Black's king is stuck guarding the kingside. Same material, very different chances.
:::

::: play
fen: 8/p4pk1/6p1/3K4/8/6P1/P4P2/8 w - - 0 1
side: w
goal: promote
limit: 25
level: 500
title: The active king wins
goaltext: Use your active king to win the game and promote a pawn

Material is equal, but White's king is in the centre and Black's is far away. Go after the a7 pawn, and remember that your own a-pawn can run too.
:::

::: story
title: The player who was not there
dateline: New York and Havana · 1965

In 1965 the US State Department did not allow **Bobby Fischer** to travel to Cuba for the Capablanca Memorial. So he played from the Marshall Chess Club in New York. His moves went to Havana by teletype, and the replies came back the same way.

Every game took far longer than usual, and Fischer had to sit through all of it. He finished half a point behind Vasily Smyslov.
:::

::: key
Keep the queen centralised and co-operating, especially with a knight. In the endgame, activate the king at once: it is a strong piece once mating danger is gone.
:::

# The exchange sacrifice
summary: Giving a rook for a minor piece looks like a loss of two points. In the right position it wins the game.

Losing a rook for a bishop or knight is called **losing the exchange**. Doing it on purpose is an **exchange sacrifice**. It sounds like a blunder, but there are many good reasons:

- to **destroy the enemy king's pawn cover** (Rxf6 or Rxc3 shattering the structure);
- to **eliminate a key defender** or an enemy bishop that dominates the board;
- to gain a **powerful outpost** or a strong passed pawn;
- to take the **initiative** and the dark or light squares for good.

::: story
title: Iron Tigran
dateline: Moscow · 1950s and 1960s

**Tigran Petrosian**, world champion from 1963 to 1969, was famous for his defensive genius and his almost supernatural sense of danger. He often stopped his opponent's plans before they had even begun. One of his favourite weapons was the positional exchange sacrifice: he would give up a rook for a minor piece, not to attack, but to kill his opponent's counterplay and take control of the key squares.

Petrosian was nicknamed *Iron Tigran* for how hard he was to beat. In some years he lost only a handful of serious games.
:::

::: think
When you consider an exchange sacrifice, ask: *after the sacrifice, which of my pieces will be stronger than the rook I gave?* If the answer is a minor piece on a dominating square, or a protected passed pawn, or an attack the opponent cannot defend, the sacrifice may well be right. Engines confirm that masters of the past were often correct to give the exchange.
:::

::: quiz
q: Which of these is NOT a typical reason for an exchange sacrifice?
- Destroying the pawn cover in front of the enemy king
- Eliminating a dominant enemy bishop
+ Reducing your material to simplify into a won ending
- Creating a protected passed pawn

Simplification works by trading pieces when you are ahead, not by giving up material. The other three are classic motivations, from Petrosian's prophylactic sacrifices to the attacking Rxf6 of the Sicilian.
:::

::: key
An exchange sacrifice gives a rook for a minor piece in return for something lasting: a shattered king position, a dominant piece, a passed pawn or the initiative.
:::

# Material imbalances
summary: Queen against two rooks, three minor pieces against a queen, rook against two minors: how do unequal armies compare?

An **imbalance** is any difference between the two sides: material, structure, space, piece quality. Material imbalances are the clearest kind, and grandmasters know the rules of thumb:

- **Two minor pieces against a rook and a pawn**: the minor pieces are usually better in the middlegame, where they co-operate and attack; the rook gets stronger as pieces come off.
- **Queen against two rooks**: roughly equal. The rooks are strong if they can work together, doubling on a file or rank; the queen is strong if the rooks are disconnected or the enemy king is exposed to checks.
- **Queen against three minor pieces**: usually the pieces are better if they co-operate and the position is closed; the queen is better with open lines and loose enemy pieces.
- **Rook against a minor piece** (with pawns): usually winning for the rook, especially with pawns on both wings.

::: quiz
q: You have two rooks against your opponent's queen. What should you aim for?
+ Keep the rooks connected, double them, and avoid perpetual check
- Trade one rook for the queen's pawns
- Separate the rooks to cover more of the board
- Put the rooks in front of your king to shield it from checks

Two rooks are strongest together, doubled on a file or rank. Separated, they become targets for the queen's double attacks, and an exposed king may suffer endless checks.
:::

::: fact
In the 1999 study of master games mentioned in the first module, Larry Kaufman found that piece values shift with the material on the board: knights gain a little value when there are many pawns on the board, while rooks gain value as pawns disappear and lines open.
:::

::: key
Imbalances are judged by co-operation and lines: coordinated minor pieces beat a lone rook or queen in closed positions, while rooks and queens grow stronger as the board opens.
:::

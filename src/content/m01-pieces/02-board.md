# The board: files, ranks and diagonals
summary: Every square has a name. Learn the names and the board stops being a grid and becomes a map.

The chessboard is eight squares by eight, alternating light and dark. Before you place a single piece, check one thing: **the bottom-right corner must be a light square**. Players remember it as *light on the right*. Get it wrong and the kings and queens end up on the wrong squares.

The vertical columns are called **files**. They are lettered **a** to **h**, from White's left to White's right. The horizontal rows are called **ranks**, numbered **1** to **8**, starting from White's side. Every square is named by its file and then its rank: the bottom-left corner is **a1**, the top-right corner is **h8**, and the square in the very centre where White's king pawn often lands on the first move is **e4**.

::: view
fen: 8/8/8/8/8/8/8/8 w - - 0 1
lenient: true
marks: a1:yellow h8:yellow e4:green d5:green e5:green d4:green
arrows: a2a7:blue b1g1:red
caption: Files run up the board (blue arrow on the a-file). Ranks run across (red arrow on the 1st rank). The four central squares d4, e4, d5 and e5 are shaded green: whoever controls them usually controls the game.
:::

Lines of squares of the same colour running at an angle are called **diagonals**. The two longest, a1–h8 and h1–a8, are each eight squares long and are called the *long diagonals*.

::: pick
fen: 8/8/8/8/8/8/8/8 w - - 0 1
q: Click on the square **f3**.
answer: f3

The f-file is the sixth file from White's left, and the 3rd rank is the third row from White's side.
:::

::: pick
fen: 8/8/8/8/8/8/8/8 w - - 0 1
q: Click every square on the **long diagonal from a1 to h8**, then press Check.
answer: a1 b2 c3 d4 e5 f6 g7 h8
mode: all

All eight squares are dark. A diagonal never changes colour, which will matter enormously for the bishop.
:::

Naming squares quickly is a real skill. Strong players can name any square instantly, and can even follow a game read aloud without looking at a board. The drill below has no coordinates on the board: you must find the squares by eye.

::: squares
title: Find the square
seconds: 30
:::

::: tip
Train both directions. Press *Black's view* and the board turns round, the way it looks when you play Black: a1 is now at the top right. Strong players can read the board from either side equally well.
:::

::: story
label: Legend
title: The grains of wheat
dateline: told for a thousand years

A popular legend tells of the inventor of chess, sometimes called Sissa, who showed the game to his king. Delighted, the king offered any reward. Sissa asked for something modest: one grain of wheat on the first square, two on the second, four on the third, doubling on every square to the sixty-fourth.

The king laughed at so small a request, until his treasurers did the sum. The total is 2^64 − 1 grains: 18,446,744,073,709,551,615. That is far more wheat than humanity has ever grown.

The story is a legend, not history, but the arithmetic is real, and it was already being told by the Persian and Arab writers of the Middle Ages, among them the scholar al-Biruni.
:::

::: quiz
q: You are setting up a board. Which corner square must be light?
- The square at White's bottom-left (a1)
+ The square at White's bottom-right (h1)
- It does not matter
- The square at Black's bottom-left (h8)

*Light on the right.* h1 is light and a1 is dark. Because the board is symmetrical, h8 is dark and a8 is light, so Black also has a light square in the right-hand corner from their side.
:::

::: story
title: The village that teaches chess
dateline: Ströbeck, Germany · since the Middle Ages

**Ströbeck** is a small village in the Harz district of Germany that calls itself *Schachdorf*, the chess village. A legend says that a nobleman held prisoner in its tower in 1011 taught the game to his guards. What is certain is that a document from 1515 already mentions chess there as an old custom.

The village still lives with the game. There is a chessboard on the square, a chess museum and a festival with people dressed as the pieces.
:::

::: key
Files are the columns a to h, ranks are the rows 1 to 8, and each square is named file-then-rank, like e4. The light square goes in the right-hand corner.
:::

# The rook
summary: The rook moves in straight lines, as far as it likes. It is the simplest long-range piece, and in the endgame one of the strongest.

Each player starts with two **rooks**, in the corners: White's on a1 and h1, Black's on a8 and h8. The rook moves any number of squares **along a file or a rank**: up, down, left or right. It cannot jump over pieces. It **captures** by landing on a square occupied by an enemy piece, which is removed from the board. That is how every piece except the pawn captures: it simply moves onto the enemy.

::: view
fen: 8/8/8/8/3R4/8/8/8 w - - 0 1
lenient: true
marks: d1:dot d2:dot d3:dot d5:dot d6:dot d7:dot d8:dot a4:dot b4:dot c4:dot e4:dot f4:dot g4:dot h4:dot
caption: A rook on d4 reaches 14 squares on an empty board. It always reaches exactly 14, wherever it stands: seven along its file plus seven along its rank.
:::

::: attacks
fen: 8/8/3p4/8/1P1R2p1/8/8/8 w - - 0 1
square: d4
title: Where can the rook go?
q: The rook on d4 is blocked by its own pawn on b4 and can capture the black pawns on d6 and g4. Click every square it can move to, then press Check.
:::

::: quest
title: Rook route
fen: 8/8/p4p2/8/8/8/2p2p2/R7 w - - 0 1
par: 4
:::

::: fact
The word *rook* comes from the Persian *rukh*, meaning chariot. In chaturanga and shatranj the piece was a war chariot. European sets turned it into a castle tower, and the classic **Staunton** design, registered in London in 1849, fixed the shape that almost every set uses today.
:::

::: quiz
q: A rook stands on h1. Which of these squares can it reach in one move on an otherwise empty board?
- g2
- a8
+ h8
- e4

h1 and h8 share the h-file, so the rook slides straight up. g2 and a8 are diagonal from h1, and e4 is on neither the h-file nor the 1st rank.
:::

::: story
title: The warder in the drawer
dateline: Edinburgh and London · 1964–2019

In 1964 an antiques dealer in Edinburgh bought a small carved figure for five pounds. The family kept it in a drawer and wondered what it was. More than fifty years later they took it to Sotheby's. It was a **warder**, the piece we now call a rook, from the medieval Lewis chessmen, missing since the hoard was found in 1831.

In July 2019 it was sold for £735,000.
:::

::: key
The rook moves any distance along a file or rank, never jumping. On an empty board it always controls 14 squares.
:::

# The bishop
summary: The bishop slides along diagonals and never leaves the colour it started on.

Each side has two **bishops**, starting next to the king and queen: White's on c1 and f1, Black's on c8 and f8. A bishop moves any number of squares **diagonally**, and like the rook it cannot jump.

Because diagonals never change colour, a bishop that starts on a dark square will spend the whole game on dark squares. That is why each side has one **light-squared bishop** and one **dark-squared bishop**. Together they cover the whole board; alone, each sees only half of it.

::: view
fen: 8/8/8/8/3B4/8/8/8 w - - 0 1
lenient: true
marks: a1:dot b2:dot c3:dot e5:dot f6:dot g7:dot h8:dot a7:dot b6:dot c5:dot e3:dot f2:dot g1:dot
caption: A bishop in the centre reaches 13 squares. In a corner it reaches only 7. Centralised pieces are stronger, a lesson that applies to almost every piece.
:::

::: attacks
fen: 8/8/1p6/8/3B4/4P3/8/8 w - - 0 1
square: d4
title: Where can the bishop go?
:::

::: quest
title: Bishop's path
fen: 8/8/3p4/6p1/1p6/4p3/8/2B5 w - - 0 1
par: 5
:::

::: fact
In shatranj the bishop was the *alfil*, the elephant, and it could only leap exactly two squares diagonally: a weak, short-range piece. It became the long-range bishop at the end of the fifteenth century, in the same rule change that created the modern queen. Many languages still call it the elephant: in Russian it is *slon*.
:::

::: quiz
q: White's bishop starts on c1. Can it ever reach the square e4?
- Yes, in two moves
- Yes, but only after the c-pawn moves
+ No, never
- Only by capturing on e4

c1 is a dark square and e4 is a light square. A bishop can never change colour, so the c1 bishop will never stand on e4.
:::

::: key
The bishop moves any distance diagonally and stays on one colour all game. It is stronger in the centre than in a corner.
:::

# The queen
summary: The queen combines the rook and the bishop. She is by far the most powerful piece, and for most of chess history she was one of the weakest.

The **queen** moves any number of squares along a file, a rank **or** a diagonal: she is a rook and a bishop rolled into one. White's queen starts on **d1**, Black's on **d8**. To remember it: *the queen goes on her own colour*. The white queen starts on a light square, the black queen on a dark one.

::: view
fen: 8/8/8/8/3Q4/8/8/8 w - - 0 1
lenient: true
arrows: d4d8 d4h8 d4h4 d4g1 d4d1 d4a1 d4a4 d4a7
caption: A queen on d4 reaches 27 squares, almost half the board. With so much power she can attack in every direction at once, which is why she is the best piece for double attacks.
:::

::: attacks
fen: 8/6p1/8/2P5/1n1Q4/8/3B4/8 w - - 0 1
square: d4
title: Where can the queen go?
:::

::: quest
title: The queen's errand
fen: 8/1p4p1/8/3n4/8/p6p/8/3Q4 w - - 0 1
guarded: true
par: 6
:::

::: story
title: The mad queen
dateline: Valencia · around 1475

In shatranj and in medieval European chess, the queen's ancestor was the *fers*, the king's counsellor, and it could move only one square diagonally. Games crawled. Some of them took days.

Around 1475, in Spain, the rules changed. The earliest record is a Catalan poem, *Scachs d'amor* ("Chess of love"), written in Valencia, that describes a game played with a queen who moves like a modern queen. Within a few decades the new game had swept across Europe. Writers called it *the queen's chess*, and French players spoke of *la dame enragée*, the furious queen. The oldest printed chess book that survives, by the Spaniard Luis Ramírez de Lucena, appeared in 1497 and already taught the new rules.

Overnight, attacks became fast and deadly. Openings, traps and quick checkmates were suddenly worth studying, and chess turned into the game we know.
:::

::: quiz
q: Where does the white queen start?
+ d1, a light square
- e1, a dark square
- d1, a dark square
- e1, a light square

The queen goes on her own colour. d1 is light, so the white queen stands there, with the king beside her on e1.
:::

::: key
The queen moves like a rook and a bishop combined. She starts on her own colour: the white queen on d1, the black queen on d8.
:::

# The knight
summary: The knight moves in an L and jumps over anything in its way. It is the piece that surprises beginners most often.

The **knight** is the odd one out. It moves in an **L shape**: two squares in one direction along a file or rank, then one square to the side. Or, put another way, it lands on the nearest square that is not on the same file, rank or diagonal. White's knights start on b1 and g1, Black's on b8 and g8.

The knight is the only piece that can **jump**. Pieces in between do not block it: it only matters what stands on the square where it lands.

::: view
fen: 8/8/8/8/3N4/8/8/8 w - - 0 1
lenient: true
marks: c6:dot e6:dot b5:dot f5:dot b3:dot f3:dot c2:dot e2:dot
caption: A knight on d4 reaches eight squares, in a ring around it. Notice that every one of them is the opposite colour to d4. A knight always changes colour when it moves.
:::

Because the knight always changes colour, it needs an even number of moves to reach a square of its own colour and an odd number to reach the other colour. And because its jumps are short, a knight on the edge reaches only four squares, and one in a corner only two.

::: quote
by: Traditional chess saying

A knight on the rim is dim.
:::

::: attacks
fen: 8/5p2/8/4N3/8/3P4/8/8 w - - 0 1
square: e5
title: Where can the knight go?
:::

::: quest
title: Knight's journey
fen: 8/8/8/4p3/8/2p5/8/1N6 w - - 0 1
par: 5
:::

::: quest
title: Through the rook's lines
fen: 8/p6p/8/3r4/8/8/7p/N7 w - - 0 1
guarded: true
par: 12
:::

::: story
title: The knight's tour
dateline: Berlin · 1759

Can a knight visit every square of the board exactly once? Puzzle-makers in India and the Arab world were already setting this problem a thousand years ago. In 1759 the great Swiss mathematician **Leonhard Euler** presented a paper on it to the Berlin Academy, and the *knight's tour* became one of the founding problems of what mathematicians now call graph theory.

There are many such tours; the number of closed tours alone, where the knight ends a single move from where it started, runs into the trillions. In the 1770s and 1780s, the famous chess automaton known as the Turk used to perform a knight's tour as a party trick for its audiences.
:::

::: quiz
q: A knight stands on g1. Which square can it NOT reach in one move?
- f3
- h3
- e2
+ g3

From g1 the knight reaches f3, h3 and e2. g3 is straight ahead on the same file, and the knight never moves in a straight line.
:::

::: key
The knight moves in an L (two then one), jumps over pieces and always lands on the opposite colour. It is strongest in the centre and weak on the edge.
:::

# The king
summary: The king moves one square at a time and may never walk into danger. Protect it, and later in the game, use it.

The **king** moves **one square in any direction**: along a file, a rank or a diagonal. White's king starts on **e1**, Black's on **e8**. The king is the one piece that can never be captured. Instead, the game ends when it is trapped. That gives it one special restriction: **a king may never move to a square that is attacked by an enemy piece**. You may not put your own king in danger.

It follows that the two kings can never stand next to each other: each would be moving into the other's attack.

::: attacks
fen: 3r4/8/8/8/4K3/8/8/8 w - - 0 1
square: e4
title: Where can the king go?
q: Black's rook on d8 controls the whole d-file. Click every square the white king on e4 may legally move to.
:::

::: quest
title: The royal walk
fen: 8/8/6p1/8/2p5/8/8/4K3 w - - 0 1
par: 7
:::

::: quote
by: Reuben Fine, *Basic Chess Endings*

The king is a fighting piece. Use it!
:::

In the opening and middlegame the king hides behind its pawns, because the enemy queen and rooks are hunting it. But once most pieces have been traded, the king becomes a strong attacker and defender. You will see this again and again in the endgame lessons.

::: quiz
fen: 8/8/8/3k4/8/3K4/8/8 w - - 0 1
q: White to move. Which of these king moves is legal?
- Kd4
- Ke4
- Kc4
+ Kc3

d4, e4 and c4 are all next to the black king on d5, so the white king would be stepping into its attack. Kc3 keeps a safe distance.
:::

::: story
title: A town square with living pieces
dateline: Marostica, Italy · every second September

In the town of **Marostica**, in northern Italy, the main square is paved as a giant chessboard. In September of every even-numbered year hundreds of people in medieval costume play a game on it, with real horses for the knights.

The romantic tale behind it, in which two noblemen play for a lady's hand, was written for the stage in the twentieth century. The horses are real.
:::

::: key
The king moves one square in any direction and can never move onto an attacked square, so the two kings can never touch.
:::

# The pawn
summary: The humble pawn moves forward, captures diagonally, and dreams of becoming a queen.

Each side has eight **pawns**, filling the second rank (White) and the seventh rank (Black). Pawns are the only pieces that **never move backwards**, and the only ones that **capture differently from how they move**:

- A pawn moves **one square straight forward**, if that square is empty.
- From its **starting square** it may instead move **two squares** forward, if both squares are empty.
- It **captures one square diagonally forward**. It cannot capture straight ahead, so a pawn blocked by any piece directly in front of it is stuck.
- When a pawn reaches the far side of the board it **promotes**: it is replaced by a queen, rook, bishop or knight of the same colour. Almost always, players choose a queen.

There is one more pawn rule, *en passant*, which you will meet in the next module.

::: view
fen: 8/8/8/8/8/3p1n2/4P3/8 w - - 0 1
lenient: true
arrows: e2e4 e2d3:red e2f3:red
caption: The e2 pawn can move to e3 or e4, or capture on d3 or f3.
:::

::: attacks
fen: 8/8/8/8/8/3p1n2/4P3/8 w - - 0 1
square: e2
title: Where can the pawn go?
:::

::: quiz
fen: 8/8/8/8/4p3/4P3/8/8 w - - 0 1
q: The white pawn on e3 faces a black pawn on e4. What can the white pawn do?
- Capture the pawn on e4
- Jump over it to e5
+ Nothing: it is blocked
- Move two squares, because it has not moved yet

Pawns capture diagonally, never straight ahead, and nothing can jump except the knight. Two pawns facing each other on a file block each other completely.
:::

::: story
title: The soul of chess
dateline: London and Paris · 1749

**François-André Danican Philidor** was the strongest chess player of the eighteenth century and also a successful composer of comic operas in Paris. In 1749 he published *L'analyse des échecs*, the most influential chess book of its age, built on a radical idea: that pawns, not pieces, decide what a position is about. Their structure tells the pieces where to go.

Philidor was also famous for playing *blindfold*: without seeing the board, keeping every position in his head. In London in 1783 he played three blindfold games at once, a feat newspapers reported as close to a miracle. Today strong players do it with dozens of boards, but Philidor did it first.
:::

::: quote
by: François-André Danican Philidor, *L'analyse des échecs* (1749)

Pawns are the soul of chess.
:::

::: key
Pawns move straight forward (two squares on their first move) but capture diagonally. They never move backwards, and a pawn that reaches the last rank promotes, usually to a queen.
:::

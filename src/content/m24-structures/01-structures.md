# Learn structures, not just openings
summary: Dozens of openings lead to the same few pawn skeletons. Learn the plans of a structure and you will know what to do in all of them.

Take every piece off the board and leave the pawns. What remains is the **structure**, and it changes slowly. It tells you which files will open, which squares are weak, and where each side should play. Two games from different openings with the same skeleton call for the same plans.

This is why a grandmaster can sit down in an unfamiliar opening and play well. They recognise the skeleton.

For each structure in this module, learn four things:

1. What is the **pawn break** for each side?
2. Which **pieces** are good and bad?
3. Which **trades** help whom?
4. Which **ending** does it lead to?

::: quiz
fen: 8/pp3ppp/2p1p3/8/3P4/4P3/PP3PPP/8 w - - 0 1
lenient: yes
q: Only the pawns are shown. Which side has more central space, and what is Black's natural freeing break?
+ White has more space, and Black wants ...c5 or ...e5
- Black has more space, and wants ...g5
- White has more space, and Black wants ...a5
- Nobody has more space, and there are no breaks

White's pawn on d4 controls c5 and e5. Black's breaks attack exactly that pawn. The structure comes from the Caro-Kann, the Scandinavian and several lines of the Slav.
:::

::: story
title: The structure named after a spa
dateline: Karlsbad · 1907–1929

Four great tournaments were held in the Bohemian spa town of Karlsbad, today Karlovy Vary, in 1907, 1911, 1923 and 1929. The players took the waters in the morning and played in the afternoon.

One pawn structure from the Queen's Gambit appeared so often in those tournaments that it was named after the town. Rubinstein won in 1907, Teichmann in 1911, and Nimzowitsch in 1929, his greatest success, ahead of Capablanca. The spa's fame has faded, but every serious player still knows the *Carlsbad structure*.
:::

::: key
The pawn skeleton decides the plans. For each structure know the breaks, the good and bad pieces, the useful trades and the typical ending.
:::

# The Carlsbad structure
summary: White attacks on the queenside with fewer pawns, or in the centre with e4. Black attacks the king.

It arises after cxd5 exd5 in the Queen's Gambit. White has pawns on d4 and e3 with a half-open **c-file**. Black has pawns on c6 and d5 with a half-open **e-file**.

::: view
fen: r1bq1rk1/pp1nbppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/R4RK1 w - - 0 1
arrows: b2b4 b4b5 e3e4:blue f6e4:red
marks: c6:red e4:yellow
caption: White's plans: the minority attack with b4–b5 (green), or the central break e4 (blue). Black aims for e4 with the knight and an attack on the king.
:::

**White's plan A: the minority attack.** Push b4 and b5, exchange on c6, and leave Black with a weak pawn on c6 or d5.

**White's plan B: the centre.** Play Nge2, f3 and e4. This is sharper. Botvinnik made it famous.

**Black's plan.** Put a knight on e4 or d6, move the rook to e8, and bring pieces towards the king. Meeting b5 with ...c5 is often good, because an isolated pawn with active pieces is better than a passive weak one.

::: quiz
q: In the Carlsbad structure White plays b4–b5 and Black answers ...cxb5. What is the drawback for Black?
+ The d5 pawn is isolated and c-file squares become weak
- Black loses the right to castle
- White gets doubled pawns
- The e-file closes

Both captures have a price. If Black lets White take on c6, the c6 pawn is backward. If Black takes on b5, d5 is isolated. That is the logic of the minority attack: two pawns make a weakness out of three.
:::

::: pick
fen: r1bqr1k1/pp1nbppp/2p2n2/3p2B1/3P4/2NBPN2/PPQ2PPP/1R3RK1 w - - 0 1
q: White has prepared the minority attack with Rb1. Which pawn moves next, and to which square?
answer: b4

**b4**, then b5. The rook on b1 stands ready for the file that will open.
:::

::: story
title: The night in Hastings
dateline: Hastings · 1895

At twenty-two **Harry Nelson Pillsbury** was hardly known outside New York when the Brooklyn Chess Club paid for his trip to Hastings. The field had Steinitz, Lasker, Chigorin, Tarrasch and nearly everybody else who mattered. Pillsbury won the tournament.

One of his weapons was the exchange on d5 followed by Bg5, a knight on e5 and a direct attack. He used it to beat Tarrasch in one of the most famous games of the event. Before him the Queen's Gambit was thought to be a quiet opening. He died at thirty-three, and never got the title match that his talent deserved.
:::

::: key
Carlsbad: White has b4–b5 or e4. Black has ...Ne4 and the kingside. Do not let the opponent's plan run by itself.
:::

# The isolated pawn and what it turns into
summary: The isolated queen's pawn does not stay isolated for ever. Know the three things it can become.

You have met the isolated queen's pawn (IQP). Here is how grandmasters think about it: not as one structure but as a **starting point** that will change into something else.

1. **It advances: d4–d5.** Lines open and White's better developed pieces attack. This is what White wants.
2. **It is exchanged for another pawn, leading to hanging pawns.** If White recaptures on c3 with the b-pawn, the isolated pawn gets a neighbour: c3 and d4.
3. **It is blockaded and won in an ending.** This is what Black wants.

::: view
fen: r1bq1rk1/pp2bppp/2n1pn2/8/3P4/P1NB1N2/1P3PPP/R1BQR1K1 w - - 0 1
arrows: d4d5 d3c2:blue d1d3:blue
marks: d5:yellow
caption: White prepares d5 and, at the same time, lines up queen and bishop against h7 with Bc2 and Qd3. Black should cover d5, trade minor pieces and reach an ending.
:::

::: quiz
q: You are playing **against** the isolated pawn. Which trade helps you most?
+ One or two pairs of minor pieces
- Your blockading knight for a rook's pawn
- Your dark-squared bishop for a pawn
- None at all

Each exchanged minor piece takes life out of the attack and leaves the pawn behind. Rook endings with an isolated pawn are unpleasant for its owner.
:::

::: play
fen: 8/pp3ppk/7p/3r4/3P4/8/PP3PPP/3R2K1 b - - 0 1
side: b
goal: win
limit: 40
level: 500
threshold: 250
title: Play against the isolated pawn
goaltext: You are Black in a rook ending. White's d-pawn is blockaded. Bring your king to the centre and make the pressure count
:::

::: story
title: Twenty-four games, one point
dateline: Moscow · 1951

**David Bronstein** was twenty-seven when he played **Mikhail Botvinnik** for the world title in 1951. With two games to go he led by a point. He needed one point from two games.

Botvinnik won game twenty-three in a long, precise ending with two bishops against two knights. Game twenty-four was a draw. The final score was 12–12, and under the rules the champion kept his title. Bronstein never got another chance. In later years he hinted that there had been pressure on him, and also said there had not; nobody has settled the question.
:::

::: key
Think of the IQP as a structure on its way to another one. The owner wants d5 or an attack; the opponent wants a blockade, trades and an ending.
:::

# The Maróczy Bind
summary: Pawns on c4 and e4 stop Black's freeing move ...d5. Black must break with ...b5 or ...f5, or slowly suffocate.

In many Sicilians White has exchanged the d-pawn and placed pawns on **c4** and **e4**. The two pawns hold the square d5 in a grip. This is the **Maróczy Bind**.

::: view
fen: r1bq1rk1/pp2ppbp/2np1np1/8/2PNP3/2N1B3/PP2BPPP/R2Q1RK1 b - - 0 1
marks: d5:green
arrows: c4d5 e4d5 b7b5:red f7f5:red
caption: Neither ...d5 nor ...b5 is easy. White has more space and will use it slowly. Black looks for ...b5, ...f5, or trades.
:::

**White:** keep the bind, avoid trades of minor pieces, and use the space. A knight on d5 is often the first step. If Black takes it, recapture with a pawn and squeeze the backward e7 pawn.

**Black:** trade a pair or two of minor pieces, most often with ...Nxd4. Put a knight on c5. Then prepare ...b5 with ...a6 and ...Rb8, or ...f5.

::: quiz
q: Black in a Maróczy Bind has the chance to exchange a pair of knights on d4. Is that a good idea?
+ Usually yes: the side with less space profits from exchanges
- Usually no: knights are worth more in closed positions
- Only if it wins a pawn
- Only in the endgame

The bind takes space away. Fewer pieces need less space.
:::

::: story
title: A game against a dead man
dateline: By post · 1985–1993

**Géza Maróczy**, the Hungarian grandmaster who gave the bind its name, died in 1951. In 1985 he supposedly started a new game. A Swiss enthusiast, Wolfgang Eisenbeiss, arranged for a medium named Robert Rollans, who said he did not play chess, to receive moves from Maróczy's spirit. The opponent was very much alive: **Viktor Korchnoi**, twice a challenger for the world championship.

The moves took nearly eight years. In February 1993, after forty-seven moves, "Maróczy" resigned. Rollans died about three weeks later. Sceptics have pointed out that there were usually days between moves, time enough for anyone to ask a strong player for help. The game itself exists, and you can play it through.
:::

::: key
The Maróczy Bind holds d5. With it, keep pieces on and squeeze. Against it, trade pieces and prepare ...b5 or ...f5.
:::

# The Hedgehog
summary: Black gives up the centre, sits on the third rank with spikes out, and waits for White to come too close.

In the **Hedgehog** Black puts pawns on a6, b6, d6 and e6, and the pieces behind them. It looks passive. But every pawn guards squares on the fourth rank, and two breaks are always in the air: **...b5** and **...d5**.

::: view
fen: r1r3k1/1bqnbppp/pp1ppn2/8/2PNP3/1PN1BP2/P2Q2PP/2RR1BK1 w - - 0 1
marks: a6:yellow b6:yellow d6:yellow e6:yellow
arrows: b6b5:red d6d5:red
caption: White has a beautiful position and no obvious target. The moment a white piece leaves its post, ...d5 or ...b5 comes with force.
:::

Playing the Hedgehog takes patience. Typical moves are ...Qb8, ...Bd8 and ...Bc7, aiming a battery at h2, or ...Kh8, ...Rg8 and ...g5. Black improves little by little until White has to commit.

**White** should not rush. Good plans are a4–a5 against the b6 pawn, or slowly gaining space while keeping d5 and b5 under control.

::: quiz
q: As White against the Hedgehog you have more space and no weaknesses. What is the main danger?
+ Overextending: pushing forward and leaving squares behind that Black's breaks then open up
- Being mated on the back rank
- Losing on time only
- Having too few pawns

Many games follow the same path. White attacks because the position "must" be better, a pawn goes one square too far, and the hedgehog's spikes come out.
:::

::: key
The Hedgehog waits behind the third rank with ...b5 and ...d5 ready. Against it, gain space slowly and never let both breaks happen on good terms.
:::

# Locked chains: French and King's Indian
summary: When the centre is locked, each side plays where its pawn chain points. The race on the wings begins.

A locked centre changes everything. Pieces cannot pass through, kings in the centre are fairly safe, and attacks on the wings cannot be met by a counterblow in the centre. So **attack with pawns**, on the side where your chain points.

::: view
fen: r1bq1rk1/ppp1npbp/3p1np1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 0 1
arrows: c4c5 f7f5:red g6g5:red
caption: The King's Indian. White's chain points to the queenside: c5. Black's chain points to the kingside: ...f5, ...f4, ...g5. Both sides hurry.
:::

In the **French** it is the other way round. White's chain c3–d4–e5 points at the kingside, and Black hits its base with ...c5 and later its head with ...f6.

::: pick
fen: rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/8/PPP2PPP/RNBQKBNR w KQkq - 0 4
q: This is the Advance French. Which white pawn is the base of the chain that Black is attacking?
answer: d4

The base for now is **d4**. After c3 the base moves back to c3, and d4 is firmly held. Attack a chain at the base, as Nimzowitsch taught.
:::

::: quiz
q: In a King's Indian with a locked centre Black's attack is aimed at your king, and yours at the queenside. Black's attack usually ends in mate, yours in a won pawn. How should you play?
+ As fast as possible, while making precise defensive moves only when they are needed
- Stop your own play and defend everything
- Open the centre at any price
- Trade your light-squared bishop for a pawn

Speed decides. White's queenside play has to break through first, and it does if White wastes no moves. A few careful moves such as Nf3–d2 or f3 and Bf2 buy the necessary time.
:::

::: story
title: The partisan and the line from Mar del Plata
dateline: Yugoslavia · 1941–2012

**Svetozar Gligorić** fought with the Yugoslav partisans in the Second World War, and returned to chess when a partisan officer who loved the game helped to get him away from the front. He became the best player his country had seen, champion of Yugoslavia eleven times, and one of the great experts on the King's Indian from both sides. The sharpest line of all is called the *Mar del Plata Variation*, after the Argentine tournament where he beat Najdorf with it in 1953. He later remarked that it might have been named after him instead.

He loved music as much as chess. In his eighties he released an album of his own songs.
:::

::: key
With a locked centre, attack with pawns on the side where your chain points, and count tempi. The faster side wins.
:::

# The Stonewall and the hole on e5
summary: The Stonewall takes a firm grip on one centre square and gives another away. Everything depends on who uses their square better.

In the **Stonewall** Black (or White, with colours reversed) sets up pawns on c6, d5, e6 and f5. The square **e4** is firmly in Black's hands. The price is a hole on **e5**, and a bishop on c8 locked in behind its own pawns.

::: view
fen: rnbq1rk1/pp4pp/2pbpn2/3p1p2/2PP4/1P3NP1/P3PPBP/RNBQ1RK1 w - - 0 1
marks: e5:green e4:red
arrows: c1a3:green f6e4:red
caption: White wants to trade the dark-squared bishops with Ba3, after which e5 has no defender. Black wants a knight on e4 and an attack on the kingside.
:::

**Black's problem piece** is the bishop on c8. The typical cure is ...Bd7–e8–h5, or ...b6 and ...Ba6.

**White's plan** is to trade dark-squared bishops, put a knight on e5, and sometimes break with f3 and e4.

::: quiz
q: Which exchange does White want most against the Stonewall?
+ Dark-squared bishops
- Light-squared bishops
- Queens
- The f3 knight for the c8 bishop

Black's pawns stand on light squares. Without the dark-squared bishop the dark squares, e5 first of all, have no defender. And Black keeps the bad bishop.
:::

::: story
title: The engineer who planned everything
dateline: Leningrad and Moscow · 1911–1995

**Mikhail Botvinnik**, who played the Stonewall with great success as a young man, was an electrical engineer with a doctorate. He treated chess the same way. Before the 1941 championship he played training games in noisy, smoky rooms, because noise and smoke had disturbed him in the tournament before. He won by two and a half points. He also analysed his own losses more strictly than anyone else.

He was world champion three separate times between 1948 and 1963. When he stopped playing he worked on a computer program that would think like a chess master, and ran a school. Among his pupils were Karpov, Kasparov and Kramnik.
:::

::: key
Stonewall: one side owns e4, the other e5. Trade the piece that guards your opponent's hole, and solve the problem of the bad bishop.
:::

# Hanging pawns and the Benoni
summary: Two dynamic structures. In both, one side has more activity and the other has the better long-term chances.

**Hanging pawns** on c5 and d5 (or c4 and d4) stand side by side with no neighbours. As long as they stay together they control the centre and threaten to advance. If one is forced to move, the other becomes weak.

::: view
fen: 2rq1rk1/pb2bppp/1p3n2/2pp4/8/1PN1PN2/PB2BPPP/2RQ1RK1 b - - 0 1
marks: c5:yellow d5:yellow
arrows: d5d4:red
caption: Hanging pawns. Black dreams of ...d4 with an attack. White aims at both pawns with rooks and the b2 bishop and waits for one of them to move.
:::

In the **Benoni** White has a pawn on d5 against Black's d6, and an extra pawn in the centre. Black has an extra pawn on the **queenside**.

::: view
fen: rnbq1rk1/pp3pbp/3p1np1/2pP4/4P3/2N2N2/PP2BPPP/R1BQ1RK1 w - - 0 1
arrows: e4e5 b7b5:red g7c3:red
caption: The Benoni. White breaks with e5. Black breaks with ...b5 and uses the long diagonal of the bishop on g7.
:::

::: quiz
q: You are playing against hanging pawns on c5 and d5. When is the best moment to attack them with e4 or b4?
+ When all your pieces already aim at them, so that whichever way Black replies, one pawn becomes weak
- On the very first move after they appear
- Never
- Only in a pawn ending

First aim, then strike. If you hit too early, Black's pieces, which stand actively behind the pawns, profit from the open lines.
:::

::: key
Dynamic structures reward activity now and punish it later. The owner of the pawns must create threats; the opponent must stay solid and aim at the pawns.
:::

# Structure test
summary: Name the skeleton, then name the plan. Six positions.

::: quiz
fen: 8/pp3ppp/2p5/3p4/3P4/4P3/PP3PPP/8 w - - 0 1
lenient: yes
q: Which structure is this?
+ Carlsbad
- Maróczy Bind
- Hedgehog
- Stonewall

White's e3–d4 against c6–d5, with a half-open c-file for White and e-file for Black.
:::

::: quiz
fen: 8/5ppp/pp1pp3/8/2P1P3/1P3P2/P5PP/8 w - - 0 1
lenient: yes
q: Which structure is this, and what does Black wait for?
+ The Hedgehog; ...b5 or ...d5
- The Benoni; ...f5
- The Stonewall; ...Ne4
- The French; ...f6

Four pawns on the third rank, and two breaks in reserve.
:::

::: quiz
fen: 8/pp4pp/2p1p3/3p1p2/3P4/4P1P1/PPP2P1P/8 w - - 0 1
lenient: yes
q: In this Stonewall, which square is Black's permanent weakness?
+ e5
- e4
- c5
- g5

No black pawn can ever cover e5 again: the d-pawn and the f-pawn have both gone past it.
:::

::: quiz
fen: 8/ppp2p1p/3p2p1/3Pp3/2P1P3/8/PP3PPP/8 w - - 0 1
lenient: yes
q: The King's Indian skeleton. Which break should White prepare?
+ c5
- f4 at once, whatever the cost
- g4
- a4–a5 and nothing else

The chain points to the queenside, and c5 attacks its base on d6.
:::

::: quiz
fen: 8/pp2pp1p/3p2p1/8/2P1P3/8/PP3PPP/8 b - - 0 1
lenient: yes
q: What is Black's structural problem here?
+ The d5 square is held by White's pawns, so ...d5 is hard to achieve
- Doubled pawns
- An isolated a-pawn
- White has a passed pawn

It is the Maróczy Bind. Look for ...b5 or ...f5 instead, and trade pieces.
:::

::: quiz
fen: 8/p4ppp/1p6/2pp4/8/1P2P3/P4PPP/8 b - - 0 1
lenient: yes
q: Black has hanging pawns. What is the usual rule for their owner?
+ Keep pieces on and look for ...d4 at the right moment
- Trade all the pieces quickly
- Advance ...c4 as soon as possible in every position
- Give both pawns away

Hanging pawns are strong with many pieces on the board and weak in the ending. ...c4 gives White the square d4 for good, so it needs a very good reason.
:::

::: key
Name the skeleton first. The plan, the breaks and the good trades follow from it.
:::

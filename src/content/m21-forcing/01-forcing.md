# What makes a move forcing
summary: A forcing move takes away your opponent's choices. The fewer replies they have, the further you can see.

Chess is hard to calculate because every move has about thirty replies. A **forcing move** cuts that number down. After a check there may be two legal replies, or one. When there is only one, you do not have to guess what your opponent will do: you know.

Forcing moves come in an order of strength:

1. **Check.** The strongest. The rules themselves say it must be answered.
2. **Capture.** Usually answered by recapturing, or the opponent is simply losing material.
3. **Threat.** A threat of mate must be met. A threat to win a queen almost always is. A threat to win a pawn can often be ignored.

The weaker the force, the more carefully you must ask one question: *what if they ignore it?*

::: view
fen: 6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1
arrows: d1d8
marks: d8:green g8:red
caption: Rd8 is check, and Black has no legal reply at all. The most forcing move of all is mate.
:::

::: pick
fen: r5k1/5ppp/8/8/2B5/8/5PPP/3Q2K1 w - - 0 1
q: White has one check here that leaves Black only one legal reply. On which square does the queen or bishop land?
answer: d8
mode: any

**Qd8+** is answered by 1...Rxd8, the only legal move, and White has simply lost the queen. That is the second half of the lesson: forcing does not mean good. A forcing move tells you *what happens next*. You still have to judge whether you like it. Bxf7+ is also a check, but Black may take, or step to f8 or h8.
:::

::: puzzle
lichess: grvTa
hint: Black's back rank is guarded by one rook. What happens if it has to capture something?

**Qc8+!** forces Rxc8, because a check must be answered and the king has no square. Then **Rxc8+** Qe8 **Rxe8#**. Every black move in the line is the only legal one, so White needs no judgement at all, only the courage to look at a queen sacrifice.
:::

::: story
title: One quiet square on the b-file
dateline: Moscow · 1914

In January 1914 **Capablanca**, twenty-five years old, played an exhibition game in Moscow against the strong Russian master **Ossip Bernstein**. Three years earlier, at San Sebastián, Bernstein had complained that so unknown a player should not have been allowed into the tournament. Capablanca beat him there and won the event.

In the Moscow game Bernstein grabbed a pawn. Capablanca answered by putting his queen on b2, where White's own queen could simply take it. It attacked the white queen and the white rook at the same time, and it could not be captured without allowing mate on the back rank. Bernstein looked for a reply, found none, and resigned.
:::

::: key
A forcing move limits the replies: checks most, then captures, then threats. Always ask what happens if the threat is ignored, and remember that forcing is not the same as good.
:::

# Look at every check
summary: Checks are few, so you can look at all of them. Most missed combinations start with a check that seemed silly.

In most positions you have between zero and four checks. That is few enough to look at **every one**, including the ones that hang a queen. Strong players do this without noticing. They do not ask "is this a good check?" first. They ask "what are the replies?", and count them.

::: puzzle
lichess: QQpSw
hint: Black is a queen up and about to win. You need checks. There is only one.

**Ra8+** and Black has a clever answer: **Qd8+**, blocking the check and giving one back. But a check is a check for you too, and **Rxd8+** Kh7 **Rh8#** ends it. The pawn on g7 protects the rook on h8.
:::

::: puzzle
lichess: 0rNYz
hint: Count what defends f8 and e8 after a capture on f7.

**Qxf7+!!** Rxf7 **Rc8+** Qe8 **Rxe8+** Rf8 **Rfxf8#**. The queen is given up for the pawn that shelters the king, and the back rank collapses. Look at how few choices Black had: Kh8 instead of taking runs into Qxf8 mate.
:::

::: puzzle
lichess: dGuWd
hint: Black has two queens and White's king is in the open. Every move must be a check.

**Qg5+** Kf8 **Qg7+** Ke8 **Qg8+** Kd7 **Qxf7+** Kd8 **Qe7#**. Black's two queens never got a move. While you are giving checks, the opponent's material does not matter.
:::

::: story
title: A birthday present
dateline: New York · 30 November 2016

After twelve games of their world championship match, **Magnus Carlsen** and **Sergey Karjakin** were level at six points each. The title came down to four rapid games, played on Carlsen's twenty-sixth birthday.

In the last of them Karjakin had to win and was threatening mate himself. Carlsen gave one check with his rook, then put his queen on h6, next to the black king. It could be taken in two ways, and each way was mate on the next move. Karjakin resigned. No world championship match has finished with a more beautiful move.
:::

::: puzzle
fen: 2R5/4bppk/1p1p4/5R1P/4PQ2/5P2/r4q1P/7K w - - 0 50
solution: Qh6+ Kxh6 Rh8#
mate: 2
rating: 1500
themes: queen-sacrifice mate-in-2 famous-game
goal: White to move: mate in 2
hint: Black threatens mate on h2. Look at every check, including the absurd one.
id: m21-carlsen-qh6

**50.Qh6+!!** If **Kxh6**, then **Rh8#**. If **gxh6**, then **Rxf7#**. Carlsen kept his title with this move.
:::

::: key
Look at every check in every position, even the ones that lose a queen. There are never many, and each one tells you exactly what the opponent can do.
:::

# Captures and what they pull away
summary: A capture does two jobs: it takes something, and it drags the recapturing piece to a new square.

When you capture and the opponent recaptures, one of their pieces has moved **because you made it move**. So before every capture ask: *where will the recapturing piece end up, and what did it leave behind?* That is how a plain exchange turns into a combination.

::: puzzle
lichess: MvdIN
hint: You can choose where the black king stands.

**Rxd3+!** Kxd3 pulls the king onto the d-file, and **Rd1+** hits the king with the rook on d8 behind it. White gives up one rook and wins two.
:::

::: puzzle
lichess: 9e6Ni
hint: Where would the black queen have to stand for a knight fork?

**Rxc6+!** Qxc6 **Ne5+** forks king and queen. The rook was not taking a pawn; it was moving the queen to c6.
:::

::: puzzle
lichess: 9y204
hint: The same idea with rooks: bring the king to the file you want.

**1...Rxc4+!** 2.Kxc4 **Rc2+** and the white queen on c7 falls behind its king. Black gives a rook and wins a queen.
:::

::: puzzle
lichess: XJpaB
hint: White's pawn on c7 is one step from the last rank. What stands in its way?

**Qxc8+!** Qxc8 **Rd8+!** Qxd8 **cxd8=Q+**. Two sacrifices, both captures or checks, and the pawn walks in with check.
:::

::: think
Before you recapture automatically, remember it works on you too. When your opponent takes something, look for a stronger check or a bigger capture before you take back. The next lessons come back to this.
:::

::: key
Every forced recapture moves an enemy piece to a square you chose. Before you take, picture where the recapturing piece will stand.
:::

# Threats, and moves that make two
summary: A single threat can be parried. A move that makes two threats at once usually wins.

A **threat** is a promise: if you do nothing, this will happen. On its own a threat is the weakest kind of forcing move, because the opponent has several ways to answer. Two threats at once are another matter. The opponent has one move and two problems.

That is why the best threats are usually part of something else: a developing move that also attacks, a check that also attacks a rook, a retreat that uncovers a second attacker.

::: puzzle
lichess: d56FJ
hint: Look at what the white queen on e1 is facing on the e-file.

**Bxg4+!** takes a bishop and gives check, and by leaving e2 the bishop uncovers the queen's attack on **e4**. Black must answer the check with hxg4, and **Qxe4** wins the queen.
:::

::: puzzle
lichess: RZqI3
hint: Your king is in check. Block it with a move that also attacks something.

**f3!** answers the check and attacks the queen, which was attacking the bishop on e5. Black can take the bishop with **Qxe5**, but then **dxe5** wins the queen for it. The best defensive moves carry a threat of their own.
:::

::: puzzle
lichess: x0YiP
hint: A knight move can give check and open a file for the rook at the same time.

**dxe7+** opens the d-file with check from the rook and takes a knight. After Kxe7, **Nd5+** forks the king and the rook on f4.
:::

::: story
title: Queen, king and rook with one check
dateline: Moscow · 1966

In the tenth game of the 1966 world championship match, **Tigran Petrosian** was already winning against **Boris Spassky** when he found a finish that has been printed in tactics books ever since. He put his queen on h8, giving check on a square where the king could simply take it.

If the king takes, the knight jumps to f7 with check, forking king and queen, and White stays a piece ahead. Spassky resigned at once. Petrosian, known as the most careful player in the world, had also given up two rooks for minor pieces in that game. He kept his title, the first champion to win a title defence outright since Alekhine in 1934.
:::

::: line
title: Petrosian's tenth game
white: Tigran Petrosian
black: Boris Spassky
event: World championship, Moscow 1966, game 10
guess: w
guessfrom: 46
moves: 1.Nf3 Nf6 2.g3 g6 3.c4 Bg7 4.Bg2 O-O 5.O-O Nc6 6.Nc3 d6 7.d4 a6 8.d5 Na5 9.Nd2 c5 10.Qc2 e5 11.b3 Ng4 12.e4 f5 13.exf5 gxf5 14.Nd1 b5 15.f3 e4 16.Bb2 exf3 17.Bxf3 Bxb2 18.Qxb2 Ne5 19.Be2 f4 {Black attacks, and the knight on a5 watches from the edge.} 20.gxf4 Bh3 {Black attacks the rook on f1. White lets it go.} 21.Ne3! Bxf1 22.Rxf1 {The knights now own e4, f5 and g4.} Ng6 23.Bg4! Nxf4 24.Rxf4! {The second rook goes for a minor piece.} Rxf4 25.Be6+ Rf7 26.Ne4 Qh4 27.Nxd6 Qg5+ 28.Kh1 Raa7 29.Bxf7+ Rxf7 30.Qh8+! {[[f7h8]] After 30...Kxh8 31.Nxf7+ and 32.Nxg5, White is a piece up.} 1-0
:::

::: key
One threat can be answered. Two threats made by one move usually cannot. Look for moves that check, capture or develop and also threaten something else.
:::

# The order of the moves
summary: The same moves in a different order can win, draw or lose. When an idea almost works, change the order.

You see a combination and it fails by one move. Before giving up, shuffle it. Put the check first. Put the capture first. Put the quiet move first. The usual reason a combination fails is that the opponent has a free move in the middle of it, and the right order takes that free move away.

::: puzzle
lichess: ujQNE
hint: If you take the rook at once, Black has a queen fork. Improve your queen first, with check.

Taking immediately with **Rxb7?** allows ...Qd5+, picking the rook up again. So White checks first: **Qf4+!** Ke8, and only now **Rxb7**. The fork **...Qd5+** still comes, but **Qf3** blocks it and guards the rook. The same two moves in the other order win a rook.
:::

::: puzzle
lichess: rKoOo
hint: You can recapture on f5, or you can do something more urgent.

**d8=Q+** first, and after Kg7, **Rxf5**. If White recaptures on f5 first, Black takes back with check and then has time to stop the pawn. Promoting first costs nothing, because it is check.
:::

::: puzzle
lichess: DlCy1
hint: Both sides attack a rook. Whose move is it, and can you make it count?

**1...a4+!** drives the king off b3, so it no longer attacks the rook on c4, and then **...Kxe6** takes White's rook for nothing. If Black takes at once, White takes back.
:::

::: story
title: Three games, one surprise
dateline: Gothenburg · 1955

At the 1955 Interzonal in Gothenburg, chance paired three Soviet players with White against three Argentinians in the same round: **Geller** against **Panno**, **Keres** against **Najdorf** and **Spassky** against **Pilnik**. The Argentinians had prepared a new idea in the Najdorf Sicilian together, with ...h6 and ...g5, and all three played it.

Geller thought for a long time, sacrificed a knight on e6 and found the right follow-up. Keres and Spassky, playing nearby, could see what was happening on his board. All three Soviet players won in much the same way. The round is remembered as the *Argentine tragedy*, and the opening line is still named after the city.
:::

::: key
If a combination almost works, change the order. Give the check first, or remove the defender first, so that your opponent never gets a free move.
:::

# In-between moves in depth
summary: The reply you did not consider is usually not a recapture. It is a check or a bigger threat, slipped in first.

You met the *zwischenzug*, the in-between move, in Tactics II. It deserves a second look here, because it is the commonest reason that a forced line turns out not to be forced. You wrote "takes, takes" in your head. Your opponent does not have to take.

The cure is a habit. **At every step of the line, for both sides, ask whether there is a check or a larger threat instead of the obvious reply.**

::: puzzle
lichess: TvsRh
hint: White has just taken a pawn on b3 with the rook. Do not hurry to take back.

**1...Rxc2+!** comes first. After Kxc2, **...axb3+** takes the second rook with check. Two rooks for one.
:::

::: puzzle
lichess: 1kSBc
hint: The rook on c1 can be taken with check. Then look again before you save your queen.

**1...Qxc1+!** Rd1 looks like an answer, because the queen is attacked. But **...Re1+!** comes in between: Rxe1 **Qxe1#**.
:::

::: puzzle
lichess: Sljwt
hint: The black pawn is on b3 and your rook is on a3. Which move gives a discovered check?

**1...b2+** uncovers a check from the rook along the third rank. After Kg4, **...Rb3!** blocks the b-file, and Rxb3 Kxb3 leaves the pawn free to queen.
:::

::: quiz
fen: r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 1
q: White plays **Nxe5**, expecting ...Nxe5 and then d4 with a fork. What should Black check for before taking the knight?
+ A stronger move in between, such as ...Bxf2+, which wrecks White's king position first
- Nothing: always recapture straight away
- Whether the h-pawn can move
- Whether White is short of time

...Nxe5 is a perfectly good reply too, and theory likes it. But the habit of looking is the point: ...Bxf2+ is a check, it exists, and you should know about it before you choose.
:::

::: story
title: One step with the a-pawn
dateline: Skara · 1980

At the 1980 European Team Championship in Skara, Sweden, the world champion **Anatoly Karpov** opened with 1.e4 against the English grandmaster **Tony Miles**. Miles replied **1...a6**. On move two he played ...b5.

It looked like the opening of someone who had just learned the rules. People in the hall laughed. Karpov, taken out of everything he knew, never found his rhythm, and Miles beat him. The opening is called the St. George Defence, and it is still not very good. It did not need to be. It broke the sequence Karpov was expecting.
:::

::: key
A line is only forced if you have checked for in-between moves at every step. Before any recapture, yours or theirs, look for a check or a bigger threat.
:::

# Driving the king
summary: A king pulled into the open can be driven across the board by checks. The skill is to cut off squares, not to chase.

When a king leaves its shelter, each check should make its world smaller. Beginners give checks that push the king back home. Masters give checks that push it **towards their own pieces**.

Two questions help. Which square does the king want? Can I give a check that covers it? If a check does not take squares away, a quiet move that blocks the escape route is often better.

::: puzzle
lichess: zVGPX
hint: The king on f5 has one way out after a check on d5. Follow it.

**Rd5+** Ke4 **f3+** Ke3 **Rd3#**. The king is led step by step into White's camp, where rook, knight, king and pawns are waiting.
:::

::: puzzle
lichess: 7AGUu
hint: Two pawns, a rook and a king against a king with three pieces nowhere near.

**h7+** Kh8 **g7+** Kxh7 **Rh1+** Kg8 **Rh8#**. Pawns can drive a king as well as pieces can.
:::

::: puzzle
lichess: akWxs
hint: Black to move. Push the white king up the board, one check at a time.

**1...Nf5+** Kg4 **h5+** Kf4 **Rd4+** Ke5 **f6+** Ke6 **Rd6#**. Five checks, and the king dies on e6 surrounded by black pawns.
:::

The most famous king hunt of the 1950s began with a queen sacrifice that had no immediate mate behind it. Kotov could see only that White's king would be caught in the open, and that White's own pieces were too jammed together to help.

::: line
title: Kotov's queen sacrifice
white: Yuri Averbakh
black: Alexander Kotov
event: Candidates Tournament, Zurich 1953
guess: b
guessfrom: 59
moves: 1.d4 Nf6 2.c4 d6 3.Nf3 Nbd7 4.Nc3 e5 5.e4 Be7 6.Be2 O-O 7.O-O c6 8.Qc2 Re8 9.Rd1 Bf8 10.Rb1 a5 11.d5 Nc5 12.Be3 Qc7 13.h3 Bd7 14.Rbc1 g6 15.Nd2 Rab8 16.Nb3 Nxb3 17.Qxb3 c5 18.Kh2 Kh8 19.Qc2 Ng8 20.Bg4 Nh6 21.Bxd7 Qxd7 22.Qd2 Ng8 23.g4 {White gains space but loosens the king.} f5 24.f3 Be7 25.Rg1 Rf8 26.Rcf1 Rf7 27.gxf5 gxf5 28.Rg2 f4 29.Bf2 Rf6 30.Ne2? {Now the knight takes e2 from White's other pieces and the king has no way back.} Qxh3+!! 31.Kxh3 Rh6+ 32.Kg4 Nf6+ 33.Kf5 {The king is deep in Black's half. There is no mate yet, but there is also no way home.} Nd7 34.Rg5 Rf8+ 35.Kg4 Nf6+ 36.Kf5 Ng8+ 37.Kg4 Nf6+ 38.Kf5 Nxd5+ 39.Kg4 Nf6+ 40.Kf5 Ng8+ 41.Kg4 Nf6+ 42.Kf5 Ng8+ {Kotov repeats moves to get past the time control.} 43.Kg4 Bxg5 44.Kxg5 Rf7 45.Bh4 Rg6+ 46.Kh5 Rfg7 47.Bg5 Rxg5+ 48.Kh4 Nf6 49.Ng3 Rxg3 50.Qxd6 R3g6 51.Qb8+ Rg8 0-1
:::

::: story
title: The tournament that became a book
dateline: Zurich · 1953

The game you have just seen was played in the 1953 Candidates Tournament, where fifteen of the best players in the world met each other twice over two months in Switzerland. **Vasily Smyslov** won and earned a match for the title.

One of the players, **David Bronstein**, wrote a book about it. He annotated all 210 games, and instead of giving long lists of variations he explained in plain words what the players were trying to do. *Zurich International Chess Tournament, 1953* is still recommended to every improving player, and many grandmasters name it as the best chess book ever written.
:::

::: key
When you hunt a king, choose the checks that take away squares and drive it towards your pieces. Do not check just because you can.
:::

# The quiet move in the middle
summary: Sometimes the most forcing move on the board is not a check. It is a calm move after which nothing can be done.

Beginners learn to look at checks. Then they learn that the best move in an attack is sometimes **not** a check. A quiet move works when the threat it makes is so big, and the opponent's pieces so badly placed, that having a free move does not help them.

How do you find one? Ask what the ideal next move would be if your opponent had to pass. If there is a crushing one, look for a quiet move that prepares it and leaves no defence.

::: puzzle
lichess: lHsst
hint: You want your queen on g8. What is stopping it?

**Rg3!** supports the queen, and Qg8 mate is threatened. Black's **...e4** pins the rook to the king along the diagonal, but it does not matter: a pinned piece still protects. **Qg8#**.
:::

::: puzzle
lichess: 19KvT
hint: Black has a rook and a king close to White's. Do not check yet.

**1...Kg3!** and the white king is in a cage. The rook check on d1 cannot be prevented; Rf8 only delays it by one move: **...Rd1+ Rf1 Rxf1#**.
:::

::: puzzle
lichess: auc6C
hint: Black is in check. One way out of it sets a trap.

**1...Kh6!** steps out of check and threatens ...g5 mate. White's queen can only give itself up: Qf4+ **g5+** Qxg5+ **fxg5#**.
:::

::: line
title: The quiet bishop
white: Lev Polugaevsky
black: Rashid Nezhmetdinov
event: Sochi, 1958
guess: b
guessfrom: 47
moves: 1.d4 Nf6 2.c4 d6 3.Nc3 e5 4.e4 exd4 5.Qxd4 Nc6 6.Qd2 g6 7.b3 Bg7 8.Bb2 O-O 9.Bd3 Ng4 10.Nge2 Qh4 11.Ng3 Nge5 12.O-O f5 13.f3 Bh6 14.Qd1 f4 15.Nge2 g5 16.Nd5 g4 17.g3 fxg3 18.hxg3 Qh3 19.f4 Be6 20.Bc2 Rf7 21.Kf2 Qh2+ 22.Ke3 {White hopes to trap the queen with Rh1.} Bxd5 23.cxd5 Nb4 24.Rh1 Rxf4!! {Black leaves the queen where it is.} 25.Rxh2 Rf3+ 26.Kd4 Bg7!! {The quiet move. Black is a whole queen down and gives no check. The threat is ...b5 and ...Nec6 mate, and White has a free move that cannot help.} 27.a4 c5+ 28.dxc6 bxc6 29.Bd3 Nexd3+ 30.Kc4 d5+ 31.exd5 cxd5+ 32.Kb5 Rb8+ 33.Ka5 Nc6+ 0-1
:::

::: story
title: The master who was never a grandmaster
dateline: Kazan · 1912–1974

**Rashid Nezhmetdinov** was orphaned young in the famine years after the Russian Revolution and grew up in Kazan. He became a master of two games, chess and Russian draughts, and won the championship of the Russian republic five times.

He rarely travelled abroad and never received the grandmaster title. Yet he had a winning score against Mikhail Tal, who admired him openly and used him as a trainer for the 1960 world championship match. His queen sacrifice against Polugaevsky, which you have just played through, is on almost every list of the greatest games ever played.
:::

::: key
When checks run out, imagine a free move. If one more move would win, look for a quiet move that prepares it and cannot be answered.
:::

# When not to force
summary: Every forcing move uses something up. If a threat is strong, keep it. If an exchange helps the opponent, wait.

Forcing moves are easy to calculate, and that makes them tempting. But a check can drive the king to a better square. A capture can develop the opponent's rook. A threat, once carried out, is no longer hanging over anybody.

Ask before you force:

- **Does it improve their position?** Exchanging on c6 may open the b-file for a rook.
- **Is it still there next move?** If the check will still be available later, it may be better later.
- **Does it end the tension on good terms?** The side that releases tension usually gives the other side the better structure.

::: quiz
fen: r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 1
q: White can play Bxf7+ here. After ...Rxf7, what has White gained?
+ Almost nothing: a bishop has gone for a pawn, and there is no follow-up
- A winning attack, because the king has moved
- Two pawns for the bishop
- The exchange

A check with nothing behind it is just a bad trade. Forcing moves need a second move ready.
:::

::: puzzle
lichess: L3JHr
hint: Black has many checks and captures. The best move is a rook move that adds one more attacker.

**1...Rh8!** brings the last piece in before anything is spent, threatening to come in on the h-file. After Kf1 the check **...Qh1+** wins a rook, because Ke2 leaves **a1** to the queen.
:::

::: quote
by: attributed to Emanuel Lasker

When you see a good move, look for a better one.
:::

::: fact
Lasker is usually given the credit for that saying, but versions of it were in print before he was born. The advice is old because the mistake is.
:::

::: key
Do not cash in a forcing move just because it is there. Keep the threat if it will still be good next move, and check whether forcing matters helps your opponent.
:::

# Forcing moves workout
summary: Ten positions. In each, write down every check, capture and threat before you move a piece.

Take your time. The method matters more than the speed: list the checks, then the captures, then the threats, and follow each one to the end.

::: puzzle
lichess: Uebcd
:::

::: puzzle
lichess: K3guQ

**f4+** Kf5 **g4+!** Kxg4 **Qxf6**. Two pawns are spent to pull the king away from the queen it was guarding.
:::

::: puzzle
lichess: NLJvY

**1...Rg3+!** The white rook has to take, and it leaves the h-file. It was the only piece stopping the pawn: **...h1=Q**.
:::

::: puzzle
lichess: 42Kxf

**1...g5+!** forks king and queen. If Kxg5, **...Bf6+** skewers them. If Qxg5, **...Bd2+** does the same on the other diagonal.
:::

::: puzzle
lichess: tYPXR

**1...Bb1+!** Ka1 **Bb2+!** Kxb1 **a2+** and the pawn queens. Both bishops are given away to clear one pawn's path.
:::

::: puzzle
lichess: KNQZK

**Rxh7+!** Kxh7 **Rh1+** and the knight on e7 covers g8 and g6. Black can only throw pieces in the way: Bh2 **Rxh2+** Qh4 **Rxh4#**. Anastasia's mate again.
:::

::: puzzle
lichess: 7jL56

**Rc8+** Kh7 **Qf5+** g6 **Qxf7+** Bg7 **Qg8#**. The quiet-looking first check drags the king to h7, where the light squares collapse.
:::

::: puzzle
lichess: GTbxv

**g5+** Kh5 **Qxh7+** Kxg5 **Qh4#**.
:::

::: puzzle
lichess: i3MY0

**Qe6+** Kh5 **g4+!** Kh4 **Qh6+** Kxg4 **Qh3#**. White gives the last pawn to bring the king back to g4.
:::

::: puzzle
lichess: LI2iZ

**Qf6+** Bg6 **Qf8+** Kh5 **g4+** Kh4 **Qh6+** Bh5 **Qxh5#**.
:::

::: key
List the checks, captures and threats first. Follow each to the end. Choose only after you have looked at them all.
:::

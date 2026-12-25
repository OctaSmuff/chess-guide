# How grandmasters see the board
summary: A famous experiment showed that masters do not see more moves than amateurs. They see the board differently. Try it yourself.

In the 1940s the Dutch psychologist and chess master **Adriaan de Groot** studied how players of different strength think. He asked grandmasters and club players to think aloud while choosing a move. To his surprise, the grandmasters did not look at more moves, or deeper, than the strong amateurs. What they did was **look at the right moves first**: their first impressions were simply better.

De Groot then showed players a real position for a few seconds and asked them to reconstruct it. Masters could do it almost perfectly; weaker players remembered only a few pieces. In 1973 the American researchers **William Chase and Herbert Simon** added the decisive twist: when the pieces were placed **at random**, the masters' advantage almost vanished.

The explanation is **chunking**. A master does not see 25 separate pieces; he sees a handful of familiar groups ("a castled king with the fianchetto", "a Carlsbad pawn structure", "rooks doubled on the c-file"), each stored in memory from thousands of games. Researchers have estimated that a grandmaster carries tens of thousands of such patterns.

Try the experiment. First a position from a world championship game, then the same pieces scattered at random.

::: recall
fen: 2r2qk1/r2n2p1/p3p2p/2pp4/4P3/Q7/PP2BPPP/2R2RK1 b - - 0 20
seconds: 6
title: From Fischer vs Spassky, 1972
:::

::: recall
fen: 2r2qk1/r2n2p1/p3p2p/2pp4/4P3/Q7/PP2BPPP/2R2RK1 b - - 0 20
seconds: 6
random: true
title: The same pieces, at random
:::

::: think
This is why the advice to study master games, solve thousands of puzzles and learn standard structures works: every pattern you store becomes a chunk that your intuition can recognise in a fraction of a second. "Intuition" in chess is mostly very fast pattern recognition.
:::

::: key
Grandmasters do not calculate more moves; they recognise patterns (chunks) that point to the right moves first. The way to build intuition is to store patterns: games, puzzles and structures.
:::

# Evaluating a position
summary: Before choosing a move, a strong player forms a judgement: who is better, why, and what the position needs. Here is how to build that judgement.

Every decision rests on an **evaluation**. Engines express it as a number in pawns: +1.00 means White is about a pawn better. Humans express it in words: "White is better because of the bishop pair and Black's weak d5 pawn", which is more useful, because it suggests a plan.

A practical evaluation checklist, in order of urgency:

1. **King safety and tactics.** Are there immediate threats, checks, captures? An exposed king outweighs almost everything.
2. **Material.** Who is ahead, and by what?
3. **Piece activity.** Whose pieces are better placed? Who has the initiative?
4. **Pawn structure.** Weaknesses, passed pawns, majorities.
5. **Space and key squares.** Outposts, open files, weak colour complexes.

Then ask the decisive question: **are the advantages temporary or permanent?** A lead in development must be used now; a better structure will still be there in the endgame. That tells you whether to act fast or play slowly.

::: quiz
fen: r1bq1rk1/pp2bppp/2n1pn2/8/3P4/2NB1N2/PP3PPP/R1BQ1RK1 w - - 0 1
q: In this isolated queen's pawn position, which description of White's advantages is most accurate?
+ Temporary: active pieces and attacking chances, which must be used before exchanges make the d4 pawn weak
- Permanent: the d4 pawn is a lasting strength
- None: Black is clearly better
- Material: White is a pawn up

White's activity is real but temporary. If enough pieces are exchanged, the isolated pawn becomes a long-term weakness. Hence the plan: attack, avoid trades, prepare d5.
:::

::: quote
by: José Raúl Capablanca

A good player is always lucky.
:::

::: key
Evaluate in order: king safety and tactics, material, activity, structure, space. Then decide whether your advantages are temporary (act now) or permanent (play slowly).
:::

# Practical play
summary: Games are won at the board, against a person, with a clock. Time management, psychology and etiquette all matter.

**The clock.** Tournament games are played with chess clocks: each player has a fixed amount of time, and losing on time loses the game. Most modern time controls add an **increment**: a few seconds added after each move. Good habits:

- Spend time on the **critical moments**: when the position changes character, when you are deciding a plan, or when there are sacrifices in the air.
- Play the **opening and obvious moves quickly** to save time for those moments.
- Avoid **time trouble**: most blunders in tournament chess happen with little time on the clock.

**The rules at the board.**

- **Touch-move**: if you deliberately touch one of your pieces, you must move it (if it has a legal move); if you touch an enemy piece, you must capture it if you can. To adjust a piece without moving it, say *"j'adoube"* (French: "I adjust") first.
- **Draw offers** are made after making your move and before pressing the clock.
- **Resign** by stopping the clocks, saying so, or offering your hand; never by leaving the hall and letting your clock run (although, as you saw, von Bardeleben did).

**Psychology.** Emanuel Lasker was famous for choosing moves that were hardest for his particular opponent, rather than objectively best. Fischer, on the other hand, said he believed only in good moves. Both views have something to them: play good moves, but choose, between moves of similar value, the one your opponent will like least.

::: quote
by: Magnus Carlsen

Some people think that if their opponent plays a beautiful game, it's OK to lose. I don't. You have to be merciless.
:::

The **Elo rating system** lets you predict results. Use the calculator below to see how ratings translate into expected scores and rating changes.

::: elo
:::

::: story
title: The Black Death
dateline: Vienna · 1873

**Joseph Henry Blackburne** took up chess at eighteen after reading about Paul Morphy. At his first great tournament, in Vienna in 1873, he played so fiercely that a writer called him *the Black Death of the chessboard*. The nickname stayed with him for fifty years.

He earned his living with exhibitions, a hundred or more every winter, blindfold and sighted, in towns all over Britain. He was still playing for the British title at the age of seventy-two, and shared first place.
:::

::: key
Use your clock on the critical moments and avoid time trouble. Know touch-move and the draw-offer etiquette. Between moves of equal value, pick the one your opponent will find hardest.
:::

# How to keep improving
summary: What to study at each stage, how to analyse your own games, and how to use engines without letting them think for you.

Improvement comes from a balance of activities. A plan that has worked for many players:

**Up to about 1400 (Beginner to Novice):** tactics, tactics, tactics. Solve puzzles every day, learn the basic mates, play longer games and review them for blunders.

**1400 to 1800 (Club player):** keep solving tactics. Add the opening principles of a small repertoire, the basic endgames (Lucena, Philidor, king and pawn), and play through annotated master games.

**1800 to 2200 (Expert):** positional play: structures, piece play, planning. Deeper endgames. Calculation exercises. Build a real repertoire from your own games.

**2200 and up (Master):** deep calculation, opening preparation, studying the games of the world's best, and especially honest analysis of your own games.

**Analyse your own games.** After every serious game, go through it **before** turning on an engine: write down where you think the critical moments were and what you were thinking. Only then check with the engine. The goal is not to find out what the engine would have played, but why you did not see it.

::: think
**Using engines well.** An engine tells you *what* is best, not *why*. Use it to check your analysis and to find tactical oversights, then ask yourself what pattern or principle you missed. Never let the engine replace your own thinking during study: if you look at its evaluation first, you learn nothing.
:::

::: story
title: Botvinnik's method
dateline: Moscow · 1930s–1960s

**Mikhail Botvinnik** was the first top player to treat chess preparation as a science. He kept notebooks of analysis, studied his opponents' games for weaknesses, played practice games under tournament conditions with training partners, and, unusually, published his own analysis so that others could find the mistakes in it. Later he ran a school whose pupils included three future world champions.

His central lesson to young players was that **honest self-criticism**, analysing your own losses and errors without excuses, is the engine of improvement.
:::

::: quote
by: José Raúl Capablanca

You may learn much more from a game you lose than from a game you win. You will have to lose hundreds of games before becoming a good player.
:::

::: story
title: Beating Karpov at thirteen
dateline: Reykjavik · March 2004

**Magnus Carlsen** was thirteen when he played in a blitz tournament in Reykjavik and beat the former world champion **Anatoly Karpov**. The next day, in the rapid event, he was paired with **Garry Kasparov**, the strongest player alive.

He had a winning position in the first game and let it go to a draw. Then he lost the second. Nine years later he was champion of the world.
:::

::: key
Study tactics at every level, add endgames and structures as you grow, and analyse your own games before consulting an engine. Ask the engine why, not just what.
:::

# Final exam
summary: Seven historic moments and a handful of questions drawn from the whole guide. Find what the masters found.

These are decisive moments from games and studies in this guide, and from the history of chess. Some are hard. Take your time, list your candidate moves, calculate, and blunder-check. A grandmaster's appreciation of chess means being able to find these moves, and understanding why they work.

::: puzzle
fen: 8/p3q1kp/1p2Pnp1/3pQ3/2pP4/1nP3N1/1B4PP/6K1 w - - 5 30
solution: Ba3 Qxa3 Nh5+ gxh5 Qg5+ Kf8 Qxf6+ Kg8 e7
rating: 2200
themes: deflection famous-game
goal: White to move and win
id: exam-botvinnik
hint: The black queen guards e7, the square in front of your passed pawn. Can you deflect it?

**Botvinnik–Capablanca, AVRO 1938.** **30.Ba3!!** deflects the queen from e7. After 30...Qxa3 31.Nh5+! gxh5 32.Qg5+ Kf8 33.Qxf6+ Kg8 34.e7, the pawn queens and Black's checks soon run out.
:::

::: puzzle
fen: r3r1k1/pp3pbp/1qp3p1/2B5/2BP2b1/Q1n2N2/P4PPP/3R1K1R b - - 3 17
solution: Be6
rating: 2300
themes: queen-sacrifice famous-game
goal: Black to move and win
id: exam-fischer-be6
hint: Your queen is attacked. Instead of saving it, create a mating net with discovered checks.

**Byrne–Fischer, 1956.** **17...Be6!!** gives up the queen. After 18.Bxb6 Bxc4+ 19.Kg1 Ne2+ 20.Kf1 Nxd4+ 21.Kg1 Ne2+ 22.Kf1 Nc3+ 23.Kg1 axb6 Black has far more than enough for the queen.
:::

::: puzzle
fen: 3r1rk1/pp2bpp1/4pn1p/q1p1N2P/3P1B2/8/PPP1QPP1/1K1R3R w - - 0 18
solution: Ng6
rating: 2100
themes: sacrifice attack famous-game
goal: White to move: find the sacrifice that breaks open the king
id: exam-carlsen-ng6
hint: Black's king is shielded by the f7 and g7 pawns. A knight sacrifice opens the f-file and the e6 square.

**Carlsen–Ernst, 2004.** **18.Ng6!** fxg6 19.Qxe6+ Kh8 20.hxg6, and the attack crashes through after further sacrifices on h6.
:::

::: puzzle
fen: 4q2k/2r1r1p1/4Pn1p/p1p2R2/P2pQ2P/1P1B1R2/6P1/6K1 w - - 9 38
solution: Rxf6 gxf6 Rxf6
rating: 2000
themes: exchange-sacrifice attack famous-game
goal: White to move and win
id: exam-fischer-rxf6
hint: The knight on f6 is Black's last defender.

**Fischer–Spassky, game 6, 1972.** **38.Rxf6!** gxf6 39.Rxf6, with threats against h6 and the king that Black cannot meet.
:::

::: puzzle
fen: 5rk1/pp4pp/4p3/2R3Q1/3n4/2q4r/P1P2PPP/5RK1 b - - 1 23
solution: Qg3
also: Qb4 Qa3 Qe3 Qb2
rating: 1800
themes: queen-sacrifice famous-game
goal: Black to move: Black is winning already. Find the knockout blow
id: exam-marshall
:::

::: puzzle
fen: 7K/8/k1P5/7p/8/8/8/8 w - - 0 1
solution: Kg7
rating: 1800
themes: endgame-study draw
goal: White to move and draw
id: exam-reti
tb: draw
:::

::: puzzle
fen: 8/8/1KP5/3r4/8/8/8/k7 w - - 0 1
solution: c7 Rd6+ Kb5 Rd5+ Kb4 Rd4+ Kb3 Rd3+ Kc2 Rd4 c8=R Ra4 Kb3
also: Kb6@3 Kc3@4 Kb5@4 Kb3@6 Kc3@6
tb: win
rating: 2000
themes: endgame-study underpromotion
goal: White to move and win
id: exam-saavedra
:::

::: quiz
kicker: Exam question
q: Which of these is the strongest reason to play an exchange sacrifice?
- You want to simplify into an endgame
+ It destroys the pawn cover of the enemy king or removes a dominant piece
- Rooks are worth less than bishops in general
- It is always good to unbalance the position

Exchange sacrifices buy something lasting: an attack, a dominant minor piece, a passed pawn, or the end of the opponent's counterplay.
:::

::: quiz
kicker: Exam question
q: In a rook ending, your king is in front of the enemy pawn on your back rank. Where does your rook belong until the pawn reaches your third rank?
+ On your third rank, cutting off the enemy king (the Philidor defence)
- On your back rank next to your king
- Behind the enemy pawn
- In front of the pawn

The Philidor defence: rook on the third rank until the pawn arrives, then checks from behind.
:::

::: quiz
kicker: Exam question
q: You have the isolated queen's pawn. Which plan is usually right?
+ Keep pieces on, attack, and prepare the d5 break
- Exchange pieces and head for the endgame
- Blockade your own pawn with a knight on d5
- Push the queenside pawns

With the IQP, activity is your compensation; exchanges favour the defender.
:::

::: quote
by: William Napier

Of chess it has been said that life is not long enough for it, but that is the fault of life, not chess.
:::

::: key
You have travelled from the moves of the pieces to the decisive moments of world championship games. The rest of the journey is the same as every master's: play, analyse, solve, and keep storing patterns.
:::

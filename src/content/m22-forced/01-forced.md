# The only move
summary: In a forced position one move holds and everything else loses. Learning to recognise that moment saves games.

A **forced position** is one where you have no real choice. There may be thirty legal moves, but only one of them keeps you in the game. Annotators mark such a move with a small box, □, meaning *only move*.

These positions feel uncomfortable, and that is why they are worth training. Many players look for a *good* move, fail to find one, and play something natural that loses. In a forced position the right question is different: **which moves do not lose at once?** Cross out the losers one by one. If one move is left, play it, even if it looks ugly.

::: view
fen: 8/4k3/8/3KP3/8/8/8/8 b - - 0 1
arrows: e7d7:green
marks: d8:red e8:red f8:red f7:red
tb: draw
caption: Black to move. Five legal king moves; four lose and one draws. Only 1...Kd7 keeps the white king from taking the opposition in front of its pawn.
:::

::: puzzle
fen: 8/8/8/8/5k2/7p/5K2/8 w - - 0 1
solution: Kg1
rating: 800
alts: Kf1
themes: only-move pawn-endgame
goal: White to move: hold the draw
hint: Where must your king be when the pawn arrives on h2?
tb: draw

**Kg1** (or Kf1) keeps the king near h1, and a rook's pawn cannot be queened against a king in the corner. Ke1 or Ke2 loses, because Black's king reaches g2 or g3 first.
:::

::: puzzle
lichess: 5xLuY
hint: You must take the rook. The real test comes on your next move.

**Kxb3** Kd6 and now **Kb4!** is the only winning move. After Kc6, **Kc4** takes the opposition. Advancing the pawn too early, or stepping to a4 or c4 at once, lets Black draw.
:::

::: puzzle
lichess: 03cWT
hint: Two forced moves in a row: first take, then hold your ground.

**1...Kxb3** Kd3 brings White's king closer, but Black is in time: **...a5** Kd2 **...Kb2**. The king guards the way to a1, and the pawn walks in.
:::

::: story
title: Five months without a winner
dateline: Moscow · 1984–85

The world championship match that began in September 1984 was to go on until one player had won six games. After nine games **Anatoly Karpov** led **Garry Kasparov** 4–0. One more loss or two and it would be over.

Kasparov stopped trying to win. For game after game he played the move that did not lose. There were seventeen draws in a row. Karpov won once more, then could not land the last blow, and Kasparov began to win. After 48 games and five months, with the score 5–3 and Karpov visibly thinner, the president of FIDE, **Florencio Campomanes**, stopped the match without a result. In the new match later that year, Kasparov became champion.
:::

::: key
When you are in trouble, do not search for a good move. Cross out the moves that lose at once, and play what is left.
:::

# Defending by force
summary: The best defence is often a forcing move of your own. A check, a capture or a counter-threat can break an attack before it lands.

Passive defence means covering every weak square and hoping. It sometimes works. But when the attack is a forced sequence, one forcing move of **yours** in the middle of it can end it. Give a check that wins a tempo. Take the piece that matters. Offer a queen trade the attacker cannot refuse.

Look for these in this order:

1. **Take the attacker.** Is the dangerous piece hanging?
2. **Trade queens.** Most attacks die with them.
3. **Counter-check.** A check when you are lost for a tempo gives you one.
4. **Give something back.** Material is only worth having if you live to use it.

::: puzzle
lichess: 2BMAn
hint: White threatens mate on h7. You have one check, and one square that defends h7.

**1...Qxa1+!** comes first, because it is check and wins a rook. Then **2.Kg2 Nf8!** covers h7. Played the other way round, Black would only have a knight on f8 and no extra rook.
:::

::: puzzle
lichess: I1GXF
hint: The queens face each other. Which side is helped by a trade?

**1...Qxh6+!** Kxh6 **a5** and the pawn race is won by one step. Count it: Black's pawn queens first.
:::

::: puzzle
lichess: DwTSc
hint: You are in check from the queen, and there is a rook hanging on c8. Take the queen anyway.

**1...Bxf7** 2.Rxc8+ **Kg7** and Black still has a queen and an attack, while White has no queen at all. The check on c8 looked frightening, but it was the last one.
:::

::: quiz
q: You are two pawns up. Your opponent has sacrificed for an attack and offers no draw. You can keep both pawns and defend passively, or return them and trade queens into an equal-looking ending where you are still slightly better. What do strong players usually choose?
+ Return the pawns and trade queens
- Keep the pawns at all costs
- Attack on the other side at once
- Repeat moves

Giving material back at the right moment is one of the most reliable defensive tools. Steinitz and Lasker used it constantly.
:::

::: story
title: The man who could not hear
dateline: Seville · 1971

**Tigran Petrosian**, the best defender of his age, was hard of hearing and wore a hearing aid. In 1971 he played a Candidates match in Seville against the young German grandmaster **Robert Hübner**, in a hall with a lot of noise from the street.

Petrosian could simply switch the noise off. Hübner could not. After losing the seventh game he left the match altogether, and Petrosian went through to the next round.
:::

::: key
Defend with forcing moves when you can: take the attacker, trade queens, give a check, or give material back to break the attack.
:::

# Mate against the best defence
summary: A forced mate is only forced if it works against every reply. The defender's job is to make it as long as possible.

When you announce mate in four, you are claiming something strong: **whatever they play, it is mate in four at the latest.** So you must look at every defence, not only the ones that make your idea look good. The defender will throw in pieces, give away the queen, and block with checks.

A practical way to do it: at each step list the legal replies. In a mating attack there are usually one or two. When there are more, look for the reply that **gives the king air** first, because that is the one that breaks combinations.

::: puzzle
lichess: 8g2AV
hint: Start with the knight. Which squares does it take from the king?

**Nc6+** Kc8 **Rh8+** Rd8 **Rxd8+** Kb7 **Rb8#**. The knight on c6 covers b8 and d8, the pawn on b5 covers a6, and the rook does the rest.
:::

::: puzzle
fen: r5rk/5p1p/5R2/4B3/8/8/7P/7K w - - 0 1
solution: Ra6+ f6 Bxf6+ Rg7 Rxa8#
mate: 3
rating: 1500
themes: mate-in-3 discovered-attack
goal: White to move: mate in 3
hint: The rook on f6 blocks its own bishop. Move it, with the biggest threat you can find.
id: m22-ra6

**Ra6+!** uncovers the bishop and attacks the rook on a8 at once. Black can only block: f6 **Bxf6+** Rg7 **Rxa8#**. The corner king, the open long diagonal and the undefended back rank all count together.
:::

::: puzzle
fen: 6k1/pp4p1/2p5/2bp4/8/P5Pb/1P3rrP/2BRRN1K b - - 0 1
solution: Rg1+ Kxg1 Rxf1#
mate: 2
rating: 1600
themes: mate-in-2 double-check sacrifice
goal: Black to move: mate in 2
hint: Black has two rooks and two bishops around a trapped king. Use the most forcing check, even if it costs a rook.
id: m22-rg1

**1...Rg1+!!** 2.Kxg1 **Rxf1#**. When the second rook leaves f2, the bishop on c5 gives check as well. It is a double check, the bishop on h3 guards both the rook and g2, and the king has nowhere to go.
:::

::: story
title: The mathematics teacher
dateline: Netherlands · 1935

**Max Euwe** taught mathematics at a girls' school in Amsterdam and played chess in his free time. In 1935 he challenged **Alexander Alekhine** for the world championship, in a match that moved from town to town around the Netherlands.

Alekhine started strongly and led by three points early on. Euwe, who trained for the match like an athlete, came back and won 15½–14½. He was the last amateur to hold the title. Two years later he gave Alekhine a rematch, lost it, and went back to teaching. In 1970 he became president of FIDE.
:::

::: key
A forced mate must work against every reply. Look first at the defence that gives the king more room.
:::

# Perpetual check
summary: If you can give checks for ever, the game is drawn, however far behind you are.

**Perpetual check** is the lost player's best friend. If the king cannot escape a series of checks, the position will repeat three times and the game is a draw. It does not matter if you are a rook down.

It usually needs a queen and an open king. The classic pattern is two squares: the queen checks from one, the king steps aside, and the queen checks from the other.

::: puzzle
fen: 6k1/5pp1/8/7Q/8/8/1r3qPP/3R3K w - - 0 1
solution: Rd8#
mate: 1
rating: 500
themes: mate-in-1 back-rank
goal: White to move. Before you look for a draw, look for more
hint: Check the back rank.
id: m22-look-first

**Rd8#**. A reminder before we start: always look for a win before you settle for a perpetual.
:::

::: puzzle
fen: 6k1/6p1/8/7Q/8/8/qr4PP/7K w - - 0 1
solution: Qe8+ Kh7 Qh5+ Kg8 Qe8+
rating: 1000
themes: saving-the-game perpetual-check
goal: White to move and draw
hint: You are a rook down and Black threatens mate on the first rank. You have two checks.
id: m22-perpetual

**Qe8+** Kh7 **Qh5+** Kg8 **Qe8+** and so on. The pawn on g7, which should protect the king, takes away an escape square, and neither black piece can get between queen and king.
:::

The most famous forced draw in chess is a hundred and fifty years old. Black sacrifices nearly everything to drag White's king across the board, and White, a queen ahead, cannot stop the checks.

::: line
title: The Immortal Draw
white: Carl Hamppe
black: Philipp Meitner
event: Vienna, 1872
guess: b
guessfrom: 5
moves: 1.e4 e5 2.Nc3 Bc5 3.Na4 {White wants to win the bishop for a knight.} Bxf2+!? 4.Kxf2 Qh4+ 5.Ke3 Qf4+ 6.Kd3 d5 7.Kc3 Qxe4 8.Kb3 Na6 9.a3 Qxa4+!! {[[e4a4]]} 10.Kxa4 Nc5+ 11.Kb4 a5+ 12.Kxc5 Ne7! {A quiet move, a queen down. Black threatens mate with ...b6+ and ...Bd7.} 13.Bb5+ Kd8 14.Bc6! {The only move. It blocks the way out for Black's attack.} b6+ 15.Kb5 Nxc6 16.Kxc6 {16.Ka4 allows ...Nd4 and mate.} Bb7+! {The bishop cannot be taken: 17.Kxb7 Kd7 and ...Rhb8 mates.} 17.Kb5 Ba6+ 18.Kc6 Bb7+ {Neither side can leave the circle.} 1/2-1/2
:::

::: story
title: The first game in space
dateline: Earth orbit · 9 June 1970

The Soviet spacecraft **Soyuz 9** carried two men, Andriyan Nikolayev and Vitaly Sevastyanov, on what was then the longest space flight ever made. On a rest day they played a game of chess against mission control, where the head of cosmonaut training, Nikolai Kamanin, and the cosmonaut Viktor Gorbatko had the black pieces.

It was the first game known to have been played between space and Earth. It ended in a draw, with a queen and five pawns each. Sevastyanov, a keen player, later became president of the Soviet Chess Federation.
:::

::: key
When you are lost, look for two squares from which your queen can check for ever. When you are winning, make sure your opponent has none.
:::

# Stalemate as a weapon
summary: If your king has no moves, look for a way to lose everything else. A rook that insists on being taken can save half a point.

Stalemate is usually a beginner's accident. For the defender it can be a plan. The recipe has two parts:

1. Your king has **no legal move**.
2. Your remaining pieces can be **given away with check**, so that the opponent has to take them.

A rook doing this is called a **desperado rook**, or a *mad rook*. It gives check after check next to the enemy king, and it cannot be taken without stalemate.

::: puzzle
fen: 7R/8/8/8/8/1k6/p1r5/K7 w - - 0 1
solution: Rb8+ Kc3 Rb3+
alts: Rh3+ Rh1 Rc8 Rb2@2 Rb5@2 Rb6@2 Rb7@2 Ra8@2 Rc8+@2 Rd8@2 Re8@2 Rf8@2 Rg8@2 Rh8@2
rating: 1400
themes: saving-the-game stalemate
goal: White to move and draw
hint: Your king cannot move. What if your rook disappeared?
id: m22-mad-rook
tb: draw

**Rb8+!** Kc3 **Rb3+!** and if the king takes, it is stalemate. If the king runs, the rook follows and keeps checking. The white king in the corner never needs to move.
:::

::: puzzle
fen: 7k/8/6K1/8/8/8/8/5Q2 w - - 0 1
solution: Qf8#
mate: 1
rating: 400
themes: mate-in-1 stalemate
goal: White to move: win, and do not spoil it
hint: Which queen moves would leave Black with no legal move and no check?
id: m22-avoid

**Qf8#**. Moves such as Qf7 are stalemate. The winning side has to think about stalemate every single move when the other king is alone.
:::

::: play
fen: 8/8/8/4k3/3q4/8/8/1K6 w - - 0 1
side: b
goal: mate
limit: 14
level: 300
title: Win without stalemate
goaltext: You are Black. Mate the lone king with your king and queen, and never stalemate it
:::

::: story
title: Six moves and good night
dateline: Biel · 1988

In 1988 the eighteen-year-old Indian star **Viswanathan Anand** played the Colombian grandmaster **Alonso Zapata** at Biel. They followed an opening known to both of them, 1.e4 e5 2.Nf3 Nf6 3.Nxe5 d6 4.Nf3 Nxe4 5.Nc3, and Anand replied **5...Bf5**, a move he had seen in another grandmaster game.

Zapata played **6.Qe2** and the pinned knight on e4 cannot be saved: 6...Qe7 7.Nd5 wins. Anand resigned on the spot. Twelve years later he was world champion, and he won the title five times. One forced line, copied without checking, is a cheap lesson if you learn it at eighteen.
:::

::: key
If your king cannot move, try to give away everything else with check. If you are winning, check for stalemate before every move.
:::

# Zugzwang: forced to move
summary: In zugzwang you would be fine if you could pass. You cannot, and every move makes things worse.

You met **zugzwang** in the king and pawn endings. Here is the general idea. Most of the time having the move is an advantage. In some positions it is a burden: every piece stands on its best square, and any move has to spoil something.

If **both** sides would be in zugzwang if it were their turn, the position is called a **mutual zugzwang**. Endgame theory is full of them, and whole games turn on who has to move first.

::: view
fen: 8/8/8/2Kp4/3Pk3/8/8/8 w - - 0 1
arrows: c5d5:red e4d4:red
tb: loss
caption: The *trébuchet*. Each king attacks one pawn and guards the other. Whoever is to move must step away and loses the pawn and the game. White to move loses; Black to move loses.
:::

::: puzzle
lichess: KnKCE
hint: Do not rush to d5. Who will be to move when the kings meet?

**Kd6!** The natural Kd5? runs into Kf4, and White is the one in zugzwang. After **Kd6** Kf4 **Kd5!** it is Black who has to move, and the e5 pawn falls.
:::

::: puzzle
lichess: TEbuV
hint: The bishop on e7 holds everything together. Make it move.

**Ke8!** attacks the bishop without a check. It has to stay on the diagonal that guards f6 and also block the e-pawn. It cannot do both: Bd8 **Kxd8** and the e-pawn goes through.
:::

::: puzzle
lichess: Uv6Sh
hint: Take the good square before White's king does.

**1...Ke4** Kf2 **Kd3** and White is running out of moves. The king shuffles until e3 falls.
:::

::: puzzle
lichess: nVDzt
hint: Your king has to let the black king out, but only onto one square.

**Kf3** Kg1 **Kxg3** and the last pawn decides.
:::

::: key
In zugzwang the obligation to move is the problem. In endings, always ask: what would happen if it were the other side's turn?
:::

# Zugzwang with a full board
summary: Zugzwang in the middlegame is rare and terrifying. The most famous case ended with most of the pieces still on the board.

In an ending there are few pieces, so running out of good moves is natural. In a middlegame there is nearly always some harmless move. Nimzowitsch showed that you can take even those away.

In this game he gave up a knight for two pawns, planted his pieces on the squares around White's king, and then played a little pawn move, **25...h6**. White had a queen, two rooks, two bishops and a knight, and no safe move with any of them.

::: line
title: The Immortal Zugzwang Game
white: Friedrich Sämisch
black: Aron Nimzowitsch
event: Copenhagen, 1923
guess: b
guessfrom: 35
moves: 1.d4 Nf6 2.c4 e6 3.Nf3 b6 4.g3 Bb7 5.Bg2 Be7 6.Nc3 O-O 7.O-O d5 8.Ne5 c6 9.cxd5 cxd5 10.Bf4 a6 11.Rc1 b5 12.Qb3 Nc6! 13.Nxc6 Bxc6 14.h3 Qd7 15.Kh2 Nh5 16.Bd2 f5 17.Qd1 b4! 18.Nb1 {The knight goes home. It never comes out again.} Bb5 19.Rg1 Bd6 20.e4 {White thinks he is winning a piece.} fxe4! 21.Qxh5 Rxf2 {For the knight Black has two pawns, the seventh rank and most of the board.} 22.Qg5 Raf8 23.Kh1 R8f5 24.Qe3 Bd3 25.Rce1 h6!! {[[d3b1 f2g2]] A quiet end. After 26.Bc1 comes ...Bxb1. After 26.Kh2 or 26.g4, ...R5f3 wins the queen, because Bxf3 allows ...Rh2 mate. The few pawn moves on the queenside soon run out.} 0-1
:::

::: story
title: The name of the game
dateline: Copenhagen · 1923–1925

The title *Immortal Zugzwang Game* was not invented by a journalist. **Nimzowitsch** himself put it into print in a Viennese chess magazine in 1925, saying that this was what people called it in Danish chess circles. He knew what the comparison with Anderssen's *Immortal Game* would do for its fame.

Critics have pointed out ever since that White is not strictly in zugzwang, because Black also has real threats. The name has survived every argument.
:::

::: quiz
q: In the final position White is a piece up for two pawns. Why does he resign?
+ Every useful move loses something at once, and the pawn moves run out
- He is mated next move
- He has lost on time
- He has no legal moves

There are legal moves, plenty of them. There is just not a good one.
:::

::: key
In the middlegame you create zugzwang by taking away the opponent's useful squares first, then their waiting moves.
:::

# Forcing a won ending
summary: The cleanest way to win is often a forced series of trades that ends in a position you know is won.

Endgame knowledge pays off long before the endgame. If you know that a certain pawn ending is won, you can aim for it with forced trades from ten moves away, and stop calculating the moment you reach it. This is called **liquidation**.

Before trading into a pawn ending, count carefully. King and pawn endings are the least forgiving of all: there are no pieces left to repair a mistake.

::: puzzle
lichess: gKt8E
hint: A queen check that also attacks along the diagonal.

**Qb5+** skewers king and queen on the diagonal from b5 to f1. After **Qxf1** nothing is left to do.
:::

::: puzzle
lichess: KK9a4
hint: Trade rooks on your terms.

**f3+!** hits the king that protects the rook on f5. If the king steps away, White takes on f5. If Rxf3, then **Rxf3** and White is simply a rook up.
:::

::: puzzle
lichess: YxE3C
hint: Both sides have a pawn close to queening. Count, then check who can stop whom.

**h7!** f2 **Ke2!** f1=Q+ **Kxf1** and White's own pawn queens next. The king steps close enough to pick up the new queen.
:::

::: puzzle
lichess: PW9TH
hint: The a7 pawn is doomed. The question is which move wins the race to protect your own.

**a4!** Kc3 **a5** Kb4 **a6!** and White's king takes on a7 in time to escape via b8. If White takes the pawn at once, Black's king gets back to c7 and shuts the white king in.
:::

::: story
title: A flaw in the machine
dateline: Buenos Aires · 1927

Before their 1927 match, **Alexander Alekhine** had never beaten **José Raúl Capablanca** in a single game. Hardly anyone gave him a chance. Alekhine studied Capablanca's games for a long time, looking for a flaw in the *human chess machine*, and decided that he was a little careless in positions that looked simple.

So Alekhine did not try to attack him wildly. He played solid queen's pawn openings, thirty-two of the thirty-four games being Queen's Gambits, and beat him in long endings. The match lasted from September to late November. When it was over, Alekhine had won six games to three.
:::

::: key
If you know an ending is won, you can steer for it by force. Learn a few endings well and your middlegame decisions become easier.
:::

# Setting problems when you are lost
summary: A lost position is still a contest. The best swindlers make the opponent choose, again and again.

If you are losing and you simply make reasonable moves, you will lose reasonably. A **swindle** is an honest attempt to make the win difficult. The opponent has to stay careful for thirty more moves; you need only one mistake.

What works:

- **Keep pieces on.** Complications need pieces.
- **Make threats, even small ones.** Every threat has to be seen.
- **Offer choices.** A position with one good move among three natural ones is ideal. A position with one obvious move helps the winner.
- **Head for drawn endings.** Wrong bishop, rook's pawn, opposite-coloured bishops, rook endings a pawn down.
- **Watch the clock, theirs and yours.**

::: puzzle
lichess: FTHQX
hint: You are down in the count but there is a check that wins a piece.

**Nh5+** forks king and bishop. Kg6 **Nxg3** and White is back in the game.
:::

::: puzzle
lichess: ZK71B
hint: Look for a queen check that attacks a second piece.

**Qg5+** Kh8 **Qxf6+** wins back the knight, and with it the balance.
:::

::: quiz
q: You are a pawn down in a rook ending and your opponent is short of time. Which approach gives the best practical chances?
+ Activate your rook and king, even at the cost of another pawn
- Defend every pawn passively
- Trade rooks as soon as possible
- Move quickly without thinking

An active rook sets a new problem every move. A pawn ending a pawn down is usually just lost.
:::

::: story
title: The upside-down rook
dateline: Montreal · 2017

The 2017 Canadian championship came down to a blitz play-off between **Bator Sambuev** and **Nikolay Noritsyn**. With seconds left, Noritsyn pushed a pawn to the last rank and needed a queen. There was no queen by the board. Sambuev was holding it in his hand. Noritsyn took a rook, put it down upside down, said "queen" and played on.

The arbiter ruled that an upside-down rook is a rook. Noritsyn lost the game and the title. If you need a queen and cannot find one, stop the clock and ask.
:::

::: key
When you are lost, do not wait. Keep pieces, make threats and give your opponent real choices.
:::

# Forced positions workout
summary: Find the only move. In each position everything else loses, or lets the win slip.

These are all real positions where a single move changes the result. Before you move, say aloud what you would lose by playing something natural.

::: puzzle
lichess: yrGId

**f3!** exf3 **Kxf3** Ke1 **Ke3** and the white king wins the race to the f5 pawn. The two king moves, 1.Kd4 and 1.Kd2, both lose.
:::

::: puzzle
lichess: K5UnX
:::

::: puzzle
lichess: Uj38n

**1...g4+** Kf2 **Kh2!** keeps White's king out. The knight on a3 is far away from both pawns.
:::

::: puzzle
lichess: b7MSI

**1...Kc5** and the white king has to step back: Kd2 **Kxc4**.
:::

::: puzzle
lichess: 5b5n2

**Kh6!** Kd7 **a7!** Bxa7 **g7**. One bishop cannot stop pawns on both sides of the board.
:::

::: puzzle
lichess: GotJY

**d7+** Kd8 **e7+!** Kxd7 **Kf7** Nc6 **e8=Q+**. The first pawn is a decoy for the second.
:::

::: puzzle
lichess: viMVN

**Rb2+** Kf1 **Kf3!** and mate on b1 is threatened. Black's rook is shut in the corner behind its own king and has no good way out.
:::

::: puzzle
lichess: 0TwGh

**Rg5+!** Kh4 **Kxf2** Kxg5 **f7** and the pawn queens. White trades rooks so that the black king ends up one step too far away.
:::

::: key
Cross out the moves that lose. When only one is left, you have found your move, and you have not wasted time on the rest.
:::

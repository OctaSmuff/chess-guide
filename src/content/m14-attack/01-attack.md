# When to attack the king
summary: An attack on the king needs a reason: more attackers than defenders, open lines, or a weakness. Without one, it bounces off.

Steinitz's rule from the strategy module applies with full force here: **attack only when you have an advantage in the area of the attack**. Before launching an attack on the king, count:

1. **Attackers versus defenders.** How many of your pieces can reach the enemy king's area quickly? How many of theirs defend it? An attack with three pieces against one defender usually works; two against three usually does not.
2. **Lines.** Are there open or half-open files and diagonals towards the king? If not, can pawn moves or sacrifices open them?
3. **Weaknesses.** Has the defender's pawn cover been loosened (...h6, ...g6, ...f6)? Is a key defender, such as the knight on f6 or the dark-squared bishop, missing?
4. **The centre.** A flank attack succeeds best when the centre is closed or stable. If the centre is open, the defender can counterattack there.

::: quote
by: Mikhail Tal

There are two types of sacrifices: correct ones and mine.
:::

::: story
title: The magician from Riga
dateline: Riga and Moscow · 1950s–1990s

**Mikhail Tal** became world champion in 1960, at 23, by beating Mikhail Botvinnik. He was the most daring attacker the game has seen: he sacrificed pieces on intuition, trusting that his opponents would not find their way through the complications in the time available. Analysts sometimes proved later that a sacrifice was not sound, but over the board, his opponents almost never did.

Tal was in poor health for most of his life, with serious kidney problems, and lost the return match to Botvinnik a year later. But he remained a top player for three decades, and in the early 1970s he went more than eighty consecutive tournament games without a loss. He was also one of the warmest and funniest people in the chess world, loved even by those he beat.
:::

::: key
Attack when you have more attackers than the opponent has defenders, open lines towards the king, and a stable centre. Otherwise improve first.
:::

# The Greek gift
summary: The most famous sacrifice in chess: the bishop takes on h7 with check, the knight jumps to g5 and the queen arrives on h5.

The **Greek gift** is the classic bishop sacrifice **Bxh7+** against a castled king. The usual follow-up is **Kxh7 Ng5+**, and then **Qh5**, threatening mate on h7. Gioachino Greco published examples in the early 17th century. The name is a nod to the Trojan horse, the original Greek gift: a present that turns out to be deadly.

::: view
fen: 5rk1/5ppp/4p3/4P3/8/3B1N2/8/3Q4 w - - 0 1
lenient: true
arrows: d3h7:red f3g5 d1h5:blue
caption: The Greek gift in skeleton form. The bishop takes on h7, the knight checks from g5, the queen comes to h5. The pawn on e5 matters: it takes away f6 from a black knight.
:::

The sacrifice usually works when **all** of these are true:

- White's bishop on d3, knight on f3 and queen can reach h5 (or another route to the h-file) quickly.
- Black has **no knight on f6** to defend h7 (often an e5 pawn has driven it away).
- **g5 is not controlled** by Black: no bishop on e7, no pawn on h6, no queen covering it.
- Black cannot easily bring a defender to the kingside or play ...f5 or ...Nf6 in time.
- After ...Kg6, the most stubborn defence, White has extra resources: an h-pawn ready to advance, a rook that can lift to the h-file, or a queen check from d3 or g4.

::: quiz
q: Black's bishop stands on e7 in a position where Bxh7+ is possible. Why is that bad news for White's sacrifice?
+ The bishop defends g5, so after Kxh7 the knight cannot safely check there
- The bishop defends h7 directly
- The bishop can block the queen on h5
- It isn't: the bishop makes no difference

The knight check on g5 is the heart of the Greek gift. If a bishop on e7 (or a pawn on h6) covers g5, the follow-up fails and White has simply given away a bishop.
:::

::: tip
The Greek gift must be calculated, not played on faith. Before sacrificing, check the three king moves after Ng5+: ...Kg8, ...Kg6 and ...Kh6. If you can see a strong continuation against each one, play it.
:::

::: key
The Greek gift, Bxh7+ Kxh7 Ng5+ and Qh5, works when Black's f6 knight is gone, g5 is uncovered and Black cannot bring defenders in time. Check all three king replies before you sacrifice.
:::

# Pawn storms and opposite-side castling
summary: When the kings castle on opposite wings, the pawns become battering rams. Every tempo matters, because both attacks race.

When both kings have castled on the **same side**, a pawn storm against the enemy king also exposes your own. But when the kings castle on **opposite sides**, the pawns in front of the enemy king are **not** in front of yours. Each side can throw its pawns forward without risk, and the game becomes a **race**.

::: line
title: A race in the Yugoslav Attack
moves: 1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be3 Bg7 7. f3 O-O 8. Qd2 Nc6 9. Bc4 Bd7 10. O-O-O {Opposite-side castling. White's plan: h4-h5, open the h-file, trade the g7 bishop with Bh6, and mate on h7.} Rc8 11. Bb3 Ne5 12. h4 Nc4 13. Bxc4 Rxc4 {Black uses the c-file and will sacrifice the exchange on c3 if needed to break open White's king.} 14. h5 Nxh5 15. g4 Nf6 16. Bh6 {Trading off Black's best defender of the dark squares.}
:::

Principles for the race:

- **Open a file** towards the enemy king as fast as possible, even at the cost of a pawn or the exchange.
- **Trade the defenders**: especially the fianchettoed bishop (Bh6 against ...Bg7).
- **Do not waste time defending** unless the opponent's threat is faster than yours. Count the moves: whose mate arrives first?
- **Bring pieces, not just pawns.** Pawn storms open lines; pieces deliver mate.

::: quiz
q: In an opposite-side castling race, your opponent threatens to open a file against your king in two moves, and your attack needs three. What is usually right?
+ Spend one move slowing their attack, then continue yours
- Ignore it and continue your attack anyway
- Resign
- Castle again

Count tempi. If your opponent is faster, a single well-chosen defensive move (blocking a file, trading an attacker) can win the race. If you are faster, every defensive move wastes your advantage.
:::

::: key
With opposite-side castling, both sides storm with pawns and the race is decided by tempi. Open files fast, trade the key defenders, and count who mates first.
:::

# Sacrifices to open the king
summary: Rook, bishop and queen sacrifices that rip away the pawn cover: on h7, g7, f7 and h6.

When the pawn cover is intact and defended, the attacker often has to **sacrifice material** to break through. The commonest targets:

- **h7 (h2)**: Bxh7+ (the Greek gift) or a rook sacrifice on the h-file.
- **g7 (g2)**: Rxg7+ or Bxg7, especially against a fianchetto, or after the dark bishop has been traded.
- **f7 (f2)**: the weak point from the opening, often with Bxf7+ or Nxf7.
- **h6 (h3)**: Bxh6, when Black has played ...h6, to shatter the shield.

::: puzzle
fen: 3q1r1k/6pp/8/8/2B5/7R/5PP1/3Q2K1 w - - 0 1
solution: Rxh7+ Kxh7 Qh5#
mate: 2
rating: 1000
themes: sacrifice h-file mate-in-2
goal: White to move: mate in 2
hint: The h-file is half open. The bishop already guards g8.

**Rxh7+!** Kxh7 **Qh5#**. The bishop on c4 takes away g8, and the queen covers g6 and the whole h-file.
:::

::: story
title: Lasker's double bishop sacrifice
dateline: Amsterdam · 1889

The young **Emanuel Lasker**, five years before he became world champion, played a game against Johann Bauer that introduced a new pattern to chess: he sacrificed **both** bishops, one on h7 and one on g7, stripping Black's king of all its pawn cover. Then his queen and rook finished the job.

The idea has been repeated in grandmaster games ever since, and players still call it *Lasker's combination*.
:::

::: line
title: Lasker vs Bauer: two bishops for a king
white: Emanuel Lasker
black: Johann Bauer
event: Amsterdam, 1889
guess: w
guessFrom: 28
moves: 1. f4 d5 2. e3 Nf6 3. b3 e6 4. Bb2 Be7 5. Bd3 b6 6. Nc3 Bb7 7. Nf3 Nbd7 8. O-O O-O 9. Ne2 c5 10. Ng3 Qc7 11. Ne5 Nxe5 12. Bxe5 Qc6 13. Qe2 a6 14. Nh5 {Offering the knight to deflect Black's last kingside defender.} Nxh5 15. Bxh7+! {The first bishop.} Kxh7 16. Qxh5+ Kg8 17. Bxg7! {The second bishop.} Kxg7 18. Qg4+ Kh7 19. Rf3 {The rook swings to the h-file. Black must give up the queen to stop mate.} e5 20. Rh3+ Qh6 21. Rxh6+ Kxh6 22. Qd7 {Forking the two bishops. White wins material and the game.} Bf6 23. Qxb7 Kg7 24. Rf1 Rab8 25. Qd7 Rfd8 26. Qg4+ Kf8 27. fxe5 Bg7 28. e6 Rb7 29. Qg6 f6 30. Rxf6+ Bxf6 31. Qxf6+ Ke8 32. Qh8+ Ke7 33. Qg7+ Kxe6 34. Qxb7 Rd6 35. Qxa6 d4 36. exd4 cxd4 37. h4 d3 38. Qxd3 1-0
:::

::: key
Sacrifices on h7, g7, f7 and h6 rip away the king's pawn cover. Lasker's double bishop sacrifice on h7 and g7 is the most famous of all.
:::

# The king hunt
summary: Sometimes a sacrifice drags the king out of its shelter and across the whole board. The most famous hunt ends on White's first rank.

In a **king hunt**, the attacker forces the enemy king out of its shelter with checks and sacrifices, and keeps chasing it into the open until it is mated, often surrounded by its own and the enemy's pieces.

::: story
title: The king that walked to g1
dateline: London · 1912

**Edward Lasker** (a distant relative of Emanuel) was a German-American engineer who invented an improved breast pump and was also a strong chess master. In a casual game in London in 1912 against **Sir George Thomas**, a British champion at both chess and badminton, Lasker sacrificed his queen on h7. The black king then walked, under check after check, from g8 all the way to g1, on White's first rank, where it was mated.

It is the most famous king hunt ever played. Lasker could have mated a move earlier by castling queenside; instead he mated with a king move, Kd2.
:::

::: line
title: Edward Lasker vs Thomas: the king walk
white: Edward Lasker
black: George Thomas
event: London, 1912
guess: w
guessFrom: 20
moves: 1. d4 e6 2. Nf3 f5 3. Nc3 Nf6 4. Bg5 Be7 5. Bxf6 Bxf6 6. e4 fxe4 7. Nxe4 b6 8. Ne5 O-O 9. Bd3 Bb7 10. Qh5 Qe7 {Black defends h7 with the bishop on f6... or so it seems.} 11. Qxh7+!! {The queen sacrifice.} Kxh7 12. Nxf6+ {Double check: the knight checks from f6, and moving it uncovers the d3 bishop's line to h7. The king must move.} Kh6 13. Neg4+ Kg5 14. h4+ Kf4 15. g3+ Kf3 16. Be2+ Kg2 17. Rh2+ Kg1 18. Kd2# {The black king has walked from g8 to g1, and is mated on White's back rank. 18.O-O-O# would also have mated.} 1-0
:::

::: key
In a king hunt, checks drag the king into the open where your pieces can surround it. Keep checking only if each check brings a new piece into the attack.
:::

# The art of defence
summary: Most games are lost by the defender giving up too soon. Good defence is active: trade attackers, counterattack, and give back material at the right moment.

Every attack has a defender, and good defence wins as many games as good attack. **Emanuel Lasker**, world champion for 27 years, was famous for defending bad positions with stubborn resourcefulness until his opponents went wrong.

Principles of defence:

- **Trade the attacking pieces**, especially the queen. An attack without a queen is usually harmless.
- **Counterattack** in the centre or on the other wing. A threat of your own forces the attacker to slow down.
- **Give back material** when it breaks the attack. Being a pawn down in a safe position is better than being a rook up and mated.
- **Do not create new weaknesses** in front of your king in a panic: each pawn move there opens lines for the attacker.
- **Stay calm.** Attacks often look worse than they are. Look for the defensive resource, and play on.

::: puzzle
fen: r4rk1/pp1nqppp/2p5/8/4Q3/3B4/PPP2PPP/R4RK1 b - - 0 1
solution: Qxe4
rating: 900
themes: defence trade
goal: Black to move: defend against the threat
hint: White threatens Qxh7#. What is the simplest way to stop an attack led by the queen?

White's queen and bishop aim at h7. **...Qxe4!** trades off the attacking queen; after Bxe4 the danger is gone. Moves like ...Nf6 also defend, but trading the main attacker is the cleanest solution.
:::

::: quote
by: attributed to Emanuel Lasker

The hardest game to win is a won game.
:::

::: think
When you are under attack, ask three questions in order: *Can I trade the most dangerous attacker? Can I create a counter-threat that is faster? Can I return material to kill the attack?* Only if all three fail, look for the move that defends passively.
:::

::: story
title: Chess in a punishment cell
dateline: Soviet prison camps · 1977–1986

**Natan Sharansky**, a mathematician who demanded the right of Soviet Jews to emigrate, spent nine years in prison and camps, a great deal of it in solitary confinement. To keep his mind alive he played thousands of games of chess against himself in his head.

He was released in 1986 and became a minister in Israel. When the world champion **Garry Kasparov** gave a simultaneous exhibition there, Sharansky took part, and beat him.
:::

::: key
Defend actively: trade attackers (above all the queen), counterattack, and return material when it kills the attack. Panic moves in front of your king usually make things worse.
:::

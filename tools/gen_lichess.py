"""Pick puzzles from src/data/lichess-puzzles.json (Lichess puzzle database, CC0).

Writes  src/content/m28-gymnasium/01-ladders.md   the graded ladders, one lesson per level
        src/data/puzzles-lichess.md               the extra Puzzle Gym bank

    python tools/gen_lichess.py        (then rebuild and verify)

The choice is deterministic: well-tested puzzles first, spread over themes and ratings,
and never one that a lesson already uses.
"""
import json, re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BANK = json.loads((ROOT / "src/data/lichess-puzzles.json").read_text(encoding="utf-8"))
LADDER_FILE = ROOT / "src/content/m28-gymnasium/01-ladders.md"
GYM_FILE = ROOT / "src/data/puzzles-lichess.md"
MIN_PLAYS = 300
GYM_SIZE = 720

# Main idea of a puzzle, most telling theme first, with the hint shown in the ladders.
HINTS = [
    ("smotheredMate", "The king is walled in by its own pieces. Which piece can jump over them?"),
    ("doubleCheck", "One move can give two checks at the same time."),
    ("underPromotion", "A queen is not always the best new piece."),
    ("zugzwang", "What if your opponent had to move and could not wait?"),
    ("interference", "Put something in the way of a defender."),
    ("clearance", "One of your own pieces is standing in the way."),
    ("xRayAttack", "Look through a piece to what stands behind it."),
    ("intermezzo", "Do not take back at once. Is there something more urgent?"),
    ("attraction", "Drag a piece, or the king, onto a worse square."),
    ("deflection", "One defender has two jobs."),
    ("capturingDefender", "Which piece holds everything together? Remove it."),
    ("quietMove", "The key move is not a check."),
    ("defensiveMove", "Think about defence first. Only one move holds."),
    ("trappedPiece", "One enemy piece has no way home."),
    ("discoveredAttack", "Move one piece and another one attacks."),
    ("backRankMate", "Look at the last rank."),
    ("skewer", "Attack the more valuable piece and look at what is behind it."),
    ("pin", "Something here cannot move freely."),
    ("fork", "Find a square from which one piece attacks two."),
    ("advancedPawn", "A pawn close to promotion is worth a sacrifice."),
    ("sacrifice", "Material does not matter here. Which sacrifice forces matters?"),
    ("exposedKing", "The king has little cover. Start with the checks."),
    ("kingsideAttack", "Count the attackers and the defenders near the king."),
]

LEVELS = [
    ("Ladder 1: warm-up", 900, 1200, 10, "Clean one- and two-move tactics. Speed is allowed, but look at every check first.",
     "These positions come from real games between amateur players on Lichess, and each has been solved by hundreds or thousands of people. The rating tells you how hard they found it. Aim for nine out of ten here before you go on.",
     "Accuracy first. A pattern you have to search for is not yet yours."),
    ("Ladder 2: club level", 1200, 1450, 10, "Two and three moves deep. The first idea is often right, and the order is often wrong.",
     "From here on, do not move until you have seen the whole line. If you guess the first move and then have to think, count it as a miss. That is how it would be in a game.",
     "See the last move before you play the first."),
    ("Ladder 3: strong club level", 1450, 1700, 10, "The opponent has better defences now. Look for the reply you do not want to see.",
     "When you think you have it, stop and look for the strongest answer. Is there a check in between? Can a piece come back? Most mistakes at this level are correct ideas with one hole in them.",
     "Your line is only as good as your opponent's best reply."),
    ("Ladder 4: tournament level", 1700, 1950, 10, "Quiet moves, long lines and small differences between two attractive tries.",
     "Give each position up to five minutes. Write your line down before you move. If two first moves look equally good, there is a reason why one of them fails, and finding that reason is the exercise.",
     "When two moves look equally good, compare the opponent's best answer to each."),
    ("Ladder 5: expert level", 1950, 2200, 10, "Most players fail these the first time. Take ten minutes for each.",
     "Set the position up on a real board if you have one. Use everything from this guide: candidates, forcing moves, the free-move question, the blunder check. Missing a move and then understanding it is worth more than solving three easy ones.",
     "Hard puzzles are for training how you think. Study the ones you miss."),
    ("Ladder 6: master level", 2200, 3000, 10, "The hardest positions in the guide. There is no shame in the solution button, as long as you play the line through afterwards.",
     "The ratings here are at the level of titled players. Some solutions are long, some are a single quiet idea that nobody believes at first.",
     "At the top, the winning move is often the one you rejected in the first ten seconds. Look again."),
]


def main_idea(p):
    for t, hint in HINTS:
        if t in p["t"]:
            return t, hint
    return ("mate", "Every move must be a check or a threat of mate.") if any(x.startswith("mateIn") for x in p["t"]) else ("other", "List the checks, the captures and the threats.")


def lesson_ids():
    text = "\n".join(f.read_text(encoding="utf-8") for f in sorted((ROOT / "src/content").glob("*/*.md")) if f != LADDER_FILE)
    return set(re.findall(r"^lichess: (\S+)", text, re.M))


def pick(pool, count, per_idea):
    """Take the most-played puzzles while keeping every idea under its share."""
    seen, out = Counter(), []
    limit = per_idea
    while len(out) < count and pool:
        rest = []
        for pid in pool:
            idea = main_idea(BANK[pid])[0]
            if len(out) < count and seen[idea] < limit:
                seen[idea] += 1
                out.append(pid)
            else:
                rest.append(pid)
        if len(rest) == len(pool):
            limit += 1
        pool = rest
        limit += 1
    return out


def main():
    used = lesson_ids()
    good = [i for i, p in BANK.items() if i not in used and p["n"] >= MIN_PLAYS]
    good.sort(key=lambda i: (-BANK[i]["n"], i))
    md = []
    for title, lo, hi, count, summary, intro, key in LEVELS:
        pool = [i for i in good if i not in used and lo <= BANK[i]["r"] < hi and "oneMove" not in BANK[i]["t"]]
        chosen = sorted(pick(pool, count, 1), key=lambda i: BANK[i]["r"])
        used.update(chosen)
        md += ["# " + title, "summary: " + summary, "", intro, ""]
        for pid in chosen:
            md += ["::: puzzle", "lichess: " + pid, "hint: " + main_idea(BANK[pid])[1], ":::", ""]
        md += ["::: key", key, ":::", ""]
    LADDER_FILE.write_text("\n".join(md), encoding="utf-8", newline="\n")

    gym = ["# Puzzle Gym bank from the Lichess database, CC0 (generated by tools/gen_lichess.py: do not edit by hand)", ""]
    bands = [(0, 1000), (1000, 1200), (1200, 1400), (1400, 1600), (1600, 1800), (1800, 2000), (2000, 3000)]
    pools = [[i for i in good if i not in used and lo <= BANK[i]["r"] < hi] for lo, hi in bands]
    share = GYM_SIZE // len(bands)
    chosen = []
    for pool in sorted(pools, key=len):
        chosen += pick(pool, share, 4)
    left = [i for i in good if i not in used and i not in set(chosen)]
    chosen += pick(left, GYM_SIZE - len(chosen), 8)
    for pid in sorted(chosen, key=lambda i: (BANK[i]["r"], i)):
        gym += ["::: puzzle", "lichess: " + pid, ":::", ""]
    GYM_FILE.write_text("\n".join(gym), encoding="utf-8", newline="\n")
    print("ladder puzzles %d | gym puzzles %d" % (sum(l.startswith("lichess") for l in md), len(chosen)))
    print("gym ratings", sorted(Counter(BANK[i]["r"] // 200 * 200 for i in chosen).items()))
    print("gym ideas", Counter(main_idea(BANK[i])[0] for i in chosen).most_common())


if __name__ == "__main__":
    main()

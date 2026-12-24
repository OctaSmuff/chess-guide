"""Fetch themed puzzles from the public Lichess puzzle feed (CC0) into src/data/lichess-puzzles.json.

    python tools/fetch_puzzles.py [theme ...]

Only the position, the solution, the rating and the themes are kept: no player names. Existing puzzles are
kept, so the command can be run again to add more. Then run tools/gen_bank.js.
"""
import json
import sys
import time
import urllib.request
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "src" / "data" / "lichess-puzzles.json"
THEMES = """quietMove zugzwang defensiveMove sacrifice attraction deflection intermezzo clearance interference xRayAttack
discoveredAttack doubleCheck capturingDefender trappedPiece hangingPiece fork pin skewer advancedPawn promotion underPromotion
enPassant exposedKing kingsideAttack queensideAttack attackingF2F7 backRankMate smotheredMate arabianMate bodenMate anastasiaMate hookMate
dovetailMate mateIn2 mateIn3 mateIn4 mateIn5 equality rookEndgame pawnEndgame knightEndgame bishopEndgame queenEndgame queenRookEndgame
veryLong long""".split()
LEVELS = ["easier", "normal", "hardest"]


def main():
    from chess import Board, Move
    have = json.loads(OUT.read_text(encoding="utf-8")) if OUT.exists() else {}
    for theme in sys.argv[1:] or THEMES:
        for level in LEVELS:
            url = f"https://lichess.org/api/puzzle/batch/{theme}?nb=14&difficulty={level}"
            req = urllib.request.Request(url, headers={"User-Agent": "chess-guide-build", "Accept": "application/json"})
            try:
                with urllib.request.urlopen(req, timeout=30) as r:
                    items = json.load(r)["puzzles"]
            except Exception as e:  # rate limits and unknown themes: report and carry on
                print(theme, level, "failed:", e, flush=True)
                time.sleep(20 if "429" in str(e) else 2)
                continue
            for it in items:
                p, b = it["puzzle"], Board()
                for san in it["game"]["pgn"].split():
                    b.push_san(san)
                fen, sol = b.fen(), []
                for u in p["solution"]:
                    m = Move.from_uci(u)
                    if m not in b.legal_moves:
                        break
                    sol.append(b.san(m))
                    b.push(m)
                if len(sol) == len(p["solution"]):
                    have[p["id"]] = {"fen": fen, "sol": " ".join(sol), "r": p["rating"], "n": p["plays"], "t": p["themes"]}
            time.sleep(1.3)
        print(theme, len(have), flush=True)
        OUT.write_text(json.dumps(have, indent=0, sort_keys=True), encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()

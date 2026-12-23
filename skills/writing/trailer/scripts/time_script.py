#!/usr/bin/env python3
"""Time a launch script and point at lines worth another look.

Put one spoken line per row in a text file (blank rows are fine), then:
    python3 time_script.py script.txt --name Dusk --target 30
    python3 time_script.py script.txt --pace calm
"""
import argparse, re, sys

PACE = {"brisk": 2.7, "calm": 2.0}  # words a second, pauses included
STALE = ["introducing", "say hello to", "in a world", "imagine a world", "the future of", "changes everything", "the wait is over",
         "seamless", "powerful", "supercharge", "unlock", "revolutionary", "game-chang", "effortless", "next-level", "cutting-edge"]
FLIP = re.compile(r"\b(isn't|is not|not just|aren't|it's not)\b[^.?!]*[.,;]\s*(it's|it is|they're|this is)\b", re.I)
SMALL = set("a an and are as at be but by can do for from get go had has have i i'm if in is it it's its just me my no not now of on one or our out see so that the "
            "them then there they this to up us was we what when who will with you your you're".split())

def words(text): return re.findall(r"[\w']+", text.lower().replace("’", "'"))

def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("file"); p.add_argument("--name", help="product name"); p.add_argument("--target", type=float, help="seconds")
    p.add_argument("--pace", choices=PACE, default="brisk")
    a = p.parse_args()
    lines = [l.strip() for l in open(a.file, encoding="utf-8") if l.strip()]
    if not lines: sys.exit("The file has no lines.")
    count = [len(words(l)) for l in lines]; total = sum(count); rate = PACE[a.pace]; at = 0; notes = []
    for i, (l, n) in enumerate(zip(lines, count), 1):
        print(f"{at / rate:5.1f}s  {n:2d} words  {l}"); at += n
        low = l.lower().replace("’", "'")
        if n > 15: notes.append(f"Line {i} has {n} words. Split it.")
        for s in STALE:
            if s in low: notes.append(f'Line {i} uses "{s}".')
        if "—" in l: notes.append(f"Line {i} has a long dash. Use a comma or a full stop.")
    full = " ".join(lines).replace("’", "'")
    if FLIP.search(full): notes.append('There is an "it\'s not X, it\'s Y" turn. Say only the second half.')
    if sum(n > 10 for n in count) > max(1, len(count) // 6): notes.append("Several lines run past 10 words. Keep one long line.")
    secs = total / rate
    if a.target and abs(secs - a.target) > a.target * .1:
        d = round((secs - a.target) * rate); notes.append(f"{'Cut' if d > 0 else 'Room for'} about {abs(d)} words to reach {a.target:g} seconds.")
    if a.name:
        hit = next((i for i, l in enumerate(lines) if a.name.lower() in l.lower()), None)
        if hit is None: notes.append(f"{a.name} is never said.")
        else:
            share = sum(count[:hit]) / total
            if hit == 0: notes.append(f"{a.name} is in the first line. Open on the viewer.")
            elif share > .62: notes.append(f"{a.name} arrives {share:.0%} of the way in. Bring it forward.")
    half = max(1, len(lines) // 2)
    back = (set(words(" ".join(lines[:half]))) & set(words(" ".join(lines[-2:])))) - SMALL - set(words(a.name or ''))
    if not back: notes.append("The ending brings back no word from the first half. Check that it answers the opening.")
    print(f"\n{total} words, about {secs:.0f} seconds at a {a.pace} pace.")
    if back: print("Comes back at the end:", ", ".join(sorted(back)))
    print("\n".join("- " + n for n in notes) if notes else "Nothing to flag. Now read it aloud.")

if __name__ == "__main__": main()

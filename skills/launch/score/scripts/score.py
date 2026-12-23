#!/usr/bin/env python3
"""Make music, arrange it around the big moment, and mix it under a voice.

  score.py make prompt.txt --seconds 36 -o song.wav [--yes]   generate a song (without --yes: only the price)
  score.py bars song.wav [--bpm 120]                          tempo, and how full each bar is
  score.py fit song.wav cues.json --drop 22 --hit 34          arrange the song so it drops and ends on time
           [--silence 8-10] [--muffle-until 8]                (options for the moments in between)
  score.py mix cues.json [--film film.mp4]                    build soundtrack.wav, check it, and put it on the film

Times are seconds in the film. Paths in cues.json are relative to it. Needs ffmpeg, numpy and scipy.
"make" also needs the Cloudflare CLI (cf), signed in, with AI Gateway credit.
"""
import argparse, json, os, shutil, subprocess, sys, tempfile, urllib.request
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfiltfilt, stft

R, H = 48000, 480  # samples a second, samples in 10 ms
PER_SECOND = 0.0025  # US dollars, December 2026


def load(path, channels=2):
    if not os.path.exists(path):
        sys.exit(f"Can't find {path}")
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-vn", "-ac", str(channels), "-ar", str(R), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, "<f4").astype(float)
    return x.reshape(-1, 2) if channels == 2 else x


def flt(x, kind, freq, order=2):
    return sosfiltfilt(butter(order, freq, kind, fs=R, output="sos"), x, axis=0)


def db(x, a, b):
    part = x[max(0, int(a * R)): int(b * R)]
    return 10 * np.log10((part ** 2).mean() + 1e-12) if len(part) else -120.0


def save(path, data):
    with open(path, "w", encoding="utf-8") as f:
        f.write(json.dumps(data, indent="\t", ensure_ascii=False) + "\n")


def make(a):
    print(f"{a.seconds} seconds, about ${a.seconds * PER_SECOND:.3f}. Songs often come back longer than asked, and may cost more.")
    if not a.yes:
        sys.exit("Nothing sent. Agree on the price first, then add --yes.")
    if os.path.exists(a.out):
        sys.exit(f"{a.out} already exists. Pick another name, so a song you paid for isn't lost.")
    if not (shutil.which(a.cf) or os.path.exists(a.cf)):
        sys.exit("Can't find the Cloudflare CLI. Install it, or point to it with --cf.")
    body = dict(prompt=open(a.prompt, encoding="utf-8").read().strip(), music_length_ms=a.seconds * 1000, force_instrumental=True, output_format="mp3_48000_192")
    r = subprocess.run([a.cf, "ai", "run", "elevenlabs/music-v2", "--body", json.dumps(body)], capture_output=True, text=True, timeout=300)
    try:
        url = json.loads(r.stdout)["result"]["audio"]
    except (ValueError, KeyError, TypeError):
        sys.exit(f"It didn't work:\n{r.stdout[:600]}\n{r.stderr[-600:]}")
    with tempfile.TemporaryDirectory() as d:
        mp3 = os.path.join(d, "a.mp3")
        with urllib.request.urlopen(url, timeout=90) as src, open(mp3, "wb") as f:
            shutil.copyfileobj(src, f)
        subprocess.run(["ffmpeg", "-v", "error", "-n", "-i", mp3, "-ac", "2", "-ar", str(R), a.out], check=True)
    n = len(load(a.out, 1)) / R
    print(f"saved {a.out}, {n:.1f} s, so it may cost about ${n * PER_SECOND:.3f}")


def thumps(x):  # where the low end jumps: kick and bass, every 10 ms
    low = np.sqrt((flt(x, "low", 150)[: len(x) // H * H].reshape(-1, H) ** 2).mean(1))
    return np.maximum(0, np.diff(low))


def pulses(rise, half, first=0.0):
    """Fold every 4 seconds of drums onto half a beat. How far from the beat does the pulse sit?"""
    out, tries = [], np.arange(-half / 2, half / 2, 0.005)
    for k in range(0, len(rise) - 200, 400):
        part = rise[k: k + 400]
        if (part > 0.25 * rise.max()).sum() > 2:
            t = np.arange(k, k + len(part)) / 100 - first
            out.append((k / 100, float(tries[int(np.argmax([part[abs((t - q + half / 2) % half - half / 2) < 0.02].sum() for q in tries]))])))
    return out


def listen(path, bpm=None):
    """Tempo, first beat, and the loudness of every bar."""
    m = load(path, 1)
    f, _, z = stft(m, R, nperseg=2048, noverlap=2048 - H)
    a = np.log1p(200 * abs(z[(f > 40) & (f < 8000)]))
    hits = np.maximum(0, np.diff(a, axis=1)).sum(0)
    if not bpm:
        c = np.correlate(hits - hits.mean(), hits - hits.mean(), "full")[len(hits) - 1:]
        lag = np.arange(len(c))
        bpm = float(max(np.arange(90, 140, 0.25), key=lambda b: sum(np.interp(6000 / b * k, lag, c) for k in (1, 2, 4, 8))))
    first = float(np.argmax(abs(m) > 0.02) / R)
    near = [(t, q) for t, q in pulses(thumps(m), 30 / bpm, first) if abs(q) < 0.06]
    if len(near) > 3:  # songs drift: follow the drums, so the drop isn't a hair late
        slope, start = np.polyfit(*zip(*near), 1)
        if abs(slope) * near[-1][0] < 0.02:
            slope, start = 0, np.median([q for _, q in near])
        first, bpm = first + start, round(float(bpm / (1 + slope)), 2)
    first, bar, levels = max(0.0, float(first)), 240 / bpm, []
    while first + (len(levels) + 1) * bar <= len(m) / R:
        v = float(db(m, first + len(levels) * bar, first + (len(levels) + 1) * bar))
        if v < -55:
            break
        levels.append(v)
    full = np.median(sorted(levels)[len(levels) // 2:])
    end = max(i for i, v in enumerate(levels) if v > full - 5) + 1      # the final hit: the bar after the last full one
    rise = [(levels[i] - levels[i - 1], i) for i in range(2, max(3, end - 2))]
    drop = next((i for r, i in rise if r > 6), max(rise)[1])             # first big jump in fullness, else the biggest
    return dict(bpm=bpm, first=first, bar=bar, levels=levels, drop=drop, end=min(end, len(levels)), length=len(m) / R)


def bars(a):
    s = listen(a.song, a.bpm)
    print(f"{s['bpm']:g} BPM, first beat at {s['first']:.2f} s, a bar is {s['bar']:.3f} s, the file is {s['length']:.1f} s\n")
    for i, v in enumerate(s["levels"]):
        print(f"bar {i + 1:2d}  {s['first'] + i * s['bar']:6.2f} s  {v:6.1f} dB  {'#' * max(0, int(v + 40))}{'   <- the drop' if i == s['drop'] else '   <- the final hit' if i == s['end'] else ''}")


def fit(a):
    c, s = json.load(open(a.cues, encoding="utf-8")), listen(a.song, a.bpm)
    bar, song = s["bar"], lambda n: s["first"] + n * s["bar"]
    if c.get("bpm") and abs(c["bpm"] - s["bpm"]) > 0.3:
        sys.exit(f"The film runs at {c['bpm']} BPM and the song at {s['bpm']:g}. Change one of them: they can't share a beat.")
    c["bpm"], drop, end = s["bpm"], (a.song_drop - 1 if a.song_drop else s["drop"]), s["end"]
    need = (a.hit - a.drop) / bar
    if abs(need - round(need)) > 0.02:
        near = a.drop + round(need) * bar
        sys.exit(f"From the drop to the final hit must be whole bars of {bar:.3f} s. Move the hit to {near:.2f} or {near + bar:.2f}.")
    need, after, parts = int(round(need)), end - drop, []
    # after the drop: play on, then jump to the song's own last bars. Too short: go round again
    tail = min(2, after, need)
    at, left = a.drop, need - tail
    while left > 0:
        n = min(left, max(1, after - tail))
        parts.append({"at": at, "from": song(drop), "to": song(drop + n)})
        at, left = at + n * bar, left - n
    parts.append({"at": at, "from": song(end - tail), "to": min(s["length"], song(end) + max(2.0, c.get("length", 0) - a.hit))})
    # before the drop: count back from it, looping the bars that sound alike. Keep a quiet bar right before it if the song has one
    quiet = 1 if s["levels"][drop - 1] < np.median(s["levels"][:drop]) - 6 else 0
    now, before = a.drop, []
    if quiet:
        n = min(bar, now)
        before.append({"at": now - n, "from": song(drop) - n, "to": song(drop), "gain": 1.6})
        now -= n
    while now > 0.001:
        n = min((drop - quiet) * bar, now)
        before.append({"at": now - n, "from": song(drop - quiet) - n, "to": song(drop - quiet), "gain": 0.8})
        now -= n
    def without(p, lo, hi):  # take a stretch of film away from a part
        x, y = p["at"], p["at"] + p["to"] - p["from"]
        for u, v in ((x, min(y, lo)), (max(x, hi), y)):
            if v - u > 0.02:
                yield {**p, "at": u, "from": p["from"] + u - x, "to": p["from"] + v - x}
    parts = before[::-1] + parts
    if a.silence:
        lo, hi = map(float, a.silence.split("-"))
        parts = [q for p in parts for q in without(p, lo, hi)]
    if a.muffle_until:
        out = []
        for p in parts:
            y, m = p["at"] + p["to"] - p["from"], a.muffle_until
            if p["at"] >= m:
                out.append(p)
            else:
                cut = min(y, m) - p["at"]
                out.append({**p, "to": p["from"] + cut, "muffled": True, "gain": 1})
                if y - m > 0.02:
                    out.append({**p, "at": m, "from": p["from"] + cut})
        parts = out
    c["length"] = max(c.get("length", 0), round(a.hit + 1.5, 2))
    c["music"] = {"file": os.path.relpath(a.song, os.path.dirname(os.path.abspath(a.cues))), "drop": a.drop, "hit": a.hit,
                  "parts": [{k: round(v, 3) if isinstance(v, float) else v for k, v in p.items()} for p in parts]}
    save(a.cues, c)
    print(f"{s['bpm']:g} BPM. The song drops in bar {drop + 1} and ends on bar {end + 1}.")
    for p in c["music"]["parts"]:
        print(f"film {p['at']:6.2f} to {p['at'] + p['to'] - p['from']:6.2f}   song {p['from']:6.2f} to {p['to']:6.2f}{'   muffled' if p.get('muffled') else ''}")
    print(f"saved in {a.cues}")


def words(x):  # the range that makes speech clear
    return flt(flt(x, "high", 300), "low", 4000)


def mix(a):
    c, base = json.load(open(a.cues, encoding="utf-8")), os.path.dirname(os.path.abspath(a.cues))
    if "music" not in c:
        sys.exit("No music in the cues yet. Run fit first.")
    out = os.path.join(base, a.out)
    film = os.path.splitext(a.film)[0] + "-with-sound.mp4" if a.film else None
    for f in (out, film):
        if f and os.path.exists(f) and not a.replace:
            sys.exit(f"{f} already exists. Pick another name with -o, or add --replace.")
    total, beat, mu = int(c["length"] * R), 60 / c["bpm"], c["music"]
    vo = np.zeros(total)
    if c.get("voice", {}).get("file"):
        v = load(os.path.join(base, c["voice"]["file"]), 1)[:total]
        vo[: len(v)] = v / np.sqrt((v[abs(v) > 0.02] ** 2).mean()) * 0.17
    m, bed, f = load(os.path.join(base, mu["file"])), np.zeros((total, 2)), 480
    for q in mu["parts"]:  # each part fades over 10 ms into the next, so whole bars join cleanly
        s, e, at = (int(round(q[k] * R)) for k in ("from", "to", "at"))
        lead = min(f, s, at)
        x = m[s - lead: e].copy()
        if q.get("muffled"):
            x = 0.75 * flt(x, "low", 700) + 0.12 * x
        if lead:
            x[:lead] *= np.linspace(0, 1, lead)[:, None]
        x[-f:] *= np.linspace(1, 0, f)[:, None]
        x = x[: total - at + lead] * q.get("gain", 1)
        bed[at - lead: at - lead + len(x)] += x
    t = np.arange(total) / R
    bed *= np.interp(t, [0, 0.05, min(mu["hit"], total / R - 0.5), total / R - 0.05], [0, 1, 1, 0])[:, None]
    bed = bed - 0.35 * flt(bed, "low", 110, 1)           # less rumble, so phones play it well
    bed = bed - 0.32 * flt(bed, "band", (900, 4200), 1)  # a space for the voice
    bed = flt(bed, "low", 9000, 1)
    main = words(bed)[int(mu["drop"] * R): int(mu["hit"] * R)].mean(1)
    bed *= 0.033 * 10 ** (mu.get("louder_db", 0) / 20) / np.sqrt((main ** 2).mean() + 1e-12)
    if vo.any():
        talk = (np.convolve(abs(vo)[::H] > 0.012, np.ones(24), "same") > 0).astype(float)
        talk = np.convolve(talk, np.hanning(26) / np.hanning(26).sum(), "same")
        bed *= 1 - 0.5 * np.interp(np.arange(total), np.arange(len(talk)) * H, talk)[:, None]
    x = bed + vo[:, None]
    with tempfile.TemporaryDirectory() as d:
        raw = os.path.join(d, "raw.wav")
        wavfile.write(raw, R, (x / abs(x).max() * 0.9 * 32767).astype("int16"))
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-af", "loudnorm=I=-15:TP=-1.5:LRA=11", "-ar", str(R), out], check=True)

    bad, said = 0, [n for n in c.get("lines", []) if "end" in n]
    if vo.any() and said:
        v, b = words(vo), words(bed).mean(1)
        print("    at    end  over music  line")
        for n in said:
            over = db(v, n["at"], n["end"]) - db(b, n["at"], n["end"])
            notes = [w for w, no in (("MUSIC TOO LOUD HERE", over < 12), ("STILL TALKING AT THE FINAL HIT", n["end"] > mu["hit"] + 0.1)) if no]
            bad += len(notes)
            print(f"{n['at']:6.2f} {n['end']:6.2f}  {'  silence' if over > 60 else f'{over:6.0f} dB'}   {n['say']}{'   <- ' + ', '.join(notes) if notes else ''}")
    found = pulses(thumps(bed.mean(1)), beat / 2)
    wrong = [f"{t:.0f} s" for t, q in found if abs(q) > 0.035]
    print(f"\ndrums: on the beat in {len(found) - len(wrong)} of {len(found)} stretches" + (f"   <- OFF THE BEAT around {', '.join(wrong)}" if wrong else ""))
    bad += len(wrong)
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", out, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    print("loudness:", " ".join(" ".join(l.split()) for l in r.splitlines() if l.strip().startswith(("I:", "Peak:"))))
    if film:
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", a.film, "-i", out, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", film], check=True)
        print(f"saved {film}")
    print(f"saved {out}. " + (f"{bad} thing(s) to fix above." if bad else "Nothing to flag. Now have a person listen."))


p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
s = p.add_subparsers(dest="do", required=True)
q = s.add_parser("make"); q.add_argument("prompt"); q.add_argument("--seconds", type=int, default=36); q.add_argument("-o", "--out", required=True); q.add_argument("--cf", default="cf"); q.add_argument("--yes", action="store_true")
q = s.add_parser("bars"); q.add_argument("song"); q.add_argument("--bpm", type=float)
q = s.add_parser("fit"); q.add_argument("song"); q.add_argument("cues"); q.add_argument("--drop", type=float, required=True); q.add_argument("--hit", type=float, required=True); q.add_argument("--silence"); q.add_argument("--muffle-until", type=float); q.add_argument("--bpm", type=float); q.add_argument("--song-drop", type=int, help="bar number of the drop, if it was found wrong")
q = s.add_parser("mix"); q.add_argument("cues"); q.add_argument("-o", "--out", default="soundtrack.wav"); q.add_argument("--film"); q.add_argument("--replace", action="store_true")
a = p.parse_args()
{"make": make, "bars": bars, "fit": fit, "mix": mix}[a.do](a)

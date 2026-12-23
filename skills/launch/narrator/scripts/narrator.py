#!/usr/bin/env python3
"""Record a script, cut the dead air, and put every line where it belongs.

  narrator.py say script.txt --voice will -o take.wav [--yes]   record it (without --yes: only the price)
  narrator.py cues take.wav script.txt [-o cues.json] [--bpm 120]   find each line in the recording
  narrator.py cut cues.json [--again]                            make voice.wav, write the times into cues.json

script.txt has one spoken line per row. Any recording works for "cues", also your own voice.
Needs ffmpeg, numpy and scipy. "say" also needs the Cloudflare CLI (cf), signed in, with AI Gateway credit.
"""
import argparse, json, math, os, shutil, subprocess, sys, tempfile, urllib.request
import numpy as np
from scipy.io import wavfile

R, H = 48000, 480  # samples a second, samples in 10 ms
VOICES = {"will": "bIHbv24MWmeRgasZH58o", "sarah": "EXAVITQu4vr4xnSDxMaL", "jessica": "cgSgspJ2msm6clMCkdW9",
          "brian": "nPczCjzI2devNBz1zQrb", "chris": "iP95p4xoKVk53GoZ742B", "george": "JBFqnCBsd6RMkjVDRZzb"}
PER_CHARACTER = 0.0001  # US dollars, December 2026
# rumble out, mud down, words up, an even level. No reverb: it puts the voice behind the music
CLEAN = "highpass=f=80,equalizer=f=260:t=q:w=1:g=-2.5,equalizer=f=3400:t=q:w=1:g=3,acompressor=threshold=0.09:ratio=3:attack=6:release=90:makeup=1.6,alimiter=limit=0.95"


def rows(path):
    got = [l.strip() for l in open(path, encoding="utf-8") if l.strip()]
    return got or sys.exit(f"{path} is empty.")


def load(path):
    if not os.path.exists(path):
        sys.exit(f"Can't find {path}")
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-vn", "-ac", "1", "-ar", str(R), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, "<f4").astype(float)
    return x / (abs(x).max() or 1)


def loud(x):  # which 10 ms steps have speech in them
    return np.sqrt((x[: len(x) // H * H].reshape(-1, H) ** 2).mean(1)) >= 0.012


def pauses(on, first, last, least=1):
    out, s = [], None
    for i in range(first, last + 1):
        if not on[i] and s is None:
            s = i
        if on[i] and s is not None:
            if i - s >= least:
                out.append((s, i))
            s = None
    return out


def save(path, data):
    with open(path, "w", encoding="utf-8") as f:
        f.write(json.dumps(data, indent="\t", ensure_ascii=False) + "\n")


def say(a):
    text = "\n\n".join(rows(a.script))  # blank lines leave pauses that are easy to cut on
    print(f"{len(text)} characters, about ${len(text) * PER_CHARACTER:.3f}")
    if not a.yes:
        sys.exit("Nothing sent. Agree on the price first, then add --yes.")
    if os.path.exists(a.out):
        sys.exit(f"{a.out} already exists. Pick another name, so a take you paid for isn't lost.")
    if not (shutil.which(a.cf) or os.path.exists(a.cf)):
        sys.exit("Can't find the Cloudflare CLI. Install it, or point to it with --cf.")
    body = dict(text=text, voice_id=VOICES.get(a.voice.lower(), a.voice), output_format="mp3_44100_192", voice_settings=dict(stability=0.5, similarity_boost=0.75))
    r = subprocess.run([a.cf, "ai", "run", "elevenlabs/eleven-v3", "--body", json.dumps(body)], capture_output=True, text=True, timeout=240)
    try:
        url = json.loads(r.stdout)["result"]["audio"]
    except (ValueError, KeyError, TypeError):
        sys.exit(f"It didn't work:\n{r.stdout[:600]}\n{r.stderr[-600:]}")
    with tempfile.TemporaryDirectory() as d:
        mp3 = os.path.join(d, "a.mp3")
        with urllib.request.urlopen(url, timeout=90) as src, open(mp3, "wb") as f:
            shutil.copyfileobj(src, f)
        subprocess.run(["ffmpeg", "-v", "error", "-n", "-i", mp3, "-ac", "1", "-ar", str(R), a.out], check=True)
    print(f"saved {a.out}")


def cues(a):
    """Split the take into as many lines as the script has: prefer long pauses, and lengths that fit the words."""
    x, text = load(a.take), rows(a.script)
    if os.path.exists(a.out):
        sys.exit(f"{a.out} already exists. Pick another name with -o.")
    on = loud(x)
    w = np.where(on)[0]
    gaps = pauses(on, w[0], w[-1], 12)
    segs = list(zip([w[0]] + [e for _, e in gaps], [s for s, _ in gaps] + [w[-1] + 1]))
    if len(segs) < len(text):
        sys.exit(f"The script has {len(text)} lines but only {len(segs)} stretches of speech. Was every line read, with a pause after it?")
    talk = np.concatenate([[0], np.cumsum([e - s for s, e in segs])]).astype(float)
    size = [len(t) + 6 for t in text]
    best = {(0, 0): (0.0, None)}
    for n in range(1, len(text) + 1):
        want = size[n - 1] / sum(size) * talk[-1]
        for j in range(n, len(segs) - (len(text) - n) + 1):
            tries = []
            for i in range(n - 1, j):
                if (n - 1, i) in best:
                    pause = min(1.2, (gaps[j - 1][1] - gaps[j - 1][0]) / 100) if j < len(segs) else 0
                    tries.append((best[n - 1, i][0] + 2.5 * math.log((talk[j] - talk[i]) / want) ** 2 - pause, i))
            best[n, j] = min(tries)
    cut, j = [], len(segs)
    for n in range(len(text), 0, -1):
        i = best[n, j][1]
        cut.append((segs[i][0] / 100, segs[j - 1][1] / 100))
        j = i
    lines = []
    for t, (s, e) in zip(text, cut[::-1]):
        lines.append({"say": t, "from": round(float(s), 2), "to": round(float(e), 2)})
        rate = len(t) / (e - s)
        print(f"{s:6.2f} {e:6.2f}  {t}{'   <- check this one by ear' if not 6 < rate < 30 else ''}")
    data = {"voice": {"take": os.path.relpath(a.take, os.path.dirname(os.path.abspath(a.out))), "speed": 1.12}, "lines": lines}
    if a.bpm:
        data = {"bpm": a.bpm, **data}
    save(a.out, data)
    print(f"saved {a.out}")


def cut(a):
    base, c = os.path.dirname(os.path.abspath(a.cues)), json.load(open(a.cues, encoding="utf-8"))
    x, speed = load(os.path.join(base, c["voice"]["take"])), c["voice"].get("speed", 1.12)
    on, half, now, placed = loud(x), 30 / c["bpm"] if c.get("bpm") else 0, 0.0, []
    if not 0.9 <= speed <= 1.25:
        print(f"Speed {speed} will sound wrong. Stay between 1 and 1.16.")
    for k, n in enumerate(c["lines"]):
        lo = max(0, int(n["from"] * 100) - 6)
        w = np.where(on[lo: int(n["to"] * 100) + 6])[0] + lo
        if not len(w):
            sys.exit(f"No speech between {n['from']} and {n['to']}: {n['say']}")
        keep, start, parts = int(n.get("pause", 0.14) * 100), max(0, w[0] - 2), []
        for s, e in pauses(on, w[0], w[-1]):
            if e - s > max(16, keep):
                parts.append(x[start * H: (s + keep // 2) * H])
                start = e - keep // 2
        parts.append(x[start * H: min(len(on), w[-1] + 9) * H])
        f = 288  # 6 ms joins, so cuts don't click
        ramp, o = np.linspace(0, 1, f), parts[0].copy()
        for q in parts[1:]:
            o = np.concatenate([o[:-f], o[-f:] * (1 - ramp) + q[:f] * ramp, q[f:]])
        o[:f] *= ramp
        o[-3 * f:] *= np.linspace(1, 0, 3 * f)
        raw = subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(R), "-ac", "1", "-i", "-", "-af", f"atempo={speed},{CLEAN}", "-ar", str(R), "-ac", "1", "-f", "f32le", "-"],
                             input=o.astype("<f4").tobytes(), capture_output=True, check=True).stdout
        y = np.frombuffer(raw, "<f4").astype(float)
        y = y / np.sqrt((y[abs(y) > 0.02] ** 2).mean()) * 0.17
        lead = int(np.argmax(abs(y) > 0.25 * 0.17))  # the first real sound lands on the beat, not the start of the file
        if a.again or "at" not in n:
            at = now + n.get("breath", 0.3 if k else 0.5)
            n["at"] = round(math.ceil(at / half - 0.15) * half if half else at, 3)
        n["end"] = round(n["at"] + (len(y) - lead) / R - 0.06, 2)
        placed.append((n, y, int(n["at"] * R) - lead))
        now = n["end"]
    total = max(int(c.get("length", 0) * R), max(i + len(y) for _, y, i in placed))
    vo = np.zeros(total)
    for _, y, i in placed:
        y = y[max(0, -i):]
        vo[max(0, i): max(0, i) + len(y)] += y
    c["voice"]["file"] = "voice.wav"
    wavfile.write(os.path.join(base, "voice.wav"), R, (vo / abs(vo).max() * 0.89 * 32767).astype("int16"))
    save(a.cues, c)
    print("   at    end  line")
    for k, (n, _, _) in enumerate(placed):
        nxt = placed[k + 1][0]["at"] if k + 1 < len(placed) else 1e9
        off = abs(n["at"] / half - round(n["at"] / half)) * half if half else 0
        note = "   <- runs into the next line" if n["end"] > nxt else f"   <- {off * 1000:.0f} ms off the beat" if off > 0.02 else ""
        print(f"{n['at']:6.2f} {n['end']:6.2f}  {n['say']}{note}")
    words = sum(len(n["say"].split()) for n, _, _ in placed)
    rate = words / sum(n["end"] - n["at"] for n, _, _ in placed)
    print(f"\n{words} words in {now:.1f} s, {rate:.1f} a second while talking{' (slow: check the pauses)' if rate < 2.8 else ' (rushed: lower the speed)' if rate > 4.2 else ''}\nsaved voice.wav, times are in {os.path.basename(a.cues)}")


p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
s = p.add_subparsers(dest="do", required=True)
q = s.add_parser("say"); q.add_argument("script"); q.add_argument("--voice", default="will"); q.add_argument("-o", "--out", required=True); q.add_argument("--cf", default="cf"); q.add_argument("--yes", action="store_true")
q = s.add_parser("cues"); q.add_argument("take"); q.add_argument("script"); q.add_argument("-o", "--out", default="cues.json"); q.add_argument("--bpm", type=float)
q = s.add_parser("cut"); q.add_argument("cues"); q.add_argument("--again", action="store_true", help="place every line afresh, ignoring the times already there")
a = p.parse_args()
{"say": say, "cues": cues, "cut": cut}[a.do](a)

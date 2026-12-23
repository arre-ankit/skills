/* The editing table. Small helpers for films where frame(seconds) draws everything.

   Load it, then:
     window.ready = Stage.load().then((cues) => { ...build the page...; });
     window.frame = (t) => { ... };
   Every helper is a plain sum of the time, so any frame can be drawn on its own. */
const Stage = (() => {
	const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
	const span = (t, a, b) => clamp((t - a) / (b - a)); // 0 before a, 1 after b
	const lerp = (a, b, k) => a + (b - a) * k;
	const out = (x) => 1 - (1 - x) ** 4; // arrives fast, settles
	const inout = (x) => (x < 0.5 ? 8 * x ** 4 : 1 - 8 * (1 - x) ** 4); // a move from here to there
	const back = (x) => 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2; // lands a little past, then home
	const cues = { lines: [], bpm: 120 };
	const S = {
		clamp, span, lerp, out, inout, back, cues,
		/** Reads cues.json, waits for the fonts, sets the length. */
		async load(fonts = []) {
			Object.assign(cues, await (await fetch("cues.json")).json());
			window.LENGTH = cues.length;
			await Promise.all(fonts.map((f) => document.fonts.load(f)));
			if (!window.STEP) queueMicrotask(play);
			return cues;
		},
		/** When line n starts. Cut on this, and the picture follows the voice. */
		at: (n) => cues.lines[n]?.at ?? Infinity,
		end: (n) => cues.lines[n]?.end ?? Infinity,
		beat: (n = 1) => (n * 60) / cues.bpm,
		show(e, on) { e.style.visibility = on ? "visible" : "hidden"; },
		/** Rises into place at a, leaves at z. */
		rise(e, t, a, z = Infinity, far = 60) {
			const k = out(span(t, a, a + 0.4)), g = inout(span(t, z - 0.25, z));
			S.show(e, t >= a && t < z); e.style.opacity = k * (1 - g); e.style.transform = `translateY(${(1 - k) * far - g * far}px)`;
		},
		/** Pops in at a. */
		pop(e, t, a, turn = 0) { const k = Math.max(0, back(span(t, a, a + 0.32))); S.show(e, t >= a); e.style.transform = `scale(${k}) rotate(${turn * k}deg)`; },
		/** Types text between a and b. */
		type(e, text, t, a, b) { e.textContent = text.slice(0, Math.floor(span(t, a, b) * text.length + 1e-6)); },
		/** A colour takes the screen from a small box, box = [top, right, bottom, left] in px. */
		flood(e, t, a, box = [540, 960, 540, 960], long = 0.42) { const k = inout(span(t, a, a + long)); S.show(e, t >= a); e.style.clipPath = `inset(${box.map((v) => v * (1 - k) + "px").join(" ")} round ${40 * (1 - k)}px)`; },
		/** Follows [time, x, y, zoom] marks. Zoom moves evenly to the eye. */
		camera(marks, t) {
			const i = marks.findIndex((m) => m[0] > t);
			if (i < 0) return marks.at(-1).slice(1); if (!i) return marks[0].slice(1);
			const a = marks[i - 1], b = marks[i], k = inout(span(t, a[0], b[0]));
			return [lerp(a[1], b[1], k), lerp(a[2], b[2], k), Math.exp(lerp(Math.log(a[3]), Math.log(b[3]), k))];
		},
		/** The same dice on every run. */
		dice(seed = 11) { return () => (seed = (seed * 16807) % 2147483647) / 2147483647; },
	};
	/* watching it live: fits the window, plays the sound, space to stop, arrows to step a beat */
	function play() {
		const sound = new Audio("soundtrack.wav"); let t = 0, last = performance.now(), going = true, heard = false;
		const fit = () => { document.body.style.zoom = Math.min(innerWidth / 1920, innerHeight / 1080); };
		addEventListener("resize", fit); fit();
		const start = () => { sound.currentTime = t; sound.play().then(() => (heard = true), () => (heard = false)); };
		start();
		addEventListener("keydown", (e) => {
			if (e.key === " ") { e.preventDefault(); going = !going; going ? start() : sound.pause(); }
			const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { t = clamp(t + d * S.beat(), 0, LENGTH); if (heard) sound.currentTime = t; }
		});
		const go = (now) => { if (going) t = heard && !sound.paused ? sound.currentTime : t + (now - last) / 1000; last = now; if (t >= LENGTH) { t = 0; if (going) start(); } frame(t); requestAnimationFrame(go); };
		requestAnimationFrame(go);
	}
	return S;
})();

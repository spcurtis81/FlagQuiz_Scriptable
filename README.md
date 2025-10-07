# 🌍 Flag Quiz — Scriptable Mini-Game (iOS)

An experimental geography quiz for [Scriptable][1] on iOS.  
You get a flag, four country options, and a ticking brain… choose wisely.

This started as a quick test of Scriptable’s WebView + file APIs, and evolved into a genuinely fun, offline-capable quiz with fast, no-repeat rounds and a blisteringly quick **30-Second Challenge**.

---

## ✨ Features

- **Three difficulties**  
  - *Easy* / *Medium* / *Hard* buckets based on global familiarity.
  - No repeats within a difficulty until you cycle through the full deck.

- **Two game modes**
  - **Normal** — classic one-by-one play with immediate result feedback.
  - **30-Second Challenge** — single-screen, lightning-fast round.
	- Preloads all flags for your chosen difficulty **into memory**; no network use mid-round.
	- Super snappy swaps; perfect for speed-runs.

- **Offline mode**
  - One-tap “Download offline flags” prefetches and caches images to iCloud/On-device storage.
  - During play, images are served cache-first; timed mode uses in-memory data URLs.

- **Score tracking**
  - Normal: per-difficulty correct/total and %.
  - Timed: per-difficulty best + average.
  - Persistent across runs in `state.json`.

- **UI niceties**
  - Clean, responsive layout built in a single WebView.
  - “Reload image” link if an image ever fails to render.
  - Minimal haptics for correct/incorrect in Normal mode.

---

## 📦 Repo Contents

	/FlagQuiz.scriptable.js   # The main Scriptable script (paste entire file into Scriptable)
	README.md
	/docs/
	  screenshot-home.png
	  screenshot-mode.png
	  screenshot-normal.png
	  screenshot-timed1.png
	  screenshot-timed2.png
	  screenshot-scores.png

Script-managed files (created at runtime in your iCloud Scriptable directory):

	Scriptable/iCloud Drive/
	  FlagQuiz/
	    state.json        # persistent scores & history
	    countries.json    # country list + difficulty tags (autofilled on first run)
	    cache/            # PNG flag cache

---

## 📲 Prerequisites

- iOS / iPadOS with the Scriptable app installed.
- iCloud Drive access enabled for Scriptable.
- Internet connection (for first-time flag downloads).

---

## 🚀 Install

### Option A — Copy/Paste (recommended)
1. Open Scriptable on your iPhone/iPad.
2. Tap **+** to create a new script.
3. Name it `FlagQuiz`.
4. Paste the entire contents of `FlagQuiz.scriptable.js`.
5. Tap **Done** to save.

### Option B — From GitHub
1. Open the file in GitHub and tap **Raw**.
2. Copy all text.
3. Paste into a new Scriptable script.
4. Save.

---

## 🕹️ How to Play

### Home
![Home][image-1]

- Pick **Easy / Medium / Hard** to choose a deck.
- Tap **Scores** to view stats.
- Tap **Download offline flags** to pre-cache all images.

### Mode Selection
![Mode][image-2]

- **Normal Game** — one question at a time with feedback.
- **30-Second Challenge** — preload begins, then race against the clock.

### Normal Game
![Normal][image-3]

- See the flag and choose the correct country.
- Get ✅ or ✖︎ feedback.
- Tap **Next** for another flag.

### 30-Second Challenge
![Timed Game][image-4]
![Timed Game Result][image-5]

- Preloads all flags for your difficulty into memory.
- Swap instantly between questions — no lag, no repeats.
- End-of-round summary with score, percentage, and personal best.

### Scores
![Scores][image-6]

- **Normal:** per-difficulty accuracy.
- **Timed:** best and average scores.
- **Reset stats:** clears only your scores.

---

## 🧠 How it Works

- Deck-based rotation ensures no repeats until full cycle.
- Flag cache stored locally in `FlagQuiz/cache/`.
- Timed mode uses a single persistent WebView screen.
- All images are loaded from memory (data URLs) for zero lag.

---

## 🛠️ Troubleshooting

- **Missing flags:** Run “Download offline flags” before playing.
- **Rebuild countries.json but keep scores:** delete `countries.json` only.
- **Full reset:** delete entire `FlagQuiz` folder in iCloud Drive.

---

## 🧾 License

MIT License — free to use, remix, and share.

[1]:	https://scriptable.app/

[image-1]:	docs/screenshot-home.png
[image-2]:	docs/screenshot-mode.png
[image-3]:	docs/screenshot-normal.png
[image-4]:	docs/screenshot-timed1.png
[image-5]:	docs/screenshot-timed2.png
[image-6]:	docs/screenshot-scores.png
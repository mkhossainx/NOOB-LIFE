# 😂 NOOB LIFE

**A hilarious, mobile-first 2D comedy endless runner built with pure HTML5, CSS3, Vanilla JavaScript, HTML Canvas, and procedural Web Audio.**

Run, double-jump, slide, dodge ridiculous hazards, trigger chaotic events, ragdoll into oblivion, watch your fail in slow-mo **Instant Replay**, and flex a custom **Share Fail** score card.

No external game engines. No frameworks. No external images or audio files. Offline-ready after first load.

---

## ✨ Features

### 🎮 Gameplay & Controls
- **Responsive Physics:** Variable double-jump with coyote time and jump buffering, low tummy-slide, mid-air fast-drop ("booty slam"), close-call combo bonuses (`×1`–`×4`), and forgiving inset hitboxes.
- **Progressive Chaos:** Speed ramps smoothly as you run across 4 cycling biomes:
  - `Sunny Suburbs`
  - `Sunset Blvd`
  - `Tropical Breeze`
  - `Midnight Chaos`
- **Ridiculous Obstacles & Traps:** Banana peels, traffic cones, sneaky garden rakes, wet concrete glue puddles, angry chasing dogs, confused cows, pizza delivery scooters, honking cars, angry pigeons, spinning flying slippers (*La Chancla*), rogue frying pans, and polka-dot laundry lines.
- **Friendly Chaos Pad:** Pink **Whoopee Cushion** trampolines launch you sky-high into bonus coin arcs.
- **5 Power-Ups:**
  - 🛡️ **Bubble Shield** (*Plot Armor*) — blocks 1 hit and sends the hazard flying
  - 🧲 **Coin Magnet** (*Tax Collector*) — pulls nearby coins to you
  - 🌮 **Spicy Taco Turbo** — invincible dash that yeets every obstacle
  - 🦘 **Spring Boots** (*Boing Mode*) — mega jump height + `2×` coins
  - 🐌 **Slow-Mo** (*999ms Ping*) — temporarily slows down the world

### 🤣 Comedy, Events & Replay
- **Articulated Ragdoll Crashes:** Hazard-specific fail titles, roasts, speech bubbles, hit-stop freeze frames, orbiting stars, and bouncy limb physics.
- **Slow-Mo Instant Replay:** Replays the final moments of your run at `0.5×` or `1×` speed with an `OOF` impact freeze-frame.
- **Random In-Run Events:** 🦆 Rubber Duck Rain (collectible bonus ducks!), 🪩 Disco Fever (`2×` coins + funky synth tempo), 🧀 Cheese Breeze, and 👵 Granny Chase.
- **Rare Secret Events:** 🛸 UFO Abduction Party, 🚽 Golden Toilet Rush, and 🦖 Party Dino Cameo.
- **Procedural Comedy Audio:** Built-in Web Audio synthesizer with original bouncy background music, separate SFX/Music toggles, master volume slider, and Android vibration/haptics support.

### 🧢 Progression & Retention
- **Hero Locker (Shop):**
  - **7 Unlockable Characters:** `Noob Kid`, `Sleepy Gamer`, `Chef Disaster`, `Box Knight`, `Disco Potato`, `Alien Intern`, `Golden Noob`
  - **6 Hats:** `No Hat`, `Propeller Cap`, `Party Cone`, `Duck Hat`, `Viking Horns`, `Crooked Crown`
  - **5 Trails:** `Clean Air`, `Cartoon Dust`, `Gold Stars`, `Confetti Blast`, `Rainbow Boost`
- **7-Day Daily Rewards:** Escalating coin bonuses, plus a free **Duck Hat** on Day 7.
- **Daily Quests:** 3 fresh challenges every day rotated deterministically from the local date (7 quests in the pool).
- **15 Achievements:** Unlockable badges with coin rewards and toast notifications.
- **Local Save:** All progress persists automatically in `localStorage` under `noob_life_save_v1`.
- **Leaderboard:** Local Top 10 (seeded with clearly labeled `BOT` rivals) plus optional REST API sync for a global leaderboard.

### 📤 Social & Sharing
- Generates a crisp `720×860` cartoon **Share Fail** poster on Canvas featuring your character, dizzy eyes, distance, score, cause of fail, and verdict badge.
- Supports **Web Share API** (with image file when supported), **Save PNG** download, and one-tap **Copy** funny caption.

### 📱 Performance & Offline Support
- 60 FPS target with clamped delta-time physics and capped `devicePixelRatio` (`<= 2`).
- Low FX / battery-saver mode in Settings for older Android devices.
- Auto-pauses when switching browser tabs (`visibilitychange`).
- Includes `manifest.json` and a service worker (`sw.js`, cache `noob-life-v3`) for installable offline play after first load when served over HTTP/HTTPS.

---

## 🕹️ Controls

| Action | Desktop | Mobile / Touch |
| :--- | :--- | :--- |
| **Jump / Double Jump** | `Space`, `W`, or `↑` | Tap screen, swipe up, or `JUMP` pad |
| **Slide / Fast Drop** | `S` or `↓` | Swipe down or hold `SLIDE` pad |
| **Pause / Resume** | `P` or `Esc` | Pause button (`\|\|`) |
| **Quick Restart** | `R` (on Pause / Game Over) | `TRY AGAIN` / `RESTART` button |
| **Mute Toggle** | `M` | Mute icon on main menu |

> On-screen `SLIDE` and `JUMP` touch pads default to `AUTO` (shown on touch devices and viewports `<= 768px`) and can be switched between `AUTO`, `ON`, and `OFF` in **Settings**.

---

## 🤫 Hidden Easter Eggs

<details>
<summary>Click to reveal spoilers!</summary>

- **Logo 7-Tap:** Tap the `NOOB LIFE` title logo 7 times on the main menu for confetti, `+100` secret coins, and the *Curious Clicker* badge.
- **Konami Code / Mobile Tap:** Enter `↑ ↑ ↓ ↓ ← → ← → B A` on desktop (or tap the coin pill 5 times on mobile) to unlock **Big Head Mode** in Settings and the *Hackerman* badge.
- **Do Not Press:** Press the red `DO NOT PRESS` button in Settings to flip the menu character upside-down and unlock the *Rebellious Soul* badge.
- **Idle Menu Vibe:** Wait ~20 seconds on the main menu to see your hero pull out a coffee cup.
- **Speedrun Failure:** Crash in under 3 seconds to unlock the *Speedrun Failure* badge.

</details>

---

## 📁 Project Structure

```text
noob-life/
├── index.html      # App shell, HUD, modals, replay & share card UI
├── style.css       # Responsive cartoon comic styles & safe-area layout
├── game.js         # Core runner engine, Canvas art, Web Audio & progression
├── manifest.json   # PWA manifest for mobile installability
├── sw.js           # Service worker for offline caching (noob-life-v3)
└── README.md       # Project documentation
```

---

## 🚀 Run Locally

### Option 1: Open directly
Open `index.html` in any modern browser. *(Service worker offline caching is skipped safely on `file://`.)*

### Option 2: Run a local server (recommended for PWA / offline caching)
```bash
cd noob-life
python3 -m http.server 8090
```
Then open `http://localhost:8090` in your browser.

---

## 🌐 Deploy to GitHub Pages

1. Push the contents of `noob-life/` (`index.html`, `style.css`, `game.js`, `manifest.json`, `sw.js`, `README.md`) to your GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch** and select your main branch (`/` root).
4. Save — your game will be live at `https://<your-username>.github.io/<repo-name>/` with full HTTPS and offline PWA support!

---

## 🔌 Optional Online Leaderboard API

NOOB LIFE works 100% offline by default. To connect a shared global leaderboard, open **Scores → Online Sync** in-game and paste any CORS-enabled REST endpoint URL following this contract:

- **`GET <endpoint>`** → returns a JSON array:
  ```json
  [
    { "name": "NoobHero", "score": 1420, "dist": 350, "char": "noob", "cause": "a confused cow" }
  ]
  ```
- **`POST <endpoint>`** → receives a JSON object:
  ```json
  { "name": "NoobHero", "score": 1420, "dist": 350, "char": "noob", "cause": "a confused cow", "date": "2026-12-21" }
  ```

---

## 🛠️ Tech Stack

- **HTML5** (Semantic markup & Canvas 2D)
- **CSS3** (Custom properties, responsive grid/flex, keyframe animations, `env(safe-area-inset-*)`)
- **Vanilla JavaScript (ES6+)** (No build step, zero runtime dependencies)
- **Web Audio API** (Synthesized SFX & chiptune/disco music loop)
- **Web Share API & Clipboard API** (With graceful fallbacks)
- **Service Worker + Web App Manifest** (Offline caching)

---

## 📄 License

Original artwork, code, and synthesized audio created for **NOOB LIFE**. No copyrighted characters, logos, or music are used.

Add a `LICENSE` file (e.g. [MIT License](https://choosealicense.com/licenses/mit/)) in your repository if you'd like to specify reuse terms.


**✨ Developed with ❤️ by [BIZ FACTORY](https://t.me/bizft)**  

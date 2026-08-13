# 🌍 AptiTalent Interactive English Classes (Speaking Lab)

[![Brand: AptiTalent](https://img.shields.io/badge/Brand-AptiTalent-0D254C?style=flat-square&logoColor=C5A059)](https://github.com/midhunkrishnapv6771/AptiTalent-Interactive-English-Classes)
[![WCAG: 100% Accessible](https://img.shields.io/badge/WCAG-100%25--Accessible-success?style=flat-square)](#accessibility--wcag-compliance)
[![Architecture: Decoupled MVC](https://img.shields.io/badge/Architecture-Decoupled--MVC-gold?style=flat-square)](#architecture--design-decisions)

An interactive, accessible, brand-aligned **Digital Speaking Lab Web Suite** designed for AptiTalent tutors and young learners (ages 8–12). Features real-time classroom timers, anti-spam academic XP motivation, interactive clue checklists, rapid-fire flashcards, and zero-CORS offline USB support.

---

## 📚 Curriculum & Class Suite

| Class | Title & Theme | Key Interactive Mechanics | Section Timer |
|---|---|---|---|
| **Class 1** | **My World** — *Meeting New Friends* | Speed Connect, Class Detective Mission Cards, Topic Randomizer Wheel | 60 Seconds |
| **Class 2** | **My Family & My People** — *Family & Relationships* | Find My Family 60s Guessing Game, Family Star 1-min Talk, Portrait Checklist | 60 Seconds |
| **Class 3** | **Classroom Detectives** — *Explore & Discover Objects* | Object Speed Challenge, Show & Sell 1-min Pitch, Desk Detective *This/That/These/Those* | 20 Seconds |
| **Class 4** | **Colour Detectives & Shape Masters** — *Describe • Imagine • Create* | Describe-It Guessing (Clock/Keyboard), Partner Artist Drawing, Alien Creator (Zogo) | 20 Seconds |
| **Class 5** | **The Number Mission** — *Numbers Around Us* | Human Bingo 9-Grid Checklist, Guess My Number Story (36 & 53), The Price Is Right | 20 Seconds |
| **Class 6** | **The Ultimate English Game Show** — *Speak • Think • Win!* | Game Show Revision across 11 revised skills, 8-Card Rapid Fire Flashcards | 20 Seconds |
| **Class 8** | **Time Masters** — *Routines & Planning Your Day* | Find Someone Who (Time Edition), My Crazy Daily Schedule, Saturday Timetable Planner | 20 Seconds |

*(Note: Class 7 skipped per curriculum specification).*

---

## 🛠️ Architecture & Design Decisions (Mentor Presentation Guide)

When presenting this project to your mentor, here is how the architectural decisions are structured:

### 1. Decoupled Model-View-Controller (MVC) Pattern
* **Model (Data Layer):** Pure JSON files stored in `data/class1.json` through `data/class8.json`. Contains 100% pure curriculum content with zero UI styling pollution.
* **View (Layout Layer):** Standalone HTML pages stored in `doc1/class1.html` through `doc1/class8.html`. Provides accessible semantic structure and ARIA layouts.
* **Controller (Engine Layer):** Centralized in `assets/engine.js`. Automatically binds JSON data to dynamic DOM containers, handles timers, audio chimes, XP tracking, and flashcard state.

### 2. Dual-Mode Data Loading (Zero CORS Friction for Tutors)
* **Offline Direct / USB Mode:** `engine.js` checks `window.classData` embedded inside each HTML file first. This allows tutors to double-click any HTML file directly from a USB stick or local folder without getting blocked by browser `file://` CORS security policies.
* **Web Server Mode:** If hosted on a server (e.g. Netlify, Vercel, or GitHub Pages), `engine.js` dynamically fetches `../data/class*.json` via HTTP `fetch()` requests.

### 3. AptiTalent Luxury Design System
* Centralized in `assets/style.css` using official brand tokens:
  * **Navy:** `#0D254C` (Primary Header & Text)
  * **Gold:** `#C5A059` & `#DFB971` (Accent Badges & XP System)
  * **Ivory:** `#FAF8F3` (Warm Reader-Friendly Background)
  * **Typography:** Google Fonts *Outfit* (Headers) & *Inter* (Body UI).

### 4. Anti-Spam Academic XP Engine
* Uses JavaScript `WeakSet` memory tracking so that interactive chips and clue tiles award XP **only once per element** upon first practice.
* Features a hard cap at **150 XP Max** per 60-minute lesson to reward authentic participation while preventing button-spamming.
* Includes custom CSS animations (`@keyframes floatToast` and `@keyframes xpBounce`) for real-time visual feedback.

### 5. Accessibility & WCAG Compliance
* **Keyboard Navigation:** All interactive chips, clue cards, and flashcards use `<button>` elements with `tabindex="0"` and support keyboard `Space` and `Enter` keys.
* **ARIA Standard:** Expandable hint panels use `aria-expanded` and `aria-controls` for screen reader compatibility.
* **Zero Duplicate IDs:** Strict 1:1 ID binding across all 7 HTML documents.

---

## 🚀 How to Run the Project

### Option A: Local / USB Double-Click (No Setup Needed)
1. Double-click any HTML file in the `doc1/` directory (e.g. `doc1/class1.html`).
2. The page opens immediately in Google Chrome, Microsoft Edge, or Safari with full functionality!

### Option B: Local Web Server
```bash
# Serve using any static server (e.g., Python or Live Server)
python -m http.server 8000
# Open http://localhost:8000/doc1/class1.html
```

---

## 📁 Repository Directory Structure

```
├── assets/
│   ├── style.css           # AptiTalent Design System (Navy/Gold/Ivory styling)
│   └── engine.js            # Shared Speaking Lab Engine (Timers, XP, Flashcards, ARIA)
├── data/
│   ├── class1.json         # 100% Pure JSON Curriculum Data (Class 1)
│   ├── class2.json         # 100% Pure JSON Curriculum Data (Class 2)
│   ├── class3.json         # 100% Pure JSON Curriculum Data (Class 3)
│   ├── class4.json         # 100% Pure JSON Curriculum Data (Class 4)
│   ├── class5.json         # 100% Pure JSON Curriculum Data (Class 5)
│   ├── class6.json         # 100% Pure JSON Curriculum Data (Class 6)
│   └── class8.json         # 100% Pure JSON Curriculum Data (Class 8)
├── doc1/
│   ├── class1.html         # Interactive Web Application (Class 1)
│   ├── class2.html         # Interactive Web Application (Class 2)
│   ├── class3.html         # Interactive Web Application (Class 3)
│   ├── class4.html         # Interactive Web Application (Class 4)
│   ├── class5.html         # Interactive Web Application (Class 5)
│   ├── class6.html         # Interactive Web Application (Class 6)
│   ├── class8.html         # Interactive Web Application (Class 8)
│   └── doc1.txt            # Original Curriculum Source Text
├── .gitignore              # Standard Git Ignore File
└── README.md               # Project Architecture & Mentor Guide
```

# CWRK43 Tools — official website


🌐 **Live:** https://cwrk43.github.io/

[فارسی](README.fa.md)

The official home of eleven free, bilingual (English/Persian), private tools:
DocShield, PriceMemory, ExpiryGuard, DoseMate, TextMend, OSINT Workbench,
LinkLens, FileVault and Chess Engine (web apps that run on your device),
SecretScan (a Rust command-line program) and SecretScan Studio (its graphical
Rust/Tauri edition); LinkLens, FileVault and Chess Engine also have graphical
desktop editions.

The site explains each tool in plain language with a complete step-by-step
guide written for people with no technical knowledge: what it is, how to
use it, a real-life example, safety notes, and common questions.

## Run locally
Open `index.html` in a browser, or serve the folder with any static server.
No build step, no framework, no dependencies.

## Test
`node tests/logic.test.js` — checks bilingual completeness of every guide,
internal anchors, accessibility basics, manifest/icons, and that the
service worker only deletes its own caches.

## Privacy
No analytics, no ads, no trackers, no account. The site is an installable
PWA and works offline after the first load.

MIT license.

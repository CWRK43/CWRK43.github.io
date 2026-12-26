<div align="center">

# ✦ CWRK43 Tools

### Eleven small, sharp, private tools — one official home.

[![tools](https://img.shields.io/badge/tools-11-ffb454?style=flat-square&labelColor=0a0f1e)](https://cwrk43.github.io/)
[![bilingual](https://img.shields.io/badge/EN%2FFA-bilingual_%C2%B7_real_RTL-5ee0c0?style=flat-square&labelColor=0a0f1e)](https://cwrk43.github.io/)
[![offline](https://img.shields.io/badge/PWA-offline--first-ff7a59?style=flat-square&labelColor=0a0f1e)](https://cwrk43.github.io/)
[![license](https://img.shields.io/badge/license-MIT-5ee0c0?style=flat-square&labelColor=0a0f1e)](LICENSE)

🌐 **Live:** https://cwrk43.github.io/ · [فارسی](README.fa.md)

</div>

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

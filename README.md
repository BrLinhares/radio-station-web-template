# 📻 Local Radio Portal (FM 97,3)

A zero-dependency, responsive web template designed for local FM radio stations. Built with pure HTML5, modern CSS (`light-dark()` color scheme, CSS Grid), and Vanilla JavaScript, featuring a retro analog dial SVG, a persistent live stream player, time-aware programming schedule, and a full news blog with a modal reader.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
![Tech Stack](https://img.shields.io/badge/Stack-HTML5%20%7C%20CSS3%20%7C%20Vanilla%20JS-ff4f2e)

> 🇧🇷 *Leia esta documentação em [Português](README.pt-BR.md).*

## ✨ Features

- **Persistent Live Stream Player:** Fixed bottom audio bar with play/pause state synchronization across all page buttons, volume slider, and animated equalizer.
- **Time-Aware Programming Schedule:** Automatically highlights the current show ("No ar") and displays the active host based on the visitor's local system clock.
- **Retro Radio Dial Hero:** Custom SVG tuner dial with animated signal waves synced to playback state.
- **News & Community Portal (`noticias.html`):**
  - Featured story hero card.
  - Category filter chips and real-time keyword search.
  - Automatic "Most Read" ranking sidebar.
  - Native `<dialog>` article reader with shareable URL hash anchors (`#article-id`) and WhatsApp share integration.
- **Adaptive Light & Dark Theme:** Automatic system theme support via modern CSS `color-scheme` and `light-dark()` functions.
- **Zero Build Tools Required:** Pure static files ready to deploy on GitHub Pages, Netlify, Vercel, or any shared hosting.

## 📂 Project Structure

```text
local-radio-portal/
├── index.html          # Home page (SVG Dial, Schedule, Latest News, Live Events, Advertise)
├── noticias.html       # News portal (Featured post, Filters, Search, Most Read, Modal Reader)
├── style.css           # Global styles with native Light/Dark mode support
├── app.js              # Audio player logic, schedule clock, and sample data
├── LICENSE             # MIT License
├── README.md           # English documentation
└── README.pt-BR.md     # Portuguese documentation
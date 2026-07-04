# 🎮 30 Days Game Challenge

<div align="center">
  <p>
    <img src="https://img.shields.io/badge/License-Apache%202.0-blue.svg" alt="License">
    <img src="https://img.shields.io/badge/Vite-React%2018-646CFF?logo=vite&logoColor=white" alt="Vite">
    <img src="https://img.shields.io/badge/Three.js-R3F-black?logo=three.js&logoColor=white" alt="Three.js">
    <img src="https://img.shields.io/badge/GitHub%20Pages-Live-brightgreen?logo=github" alt="GitHub Pages">
  </p>
  <p><strong>One game per day.</strong> Built with React + Three.js.</p>
</div>

---

## 🌐 Live Demo

Mainkan langsung di browser:

**[https://launcerid1.github.io/30-days-game-challenge/](https://launcerid1.github.io/30-days-game-challenge/)**

---

## 📅 Games

| Day | Game | Route | Status |
|---|---|---|---|
| Day 01 | Flappy Plane 3D | `/day-01` | ✅ Playable |
| Day 02 | Mario-Lite 3D | `/day-02` | ✅ Playable |

---

## 🚀 Tech Stack

- **Vite** + **React 18**
- **@react-three/fiber** — React Three Fiber
- **@react-three/drei** — Helpers (camera, loader, text 3D)
- **@react-three/postprocessing** — Bloom/glow efek
- **@react-three/rapier** — Physics engine
- **Zustand** — State management
- **react-router-dom** — Routing

---

## 🛠️ Cara Menjalankan Secara Lokal

```bash
# Clone repo
git clone https://github.com/launcerid1/30-days-game-challenge.git
cd 30-days-game-challenge

# Install dependencies
npm install

# Jalankan dev server
npm run dev
```

Buka browser di `http://localhost:5173/30-days-game-challenge/`.

---

## 📂 Struktur Folder

```
src/
├── App.jsx
├── main.jsx
├── Home.jsx
├── components/
│   ├── GameCard.jsx
│   └── Layout.jsx
├── games/
│   ├── day-01-flappy/
│   │   ├── index.jsx
│   │   ├── Scene.jsx
│   │   ├── components/
│   │   └── hooks/
│   └── day-02-mario/
│       ├── index.jsx
│       ├── Scene.jsx
│       ├── components/
│       └── hooks/
├── shared/
│   ├── PhysicsWorld.jsx
│   ├── PostFX.jsx
│   └── useGameState.js
└── data/
    └── games.json
```

---

## 🎮 Kontrol

### Flappy Plane 3D
- **Klik / Tap / Spasi** — Terbang ke atas
- Hindari pipa hijau, jangan jatuh ke tanah

### Mario-Lite 3D
- **A / D** atau **← / →** — Jalan
- **Spasi / W / ↑** — Lompat
- Kumpulkan koin, hindari goomba, jangan jatuh

---

## 📜 Lisensi

Dilisensikan di bawah [Apache License 2.0](LICENSE).

Copyright © 2026 [launcerid1](https://github.com/launcerid1).

# $EYEBALL — Memecoin Site

A multi-page React + React Router site redesigning Worldcoin as a pure memecoin.

## Pages
- `/` — Home
- `/orb` — The Orb
- `/how-it-works` — How It Works
- `/token` — $EYEBALL Token
- `/community` — Community / The Cult

## Setup

```bash
npm install
npm run dev
```

## Stack
- React 18
- React Router v6
- Vite
- CSS Modules (per page + component)
- Google Fonts: Bebas Neue, DM Sans, Courier Prime

## File Structure
```
src/
  pages/
    Home.jsx + Home.module.css
    TheOrb.jsx + TheOrb.module.css
    HowItWorks.jsx + HowItWorks.module.css
    Token.jsx + Token.module.css
    Community.jsx + Community.module.css
  components/
    Nav.jsx + Nav.module.css
    Footer.jsx + Footer.module.css
    Ticker.jsx
    useReveal.js
  styles/
    globals.css
  App.jsx
  main.jsx
```

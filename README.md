# DecideFast — One-Minute Decision Maker

A fast, minimal web app for breaking decision paralysis. Add your options, pick from built-in or custom presets, and let the randomizer choose a winner.

## Features

- **Quick Option List:** Add, edit, and remove up to 12 options.
- **Animated Picker:** Decelerating highlight roll with optional synthesized sound effects (mute/unmute toggle) and confetti on reveal.
- **Exclude Previous Picks:** Optionally avoid repeating winners until the pool is exhausted, then reset with one click.
- **Presets:** Load built-in presets (*Lunch*, *Evening Break*, *Quick Chore*) or save your own custom presets locally (`localStorage`).
- **Shareable URLs:** Copy a `?options=...` link to share a list with others.
- **Light & Dark Theme:** Follows system preference by default with a manual toggle persisted in `localStorage`.

## Tech Stack

- [React 18](https://react.dev/)
- [Vite 6](https://vite.dev/)
- [Tailwind CSS 3](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/) & [canvas-confetti](https://www.npmjs.com/package/canvas-confetti)

## Setup Guide

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended, e.g., v18+) and `npm`

### 1. Install Dependencies

From the project root:

```bash
npm install
```

### 2. Run the Development Server

Start the local Vite dev server with hot module replacement:

```bash
npm run dev
```

Vite will print a local URL in your terminal (typically `http://localhost:5173`). Open it in your browser.

### 3. Build & Preview for Production

Create an optimized production bundle in `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```text
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── components/
    │   ├── Header.jsx
    │   ├── OptionInput.jsx
    │   ├── OptionList.jsx
    │   ├── PresetsBar.jsx
    │   ├── Toast.jsx
    │   └── WinnerCard.jsx
    ├── hooks/
    │   ├── useLocalStorage.js
    │   └── useSound.js
    └── utils/
        ├── defaultPresets.js
        └── shareUrl.js
```

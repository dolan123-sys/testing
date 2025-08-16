# Dodger - HTML5 Canvas Game

A tiny, fast, and dependency-free browser game. Move your square to dodge falling blocks and chase a high score.

## Run locally

Opening ES Modules directly from the filesystem may be blocked by some browsers. Serve the folder with a simple static server:

- Python 3 (built-in):

```bash
cd /workspace
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser.

- Node (optional):

```bash
npx http-server -p 8000
```

## Controls

- Arrow Keys or WASD: Move
- Space: Start
- R or Space: Restart from Game Over

## Project structure

```
/workspace
  ├─ index.html             # Entry point
  ├─ src/
  │  ├─ main.js            # Bootstraps engine + game
  │  ├─ engine/
  │  │  ├─ loop.js         # Game loop (update/render)
  │  │  ├─ input.js        # Keyboard input helper
  │  │  ├─ renderer.js     # Canvas wrapper
  │  │  └─ utils.js        # Helpers (clamp, random)
  │  └─ game/
  │     └─ game.js         # Game logic and state
  └─ assets/                # Place images/audio here (unused now)
```

## Notes

- High score is saved to `localStorage`.
- No build step required; everything is plain ES Modules.
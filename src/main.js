import { GameLoop } from './engine/loop.js';
import { Input } from './engine/input.js';
import { Renderer } from './engine/renderer.js';
import { DodgerGame } from './game/game.js';

const canvas = document.getElementById('game');

const renderer = new Renderer(canvas);
const input = new Input(window);
const game = new DodgerGame(canvas.width, canvas.height);

const loop = new GameLoop(
  (dtSeconds) => {
    game.update(dtSeconds, input);
    input.postUpdate();
  },
  () => {
    game.draw(renderer);
  }
);

loop.start();

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    loop.pause();
  } else {
    loop.resume();
  }
});
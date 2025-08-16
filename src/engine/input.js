export class Input {
  constructor(target = window) {
    this.target = target;

    this.keysDown = new Set();
    this.keysPressed = new Set();
    this.keysReleased = new Set();

    this._onKeyDown = this._onKeyDown.bind(this);
    this._onKeyUp = this._onKeyUp.bind(this);

    this.preventDefaults = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ']);

    this.target.addEventListener('keydown', this._onKeyDown, { passive: false });
    this.target.addEventListener('keyup', this._onKeyUp, { passive: false });
  }

  destroy() {
    this.target.removeEventListener('keydown', this._onKeyDown);
    this.target.removeEventListener('keyup', this._onKeyUp);
  }

  _onKeyDown(event) {
    if (this.preventDefaults.has(event.key)) event.preventDefault();
    if (!this.keysDown.has(event.key)) {
      this.keysPressed.add(event.key);
    }
    this.keysDown.add(event.key);
  }

  _onKeyUp(event) {
    if (this.preventDefaults.has(event.key)) event.preventDefault();
    this.keysDown.delete(event.key);
    this.keysReleased.add(event.key);
  }

  isDown(key) {
    return this.keysDown.has(key);
  }

  isPressed(key) {
    return this.keysPressed.has(key);
  }

  isReleased(key) {
    return this.keysReleased.has(key);
  }

  axisX() {
    const right = this.isDown('ArrowRight') || this.isDown('d') || this.isDown('D');
    const left = this.isDown('ArrowLeft') || this.isDown('a') || this.isDown('A');
    return (right ? 1 : 0) - (left ? 1 : 0);
  }

  axisY() {
    const down = this.isDown('ArrowDown') || this.isDown('s') || this.isDown('S');
    const up = this.isDown('ArrowUp') || this.isDown('w') || this.isDown('W');
    return (down ? 1 : 0) - (up ? 1 : 0);
  }

  postUpdate() {
    this.keysPressed.clear();
    this.keysReleased.clear();
  }
}
export class GameLoop {
  constructor(updateFn, renderFn, targetFps = 60) {
    this.updateFn = updateFn;
    this.renderFn = renderFn;
    this.targetDeltaMs = 1000 / targetFps;

    this._running = false;
    this._rafId = 0;
    this._lastTime = 0;

    this._tick = this._tick.bind(this);
  }

  start() {
    if (this._running) return;
    this._running = true;
    this._lastTime = performance.now();
    this._rafId = requestAnimationFrame(this._tick);
  }

  stop() {
    if (!this._running) return;
    this._running = false;
    cancelAnimationFrame(this._rafId);
  }

  pause() {
    this.stop();
  }

  resume() {
    if (this._running) return;
    this.start();
  }

  _tick(nowMs) {
    if (!this._running) return;

    const deltaMs = nowMs - this._lastTime;
    this._lastTime = nowMs;

    let deltaSeconds = deltaMs / 1000;
    if (deltaSeconds > 0.1) deltaSeconds = 0.1; // clamp to avoid huge steps after tab refocus

    try {
      this.updateFn(deltaSeconds);
      this.renderFn();
    } catch (error) {
      console.error('GameLoop error:', error);
      this.stop();
      throw error;
    }

    this._rafId = requestAnimationFrame(this._tick);
  }
}
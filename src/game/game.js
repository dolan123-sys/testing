import { clamp, randRange, rectsOverlap } from '../engine/utils.js';

class Player {
  constructor(stageWidth, stageHeight) {
    this.width = 32;
    this.height = 32;
    this.speedPixelsPerSecond = 420;

    this.x = (stageWidth - this.width) / 2;
    this.y = stageHeight - this.height - 20;

    this.color = '#5cffd6';
  }

  rect() {
    return { x: this.x, y: this.y, w: this.width, h: this.height };
  }

  update(deltaSeconds, input, stageWidth, stageHeight) {
    let axisX = input.axisX();
    let axisY = input.axisY();

    const magnitude = Math.hypot(axisX, axisY);
    if (magnitude > 1e-6) {
      axisX /= magnitude;
      axisY /= magnitude;
    }

    this.x += axisX * this.speedPixelsPerSecond * deltaSeconds;
    this.y += axisY * this.speedPixelsPerSecond * deltaSeconds;

    this.x = clamp(this.x, 0, stageWidth - this.width);
    this.y = clamp(this.y, 0, stageHeight - this.height);
  }

  draw(renderer) {
    renderer.drawRect(Math.round(this.x), Math.round(this.y), this.width, this.height, this.color, '#10251f');
  }
}

class Obstacle {
  constructor(x, y, width, height, speed) {
    this.x = x;
    this.y = y;
    this.w = width;
    this.h = height;
    this.speed = speed;

    this.color = '#ff6b6b';
  }

  rect() {
    return { x: this.x, y: this.y, w: this.w, h: this.h };
  }

  update(deltaSeconds) {
    this.y += this.speed * deltaSeconds;
  }

  draw(renderer) {
    renderer.drawRect(Math.round(this.x), Math.round(this.y), this.w, this.h, this.color, '#3a0f0f');
  }
}

export class DodgerGame {
  constructor(width, height) {
    this.width = width;
    this.height = height;

    this.state = 'ready'; // 'ready' | 'playing' | 'gameover'

    this.player = new Player(this.width, this.height);
    this.obstacles = [];

    this.spawnTimer = 0;
    this.elapsed = 0;
    this.score = 0;
    this.highScore = Number(localStorage.getItem('dodgerHighScore') || 0);
  }

  _startGame() {
    this.state = 'playing';
    this.player = new Player(this.width, this.height);
    this.obstacles = [];
    this.spawnTimer = 0.2;
    this.elapsed = 0;
    this.score = 0;
  }

  _gameOver() {
    this.state = 'gameover';
    const rounded = Math.round(this.score);
    if (rounded > this.highScore) {
      this.highScore = rounded;
      try { localStorage.setItem('dodgerHighScore', String(this.highScore)); } catch (err) {}
    }
  }

  update(deltaSeconds, input) {
    switch (this.state) {
      case 'ready': {
        if (input.isPressed(' ') || input.isPressed('Enter')) {
          this._startGame();
        }
        return;
      }
      case 'gameover': {
        if (input.isPressed('r') || input.isPressed('R') || input.isPressed(' ')) {
          this._startGame();
        }
        return;
      }
      case 'playing': {
        this.elapsed += deltaSeconds;
        this.score += deltaSeconds * 100;

        this.player.update(deltaSeconds, input, this.width, this.height);

        // Spawn obstacles with increasing difficulty
        this.spawnTimer -= deltaSeconds;
        if (this.spawnTimer <= 0) {
          const baseInterval = Math.max(0.18, 0.9 - this.elapsed * 0.03);
          this.spawnTimer = randRange(baseInterval * 0.6, baseInterval * 1.2);

          const w = randRange(28, 96);
          const h = randRange(18, 40);
          const x = randRange(0, this.width - w);
          const y = -h - 2;
          const speed = randRange(140, 220) * (1 + this.elapsed * 0.07);
          this.obstacles.push(new Obstacle(x, y, w, h, speed));

          if (Math.random() < Math.min(0.15, 0.03 + this.elapsed * 0.01)) {
            const w2 = randRange(20, 72);
            const h2 = randRange(16, 34);
            const x2 = randRange(0, this.width - w2);
            const speed2 = randRange(160, 260) * (1 + this.elapsed * 0.07);
            this.obstacles.push(new Obstacle(x2, -h2 - 2, w2, h2, speed2));
          }
        }

        // Update and cull obstacles
        for (const obstacle of this.obstacles) {
          obstacle.update(deltaSeconds);
        }
        this.obstacles = this.obstacles.filter(o => o.y <= this.height + 12);

        // Collisions
        const p = this.player.rect();
        for (const obstacle of this.obstacles) {
          if (rectsOverlap(p, obstacle.rect())) {
            this._gameOver();
            break;
          }
        }
        return;
      }
    }
  }

  draw(renderer) {
    renderer.clearGradient('#0f1621', '#0b0f14');

    // World
    for (const obstacle of this.obstacles) {
      obstacle.draw(renderer);
    }
    this.player.draw(renderer);

    // HUD
    const scoreText = `Score ${Math.round(this.score)}`;
    const highText = `Best ${this.highScore}`;
    renderer.drawText(scoreText, 16, 14, { size: 20, color: '#eaf2ff', align: 'left', baseline: 'top', shadow: [0, 2, 'rgba(0,0,0,0.45)'] });
    renderer.drawText(highText, this.width - 16, 14, { size: 20, color: '#5cffd6', align: 'right', baseline: 'top', shadow: [0, 2, 'rgba(0,0,0,0.45)'] });

    if (this.state === 'ready') {
      renderer.drawCenteredText('Dodger', this.width / 2, this.height / 2 - 40, { size: 48, color: '#eaf2ff', weight: '700' });
      renderer.drawCenteredText('Press Space to Start', this.width / 2, this.height / 2 + 8, { size: 20, color: '#9fb3cc' });
      renderer.drawCenteredText('Move: Arrow Keys or WASD', this.width / 2, this.height / 2 + 36, { size: 16, color: '#7a8aa3' });
    }

    if (this.state === 'gameover') {
      renderer.drawCenteredText('Game Over', this.width / 2, this.height / 2 - 40, { size: 42, color: '#ff6b6b', weight: '700' });
      renderer.drawCenteredText(`Score ${Math.round(this.score)}`, this.width / 2, this.height / 2, { size: 22, color: '#eaf2ff' });
      renderer.drawCenteredText('Press R or Space to Restart', this.width / 2, this.height / 2 + 36, { size: 16, color: '#9fb3cc' });
    }
  }
}
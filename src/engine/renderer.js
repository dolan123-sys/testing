export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.ctx.imageSmoothingEnabled = false;
  }

  clear(color = '#0f1621') {
    const { ctx, canvas } = this;
    ctx.save();
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
  }

  clearGradient(topColor = '#0f1621', bottomColor = '#0b0f14') {
    const { ctx, canvas } = this;
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, topColor);
    gradient.addColorStop(1, bottomColor);
    ctx.save();
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
  }

  drawRect(x, y, width, height, fill = '#fff', stroke = null, lineWidth = 1) {
    const { ctx } = this;
    ctx.save();
    ctx.fillStyle = fill;
    ctx.fillRect(x, y, width, height);
    if (stroke) {
      ctx.lineWidth = lineWidth;
      ctx.strokeStyle = stroke;
      ctx.strokeRect(x + 0.5, y + 0.5, width - 1, height - 1);
    }
    ctx.restore();
  }

  drawText(text, x, y, options = {}) {
    const { ctx } = this;
    const {
      size = 20,
      color = '#fff',
      align = 'left',
      baseline = 'alphabetic',
      weight = '600',
      fontFamily = 'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"',
      shadow = null,
    } = options;

    ctx.save();
    ctx.font = `${weight} ${size}px ${fontFamily}`;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = baseline;

    if (shadow) {
      const [sx, sy, sc] = shadow;
      ctx.shadowColor = sc ?? 'rgba(0,0,0,0.35)';
      ctx.shadowBlur = 0;
      ctx.shadowOffsetX = sx ?? 0;
      ctx.shadowOffsetY = sy ?? 2;
    }

    ctx.fillText(text, x, y);
    ctx.restore();
  }

  drawCenteredText(text, cx, cy, options = {}) {
    this.drawText(text, cx, cy, { ...options, align: 'center', baseline: 'middle' });
  }
}
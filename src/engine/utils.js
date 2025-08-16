export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function randRange(minInclusive, maxInclusive) {
  return Math.random() * (maxInclusive - minInclusive) + minInclusive;
}

export function randInt(minInclusive, maxInclusive) {
  return Math.floor(randRange(minInclusive, maxInclusive + 1));
}

export function rectsOverlap(a, b) {
  return !(
    a.x + a.w <= b.x ||
    a.x >= b.x + b.w ||
    a.y + a.h <= b.y ||
    a.y >= b.y + b.h
  );
}
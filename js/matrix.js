// The shared "digital rain" look for both mini games: green phosphor on black, columns of
// binary digits falling behind the play area, glowing sprites and digit-shaped debris.

export const GREEN = {
  white: '#e6ffe6',   // the leading digit of a stream, shots, highlights
  hot: '#7dff7d',     // brightest green
  bright: '#39ff4a',
  mid: '#22c42f',
  dim: '#138a1c',
  deep: '#0a4d10',
  ink: '#05250a',     // solid fills such as walls
};

export const FONT = '"SF Mono", "Menlo", "Consolas", "Courier New", monospace';
const SHADES = 8;     // brightness levels, so a frame batches its digits by colour
// glow 1 tops out at a mid green; lower values keep the rain well behind busy play.
const shade = (i, glow) => `rgb(${Math.round((6 + i * 5) * glow)}, ${Math.round((38 + i * 20) * glow)}, ${Math.round((10 + i * 5) * glow)})`;
const bit = () => (Math.random() < 0.5 ? '0' : '1');

// Falling binary rain. Dim digits sit in a fixed grid; bright streams run down the columns and
// leave a fading trail. update()'s pace lets a game speed it up; glow sets how bright it gets.
export function createRain(W, H, { cell = 16, density = 0.55, glow = 1 } = {}) {
  const SHADE = Array.from({ length: SHADES }, (_, i) => shade(i, glow));
  const head = shade(SHADES + 1, glow);
  const backA = shade(0, glow * 0.75), backB = shade(0, glow);
  const cols = Math.ceil(W / cell), rows = Math.ceil(H / cell) + 1;
  const ch = Array.from({ length: cols * rows }, bit);
  const lit = new Float32Array(cols * rows);
  const streams = Array.from({ length: cols }, () => (Math.random() < density ? newStream(true) : null));
  let flipT = 0;
  let back = null, backDpr = 0;

  function newStream(anywhere = false) {
    return { y: anywhere ? Math.random() * rows : -Math.random() * rows * 0.6, v: 5 + Math.random() * 9, fade: 0.5 + Math.random() * 0.9 };
  }

  // The faint static grid, drawn once to its own canvas.
  function paintBack(scale) {
    back = document.createElement('canvas');
    back.width = Math.round(W * scale); back.height = Math.round(H * scale);
    const b = back.getContext('2d');
    b.scale(scale, scale);
    b.font = `600 ${cell - 3}px ${FONT}`;
    b.textAlign = 'center'; b.textBaseline = 'top';
    for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) {
      if (Math.random() < 0.45) continue;
      b.fillStyle = Math.random() < 0.5 ? backA : backB;
      b.fillText(bit(), c * cell + cell / 2, r * cell);
    }
    backDpr = scale;
  }

  return {
    update(dt, pace = 1) {
      for (let i = 0; i < lit.length; i++) if (lit[i] > 0) lit[i] = Math.max(0, lit[i] - dt * (streams[i % cols]?.fade ?? 0.8));
      for (let c = 0; c < cols; c++) {
        let s = streams[c];
        if (!s) { if (Math.random() < dt * 0.35) streams[c] = newStream(); continue; }
        const before = Math.floor(s.y);
        s.y += s.v * pace * dt;
        for (let r = Math.max(0, before); r <= Math.floor(s.y) && r < rows; r++) { lit[r * cols + c] = 1; ch[r * cols + c] = bit(); }
        if (s.y > rows + 4) streams[c] = Math.random() < density ? newStream() : null;
      }
      flipT += dt;
      if (flipT > 0.06) { flipT = 0; for (let k = 0; k < 6; k++) ch[Math.floor(Math.random() * ch.length)] = bit(); }
    },
    draw(ctx, scale = 2) {
      if (!back || backDpr !== scale) paintBack(scale);
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, W, H);
      ctx.drawImage(back, 0, 0, W, H);
      ctx.font = `600 ${cell - 3}px ${FONT}`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      for (let lv = 0; lv < SHADES; lv++) {
        ctx.fillStyle = SHADE[lv];
        for (let i = 0; i < lit.length; i++) {
          const b = lit[i];
          if (b <= 0.04 || Math.min(SHADES - 1, Math.floor(b * SHADES)) !== lv) continue;
          ctx.fillText(ch[i], (i % cols) * cell + cell / 2, Math.floor(i / cols) * cell);
        }
      }
      // the leading digit of each stream is the brightest, but still below the sprites
      ctx.fillStyle = head;
      for (let c = 0; c < cols; c++) {
        const s = streams[c];
        if (!s) continue;
        const r = Math.floor(s.y);
        if (r >= 0 && r < rows) ctx.fillText(ch[r * cols + c], c * cell + cell / 2, r * cell);
      }
    },
  };
}

// A sprite drawn once with a soft glow at high resolution, then stamped each frame.
const RES = 4, PAD = 6;
const cache = new Map();
export function glowSprite(bits, colour, p, glow = 7) {
  const key = bits;
  let byColour = cache.get(key);
  if (!byColour) { byColour = new Map(); cache.set(key, byColour); }
  const k = `${colour}|${p}|${glow}`;
  let c = byColour.get(k);
  if (c) return c;
  const w = bits[0].length * p + PAD * 2, h = bits.length * p + PAD * 2;
  c = document.createElement('canvas');
  c.width = w * RES; c.height = h * RES;
  const g = c.getContext('2d');
  g.scale(RES, RES);
  g.shadowColor = colour; g.shadowBlur = glow * RES;
  g.fillStyle = colour;
  for (let r = 0; r < bits.length; r++) for (let col = 0; col < bits[r].length; col++) if (bits[r][col]) g.fillRect(PAD + col * p, PAD + r * p, p - 0.4, p - 0.4);
  g.shadowBlur = 0;
  g.fillStyle = 'rgba(230,255,230,0.18)';   // a lighter core, like a phosphor dot
  for (let r = 0; r < bits.length; r++) for (let col = 0; col < bits[r].length; col++) if (bits[r][col]) g.fillRect(PAD + col * p + p * 0.25, PAD + r * p + p * 0.25, p * 0.5, p * 0.5);
  c.w = w; c.h = h;
  byColour.set(k, c);
  return c;
}

export function stamp(ctx, bits, x, y, colour, p, glow) {
  const c = glowSprite(bits, colour, p, glow);
  ctx.drawImage(c, x - PAD, y - PAD, c.w, c.h);
}

// Debris and shots as single binary digits.
export function digit(ctx, ch, x, y, size, colour) {
  ctx.font = `700 ${size}px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = colour;
  ctx.fillText(ch, x, y);
}

// Banner text with a green glow.
export function glowText(ctx, text, x, y, size) {
  ctx.save();
  ctx.font = `700 ${size}px ${FONT}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.shadowColor = GREEN.bright; ctx.shadowBlur = 16;
  ctx.fillStyle = GREEN.hot;
  ctx.fillText(text, x, y);
  ctx.shadowBlur = 0;
  ctx.fillStyle = GREEN.white;
  ctx.globalAlpha = 0.6;
  ctx.fillText(text, x, y);
  ctx.restore();
}

export { bit };

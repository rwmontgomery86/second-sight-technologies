// Coordinates are in the original 680 × 274 desk illustration. Only the part
// containing the display, the steam and the cat needs a transparent canvas.
export const layer = { x: 200, y: 100, width: 424, height: 120 };
const ink = "#211e1b";
const red = "#bb371b";

function ease(x) {
  const v = Math.max(0, Math.min(1, x));
  return v * v * (3 - 2 * v);
}

// Each point follows an earlier phase as it rises. The tips both spread
// and thin out, much like the two original pen lines above the cup.
function steam(ctx, desk, t) {
  ctx.save();
  ctx.globalAlpha = ease(t / 0.35);
  ctx.drawImage(desk, 395, 8, 69, 92, 395, 103, 69, 92);
  for (let j = 0; j < 2; j++) {
    const height = j
      ? 45 + 7 * Math.sin(1.1 * t + 1)
      : 68 + 6 * Math.sin(1.3 * t);
    const base = j ? 433 : 424;
    const taper = ctx.createLinearGradient(0, 192, 0, 192 - height);
    taper.addColorStop(0, "rgba(32,26,22,0)");
    taper.addColorStop(0.14, "rgba(32,26,22,.78)");
    taper.addColorStop(0.42, "rgba(32,26,22,.98)");
    taper.addColorStop(0.68, "rgba(32,26,22,.66)");
    taper.addColorStop(1, "rgba(32,26,22,0)");
    ctx.fillStyle = taper;
    ctx.beginPath();
    // Trace the two edges of a tapered stroke, then fill once for smooth ink.
    for (let i = 0; i <= 96; i++) {
      const u = 1 - Math.abs(i - 48) / 48;
      const rise = u * height;
      const phase = rise * 0.128 - t * 2.65 + j * 1.4;
      const wind = 5 + 8 * Math.sin(t * 0.85 - rise / 34 + 1.6);
      const turn =
        (2.1 + 4.9 * u) * Math.sin(phase) + 1.3 * Math.sin(phase * 0.57 + 1);
      const x = base + wind * u * u + turn * (j ? 0.68 : 1);
      const radius =
        (j ? 0.9 : 1.2) *
        Math.pow(Math.sin(Math.PI * u), 0.55) *
        (1.05 + 0.19 * Math.sin(phase + 0.9) - 0.42 * u);
      ctx.lineTo(x + (i < 48 ? radius : -radius), 192 - rise);
    }
    ctx.fill();
  }
  ctx.restore();
}

// A short curl, a smaller after-flick, then a much longer rest.
function flick(t, at, duration) {
  const p = (t - at) / duration;
  if (p <= 0 || p >= 1) return 0;
  return p < 0.38 ? ease(p / 0.38) : ease((1 - p) / 0.62);
}

function tail(ctx, desk, t) {
  const beat = t % 13.8;
  const bend = (time) =>
    flick(time, 1.05, 1.86) +
    0.32 * flick(time, 2.56, 1.06) +
    0.7 * flick(time, 8.12, 2.35);
  const mid = bend(beat);
  const tip = bend(beat - 0.16);
  if (!mid && !tip) return;
  ctx.save();
  ctx.globalAlpha = ease((mid + tip) * 4);
  // Borrow ink from the flank behind the curl to cover just the original
  // white seam, keeping the face, paws, book and outer silhouette fixed.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(514, 200);
  ctx.bezierCurveTo(531, 181.5, 562, 190.5, 585, 194);
  ctx.bezierCurveTo(595, 195, 602, 194, 611, 187);
  ctx.lineTo(611, 197);
  ctx.lineTo(577, 204);
  ctx.lineTo(535, 210.5);
  ctx.lineTo(516, 210.5);
  ctx.closePath();
  ctx.clip();
  for (let x = 514; x < 612; x += 24) {
    ctx.drawImage(desk, 563, 161, 24, 30, x, 181, 24, 30);
  }
  ctx.restore();
  const x = 518.3 + 8.2 * tip;
  const y = 204.3 - 12 * tip;
  const h = 7.6 * mid;
  // The hip remains anchored. The bend travels from the middle to the tip.
  const top = new Path2D();
  top.moveTo(610.7, 189.4);
  top.bezierCurveTo(
    594,
    208,
    565,
    182 - 0.4 * h,
    527 + 8 * tip,
    195 - h - 1.7 * tip,
  );
  top.bezierCurveTo(522 + 6 * tip, 197 - h - 2.5 * tip, x - 0.7, y - 4, x, y);
  function underside(path) {
    path.bezierCurveTo(
      x + 0.8,
      y + 6.1,
      x + 7,
      y + 5.2,
      x + 15,
      y + 4.5 + 2 * tip,
    );
    path.bezierCurveTo(553, 207.8 - 7 * tip, 565, 211.8 - 0.55 * h, 585, 210.3);
  }
  const lower = new Path2D();
  lower.moveTo(x, y);
  underside(lower);
  // Fill the lifted part where it briefly occludes the whiskers.
  const body = new Path2D(top);
  underside(body);
  body.lineTo(606, 200);
  ctx.save();
  ctx.clip(body);
  for (let i = 514; i < 612; i += 24) {
    ctx.drawImage(desk, 564, 160, 24, 30, i, 181, 24, 30);
  }
  ctx.restore();
  const edge = ctx.createLinearGradient(x, 0, 611, 0);
  edge.addColorStop(0, "#fffdfb");
  edge.addColorStop(0.27, "#fffcf9");
  edge.addColorStop(0.67, "#f4eee8");
  edge.addColorStop(1, "rgba(252,249,248,0.12)");
  ctx.lineCap = "round";
  ctx.strokeStyle = edge;
  ctx.lineWidth = 1.6;
  ctx.stroke(top);
  ctx.save();
  const accent = ctx.createLinearGradient(x, 0, 588, 0);
  accent.addColorStop(0, "#fffdfb");
  accent.addColorStop(0.52, "rgba(255,253,251,.88)");
  accent.addColorStop(1, "rgba(255,253,251,0)");
  ctx.lineWidth = 3.45;
  ctx.strokeStyle = accent;
  ctx.stroke(top);
  ctx.restore();
  const under = ctx.createLinearGradient(x, 0, 570, 0);
  under.addColorStop(0, "#fffdfb");
  under.addColorStop(0.24, "rgba(255,252,251,.78)");
  under.addColorStop(0.55, `rgba(255,252,251,${0.62 * tip})`);
  under.addColorStop(1, "rgba(255,252,251,0)");
  ctx.strokeStyle = under;
  ctx.lineWidth = 1.65;
  ctx.stroke(lower);
  ctx.beginPath();
  ctx.moveTo(x + 3.4, y + 1);
  ctx.quadraticCurveTo(x + 5, y - 1.4, x + 9, y - 3.7);
  ctx.strokeStyle = "rgba(255,252,248,.5)";
  ctx.lineWidth = 0.95;
  ctx.stroke();
  ctx.restore();
}

const programs = [
  [
    "const studio = {",
    '  ideas: "big",',
    '  coffee: "hot",',
    '  cat: "asleep"',
    "};",
  ],
  ['const idea = "big";', 'const team = "small";', "", "build(idea, team);"],
];

// Precompute the keystrokes so that punctuation and line breaks take a
// little longer, and the glyphs never shift when more letters are added.
const snippets = programs.map((lines) => {
  let time = 0.5;
  const glyphs = [];
  lines.forEach((line, row) => {
    let quoted = false;
    [...line].forEach((char, col) => {
      if (char === '"') quoted = !quoted;
      const color =
        quoted ||
        char === '"' ||
        (row === 3 && col < 5 && line.startsWith("build"))
          ? red
          : ink;
      time +=
        (char === " "
          ? 0.035
          : 0.073 + 0.035 * Math.sin(20 * row + col * 2.5)) +
        (char === "," ? 0.12 : 0);
      glyphs.push({ char, col, row, color, time });
    });
    time += 0.25;
  });
  return glyphs;
});

function type(ctx, t) {
  const duration = 12;
  const clock = t % duration;
  const glyphs = snippets[Math.floor(t / duration) % snippets.length];
  const left = 217,
    top = 147,
    advance = 6.52,
    leading = 15.6;
  ctx.save();
  ctx.globalAlpha = ease(clock / 0.22) * ease((duration - clock - 0.25) / 0.7);
  ctx.font =
    '600 10.8px "SFMono-Regular", Consolas, "Liberation Mono", monospace';
  let cursorX = left,
    cursorY = top;
  for (const { char, col, row, color, time } of glyphs) {
    if (time > clock) break;
    const x = left + advance * col,
      y = top + leading * row;
    ctx.fillStyle = color;
    ctx.fillText(char, x, y);
    cursorX = x + advance;
    cursorY = y;
  }
  ctx.globalAlpha *= 0.6 + 0.4 * Math.cos(clock * 5.4);
  ctx.fillStyle = red;
  ctx.fillRect(cursorX + 1, cursorY - 9, 1.7, 11);
  ctx.restore();
}

export function drawDesk(ctx, desk, seconds, preview) {
  ctx.clearRect(layer.x, layer.y, layer.width, layer.height);
  steam(ctx, desk, seconds);
  tail(ctx, desk, seconds);
  if (!preview) type(ctx, seconds);
}

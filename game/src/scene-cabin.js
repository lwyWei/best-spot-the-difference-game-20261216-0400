// Scene 3: Snowy Cabin at Night — moonlight, a snowman and pine trees.
// `alt` paints the second picture: ten details differ from the first.
import { panelPainter } from './draw-helpers.js';

function pineTree(p, u, baseV, height, snow) {
  p.rect(u - 0.012, baseV - height * 0.12, 0.024, height * 0.12, '#5d4037');
  const tiers = [[0.16, 0], [0.125, 0.3], [0.09, 0.58], [0.055, 0.82]];
  for (const [half, lift] of tiers) {
    const topV = baseV - height * (lift + 0.42);
    const botV = baseV - height * lift;
    p.poly([[u - half, botV], [u + half, botV], [u, topV]], '#1f5c46');
    if (snow) p.poly([[u - half * 0.55, botV - height * 0.16], [u + half * 0.55, botV - height * 0.16], [u, topV]], 'rgba(255,255,255,0.75)');
  }
}

export function drawCabinScene(ctx, x, y, w, h, alt) {
  const p = panelPainter(ctx, x, y, w, h);
  p.clipPanel();
  // Night sky, stars
  p.rect(0, 0, 1, 1, p.gradient(0, 1, [[0, '#16264d'], [0.55, '#2c4a7c'], [1, '#7fa6c9']]));
  for (let i = 0; i < 60; i++) {
    const u = ((i * 173) % 100) / 100;
    const v = ((i * 97) % 45) / 100;
    p.circle(u, v, i % 5 === 0 ? 2.6 : 1.6, 'rgba(255,255,255,0.9)');
  }
  // Moon (difference: crescent vs full)
  p.circle(0.85, 0.15, 30, '#fdf6d8');
  if (!alt) p.circle(0.865, 0.135, 26, '#1d3260');
  else {
    p.circle(0.838, 0.14, 5, '#e8ddb0');
    p.circle(0.862, 0.168, 4, '#e8ddb0');
  }
  p.circle(0.85, 0.15, 44, 'rgba(253,246,216,0.14)');
  // Far snowy hills
  p.ellipse(0.1, 0.62, 0.42, 0.2, '#b9d2e8');
  p.ellipse(0.95, 0.6, 0.4, 0.19, '#a9c6e2');
  // Ground snow
  p.rect(0, 0.66, 1, 0.34, p.gradient(0.66, 1, [[0, '#eaf3fb'], [1, '#cfe2f2']]));
  p.ellipse(0.3, 0.72, 0.4, 0.07, '#f4f9fd');
  p.ellipse(0.85, 0.78, 0.35, 0.08, '#eef6fc');
  // Left pine with star topper (difference: star present vs absent)
  pineTree(p, 0.09, 0.78, 0.52, true);
  if (!alt) p.text('★', 0.09, 0.245, 34, '#ffd54f');
  // Right pine with baubles (difference: one bauble missing in alt)
  pineTree(p, 0.93, 0.82, 0.46, true);
  const baubles = alt
    ? [[0.9, 0.62, '#ef5350'], [0.96, 0.68, '#ffd54f'], [0.915, 0.74, '#64b5f6']]
    : [[0.9, 0.62, '#ef5350'], [0.96, 0.68, '#ffd54f'], [0.915, 0.74, '#64b5f6'], [0.955, 0.56, '#ba68c8']];
  for (const [u, v, c] of baubles) p.circle(u, v, 7, c);
  pineTree(p, 0.79, 0.7, 0.3, true);
  // Cabin body
  p.rect(0.3, 0.5, 0.38, 0.3, '#8a5a33');
  for (let i = 0; i < 5; i++) p.line(0.3, 0.55 + i * 0.055, 0.68, 0.55 + i * 0.055, 'rgba(70,40,15,0.45)', 2.5);
  // Roof with snow cap
  p.poly([[0.26, 0.52], [0.72, 0.52], [0.49, 0.34]], '#6d3f16');
  p.poly([[0.29, 0.485], [0.69, 0.485], [0.49, 0.335]], '#ffffff');
  // Icicles (difference: five vs three)
  const icicles = alt ? [0.36, 0.49, 0.62] : [0.33, 0.41, 0.49, 0.57, 0.65];
  for (const u of icicles) p.poly([[u - 0.008, 0.52], [u + 0.008, 0.52], [u, 0.565]], '#cfe8f7');
  // Chimney and smoke (difference: smoke rings present vs absent)
  p.rect(0.6, 0.32, 0.055, 0.12, '#795548');
  p.rect(0.595, 0.305, 0.065, 0.022, '#ffffff');
  if (!alt) {
    p.circle(0.635, 0.27, 11, 'rgba(255,255,255,0.75)');
    p.circle(0.66, 0.225, 15, 'rgba(255,255,255,0.6)');
    p.circle(0.7, 0.175, 19, 'rgba(255,255,255,0.45)');
  }
  // Door with wreath
  p.rect(0.555, 0.62, 0.075, 0.18, '#5d3a12');
  p.circle(0.618, 0.715, 4, '#ffd54f');
  p.ring(0.592, 0.665, 15, '#2e7d32', 7);
  p.circle(0.58, 0.652, 4, '#e53935');
  p.circle(0.605, 0.678, 4, '#e53935');
  // Window (difference: warm lit with cross frame vs cool dark)
  p.rect(0.355, 0.565, 0.11, 0.11, alt ? '#33506e' : '#ffd97a');
  p.rect(0.348, 0.558, 0.124, 0.014, '#5d3a12');
  p.rect(0.348, 0.672, 0.124, 0.014, '#5d3a12');
  p.line(0.41, 0.565, 0.41, 0.675, '#5d3a12', 3.5);
  p.line(0.355, 0.62, 0.465, 0.62, '#5d3a12', 3.5);
  if (!alt) p.circle(0.41, 0.62, 34, 'rgba(255,200,80,0.22)');
  // Snowman (differences: scarf colour, button count)
  p.circle(0.185, 0.845, 42, '#ffffff');
  p.circle(0.185, 0.735, 30, '#ffffff');
  p.circle(0.185, 0.655, 21, '#ffffff');
  p.circle(0.176, 0.648, 3, '#263238');
  p.circle(0.194, 0.648, 3, '#263238');
  p.poly([[0.185, 0.658], [0.225, 0.668], [0.185, 0.672]], '#ef7d1a');
  p.ctx.strokeStyle = '#263238';
  p.ctx.lineWidth = 2.2 * p.s;
  p.ctx.beginPath();
  p.ctx.arc(p.px(0.185), p.py(0.668), 8 * p.s, 0.3, Math.PI - 0.3);
  p.ctx.stroke();
  const scarf = alt ? '#2e9e5b' : '#d81b3a';
  p.rect(0.152, 0.682, 0.066, 0.02, scarf);
  p.rect(0.2, 0.7, 0.02, 0.055, scarf);
  const buttons = alt ? [0.745, 0.785] : [0.73, 0.765, 0.8];
  for (const v of buttons) p.circle(0.185, v, 4.5, '#263238');
  p.line(0.155, 0.73, 0.1, 0.685, '#6d4c41', 4);
  p.line(0.215, 0.73, 0.265, 0.69, '#6d4c41', 4);
  // Sled (difference: red vs blue)
  const sled = alt ? '#1e6fd9' : '#d81b3a';
  p.line(0.68, 0.9, 0.83, 0.9, sled, 6);
  p.ctx.strokeStyle = sled;
  p.ctx.lineWidth = 6 * p.s;
  p.ctx.beginPath();
  p.ctx.arc(p.px(0.845), p.py(0.885), 14 * p.s, -0.4, Math.PI * 0.9);
  p.ctx.stroke();
  for (const u of [0.7, 0.74, 0.78]) p.line(u, 0.9, u, 0.865, '#8d6e63', 4);
  p.line(0.685, 0.862, 0.825, 0.862, sled, 6);
  // Footprints in the snow (difference: present in first picture only)
  if (!alt) {
    const steps = [[0.5, 0.93], [0.535, 0.905], [0.57, 0.93], [0.6, 0.9]];
    for (const [u, v] of steps) p.ellipse(u, v, 0.011, 0.02, 'rgba(140,170,200,0.65)', 0.3);
  }
  // Wood pile and lantern by the door
  for (let i = 0; i < 3; i++) {
    p.circle(0.325 + i * 0.035, 0.775, 13, '#a67c52');
    p.ring(0.325 + i * 0.035, 0.775, 7, '#7a5527', 2.5);
  }
  p.rect(0.66, 0.72, 0.03, 0.045, '#37474f');
  p.rect(0.665, 0.728, 0.02, 0.028, '#ffe082');
  p.line(0.675, 0.72, 0.675, 0.7, '#37474f', 3);
  p.unclip();
}

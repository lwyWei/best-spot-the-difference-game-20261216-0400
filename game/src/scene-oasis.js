// Scene 4: Desert Oasis at Sunset — palms, a tent, a camel and a pond.
// `alt` paints the second picture: eleven details differ from the first.
import { panelPainter, drawBird, drawFlower } from './draw-helpers.js';

function palmTree(p, u, baseV, height, lean) {
  const topU = u + lean;
  const topV = baseV - height;
  p.ctx.strokeStyle = '#8a5a33';
  p.ctx.lineWidth = 9 * p.s;
  p.ctx.lineCap = 'round';
  p.ctx.beginPath();
  p.ctx.moveTo(p.px(u), p.py(baseV));
  p.ctx.quadraticCurveTo(p.px(u + lean * 0.3), p.py(baseV - height * 0.6), p.px(topU), p.py(topV));
  p.ctx.stroke();
  p.ctx.strokeStyle = '#2e8b57';
  p.ctx.lineWidth = 5 * p.s;
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (0.08 + i * 0.14);
    const endU = topU + Math.cos(a) * 0.11;
    const endV = topV - Math.sin(a) * 0.07 + 0.045;
    p.ctx.beginPath();
    p.ctx.moveTo(p.px(topU), p.py(topV));
    p.ctx.quadraticCurveTo(p.px(topU + Math.cos(a) * 0.07), p.py(topV - Math.sin(a) * 0.09), p.px(endU), p.py(endV));
    p.ctx.stroke();
  }
  return [topU, topV];
}

export function drawOasisScene(ctx, x, y, w, h, alt) {
  const p = panelPainter(ctx, x, y, w, h);
  p.clipPanel();
  // Sunset sky
  p.rect(0, 0, 1, 0.7, p.gradient(0, 0.7, [[0, '#f7b267'], [0.55, '#f4845f'], [1, '#f2cc8f']]));
  // Sun (difference: ray ring present vs plain disc)
  if (!alt) {
    p.ctx.strokeStyle = 'rgba(255,220,130,0.9)';
    p.ctx.lineWidth = 4 * p.s;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      p.line(0.14 + Math.cos(a) * 0.055, 0.16 + Math.sin(a) * 0.07,
             0.14 + Math.cos(a) * 0.075, 0.16 + Math.sin(a) * 0.095, 'rgba(255,220,130,0.9)', 4);
    }
  }
  p.circle(0.14, 0.16, 30, '#ffe3a3');
  p.circle(0.14, 0.16, 24, '#ffd166');
  // Birds (difference: one extra bird in the second picture)
  drawBird(p, 0.42, 0.12, 0.02, '#7a3b2e');
  drawBird(p, 0.56, 0.18, 0.017, '#8a4a38');
  if (alt) drawBird(p, 0.5, 0.1, 0.023, '#6d3226');
  // Dunes
  p.ellipse(0.05, 0.78, 0.55, 0.24, '#eebd7f');
  p.ellipse(1.0, 0.72, 0.5, 0.22, '#e5ac64');
  p.rect(0, 0.78, 1, 0.22, '#f0c98c');
  p.ctx.strokeStyle = 'rgba(190,130,60,0.45)';
  p.ctx.lineWidth = 2.4 * p.s;
  for (let i = 0; i < 6; i++) {
    p.ctx.beginPath();
    p.ctx.arc(p.px(0.12 + i * 0.16), p.py(0.86 + (i % 3) * 0.045), 26 * p.s, 0.3, Math.PI - 0.6);
    p.ctx.stroke();
  }
  // Pond with lilies (difference: pink lily flower present vs absent)
  p.ellipse(0.27, 0.875, 0.19, 0.075, '#3fa7b8');
  p.ellipse(0.27, 0.865, 0.165, 0.06, '#5cc2d4');
  p.ellipse(0.18, 0.87, 0.035, 0.016, '#2e8b57');
  p.ellipse(0.34, 0.895, 0.04, 0.018, '#359268');
  p.ellipse(0.29, 0.845, 0.028, 0.013, '#2e8b57');
  if (!alt) drawFlower(p, 0.255, 0.86, 10, '#f48fb1', '#fff59d');
  p.line(0.14, 0.9, 0.24, 0.9, 'rgba(255,255,255,0.55)', 2.5);
  p.line(0.32, 0.925, 0.42, 0.925, 'rgba(255,255,255,0.45)', 2.5);
  // Left palm with coconuts (difference: three coconuts vs two)
  const [lu, lv] = palmTree(p, 0.36, 0.82, 0.52, -0.06);
  const coconuts = alt ? [[-0.018, 0.022], [0.02, 0.026]] : [[-0.022, 0.02], [0.004, 0.034], [0.026, 0.018]];
  for (const [du, dv] of coconuts) p.circle(lu + du, lv + dv, 9, '#6d4c41');
  // Right palm with date bunch (difference: orange dates vs red dates)
  const [ru, rv] = palmTree(p, 0.9, 0.8, 0.46, 0.045);
  const dates = alt ? '#c62828' : '#ef7d1a';
  for (const [du, dv] of [[-0.02, 0.03], [0, 0.045], [0.02, 0.03], [-0.01, 0.065], [0.012, 0.065]])
    p.circle(ru + du, rv + dv, 7, dates);
  // Tent (difference: flag colour) with lantern (difference: lit vs dark)
  p.poly([[0.5, 0.78], [0.74, 0.78], [0.62, 0.46]], '#f6e7c8');
  p.poly([[0.5, 0.78], [0.62, 0.46], [0.56, 0.78]], '#e8d3a8');
  p.poly([[0.575, 0.78], [0.665, 0.78], [0.62, 0.6]], '#7a4a2b');
  p.line(0.62, 0.46, 0.62, 0.38, '#6d4c41', 3.5);
  p.poly([[0.62, 0.38], [0.675, 0.405], [0.62, 0.43]], alt ? '#159a8c' : '#d81b3a');
  p.line(0.5, 0.78, 0.44, 0.84, '#8a6d3b', 2);
  p.line(0.74, 0.78, 0.8, 0.84, '#8a6d3b', 2);
  p.rect(0.685, 0.6, 0.032, 0.05, '#5d4037');
  p.rect(0.69, 0.608, 0.022, 0.032, alt ? '#8d9aa5' : '#ffe082');
  if (!alt) p.circle(0.701, 0.624, 26, 'rgba(255,210,90,0.3)');
  p.line(0.701, 0.6, 0.701, 0.575, '#5d4037', 2.5);
  // Camel resting right (difference: saddle blanket colour)
  p.ellipse(0.83, 0.72, 0.085, 0.05, '#d9a05b');
  p.ellipse(0.8, 0.665, 0.038, 0.032, '#d9a05b');
  p.ellipse(0.855, 0.66, 0.036, 0.03, '#cf9450');
  p.ctx.strokeStyle = '#d9a05b';
  p.ctx.lineWidth = 13 * p.s;
  p.ctx.beginPath();
  p.ctx.moveTo(p.px(0.9), p.py(0.7));
  p.ctx.quadraticCurveTo(p.px(0.945), p.py(0.63), p.px(0.935), p.py(0.575));
  p.ctx.stroke();
  p.ellipse(0.945, 0.565, 0.028, 0.018, '#d9a05b', 0.3);
  p.circle(0.938, 0.558, 3.2, '#4a2c12');
  p.poly([[0.922, 0.545], [0.918, 0.525], [0.932, 0.54]], '#c98d45');
  p.rect(0.775, 0.635, 0.075, 0.045, alt ? '#6a4fc8' : '#c2185b');
  p.rect(0.775, 0.668, 0.075, 0.012, '#ffd54f');
  p.line(0.77, 0.76, 0.74, 0.79, '#c98d45', 7);
  p.line(0.88, 0.76, 0.91, 0.79, '#c98d45', 7);
  p.ctx.strokeStyle = '#b57e3a';
  p.ctx.lineWidth = 4 * p.s;
  p.ctx.beginPath();
  p.ctx.moveTo(p.px(0.752), p.py(0.7));
  p.ctx.quadraticCurveTo(p.px(0.72), p.py(0.75), p.px(0.73), p.py(0.79));
  p.ctx.stroke();
  // Cactus left (difference: flower on top present vs absent)
  p.ellipse(0.075, 0.72, 0.026, 0.1, '#2e8b57');
  p.ellipse(0.04, 0.72, 0.015, 0.045, '#359268', -0.25);
  p.ellipse(0.11, 0.7, 0.015, 0.05, '#2e8b57', 0.25);
  if (!alt) drawFlower(p, 0.075, 0.605, 10, '#ef6aa5', '#fff59d');
  // Clay jars (difference: painted zigzag present vs plain)
  p.ellipse(0.46, 0.855, 0.032, 0.045, '#b5542d');
  p.rect(0.447, 0.795, 0.026, 0.02, '#93431f');
  if (!alt) {
    p.ctx.strokeStyle = '#ffe3a3';
    p.ctx.lineWidth = 3 * p.s;
    p.ctx.beginPath();
    for (let i = 0; i <= 4; i++) {
      const u = 0.435 + i * 0.013;
      const v = i % 2 ? 0.845 : 0.862;
      if (i === 0) p.ctx.moveTo(p.px(u), p.py(v)); else p.ctx.lineTo(p.px(u), p.py(v));
    }
    p.ctx.stroke();
  }
  p.ellipse(0.515, 0.875, 0.024, 0.034, '#c96f4a');
  p.rect(0.505, 0.83, 0.02, 0.016, '#a0522d');
  // Woven rug in front of tent (difference: centre stripe colour)
  p.poly([[0.54, 0.93], [0.72, 0.93], [0.75, 0.985], [0.51, 0.985]], '#a63d40');
  p.poly([[0.565, 0.942], [0.695, 0.942], [0.715, 0.975], [0.545, 0.975]], alt ? '#159a8c' : '#f2cc8f');
  p.poly([[0.6, 0.95], [0.66, 0.95], [0.675, 0.968], [0.585, 0.968]], '#a63d40');
  // Grass tufts by the pond
  for (const u of [0.08, 0.44, 0.48]) {
    p.line(u, 0.83, u - 0.015, 0.78, '#2e8b57', 3);
    p.line(u + 0.012, 0.83, u + 0.012, 0.775, '#359268', 3);
    p.line(u + 0.024, 0.83, u + 0.04, 0.785, '#2e8b57', 3);
  }
  p.unclip();
}

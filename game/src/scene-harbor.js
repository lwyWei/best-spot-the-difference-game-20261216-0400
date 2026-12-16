// Scene 2: Harbor at Dawn — boats, a lighthouse and a cottage on the quay.
// `alt` paints the second picture: nine details differ from the first.
import { panelPainter, drawBird, drawCloud } from './draw-helpers.js';

export function drawHarborScene(ctx, x, y, w, h, alt) {
  const p = panelPainter(ctx, x, y, w, h);
  p.clipPanel();
  // Dawn sky and low sun
  p.rect(0, 0, 1, 0.62, p.gradient(0, 0.62, [[0, '#7fb2e0'], [0.6, '#f6c98b'], [1, '#f9e2b8']]));
  p.circle(0.5, 0.58, 40, 'rgba(255,190,90,0.45)');
  p.circle(0.5, 0.58, 27, '#ffb74d');
  drawCloud(p, 0.18, 0.12, 0.9, 'rgba(255,244,230,0.95)');
  drawCloud(p, 0.72, 0.09, 0.7, 'rgba(255,244,230,0.85)');
  // Seagulls (difference: one extra gull in the second picture)
  drawBird(p, 0.3, 0.2, 0.022, '#455a64');
  drawBird(p, 0.42, 0.14, 0.018, '#546e7a');
  drawBird(p, 0.66, 0.22, 0.02, '#455a64');
  if (alt) drawBird(p, 0.55, 0.16, 0.024, '#37474f');
  // Sea
  p.rect(0, 0.62, 1, 0.38, p.gradient(0.62, 1, [[0, '#4f9db8'], [1, '#2b6f8e']]));
  p.ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  p.ctx.lineWidth = 2.4 * p.s;
  for (let i = 0; i < 26; i++) {
    const u = ((i * 137) % 100) / 100;
    const v = 0.66 + ((i * 53) % 30) / 100;
    p.ctx.beginPath();
    p.ctx.arc(p.px(u), p.py(v), 12 * p.s, 0.25, Math.PI - 0.25);
    p.ctx.stroke();
  }
  // Sun glitter path
  for (let i = 0; i < 7; i++)
    p.line(0.47 + (i % 3) * 0.02, 0.66 + i * 0.045, 0.53 - (i % 2) * 0.015, 0.66 + i * 0.045, 'rgba(255,205,110,0.75)', 3);
  // Headland and lighthouse (difference: red bands vs teal bands)
  p.poly([[0.74, 0.62], [0.8, 0.5], [0.92, 0.48], [1, 0.56], [1, 0.62]], '#5d7d5a');
  const band = alt ? '#159a8c' : '#d84315';
  p.poly([[0.845, 0.5], [0.895, 0.5], [0.885, 0.28], [0.855, 0.28]], '#fafafa');
  p.poly([[0.852, 0.43], [0.888, 0.43], [0.885, 0.375], [0.855, 0.375]], band);
  p.poly([[0.856, 0.325], [0.884, 0.325], [0.882, 0.285], [0.858, 0.285]], band);
  p.rect(0.848, 0.245, 0.044, 0.04, '#37474f');
  p.circle(0.87, 0.265, 9, '#fff59d');
  p.poly([[0.842, 0.245], [0.898, 0.245], [0.87, 0.21]], '#263238');
  p.rect(0.864, 0.46, 0.013, 0.04, '#37474f');
  // Cottage on the left quay (difference: lit window vs dark window)
  p.rect(0.04, 0.46, 0.17, 0.16, '#fff3e0');
  p.poly([[0.025, 0.46], [0.225, 0.46], [0.125, 0.375]], '#b5542d');
  p.rect(0.165, 0.39, 0.028, 0.055, '#8d6e63');
  p.rect(0.105, 0.52, 0.04, 0.1, '#6d4c41');
  p.circle(0.138, 0.575, 3, '#ffd54f');
  p.rect(0.055, 0.5, 0.038, 0.045, alt ? '#546e7a' : '#ffe082');
  p.line(0.074, 0.5, 0.074, 0.545, '#6d4c41', 2);
  p.rect(0.158, 0.5, 0.038, 0.045, '#ffe082');
  p.line(0.177, 0.5, 0.177, 0.545, '#6d4c41', 2);
  // Big sailboat centre-left (difference: flag colour)
  p.line(0.34, 0.36, 0.34, 0.72, '#5d4037', 4);
  p.poly([[0.345, 0.4], [0.345, 0.68], [0.45, 0.68]], '#ffffff');
  p.poly([[0.335, 0.44], [0.335, 0.68], [0.26, 0.68]], '#f1e6cf');
  p.poly([[0.34, 0.36], [0.395, 0.385], [0.34, 0.41]], alt ? '#1e6fd9' : '#e53935');
  p.poly([[0.24, 0.7], [0.47, 0.7], [0.435, 0.765], [0.275, 0.765]], '#8d5524');
  p.rect(0.24, 0.7, 0.23, 0.016, '#6d3f16');
  for (const u of [0.3, 0.355, 0.41]) p.circle(u, 0.73, 6, '#ffe082');
  p.ellipse(0.355, 0.785, 0.11, 0.014, 'rgba(255,255,255,0.35)');
  // Small sailboat right (difference: patched sail vs plain sail)
  p.line(0.63, 0.42, 0.63, 0.74, '#5d4037', 3.5);
  p.poly([[0.635, 0.455], [0.635, 0.71], [0.725, 0.71]], '#fdfdfd');
  p.poly([[0.625, 0.49], [0.625, 0.71], [0.565, 0.71]], '#dbeafe');
  if (!alt) {
    p.rect(0.665, 0.58, 0.032, 0.045, '#ef9a9a');
    p.line(0.665, 0.58, 0.697, 0.625, '#c62828', 1.6);
    p.line(0.697, 0.58, 0.665, 0.625, '#c62828', 1.6);
  }
  p.poly([[0.55, 0.725], [0.735, 0.725], [0.705, 0.775], [0.58, 0.775]], '#2e7d6b');
  p.ellipse(0.64, 0.79, 0.09, 0.012, 'rgba(255,255,255,0.35)');
  // Buoy (difference: red vs yellow)
  p.poly([[0.16, 0.8], [0.2, 0.8], [0.192, 0.755], [0.168, 0.755]], alt ? '#fdd835' : '#e53935');
  p.rect(0.164, 0.772, 0.032, 0.012, '#ffffff');
  p.circle(0.18, 0.745, 6, alt ? '#fdd835' : '#e53935');
  p.ellipse(0.18, 0.81, 0.045, 0.01, 'rgba(255,255,255,0.4)');
  // Jumping fish (difference: present in first picture only)
  if (!alt) {
    p.ellipse(0.45, 0.83, 0.032, 0.016, '#90caf9', -0.5);
    p.poly([[0.478, 0.845], [0.505, 0.825], [0.5, 0.86]], '#64b5f6');
    p.circle(0.432, 0.822, 3.5, '#0d2c54');
    p.ctx.strokeStyle = 'rgba(255,255,255,0.8)';
    p.ctx.lineWidth = 2.4 * p.s;
    p.ctx.beginPath();
    p.ctx.arc(p.px(0.46), p.py(0.865), 18 * p.s, 0.2, Math.PI - 0.2);
    p.ctx.stroke();
  }
  // Dock planks bottom-right with crates (difference: star stencil on crate)
  p.poly([[0.66, 1], [0.72, 0.86], [1, 0.86], [1, 1]], '#a67c52');
  for (let i = 0; i < 5; i++) p.line(0.7 + i * 0.07, 0.865, 0.68 + i * 0.07, 1, 'rgba(90,60,30,0.5)', 2.5);
  p.rect(0.76, 0.755, 0.085, 0.105, '#c89b6a');
  p.line(0.76, 0.755, 0.845, 0.86, '#8d6e63', 3);
  p.line(0.845, 0.755, 0.76, 0.86, '#8d6e63', 3);
  if (!alt) p.text('★', 0.802, 0.81, 30, '#7a4a12');
  p.rect(0.855, 0.79, 0.07, 0.07, '#b98a5a');
  p.line(0.855, 0.79, 0.925, 0.86, '#8d6e63', 2.5);
  p.line(0.925, 0.79, 0.855, 0.86, '#8d6e63', 2.5);
  // Barrels and rope coil on the quay
  p.ellipse(0.09, 0.9, 0.035, 0.055, '#8d5524');
  p.line(0.056, 0.875, 0.124, 0.875, '#5d3a12', 3);
  p.line(0.056, 0.925, 0.124, 0.925, '#5d3a12', 3);
  // Rope coil (difference: it sits further right in the second picture)
  const coilU = alt ? 0.31 : 0.24;
  p.ring(coilU, 0.92, 20, '#d7b98a', 6);
  p.ring(coilU, 0.92, 11, '#c9a86a', 5);
  p.unclip();
}

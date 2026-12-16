// Scene 1: The Glasshouse at Noon — shelves of pots under glass panes.
// `alt` paints the second picture: eight details differ from the first.
import { panelPainter, drawSprig, drawFlower, drawCloud } from './draw-helpers.js';

export function drawGreenhouseScene(ctx, x, y, w, h, alt) {
  const p = panelPainter(ctx, x, y, w, h);
  p.clipPanel();
  // Sky through glass
  p.rect(0, 0, 1, 1, p.gradient(0, 1, [[0, '#bfe8f2'], [0.55, '#e8f7e9'], [1, '#fdf3d8']]));
  // Sun (difference: smiling face vs plain disc)
  p.circle(0.84, 0.15, 34, '#ffe08a');
  p.circle(0.84, 0.15, 27, '#ffd34d');
  if (!alt) {
    p.circle(0.825, 0.14, 3, '#8a5a12');
    p.circle(0.855, 0.14, 3, '#8a5a12');
    p.ctx.strokeStyle = '#8a5a12';
    p.ctx.lineWidth = 2.4 * p.s;
    p.ctx.beginPath();
    p.ctx.arc(p.px(0.84), p.py(0.152), 9 * p.s, 0.25, Math.PI - 0.25);
    p.ctx.stroke();
  }
  drawCloud(p, 0.22, 0.13, 1, 'rgba(255,255,255,0.9)');
  drawCloud(p, 0.58, 0.09, 0.75, 'rgba(255,255,255,0.75)');
  // Distant hills
  p.ellipse(0.15, 0.52, 0.34, 0.16, '#a8d8a8');
  p.ellipse(0.85, 0.54, 0.36, 0.15, '#93cc96');
  // Glasshouse frame: arched ribs and panes
  p.ctx.strokeStyle = 'rgba(70,120,110,0.55)';
  p.ctx.lineWidth = 3 * p.s;
  for (const u of [0.06, 0.28, 0.5, 0.72, 0.94]) {
    p.ctx.beginPath();
    p.ctx.moveTo(p.px(u), p.py(1));
    p.ctx.quadraticCurveTo(p.px(u), p.py(0.18), p.px(0.5), p.py(0.03));
    p.ctx.stroke();
  }
  for (const v of [0.24, 0.42, 0.6]) p.line(0, v, 1, v - 0.05, 'rgba(70,120,110,0.35)', 2);
  // Butterfly (difference: present in first picture only)
  if (!alt) {
    p.ellipse(0.165, 0.285, 0.02, 0.028, '#b388ff', -0.5);
    p.ellipse(0.198, 0.285, 0.02, 0.028, '#9575cd', 0.5);
    p.ellipse(0.17, 0.325, 0.015, 0.02, '#ce93d8', -0.4);
    p.ellipse(0.193, 0.325, 0.015, 0.02, '#ba68c8', 0.4);
    p.line(0.181, 0.27, 0.181, 0.345, '#4a2c6d', 3);
  }
  // Hanging lamp (difference: warm lit vs cool unlit)
  p.line(0.5, 0.03, 0.5, 0.17, '#5d4037', 3);
  p.poly([[0.465, 0.24], [0.535, 0.24], [0.518, 0.17], [0.482, 0.17]], alt ? '#90a4ae' : '#ffb300');
  p.circle(0.5, 0.255, alt ? 7 : 10, alt ? '#cfd8dc' : '#fff59d');
  if (!alt) p.circle(0.5, 0.255, 20, 'rgba(255,213,79,0.28)');
  // Back shelf with small pots
  p.rect(0.05, 0.47, 0.9, 0.022, '#8d6e63');
  const backPots = [0.12, 0.24, 0.36, 0.62, 0.74, 0.87];
  backPots.forEach((u, i) => {
    p.poly([[u - 0.028, 0.47], [u + 0.028, 0.47], [u + 0.02, 0.415], [u - 0.02, 0.415]],
      ['#c96f4a', '#7fb069', '#e0a458', '#5b8e7d', '#bc6c25', '#8e6cc8'][i]);
    drawSprig(p, u, 0.42, 0.09, (i % 2 ? 0.02 : -0.02), '#2e7d32', '#66bb6a');
  });
  // Floor
  p.rect(0, 0.78, 1, 0.22, '#e7d3ac');
  for (let i = 0; i < 6; i++) p.line(i / 6, 0.78, i / 6 - 0.03, 1, 'rgba(160,120,70,0.4)', 2);
  p.line(0, 0.78, 1, 0.78, '#c9a86a', 3);
  // Main bench
  p.rect(0.08, 0.68, 0.84, 0.03, '#795548');
  p.rect(0.11, 0.71, 0.03, 0.14, '#6d4c41');
  p.rect(0.86, 0.71, 0.03, 0.14, '#6d4c41');
  // Big flower in centre pot (difference: pink vs violet petals)
  p.poly([[0.255, 0.68], [0.345, 0.68], [0.33, 0.6], [0.27, 0.6]], '#b5542d');
  p.rect(0.262, 0.585, 0.076, 0.02, '#93431f');
  p.line(0.3, 0.6, 0.3, 0.5, '#2e7d32', 4);
  p.ellipse(0.27, 0.56, 0.028, 0.014, '#43a047', -0.5);
  p.ellipse(0.33, 0.535, 0.028, 0.014, '#66bb6a', 0.5);
  drawFlower(p, 0.3, 0.465, 17, alt ? '#8e6cc8' : '#ef6aa5', '#ffecb3');
  drawFlower(p, 0.245, 0.51, 10, alt ? '#b39ddb' : '#f48fb1', '#fff9c4');
  drawFlower(p, 0.355, 0.515, 10, alt ? '#b39ddb' : '#f48fb1', '#fff9c4');
  // Leafy plant left of bench
  p.poly([[0.12, 0.68], [0.19, 0.68], [0.18, 0.615], [0.13, 0.615]], '#7fb069');
  drawSprig(p, 0.145, 0.62, 0.13, -0.035, '#33691e', '#558b2f');
  drawSprig(p, 0.16, 0.62, 0.16, 0.005, '#33691e', '#7cb342');
  drawSprig(p, 0.175, 0.62, 0.12, 0.04, '#33691e', '#558b2f');
  // Watering can (difference: teal vs orange)
  const can = alt ? '#ef7d1a' : '#159a8c';
  p.ellipse(0.68, 0.655, 0.045, 0.032, can);
  p.poly([[0.635, 0.64], [0.585, 0.6], [0.6, 0.585], [0.645, 0.625]], can);
  p.circle(0.592, 0.592, 9, can);
  p.ctx.strokeStyle = can;
  p.ctx.lineWidth = 6 * p.s;
  p.ctx.beginPath();
  p.ctx.arc(p.px(0.715), p.py(0.635), 20 * p.s, -1.2, 1.2);
  p.ctx.stroke();
  p.rect(0.662, 0.6, 0.036, 0.018, can);
  // Cactus in striped/dotted pot (difference: pot pattern)
  p.poly([[0.83, 0.68], [0.925, 0.68], [0.91, 0.6], [0.845, 0.6]], '#e0a458');
  if (alt) {
    for (const v of [0.62, 0.645, 0.668]) p.line(0.842, v, 0.913, v, '#8d5524', 3);
  } else {
    for (const [u, v] of [[0.86, 0.625], [0.89, 0.625], [0.875, 0.65], [0.855, 0.665], [0.9, 0.665]])
      p.circle(u, v, 4, '#8d5524');
  }
  p.ellipse(0.878, 0.52, 0.026, 0.085, '#3d9970');
  p.ellipse(0.83, 0.55, 0.016, 0.04, '#3d9970', -0.3);
  p.ellipse(0.926, 0.535, 0.016, 0.045, '#359268', 0.3);
  drawFlower(p, 0.878, 0.425, 9, '#ffd54f', '#ff8f00');
  // Sleeping cat bottom-left (difference: red bow present vs absent)
  p.ellipse(0.14, 0.885, 0.075, 0.042, '#f2a65a');
  p.circle(0.205, 0.86, 24, '#f6b26b');
  p.poly([[0.185, 0.838], [0.192, 0.81], [0.205, 0.832]], '#f2a65a');
  p.poly([[0.212, 0.832], [0.226, 0.812], [0.23, 0.84]], '#f2a65a');
  p.line(0.192, 0.862, 0.202, 0.862, '#7a4a12', 2.5);
  p.line(0.214, 0.862, 0.224, 0.862, '#7a4a12', 2.5);
  p.circle(0.208, 0.875, 3, '#c2185b');
  p.ctx.strokeStyle = '#e08a3c';
  p.ctx.lineWidth = 7 * p.s;
  p.ctx.beginPath();
  p.ctx.arc(p.px(0.085), p.py(0.875), 26 * p.s, 0.4, 2.4);
  p.ctx.stroke();
  if (!alt) {
    p.poly([[0.205, 0.822], [0.178, 0.805], [0.18, 0.838]], '#d81b60');
    p.poly([[0.205, 0.822], [0.232, 0.805], [0.23, 0.838]], '#d81b60');
    p.circle(0.205, 0.822, 5, '#ad1457');
  }
  // Mushrooms bottom centre (difference: three vs two)
  const mushrooms = alt ? [[0.52, 0.9], [0.6, 0.915]] : [[0.5, 0.9], [0.56, 0.92], [0.62, 0.9]];
  for (const [u, v] of mushrooms) {
    p.rect(u - 0.008, v, 0.016, 0.035, '#fff3e0');
    p.ellipse(u, v, 0.026, 0.02, '#d84315');
    p.circle(u - 0.01, v - 0.006, 3.5, '#ffccbc');
    p.circle(u + 0.011, v - 0.002, 3, '#ffccbc');
  }
  // Seed packets and trowel on the floor
  p.rect(0.74, 0.86, 0.045, 0.07, '#fff8e1');
  p.rect(0.74, 0.86, 0.045, 0.02, '#66bb6a');
  drawFlower(p, 0.762, 0.905, 8, '#ef6aa5', '#ffecb3');
  p.line(0.83, 0.93, 0.875, 0.885, '#8d6e63', 6);
  p.poly([[0.875, 0.885], [0.905, 0.855], [0.918, 0.868], [0.888, 0.9]], '#b0bec5');
  p.unclip();
}

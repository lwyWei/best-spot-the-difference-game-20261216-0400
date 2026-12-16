// Small canvas helpers shared by every scene painter.
// Coordinates inside a picture are normalized: u,v in 0..1 across the panel.
export function panelPainter(ctx, x, y, w, h) {
  const s = w / 560;
  return {
    ctx, x, y, w, h, s,
    px: (u) => x + u * w,
    py: (v) => y + v * h,
    rect(u, v, uw, vh, color) {
      ctx.fillStyle = color;
      ctx.fillRect(x + u * w, y + v * h, uw * w, vh * h);
    },
    circle(u, v, r, color) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x + u * w, y + v * h, r * s, 0, Math.PI * 2);
      ctx.fill();
    },
    ring(u, v, r, color, width = 4) {
      ctx.strokeStyle = color;
      ctx.lineWidth = width * s;
      ctx.beginPath();
      ctx.arc(x + u * w, y + v * h, r * s, 0, Math.PI * 2);
      ctx.stroke();
    },
    ellipse(u, v, ru, rv, color, rot = 0) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(x + u * w, y + v * h, ru * w, rv * h, rot, 0, Math.PI * 2);
      ctx.fill();
    },
    poly(points, color) {
      ctx.fillStyle = color;
      ctx.beginPath();
      points.forEach(([u, v], i) => {
        if (i === 0) ctx.moveTo(x + u * w, y + v * h);
        else ctx.lineTo(x + u * w, y + v * h);
      });
      ctx.closePath();
      ctx.fill();
    },
    line(u1, v1, u2, v2, color, width = 3) {
      ctx.strokeStyle = color;
      ctx.lineWidth = width * s;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x + u1 * w, y + v1 * h);
      ctx.lineTo(x + u2 * w, y + v2 * h);
      ctx.stroke();
    },
    text(str, u, v, size, color, align = 'center', weight = 'bold') {
      ctx.fillStyle = color;
      ctx.font = `${weight} ${size * s}px Georgia, serif`;
      ctx.textAlign = align;
      ctx.textBaseline = 'middle';
      ctx.fillText(str, x + u * w, y + v * h);
    },
    gradient(v0, v1, stops) {
      const g = ctx.createLinearGradient(0, y + v0 * h, 0, y + v1 * h);
      for (const [at, color] of stops) g.addColorStop(at, color);
      return g;
    },
    clipPanel() {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 14 * s);
      ctx.clip();
    },
    unclip() { ctx.restore(); },
  };
}

// A leafy sprig: stem with alternating oval leaves.
export function drawSprig(p, u, v, len, lean, color, leafColor) {
  const tipU = u + lean;
  const tipV = v - len;
  p.line(u, v, tipU, tipV, color, 3);
  for (let i = 1; i <= 4; i++) {
    const t = i / 5;
    const lu = u + lean * t;
    const lv = v - len * t;
    p.ellipse(lu - 0.018, lv, 0.02, 0.012, leafColor, -0.6);
    p.ellipse(lu + 0.018, lv - 0.012, 0.02, 0.012, leafColor, 0.6);
  }
}

// A five-petal flower with a bright centre.
export function drawFlower(p, u, v, r, petal, centre) {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    p.circle(u + (Math.cos(a) * r * 0.85) / 560, v + (Math.sin(a) * r * 0.85) / 460, r * 0.62, petal);
  }
  p.circle(u, v, r * 0.45, centre);
}

// A little bird silhouette: two arcs for wings.
export function drawBird(p, u, v, size, color) {
  p.ctx.strokeStyle = color;
  p.ctx.lineWidth = 2.6 * p.s;
  p.ctx.lineCap = 'round';
  p.ctx.beginPath();
  p.ctx.arc(p.px(u - size), p.py(v), size * p.w * 0.9, Math.PI * 1.15, Math.PI * 1.95);
  p.ctx.stroke();
  p.ctx.beginPath();
  p.ctx.arc(p.px(u + size), p.py(v), size * p.w * 0.9, Math.PI * 1.05, Math.PI * 1.85);
  p.ctx.stroke();
}

// A fluffy cloud from overlapping ellipses.
export function drawCloud(p, u, v, scale, color) {
  p.ellipse(u, v, 0.07 * scale, 0.032 * scale, color);
  p.ellipse(u - 0.045 * scale, v + 0.012 * scale, 0.045 * scale, 0.024 * scale, color);
  p.ellipse(u + 0.05 * scale, v + 0.01 * scale, 0.05 * scale, 0.026 * scale, color);
  p.ellipse(u + 0.005 * scale, v - 0.02 * scale, 0.045 * scale, 0.028 * scale, color);
}

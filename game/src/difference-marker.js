// Ring markers drawn on BOTH pictures wherever a difference has been found,
// plus the pulsing hint ring and the red mistake cross.
export function drawFoundDifferenceMarker(ctx, panel, difference, pulse) {
  const cx = panel.x + difference.u * panel.w;
  const cy = panel.y + difference.v * panel.h;
  const r = Math.max(26, difference.radius * panel.w * 0.82) + pulse * 2;
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.95)';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#e91e63';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  // Small check badge at the top-right of the ring
  ctx.fillStyle = '#e91e63';
  ctx.beginPath();
  ctx.arc(cx + r * 0.72, cy - r * 0.72, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx + r * 0.72 - 5, cy - r * 0.72);
  ctx.lineTo(cx + r * 0.72 - 1.5, cy - r * 0.72 + 4);
  ctx.lineTo(cx + r * 0.72 + 5.5, cy - r * 0.72 - 4);
  ctx.stroke();
  ctx.restore();
}

export function drawHintRingMarker(ctx, panel, difference, nowMs) {
  const cx = panel.x + difference.u * panel.w;
  const cy = panel.y + difference.v * panel.h;
  const wave = (nowMs % 900) / 900;
  const r = 30 + wave * 46;
  ctx.save();
  ctx.strokeStyle = `rgba(255,170,0,${1 - wave})`;
  ctx.lineWidth = 5;
  ctx.setLineDash([10, 7]);
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#ff8f00';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('HINT', cx, cy - r - 8);
  ctx.restore();
}

export function drawMistakeCrossMarker(ctx, panel, u, v, ageMs) {
  const cx = panel.x + u * panel.w;
  const cy = panel.y + v * panel.h;
  const fade = Math.max(0, 1 - ageMs / 900);
  ctx.save();
  ctx.globalAlpha = fade;
  ctx.strokeStyle = '#d32f2f';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  const r = 16;
  ctx.beginPath();
  ctx.moveTo(cx - r, cy - r);
  ctx.lineTo(cx + r, cy + r);
  ctx.moveTo(cx + r, cy - r);
  ctx.lineTo(cx - r, cy + r);
  ctx.stroke();
  ctx.restore();
}

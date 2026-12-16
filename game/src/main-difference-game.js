// Twin Postcards — main spot-the-difference game loop.
// Two near-identical pictures side by side; click either one to ring a
// difference on both, watch the remaining counter fall to zero.
import { differenceScenes, remainingDifferenceCount } from './difference-scenes.js';
import {
  drawFoundDifferenceMarker,
  drawHintRingMarker,
  drawMistakeCrossMarker,
} from './difference-marker.js';
import { updateRemainingCounter, formatTimerClock } from './remaining-counter.js';
import {
  playFoundDifferenceSound,
  playMistakeSound,
  playHintSound,
  playWinFanfareSound,
  playClickSound,
} from './sound-effects.js';

const MAX_MISTAKES = 5;
const canvas = document.getElementById('twin-pictures-canvas');
const ctx = canvas.getContext('2d');
const els = {
  sceneName: document.getElementById('scene-name'),
  foundCounter: document.getElementById('found-counter'),
  remainingCounter: document.getElementById('remaining-counter'),
  differencePips: document.getElementById('difference-pips'),
  progressFill: document.getElementById('progress-fill'),
  timerClock: document.getElementById('timer-clock'),
  scoreValue: document.getElementById('score-value'),
  mistakeCount: document.getElementById('mistake-count'),
  hintCount: document.getElementById('hint-count'),
  titleScreen: document.getElementById('title-screen'),
  winScreen: document.getElementById('win-screen'),
  winHeading: document.getElementById('win-heading'),
  winSummary: document.getElementById('win-summary'),
  levelSelect: document.getElementById('level-select'),
  toast: document.getElementById('toast-message'),
  hintButton: document.getElementById('hint-button'),
};

// The two picture panels inside the canvas.
const leftPicturePanel = { x: 18, y: 18, w: 574, h: 464 };
const rightPicturePanel = { x: 608, y: 18, w: 574, h: 464 };

const gameState = {
  sceneIndex: 0,
  phase: 'title', // title | playing | won | lost
  foundDifferenceIndexes: new Set(),
  mistakes: 0,
  hintsLeft: 0,
  hintDifferenceIndex: -1,
  hintUntilMs: 0,
  mistakeMarks: [], // {panel, u, v, atMs}
  secondsLeft: 0,
  score: 0,
  lastTickMs: 0,
  toastUntilMs: 0,
};

function currentScene() {
  return differenceScenes[gameState.sceneIndex];
}

function showToastMessage(text, nowMs = performance.now()) {
  els.toast.textContent = text;
  els.toast.classList.remove('hidden');
  gameState.toastUntilMs = nowMs + 2400;
}

function refreshHudCounters() {
  const scene = currentScene();
  updateRemainingCounter(els, gameState.foundDifferenceIndexes.size, scene.differences.length);
  els.sceneName.textContent = `Scene ${gameState.sceneIndex + 1} of ${differenceScenes.length} · ${scene.title}`;
  els.timerClock.textContent = formatTimerClock(gameState.secondsLeft);
  els.timerClock.classList.toggle('timer-low', gameState.secondsLeft <= 30 && gameState.phase === 'playing');
  els.scoreValue.textContent = String(gameState.score);
  els.mistakeCount.textContent = `${gameState.mistakes} / ${MAX_MISTAKES}`;
  els.hintCount.textContent = String(gameState.hintsLeft);
  els.hintButton.disabled = gameState.phase !== 'playing' || gameState.hintsLeft <= 0;
}

function startScene(sceneIndex) {
  gameState.sceneIndex = (sceneIndex + differenceScenes.length) % differenceScenes.length;
  const scene = currentScene();
  gameState.phase = 'playing';
  gameState.foundDifferenceIndexes = new Set();
  gameState.mistakes = 0;
  gameState.hintsLeft = scene.hints;
  gameState.hintDifferenceIndex = -1;
  gameState.mistakeMarks = [];
  gameState.secondsLeft = scene.timeLimitSeconds;
  els.titleScreen.classList.add('hidden');
  els.winScreen.classList.add('hidden');
  refreshHudCounters();
  showToastMessage(`${scene.title} — find ${scene.differences.length} differences!`);
}

function buildLevelSelectCards() {
  els.levelSelect.innerHTML = '';
  differenceScenes.forEach((scene, i) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'level-card';
    card.innerHTML = `<strong>${i + 1}. ${scene.title}</strong><span>${scene.difficulty} · ${formatTimerClock(scene.timeLimitSeconds)} on the clock</span>`;
    card.addEventListener('click', () => { playClickSound(); startScene(i); });
    els.levelSelect.appendChild(card);
  });
}

function endScene(won, reason) {
  gameState.phase = won ? 'won' : 'lost';
  const scene = currentScene();
  const found = gameState.foundDifferenceIndexes.size;
  const remaining = remainingDifferenceCount(scene, gameState.foundDifferenceIndexes);
  if (won) {
    const timeBonus = Math.round(gameState.secondsLeft) * 5;
    const cleanBonus = gameState.mistakes === 0 ? 250 : 0;
    gameState.score += timeBonus + cleanBonus;
    playWinFanfareSound();
    els.winHeading.textContent = '🎉 Postcard solved!';
    els.winSummary.textContent =
      `All ${scene.differences.length} differences found in “${scene.title}” with ` +
      `${formatTimerClock(gameState.secondsLeft)} to spare. Time bonus +${timeBonus}` +
      (cleanBonus ? `, flawless bonus +${cleanBonus}` : '') +
      `. Score ${gameState.score}.`;
  } else {
    playMistakeSound();
    els.winHeading.textContent = 'Out of luck this time';
    els.winSummary.textContent =
      `${reason} You found ${found} of ${scene.differences.length} differences in ` +
      `“${scene.title}” — ${remaining} still hidden. Score ${gameState.score}.`;
  }
  els.winScreen.classList.remove('hidden');
  refreshHudCounters();
}

// A click on either picture: convert to panel space and test every difference.
function handlePictureClick(event) {
  if (gameState.phase !== 'playing') return;
  const rect = canvas.getBoundingClientRect();
  const cx = ((event.clientX - rect.left) / rect.width) * canvas.width;
  const cy = ((event.clientY - rect.top) / rect.height) * canvas.height;
  const panel = cx < canvas.width / 2 ? leftPicturePanel : rightPicturePanel;
  const u = (cx - panel.x) / panel.w;
  const v = (cy - panel.y) / panel.h;
  if (u < 0 || u > 1 || v < 0 || v > 1) return;
  const scene = currentScene();
  let bestIndex = -1;
  let bestDistance = Infinity;
  scene.differences.forEach((difference, i) => {
    if (gameState.foundDifferenceIndexes.has(i)) return;
    const du = (u - difference.u) * panel.w;
    const dv = (v - difference.v) * panel.h;
    const distance = Math.hypot(du, dv);
    if (distance < difference.radius * panel.w && distance < bestDistance) {
      bestDistance = distance;
      bestIndex = i;
    }
  });
  if (bestIndex >= 0) {
    markDifferenceFound(bestIndex);
  } else {
    registerMistake(panel, u, v);
  }
}

function markDifferenceFound(differenceIndex) {
  const scene = currentScene();
  gameState.foundDifferenceIndexes.add(differenceIndex);
  if (gameState.hintDifferenceIndex === differenceIndex) gameState.hintDifferenceIndex = -1;
  gameState.score += 100;
  playFoundDifferenceSound(gameState.foundDifferenceIndexes.size);
  const remaining = remainingDifferenceCount(scene, gameState.foundDifferenceIndexes);
  showToastMessage(
    remaining === 0
      ? `Found: ${scene.differences[differenceIndex].name}!`
      : `✓ ${scene.differences[differenceIndex].name} — ${remaining} remaining`,
  );
  refreshHudCounters();
  if (remaining === 0) endScene(true);
}

function registerMistake(panel, u, v) {
  gameState.mistakes += 1;
  gameState.score = Math.max(0, gameState.score - 25);
  gameState.mistakeMarks.push({ panel, u, v, atMs: performance.now() });
  playMistakeSound();
  const left = MAX_MISTAKES - gameState.mistakes;
  showToastMessage(left > 0 ? `✗ Not a difference — ${left} mistakes left` : '✗ Not a difference');
  refreshHudCounters();
  if (gameState.mistakes >= MAX_MISTAKES) endScene(false, 'Five mistakes ended the round.');
}

function useHintButton() {
  if (gameState.phase !== 'playing' || gameState.hintsLeft <= 0) return;
  const scene = currentScene();
  const hidden = scene.differences
    .map((_, i) => i)
    .filter((i) => !gameState.foundDifferenceIndexes.has(i));
  if (!hidden.length) return;
  gameState.hintDifferenceIndex = hidden[Math.floor(Math.random() * hidden.length)];
  gameState.hintUntilMs = performance.now() + 2600;
  gameState.hintsLeft -= 1;
  gameState.score = Math.max(0, gameState.score - 40);
  playHintSound();
  showToastMessage('💡 Hint: follow the pulsing ring!');
  refreshHudCounters();
}

function drawPicturePanel(panel, alt, nowMs) {
  const scene = currentScene();
  // Postcard frame
  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#d9b878';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(panel.x - 6, panel.y - 6, panel.w + 12, panel.h + 12, 18);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  scene.drawScene(ctx, panel.x, panel.y, panel.w, panel.h, alt);
  // Corner label so the twin pictures read at a glance
  ctx.save();
  ctx.fillStyle = 'rgba(58,36,14,0.85)';
  ctx.beginPath();
  ctx.roundRect(panel.x + 10, panel.y + 10, 118, 30, 15);
  ctx.fill();
  ctx.fillStyle = '#ffe9c4';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(alt ? 'PICTURE B' : 'PICTURE A', panel.x + 69, panel.y + 26);
  ctx.restore();
  // Ring markers on found differences — on both pictures
  const pulse = Math.sin(nowMs / 280) * 0.5 + 0.5;
  for (const i of gameState.foundDifferenceIndexes) {
    drawFoundDifferenceMarker(ctx, panel, scene.differences[i], pulse);
  }
  if (gameState.hintDifferenceIndex >= 0 && nowMs < gameState.hintUntilMs) {
    drawHintRingMarker(ctx, panel, scene.differences[gameState.hintDifferenceIndex], nowMs);
  }
  for (const mark of gameState.mistakeMarks) {
    if (mark.panel === panel) drawMistakeCrossMarker(ctx, panel, mark.u, mark.v, nowMs - mark.atMs);
  }
}

function drawTwinPictures(nowMs) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawPicturePanel(leftPicturePanel, false, nowMs);
  drawPicturePanel(rightPicturePanel, true, nowMs);
  // Versus badge between the twins
  ctx.save();
  ctx.fillStyle = '#c2185b';
  ctx.beginPath();
  ctx.arc(canvas.width / 2, canvas.height / 2, 27, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3.5;
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('VS', canvas.width / 2, canvas.height / 2 + 1);
  ctx.restore();
}

function gameLoop(nowMs) {
  const dt = Math.min(0.1, (nowMs - gameState.lastTickMs) / 1000 || 0);
  gameState.lastTickMs = nowMs;
  if (gameState.phase === 'playing') {
    gameState.secondsLeft -= dt;
    if (gameState.secondsLeft <= 0) {
      gameState.secondsLeft = 0;
      endScene(false, 'The timer ran out.');
    }
    els.timerClock.textContent = formatTimerClock(gameState.secondsLeft);
    els.timerClock.classList.toggle('timer-low', gameState.secondsLeft <= 30);
  }
  gameState.mistakeMarks = gameState.mistakeMarks.filter((m) => nowMs - m.atMs < 950);
  if (nowMs > gameState.toastUntilMs) els.toast.classList.add('hidden');
  drawTwinPictures(nowMs);
  window.__shotReady = true; // first frame rendered (screenshot tooling)
  requestAnimationFrame(gameLoop);
}

function handleKeyboard(event) {
  const key = event.key.toLowerCase();
  if (key === 'h') useHintButton();
  else if (key === 'r') { playClickSound(); startScene(gameState.sceneIndex); }
  else if (key === 'arrowright') { playClickSound(); startScene(gameState.sceneIndex + 1); }
  else if (key === 'arrowleft') { playClickSound(); startScene(gameState.sceneIndex - 1); }
  else if (key === 'enter' && gameState.phase === 'title') startScene(0);
  else if (key === 'escape') showTitleScreen();
}

function showTitleScreen() {
  gameState.phase = 'title';
  els.winScreen.classList.add('hidden');
  els.titleScreen.classList.remove('hidden');
  refreshHudCounters();
}

// Screenshot/demo states: ?shot=play|hint|win|title sets up a readable frame.
function applyScreenshotState() {
  const shot = new URLSearchParams(location.search).get('shot');
  if (!shot) return false;
  if (shot === 'title') {
    startScene(0);
    showTitleScreen();
    return true;
  }
  if (shot === 'play') {
    startScene(0);
    gameState.score = 300;
    [1, 3, 4].forEach((i) => gameState.foundDifferenceIndexes.add(i));
    gameState.secondsLeft = 124;
    showToastMessage('✓ The watering can changed colour — 5 remaining', performance.now() + 60000);
    refreshHudCounters();
    return true;
  }
  if (shot === 'hint') {
    startScene(1);
    gameState.score = 425;
    [0, 3, 5, 7].forEach((i) => gameState.foundDifferenceIndexes.add(i));
    gameState.mistakes = 2;
    gameState.hintsLeft = 2;
    gameState.hintDifferenceIndex = 1;
    gameState.hintUntilMs = performance.now() + 60000;
    gameState.secondsLeft = 96;
    gameState.mistakeMarks.push({ panel: rightPicturePanel, u: 0.42, v: 0.3, atMs: performance.now() });
    showToastMessage('💡 Hint: follow the pulsing ring!  ✗ 2 mistakes', performance.now() + 60000);
    refreshHudCounters();
    return true;
  }
  if (shot === 'win') {
    startScene(2);
    gameState.score = 900;
    currentScene().differences.forEach((_, i) => gameState.foundDifferenceIndexes.add(i));
    gameState.secondsLeft = 78;
    endScene(true);
    return true;
  }
  return false;
}

canvas.addEventListener('click', handlePictureClick);
document.addEventListener('keydown', handleKeyboard);
els.hintButton.addEventListener('click', useHintButton);
document.getElementById('restart-button').addEventListener('click', () => { playClickSound(); startScene(gameState.sceneIndex); });
document.getElementById('menu-button').addEventListener('click', () => { playClickSound(); showTitleScreen(); });
document.getElementById('next-scene-button').addEventListener('click', () => { playClickSound(); startScene(gameState.sceneIndex + 1); });
document.getElementById('replay-scene-button').addEventListener('click', () => { playClickSound(); startScene(gameState.sceneIndex); });
document.getElementById('win-menu-button').addEventListener('click', () => { playClickSound(); showTitleScreen(); });

buildLevelSelectCards();
if (!applyScreenshotState()) {
  // Behind the title card, scene 1 is already on show.
  gameState.secondsLeft = currentScene().timeLimitSeconds;
  gameState.hintsLeft = currentScene().hints;
  refreshHudCounters();
}
requestAnimationFrame(gameLoop);

// The found / remaining counter and progress bar shown above the twin pictures.
export function updateRemainingCounter(els, foundCount, totalCount) {
  const remaining = totalCount - foundCount;
  els.foundCounter.textContent = `Found ${foundCount} of ${totalCount}`;
  els.remainingCounter.textContent = remaining === 1
    ? '1 difference remaining'
    : `${remaining} differences remaining`;
  els.remainingCounter.classList.toggle('counter-urgent', remaining > 0 && remaining <= 2);
  els.progressFill.style.width = `${totalCount ? (foundCount / totalCount) * 100 : 0}%`;
  // One pip per difference: filled pink when found, hollow while still hidden.
  els.differencePips.innerHTML = '';
  for (let i = 0; i < totalCount; i++) {
    const pip = document.createElement('span');
    pip.className = i < foundCount ? 'difference-pip pip-found' : 'difference-pip';
    pip.title = i < foundCount ? 'Difference found' : 'Difference still hidden';
    els.differencePips.appendChild(pip);
  }
  return remaining;
}

export function formatTimerClock(totalSeconds) {
  const s = Math.max(0, Math.ceil(totalSeconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

(function () {
  CSNINJA_UI.renderHeader('game');
  CSNINJA_UI.renderFooter();

  const maps = CSNINJA_DATA.maps;
  const STORAGE_KEY = 'csninja_guess_unlimited_v1';

  const DIFFICULTIES = {
    silver: { label: 'SILVER', timerSec: 0, basePts: 100, zoom: 1.0, radarLabels: true, radarZoom: 1.0, allowRotate: false },
    lvl10: { label: 'LVL 10', timerSec: 15, basePts: 150, zoom: 1.75, radarLabels: false, radarZoom: 1.28, allowRotate: true },
    ninja: { label: 'GLOBAL NINJA', timerSec: 10, basePts: 225, zoom: 2.35, radarLabels: false, radarZoom: 1.55, allowRotate: true }
  };

  const CROP_ORIGINS = [
    '18% 25%', '82% 25%', '50% 50%', '22% 75%', '78% 72%', '50% 24%'
  ];

  let persisted = loadStorage();
  const state = {
    mode: 'mix',
    difficulty: 'silver',
    roundNum: 1,
    streak: 0,
    score: 0,
    attempted: 0,
    correct: 0,
    sfx: true,
    currentChallenge: null,
    resolved: false,
    hintUsed: false,
    widened: false,
    fiftyUsed: false,
    timerRemaining: 0,
    timerHandle: null,
    history: [],
    lastComboKey: ''
  };

  const stageEl = document.getElementById('viewport-stage');
  const optionsEl = document.getElementById('guess-options');
  const hudRoundEl = document.getElementById('hud-round');
  const hudTimerEl = document.getElementById('hud-timer');
  const hintBannerEl = document.getElementById('hint-banner');
  const hintTextEl = document.getElementById('hint-text');
  const feedbackEl = document.getElementById('feedback-banner');
  const nextBtn = document.getElementById('btn-next');
  const hintBtn = document.getElementById('btn-hint');
  const widenBtn = document.getElementById('btn-widen');
  const fiftyBtn = document.getElementById('btn-fifty');

  let audioCtx = null;
  function playTone(type) {
    if (!state.sfx) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      if (type === 'correct') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.08);
        osc.frequency.setValueAtTime(783.99, now + 0.16);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
        osc.start(now);
        osc.stop(now + 0.35);
      } else {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(190, now);
        osc.frequency.exponentialRampToValueAtTime(95, now + 0.25);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
        osc.start(now);
        osc.stop(now + 0.27);
      }
    } catch (_) {
      // Ignore audio restrictions
    }
  }

  function loadStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { bestStreak: 0, highScore: 0 };
  }

  function saveStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch (_) {}
  }

  function pickChallenge() {
    const types = state.mode === 'mix' ? ['scene', 'radar', 'intel'] : [state.mode];
    let map, roundType, cropOrigin, rotateDeg, comboKey;
    let guard = 0;

    do {
      map = maps[Math.floor(Math.random() * maps.length)];
      roundType = types[Math.floor(Math.random() * types.length)];
      cropOrigin = CROP_ORIGINS[Math.floor(Math.random() * CROP_ORIGINS.length)];
      rotateDeg = DIFFICULTIES[state.difficulty].allowRotate
        ? [0, 90, 180, 270][Math.floor(Math.random() * 4)]
        : 0;
      comboKey = `${map.id}-${roundType}-${cropOrigin}`;
      guard++;
    } while (comboKey === state.lastComboKey && guard < 12);

    state.lastComboKey = comboKey;
    const clueIdx = Math.floor(Math.random() * map.clues.length);
    return { map, roundType, cropOrigin, rotateDeg, clueIdx };
  }

  function renderStage() {
    const { map, roundType, cropOrigin, rotateDeg, clueIdx } = state.currentChallenge;
    const cfg = DIFFICULTIES[state.difficulty];
    const effectiveZoom = state.resolved || state.widened ? 1.0 : cfg.zoom;
    const effectiveRadarZoom = state.resolved || state.widened ? 1.0 : cfg.radarZoom;
    const effectiveRotate = state.resolved || state.widened ? 0 : rotateDeg;
    const showRadarLabels = state.resolved || cfg.radarLabels;

    if (roundType === 'scene') {
      stageEl.innerHTML = `
        <img
          src="${map.image}"
          alt="Mystery Counter-Strike map scene"
          class="viewport-scene-img"
          style="transform-origin:${cropOrigin};transform:scale(${effectiveZoom});"
        />
      `;
    } else if (roundType === 'radar') {
      stageEl.innerHTML = `
        <div style="width:min(76%,380px);aspect-ratio:1/1;border-radius:12px;overflow:hidden;border:1px solid rgba(245,166,35,0.35);">
          ${CSNINJA_UI.renderRadarSvg(map, {
            showLabels: showRadarLabels,
            rotateDeg: effectiveRotate,
            zoomScale: effectiveRadarZoom
          })}
        </div>
      `;
    } else {
      const sampleCallouts = [
        ...map.callouts.aSite.slice(0, 3),
        ...map.callouts.bSite.slice(0, 2),
        ...map.callouts.mid.slice(0, 2)
      ];
      stageEl.innerHTML = `
        <div class="intel-card">
          <div style="font-family:var(--font-mono);font-size:0.74rem;color:var(--accent-gold);margin-bottom:0.55rem;">
            ENCRYPTED INTEL DOSSIER // ${map.pool.toUpperCase()}
          </div>
          <p style="font-size:1.05rem;font-weight:600;margin:0 0 0.85rem;">"${map.clues[clueIdx]}"</p>
          <div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--text-muted);margin-bottom:0.4rem;">INTERCEPTED RADIO CALLOUTS:</div>
          <div class="callout-chips">
            ${sampleCallouts.map(c => `<span class="callout-chip" style="color:var(--text-primary);border:1px solid var(--border-subtle);">${c}</span>`).join('')}
          </div>
          ${state.resolved ? `<div style="margin-top:0.85rem;color:var(--accent-emerald);font-family:var(--font-mono);font-size:0.78rem;">DECRYPTED: ${map.name.toUpperCase()} (${map.code})</div>` : ''}
        </div>
      `;
    }
  }

  const KEY_LABELS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 'Q', 'W'];

  function renderOptions() {
    optionsEl.innerHTML = maps.map((m, idx) => {
      const keyLabel = KEY_LABELS[idx] || '';
      return `
        <button class="guess-btn" data-guess-id="${m.id}" type="button">
          <span>${m.name}</span>
          ${keyLabel ? `<span class="kbd">${keyLabel}</span>` : ''}
        </button>
      `;
    }).join('');

    optionsEl.querySelectorAll('[data-guess-id]').forEach(btn => {
      btn.addEventListener('click', () => handleGuess(btn.dataset.guessId));
    });
  }

  function updateTelemetry() {
    document.getElementById('stat-streak').textContent = state.streak;
    document.getElementById('stat-best').textContent = persisted.bestStreak;
    document.getElementById('stat-score').textContent = state.score;
    document.getElementById('stat-highscore').textContent = persisted.highScore;
    document.getElementById('stat-solved').textContent = state.correct;
    const acc = state.attempted > 0 ? Math.round((state.correct / state.attempted) * 100) : 0;
    document.getElementById('stat-acc').textContent = `${acc}%`;

    const historyEl = document.getElementById('round-history');
    if (state.history.length === 0) {
      historyEl.innerHTML = '<div style="color:var(--text-muted);">Lock in your first guess to log telemetry.</div>';
    } else {
      historyEl.innerHTML = state.history.slice(0, 7).map(h => `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:0.35rem 0.5rem;border-radius:4px;background:rgba(255,255,255,0.03);">
          <span>#${h.round} · ${h.mapName} <span style="color:var(--text-muted);">(${h.type})</span></span>
          <span style="color:${h.ok ? 'var(--accent-emerald)' : 'var(--accent-crimson)'};">${h.ok ? '+' + h.pts : 'MISS'}</span>
        </div>
      `).join('');
    }
  }

  function stopTimer() {
    if (state.timerHandle) {
      clearInterval(state.timerHandle);
      state.timerHandle = null;
    }
  }

  function startTimer() {
    stopTimer();
    const sec = DIFFICULTIES[state.difficulty].timerSec;
    if (!sec) {
      hudTimerEl.textContent = 'TIMER: \u221E';
      hudTimerEl.style.color = 'var(--text-primary)';
      return;
    }
    state.timerRemaining = sec;
    hudTimerEl.textContent = `TIMER: ${state.timerRemaining}s`;
    hudTimerEl.style.color = 'var(--accent-gold)';

    state.timerHandle = setInterval(() => {
      if (state.resolved) {
        stopTimer();
        return;
      }
      state.timerRemaining -= 1;
      hudTimerEl.textContent = `TIMER: ${state.timerRemaining}s`;
      if (state.timerRemaining <= 3) hudTimerEl.style.color = 'var(--accent-crimson)';
      if (state.timerRemaining <= 0) {
        stopTimer();
        handleGuess(null, true);
      }
    }, 1000);
  }

  function startRound() {
    state.resolved = false;
    state.hintUsed = false;
    state.widened = false;
    state.fiftyUsed = false;
    state.currentChallenge = pickChallenge();

    const typeLabel = state.currentChallenge.roundType.toUpperCase();
    hudRoundEl.textContent = `ROUND #${state.roundNum} // ${DIFFICULTIES[state.difficulty].label} // ${typeLabel}`;

    hintBannerEl.style.display = 'none';
    feedbackEl.style.display = 'none';
    nextBtn.style.display = 'none';

    hintBtn.disabled = false;
    fiftyBtn.disabled = false;
    const canWiden = (state.currentChallenge.roundType === 'scene' && DIFFICULTIES[state.difficulty].zoom > 1)
      || (state.currentChallenge.roundType === 'radar' && (DIFFICULTIES[state.difficulty].radarZoom > 1 || state.currentChallenge.rotateDeg !== 0));
    widenBtn.disabled = !canWiden;

    renderStage();
    renderOptions();
    updateTelemetry();
    startTimer();
  }

  function handleGuess(guessedId, timedOut = false) {
    if (state.resolved) return;
    state.resolved = true;
    stopTimer();

    const target = state.currentChallenge.map;
    const isCorrect = guessedId === target.id;
    state.attempted += 1;

    const cfg = DIFFICULTIES[state.difficulty];
    let earned = 0;

    if (isCorrect) {
      state.correct += 1;
      state.streak += 1;
      const streakBonus = Math.min(state.streak * 15, 150);
      const penaltyFactor = state.hintUsed || state.widened || state.fiftyUsed ? 0.7 : 1.0;
      earned = Math.round((cfg.basePts + streakBonus) * penaltyFactor);
      state.score += earned;
      if (state.streak > persisted.bestStreak) persisted.bestStreak = state.streak;
      if (state.score > persisted.highScore) persisted.highScore = state.score;
      saveStorage();
      playTone('correct');
    } else {
      state.streak = 0;
      playTone('wrong');
    }

    state.history.unshift({
      round: state.roundNum,
      mapName: target.name,
      type: state.currentChallenge.roundType,
      ok: isCorrect,
      pts: earned
    });

    optionsEl.querySelectorAll('[data-guess-id]').forEach(btn => {
      btn.disabled = true;
      if (btn.dataset.guessId === target.id) btn.classList.add('correct');
      else if (btn.dataset.guessId === guessedId && !isCorrect) btn.classList.add('wrong');
    });

    hintBtn.disabled = true;
    widenBtn.disabled = true;
    fiftyBtn.disabled = true;
    nextBtn.style.display = 'inline-flex';

    feedbackEl.style.display = 'flex';
    feedbackEl.className = `feedback-banner ${isCorrect ? 'is-correct' : 'is-wrong'}`;
    feedbackEl.innerHTML = `
      <div>
        <strong style="font-family:var(--font-display);font-size:1.15rem;text-transform:uppercase;color:${isCorrect ? 'var(--accent-emerald)' : '#fca5a5'};">
          ${isCorrect ? `DEFUSED! +${earned} PTS` : timedOut ? `TIME EXPIRED! IT WAS ${target.name.toUpperCase()}` : `MISSED! IT WAS ${target.name.toUpperCase()}`}
        </strong>
        <div style="font-size:0.86rem;color:var(--text-secondary);margin-top:0.2rem;">
          ${target.code} · ${target.setting} · ${target.tagline}
        </div>
      </div>
      <a href="maps.html#${target.id}" class="btn btn-secondary" style="padding:0.45rem 0.85rem;font-size:0.78rem;">Inspect ${target.name}</a>
    `;

    renderStage();
    updateTelemetry();
  }

  // Lifelines
  hintBtn.addEventListener('click', () => {
    if (state.resolved || state.hintUsed) return;
    state.hintUsed = true;
    hintBtn.disabled = true;
    const m = state.currentChallenge.map;
    hintTextEl.textContent = `${m.setting} (${m.pool}) — Key callouts: ${m.callouts.aSite.slice(0, 2).join(', ')}, ${m.callouts.bSite[0]}.`;
    hintBannerEl.style.display = 'block';
  });

  widenBtn.addEventListener('click', () => {
    if (state.resolved || state.widened) return;
    state.widened = true;
    widenBtn.disabled = true;
    renderStage();
  });

  fiftyBtn.addEventListener('click', () => {
    if (state.resolved || state.fiftyUsed) return;
    state.fiftyUsed = true;
    fiftyBtn.disabled = true;
    const targetId = state.currentChallenge.map.id;
    const wrongButtons = Array.from(optionsEl.querySelectorAll('[data-guess-id]'))
      .filter(b => b.dataset.guessId !== targetId && !b.classList.contains('eliminated'));
    wrongButtons.sort(() => Math.random() - 0.5).slice(0, 4).forEach(b => {
      b.classList.add('eliminated');
      b.disabled = true;
    });
  });

  nextBtn.addEventListener('click', () => {
    state.roundNum += 1;
    startRound();
  });

  // Mode & Difficulty switchers
  document.querySelectorAll('[data-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-mode]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.mode = btn.dataset.mode;
      startRound();
    });
  });

  document.querySelectorAll('[data-diff]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-diff]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.difficulty = btn.dataset.diff;
      startRound();
    });
  });

  const sfxBtn = document.getElementById('sfx-toggle');
  sfxBtn.addEventListener('click', () => {
    state.sfx = !state.sfx;
    sfxBtn.textContent = `SFX: ${state.sfx ? 'ON' : 'OFF'}`;
  });

  document.getElementById('reset-stats-btn').addEventListener('click', () => {
    persisted = { bestStreak: 0, highScore: 0 };
    saveStorage();
    updateTelemetry();
  });

  // Keyboard shortcuts: 1-9, 0 for options; Space/Enter for Next Round
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (state.resolved && (e.key === ' ' || e.key === 'Enter')) {
      e.preventDefault();
      state.roundNum += 1;
      startRound();
      return;
    }
    if (!state.resolved) {
      const keyUpper = e.key.toUpperCase();
      const idx = KEY_LABELS.indexOf(keyUpper);
      if (idx >= 0 && maps[idx]) {
        const btn = optionsEl.querySelector(`[data-guess-id="${maps[idx].id}"]`);
        if (btn && !btn.disabled) handleGuess(maps[idx].id);
      }
    }
  });

  startRound();
})();

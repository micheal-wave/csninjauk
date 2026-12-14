(function () {
  CSNINJA_UI.renderHeader('cases');
  CSNINJA_UI.renderFooter();

  const CASES = window.CSNINJA_CASES || [];
  const STORAGE_KEY = 'csninja_case_sim_v2';

  const TIER_META = {
    'Mil-Spec': { color: '#4b69ff', glow: 'rgba(75, 105, 255, 0.28)', label: 'High Grade / Mil-Spec' },
    'Restricted': { color: '#8847ff', glow: 'rgba(136, 71, 255, 0.30)', label: 'Holo / Restricted' },
    'Classified': { color: '#d32ce6', glow: 'rgba(211, 44, 230, 0.32)', label: 'Foil-Gold / Classified' },
    'Covert': { color: '#eb4b4b', glow: 'rgba(235, 75, 75, 0.36)', label: 'Legacy Gold / Covert' },
    'Rare Special': { color: '#ffd700', glow: 'rgba(255, 215, 0, 0.42)', label: '★ Rare Special Item' }
  };

  const WEARS = [
    { name: 'Factory New', short: 'FN', min: 0.00, max: 0.07, mult: 2.2 },
    { name: 'Minimal Wear', short: 'MW', min: 0.07, max: 0.15, mult: 1.45 },
    { name: 'Field-Tested', short: 'FT', min: 0.15, max: 0.38, mult: 1.0 },
    { name: 'Well-Worn', short: 'WW', min: 0.38, max: 0.45, mult: 0.8 },
    { name: 'Battle-Scarred', short: 'BS', min: 0.45, max: 0.99, mult: 0.65 }
  ];

  const urlCaseId = new URLSearchParams(window.location.search).get('case');
  let store = loadStore();
  let activeCase = CASES.find(c => c.id === urlCaseId) || CASES[0]; // Defaults to karrigan Shrine Capsule
  let isSpinning = false;
  let sfxEnabled = true;
  let quickOpen = false;
  let activeTab = 'inventory';
  let invFilter = 'all';
  let sortMode = 'newest';

  let audioCtx = null;

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { opened: 0, spent: 0, soldCash: 0, golds: 0, reds: 0, inventory: [] };
  }

  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (_) {}
  }

  function fmtUSD(num) {
    const sign = num < 0 ? '-' : '';
    return `${sign}$${Math.abs(num).toFixed(2)}`;
  }

  function safeFileName(name) {
    return name
      .replace(/[★™|()]/g, '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') + '.png';
  }

  function playTick(pitch = 640, dur = 0.03, vol = 0.045) {
    if (!sfxEnabled) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(pitch, now);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.01);
    } catch (_) {}
  }

  function playWinFanfare(tier) {
    if (!sfxEnabled) return;
    if (tier === 'Rare Special' || tier === 'Covert') {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        setTimeout(() => playTick(freq, 0.24, 0.09), i * 90);
      });
    } else if (tier === 'Classified') {
      playTick(587.33, 0.15, 0.07);
      setTimeout(() => playTick(880, 0.2, 0.07), 90);
    } else {
      playTick(440, 0.1, 0.05);
    }
  }

  function rollTier() {
    const r = Math.random() * 100;
    if (r < 0.65) return 'Rare Special';
    if (r < 2.25) return 'Covert';
    if (r < 7.50) return 'Classified';
    if (r < 24.0) return 'Restricted';
    return 'Mil-Spec';
  }

  function rollItem(caseObj, forcedTier = null) {
    const tier = forcedTier || rollTier();
    let pool = tier === 'Rare Special'
      ? caseObj.rareItems
      : caseObj.items.filter(i => i.tier === tier);

    if (!pool.length) pool = caseObj.items;
    const base = pool[Math.floor(Math.random() * pool.length)];

    if (caseObj.isCapsule) {
      return {
        uid: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        caseName: caseObj.name,
        isSticker: true,
        name: base.name,
        tier: base.tier,
        image: base.image,
        wear: 'Unapplied Autograph',
        wearShort: 'STICKER',
        floatVal: 0,
        statTrak: false,
        price: +base.basePrice.toFixed(2)
      };
    }

    // Roll wear & float for weapon skins
    const wearRoll = Math.random();
    let wear = WEARS[2];
    if (wearRoll < 0.07) wear = WEARS[0];
    else if (wearRoll < 0.24) wear = WEARS[1];
    else if (wearRoll < 0.67) wear = WEARS[2];
    else if (wearRoll < 0.84) wear = WEARS[3];
    else wear = WEARS[4];

    const floatVal = +(wear.min + Math.random() * (wear.max - wear.min)).toFixed(4);
    const statTrak = Math.random() < 0.10;
    const stMult = statTrak ? 1.85 : 1.0;
    const price = +(base.basePrice * wear.mult * stMult).toFixed(2);

    return {
      uid: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      caseName: caseObj.name,
      isSticker: false,
      name: statTrak ? `StatTrak™ ${base.name}` : base.name,
      tier: base.tier,
      image: base.image,
      wear: wear.name,
      wearShort: wear.short,
      floatVal,
      statTrak,
      price
    };
  }

  function renderCaseSelector() {
    const el = document.getElementById('case-selector');
    el.innerHTML = CASES.map(c => {
      const priceLine = c.isCapsule
        ? `${fmtUSD(c.casePrice)} · Keyless`
        : `${fmtUSD(c.casePrice)} + $2.49 key`;
      return `
        <button class="case-card-btn ${c.id === activeCase.id ? 'active' : ''} ${c.isCapsule ? 'is-shrine-crate' : ''}" data-case-id="${c.id}" type="button">
          ${c.isCapsule ? '<span class="tag tag-gold" style="font-size:0.6rem;padding:0.12rem 0.4rem;">SHRINE CRATE</span>' : ''}
          <img src="${c.image}" alt="${c.name}" />
          <span class="case-card-name">${c.name}</span>
          <span style="font-family:var(--font-mono);font-size:0.68rem;color:var(--accent-gold);">${priceLine}</span>
        </button>
      `;
    }).join('');

    el.querySelectorAll('[data-case-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (isSpinning) return;
        activeCase = CASES.find(c => c.id === btn.dataset.caseId) || activeCase;
        renderCaseSelector();
        renderActiveCaseHeader();
        seedIdleTrack();
        renderContents();
      });
    });
  }

  function renderActiveCaseHeader() {
    document.getElementById('active-case-img').src = activeCase.image;
    document.getElementById('active-case-img').alt = activeCase.name;
    document.getElementById('active-case-name').textContent = activeCase.name;
    const openBtn = document.getElementById('open-case-btn');

    if (activeCase.isCapsule) {
      openBtn.textContent = 'Open & Spin Sticker Capsule';
      document.getElementById('active-case-meta').textContent =
        `SHRINE EDITION · 15 KARRIGAN MAJOR STICKERS · DOWNLOADABLE PNGs · KEYLESS (${fmtUSD(activeCase.casePrice)})`;
    } else {
      openBtn.textContent = 'Unlock & Spin Case';
      document.getElementById('active-case-meta').textContent =
        `RELEASE: ${activeCase.releaseDate} · ${activeCase.items.length} WEAPON SKINS · ${activeCase.rareItems.length} RARE SPECIALS · COST: ${fmtUSD(activeCase.casePrice + activeCase.keyPrice)}`;
    }
  }

  function tileHtml(item, maskRare = true) {
    const meta = TIER_META[item.tier] || TIER_META['Mil-Spec'];
    if (maskRare && item.tier === 'Rare Special') {
      return `
        <div class="roulette-tile" style="--rarity-color:${meta.color};--rarity-glow:${meta.glow};">
          <div class="gold-special-emblem">★</div>
          <div class="roulette-tile-name" style="color:#ffd700;">${item.isSticker ? '★ Champion Gold ★' : '★ Rare Special Item ★'}</div>
        </div>
      `;
    }
    return `
      <div class="roulette-tile" style="--rarity-color:${meta.color};--rarity-glow:${meta.glow};">
        <img src="${item.image}" alt="${item.name}" />
        <div class="roulette-tile-name">${item.name}</div>
      </div>
    `;
  }

  function seedIdleTrack() {
    const track = document.getElementById('roulette-track');
    track.style.transition = 'none';
    track.style.transform = 'translateX(-830px)';
    const previewTiles = Array.from({ length: 16 }, () => rollItem(activeCase));
    track.innerHTML = previewTiles.map(it => tileHtml(it, true)).join('');
  }

  function updateStats() {
    const invVal = store.inventory.reduce((acc, it) => acc + it.price, 0);
    const totalReturn = invVal + store.soldCash;
    const net = totalReturn - store.spent;

    document.getElementById('sim-opened').textContent = store.opened;
    document.getElementById('sim-spent').textContent = fmtUSD(store.spent);
    document.getElementById('sim-inv-val').textContent = fmtUSD(totalReturn);
    const profitEl = document.getElementById('sim-profit');
    profitEl.textContent = (net >= 0 ? '+' : '') + fmtUSD(net);
    profitEl.style.color = net >= 0 ? 'var(--accent-emerald)' : '#fca5a5';
    document.getElementById('sim-rares').textContent = `${store.golds} / ${store.reds}`;
    document.getElementById('inv-count').textContent = store.inventory.length;
  }

  function showReveal(winItem) {
    const meta = TIER_META[winItem.tier] || TIER_META['Mil-Spec'];
    const mount = document.getElementById('unbox-reveal-mount');
    const subline = winItem.isSticker
      ? `karrigan Major Autograph · Downloadable PNG · ${winItem.caseName}`
      : `${winItem.wear} (${winItem.wearShort}) · Float ${winItem.floatVal.toFixed(4)} · ${winItem.caseName}`;

    const downloadBtnHtml = winItem.isSticker
      ? `<a href="${winItem.image}" download="${safeFileName(winItem.name)}" class="btn btn-primary" style="padding:0.5rem 1rem;font-size:0.8rem;margin-top:0.45rem;">⇩ Download Sticker PNG</a>`
      : '';

    mount.innerHTML = `
      <div class="unbox-reveal" style="--rarity-color:${meta.color};--rarity-glow:${meta.glow};">
        <div class="unbox-reveal-left">
          <img src="${winItem.image}" alt="${winItem.name}" />
          <div>
            <span class="tag" style="background:${meta.glow};color:${meta.color};border:1px solid ${meta.color};margin-bottom:0.35rem;">${meta.label}</span>
            <h3 style="margin:0.15rem 0;font-size:1.35rem;">${winItem.name}</h3>
            <div style="font-family:var(--font-mono);font-size:0.78rem;color:var(--text-secondary);">
              ${subline}
            </div>
            ${downloadBtnHtml}
          </div>
        </div>
        <div style="text-align:right;">
          <div style="font-family:var(--font-display);font-size:1.75rem;font-weight:700;color:var(--accent-gold);">${fmtUSD(winItem.price)}</div>
          <div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--text-muted);">ADDED TO STASH</div>
        </div>
      </div>
    `;
  }

  function commitUnbox(winItem) {
    store.opened += 1;
    store.spent = +(store.spent + activeCase.casePrice + activeCase.keyPrice).toFixed(2);
    if (winItem.tier === 'Rare Special') store.golds += 1;
    if (winItem.tier === 'Covert') store.reds += 1;
    store.inventory.unshift(winItem);
    saveStore();
    updateStats();
    renderInventory();
  }

  function spinOneCase() {
    if (isSpinning) return;
    const winItem = rollItem(activeCase);

    if (quickOpen) {
      commitUnbox(winItem);
      showReveal(winItem);
      playWinFanfare(winItem.tier);
      return;
    }

    isSpinning = true;
    document.getElementById('open-case-btn').disabled = true;
    document.getElementById('open-5-btn').disabled = true;

    const WIN_INDEX = 46;
    const TOTAL_TILES = 56;
    const TILE_STEP = 166;
    const track = document.getElementById('roulette-track');

    const tiles = Array.from({ length: TOTAL_TILES }, (_, i) => (i === WIN_INDEX ? winItem : rollItem(activeCase)));
    track.style.transition = 'none';
    track.style.transform = 'translateX(0px)';
    track.innerHTML = tiles.map(t => tileHtml(t, true)).join('');

    void track.offsetWidth;

    const jitter = Math.floor(Math.random() * 96) - 48;
    const targetOffset = -(WIN_INDEX * TILE_STEP + 78 + jitter);
    track.style.transition = 'transform 4.4s cubic-bezier(0.08, 0.88, 0.14, 1)';
    track.style.transform = `translateX(${targetOffset}px)`;

    const tickTimes = [120, 220, 320, 440, 580, 740, 920, 1140, 1400, 1700, 2060, 2480, 2960, 3480, 3980];
    tickTimes.forEach(ms => setTimeout(() => { if (isSpinning) playTick(720, 0.025, 0.04); }, ms));

    setTimeout(() => {
      isSpinning = false;
      document.getElementById('open-case-btn').disabled = false;
      document.getElementById('open-5-btn').disabled = false;
      commitUnbox(winItem);
      showReveal(winItem);
      playWinFanfare(winItem.tier);
    }, 4500);
  }

  function openFiveCases() {
    if (isSpinning) return;
    let best = null;
    for (let i = 0; i < 5; i++) {
      const pull = rollItem(activeCase);
      commitUnbox(pull);
      if (!best || pull.price > best.price) best = pull;
    }
    if (best) {
      showReveal(best);
      playWinFanfare(best.tier);
    }
  }

  function renderInventory() {
    const grid = document.getElementById('inventory-grid');
    let list = [...store.inventory];

    if (invFilter === 'stickers') {
      list = list.filter(i => i.isSticker);
    } else if (invFilter === 'high') {
      list = list.filter(i => i.tier === 'Rare Special' || i.tier === 'Covert');
    } else if (invFilter !== 'all') {
      list = list.filter(i => i.tier === invFilter);
    }

    if (sortMode === 'value') {
      list.sort((a, b) => b.price - a.price);
    }

    if (!list.length) {
      grid.innerHTML = `
        <div class="panel" style="grid-column:1 / -1;text-align:center;color:var(--text-muted);padding:2.2rem;">
          No items in this view yet. Click <strong>Open & Spin Sticker Capsule</strong> above to earn & download karrigan stickers!
        </div>
      `;
      return;
    }

    grid.innerHTML = list.map(it => {
      const meta = TIER_META[it.tier] || TIER_META['Mil-Spec'];
      const badgeText = it.isSticker ? 'STICKER PNG' : `${it.wearShort} · ${it.floatVal.toFixed(3)}`;
      const actionHtml = it.isSticker
        ? `<div style="display:flex;gap:0.3rem;">
             <a href="${it.image}" download="${safeFileName(it.name)}" class="filter-btn active" style="padding:0.22rem 0.5rem;font-size:0.66rem;">⇩ PNG</a>
             <button class="filter-btn" data-sell-uid="${it.uid}" type="button" style="padding:0.22rem 0.45rem;font-size:0.66rem;">Sell</button>
           </div>`
        : `<button class="filter-btn" data-sell-uid="${it.uid}" type="button" style="padding:0.22rem 0.5rem;font-size:0.68rem;">Sell</button>`;

      return `
        <article class="skin-card" style="--rarity-color:${meta.color};">
          <div style="display:flex;justify-content:space-between;align-items:center;font-family:var(--font-mono);font-size:0.68rem;">
            <span style="color:${meta.color};font-weight:700;">${badgeText}</span>
            <span style="color:var(--accent-gold);font-weight:700;">${fmtUSD(it.price)}</span>
          </div>
          <img src="${it.image}" alt="${it.name}" />
          <div style="font-size:0.82rem;font-weight:600;line-height:1.25;">${it.name}</div>
          <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;gap:0.35rem;padding-top:0.35rem;">
            <span style="font-family:var(--font-mono);font-size:0.64rem;color:var(--text-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${it.caseName}</span>
            ${actionHtml}
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-sell-uid]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = store.inventory.findIndex(x => x.uid === btn.dataset.sellUid);
        if (idx >= 0) {
          store.soldCash = +(store.soldCash + store.inventory[idx].price).toFixed(2);
          store.inventory.splice(idx, 1);
          saveStore();
          updateStats();
          renderInventory();
        }
      });
    });
  }

  function renderContents() {
    const grid = document.getElementById('contents-grid');
    const all = [
      ...activeCase.rareItems.slice(0, 6),
      ...activeCase.items.slice().reverse()
    ];

    grid.innerHTML = all.map(it => {
      const meta = TIER_META[it.tier] || TIER_META['Mil-Spec'];
      return `
        <article class="skin-card" style="--rarity-color:${meta.color};">
          <div style="font-family:var(--font-mono);font-size:0.68rem;color:${meta.color};font-weight:700;">${meta.label}</div>
          <img src="${it.image}" alt="${it.name}" />
          <div style="font-size:0.84rem;font-weight:600;line-height:1.25;">${it.name}</div>
          <div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--text-muted);margin-top:auto;">Base ~${fmtUSD(it.basePrice)}</div>
        </article>
      `;
    }).join('');
  }

  // Controls
  document.getElementById('open-case-btn').addEventListener('click', spinOneCase);
  document.getElementById('open-5-btn').addEventListener('click', openFiveCases);

  document.getElementById('case-sfx-btn').addEventListener('click', (e) => {
    sfxEnabled = !sfxEnabled;
    e.currentTarget.textContent = `SFX: ${sfxEnabled ? 'ON' : 'OFF'}`;
  });

  document.getElementById('case-quick-btn').addEventListener('click', (e) => {
    quickOpen = !quickOpen;
    e.currentTarget.textContent = `Quick Open: ${quickOpen ? 'ON' : 'OFF'}`;
    e.currentTarget.classList.toggle('active', quickOpen);
  });

  document.getElementById('case-reset-btn').addEventListener('click', () => {
    store = { opened: 0, spent: 0, soldCash: 0, golds: 0, reds: 0, inventory: [] };
    saveStore();
    updateStats();
    renderInventory();
    document.getElementById('unbox-reveal-mount').innerHTML = '';
  });

  document.querySelectorAll('[data-sim-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-sim-tab]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeTab = btn.dataset.simTab;
      document.getElementById('tab-inventory').style.display = activeTab === 'inventory' ? 'block' : 'none';
      document.getElementById('tab-contents').style.display = activeTab === 'contents' ? 'block' : 'none';
      const craftEl = document.getElementById('tab-craft');
      if (craftEl) craftEl.style.display = activeTab === 'craft' ? 'block' : 'none';
    });
  });

  document.querySelectorAll('[data-inv-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-inv-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      invFilter = btn.dataset.invFilter;
      renderInventory();
    });
  });

  document.getElementById('sort-inv-btn').addEventListener('click', (e) => {
    sortMode = sortMode === 'newest' ? 'value' : 'newest';
    e.currentTarget.textContent = `Sort: ${sortMode === 'newest' ? 'Newest' : 'Highest Value'}`;
    renderInventory();
  });

  document.getElementById('sell-blues-btn').addEventListener('click', () => {
    const keep = [];
    let gained = 0;
    for (const it of store.inventory) {
      if (it.tier === 'Mil-Spec') gained += it.price;
      else keep.push(it);
    }
    if (gained > 0) {
      store.soldCash = +(store.soldCash + gained).toFixed(2);
      store.inventory = keep;
      saveStore();
      updateStats();
      renderInventory();
    }
  });

  renderCaseSelector();
  renderActiveCaseHeader();
  seedIdleTrack();
  updateStats();
  renderInventory();
  renderContents();
})();

// =========================================================
// CUSTOM WEAPON STICKER CRAFT STUDIO
// =========================================================
(function () {
  const canvas = document.getElementById('craft-canvas');
  if (!canvas || !window.CSNINJA_DATA) return;
  const ctx = canvas.getContext('2d');
  const autographs = window.CSNINJA_DATA.karrigan.autographs || [];

  let weapon = 'ak47';
  const placed = []; // { name, img, x, y, rot, scrape }
  let selectedIdx = -1;
  let dragging = false;
  let dragOffX = 0;
  let dragOffY = 0;

  function drawWeaponSilhouette() {
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    const grad = ctx.createRadialGradient(w / 2, h / 2, 40, w / 2, h / 2, w * 0.6);
    grad.addColorStop(0, '#192338');
    grad.addColorStop(1, '#080b12');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(245, 166, 35, 0.45)';
    ctx.fillStyle = '#1e293b';
    ctx.lineWidth = 2;

    if (weapon === 'ak47') {
      // Stock, receiver, handguard, barrel, magazine
      ctx.beginPath();
      ctx.moveTo(110, 210); ctx.lineTo(240, 175); ctx.lineTo(540, 175); ctx.lineTo(560, 195);
      ctx.lineTo(790, 195); ctx.lineTo(790, 210); ctx.lineTo(560, 210); ctx.lineTo(540, 232);
      ctx.lineTo(445, 232); ctx.lineTo(475, 315); ctx.lineTo(425, 325); ctx.lineTo(390, 232);
      ctx.lineTo(305, 232); ctx.lineTo(285, 295); ctx.lineTo(250, 295); ctx.lineTo(265, 232);
      ctx.lineTo(110, 265); ctx.closePath();
      ctx.fill(); ctx.stroke();
    } else if (weapon === 'awp') {
      ctx.beginPath();
      ctx.moveTo(90, 200); ctx.lineTo(260, 180); ctx.lineTo(520, 180); ctx.lineTo(840, 188);
      ctx.lineTo(840, 202); ctx.lineTo(520, 205); ctx.lineTo(485, 240); ctx.lineTo(260, 240);
      ctx.lineTo(90, 260); ctx.closePath();
      ctx.fill(); ctx.stroke();
      // Scope
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(320, 142, 190, 28);
      ctx.strokeRect(320, 142, 190, 28);
    } else {
      // M4A1-S
      ctx.beginPath();
      ctx.moveTo(115, 195); ctx.lineTo(255, 180); ctx.lineTo(540, 180); ctx.lineTo(815, 192);
      ctx.lineTo(815, 212); ctx.lineTo(540, 218); ctx.lineTo(440, 218); ctx.lineTo(455, 295);
      ctx.lineTo(415, 295); ctx.lineTo(400, 218); ctx.lineTo(295, 218); ctx.lineTo(280, 285);
      ctx.lineTo(248, 285); ctx.lineTo(260, 218); ctx.lineTo(115, 235); ctx.closePath();
      ctx.fill(); ctx.stroke();
    }

    ctx.fillStyle = 'rgba(245, 166, 35, 0.7)';
    ctx.font = '700 13px "JetBrains Mono", monospace';
    ctx.fillText(`CSNINJA // KARRIGAN CRAFT BENCH (${weapon.toUpperCase()})`, 24, 32);
  }

  function renderCraft() {
    drawWeaponSilhouette();
    placed.forEach((st, idx) => {
      if (!st.img.complete) return;
      ctx.save();
      ctx.translate(st.x, st.y);
      ctx.rotate((st.rot * Math.PI) / 180);
      // Scrape wear simulates worn border & signature-only transparency
      ctx.globalAlpha = Math.max(0.25, 1 - st.scrape / 120);
      ctx.drawImage(st.img, -48, -48, 96, 96);
      if (idx === selectedIdx) {
        ctx.globalAlpha = 1;
        ctx.strokeStyle = '#f5a623';
        ctx.lineWidth = 2;
        ctx.strokeRect(-50, -50, 100, 100);
      }
      ctx.restore();
    });
    document.getElementById('craft-slot-count').textContent = placed.length;
    const sel = placed[selectedIdx];
    document.getElementById('craft-selected-name').textContent = sel ? sel.name : 'Click a sticker below to place';
  }

  document.getElementById('craft-sticker-picker').innerHTML = autographs.map((a, idx) => `
    <button type="button" class="sticker-card" data-pick-sticker="${idx}" style="cursor:pointer;">
      <img src="${a.image}" alt="${a.name}" />
      <div style="font-family:var(--font-display);font-size:0.78rem;font-weight:700;line-height:1.2;">${a.name}</div>
    </button>
  `).join('');

  document.querySelectorAll('[data-pick-sticker]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (placed.length >= 5) return;
      const a = autographs[Number(btn.dataset.pickSticker)];
      const img = new Image();
      img.onload = () => renderCraft();
      img.src = a.image;
      placed.push({
        name: a.name,
        img,
        x: 240 + placed.length * 105,
        y: 202,
        rot: 0,
        scrape: 0
      });
      selectedIdx = placed.length - 1;
      document.getElementById('craft-rot').value = 0;
      document.getElementById('craft-rot-val').textContent = '0°';
      document.getElementById('craft-scrape').value = 0;
      document.getElementById('craft-scrape-val').textContent = '0%';
      renderCraft();
    });
  });

  document.querySelectorAll('[data-craft-weapon]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-craft-weapon]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      weapon = btn.dataset.craftWeapon;
      renderCraft();
    });
  });

  document.getElementById('craft-rot').addEventListener('input', (e) => {
    if (selectedIdx < 0) return;
    placed[selectedIdx].rot = Number(e.target.value);
    document.getElementById('craft-rot-val').textContent = `${e.target.value}°`;
    renderCraft();
  });

  document.getElementById('craft-scrape').addEventListener('input', (e) => {
    if (selectedIdx < 0) return;
    placed[selectedIdx].scrape = Number(e.target.value);
    document.getElementById('craft-scrape-val').textContent = `${e.target.value}%`;
    renderCraft();
  });

  canvas.addEventListener('mousedown', (e) => {
    const r = canvas.getBoundingClientRect();
    const mx = ((e.clientX - r.left) / r.width) * canvas.width;
    const my = ((e.clientY - r.top) / r.height) * canvas.height;
    for (let i = placed.length - 1; i >= 0; i--) {
      if (Math.hypot(mx - placed[i].x, my - placed[i].y) <= 52) {
        selectedIdx = i;
        dragging = true;
        dragOffX = mx - placed[i].x;
        dragOffY = my - placed[i].y;
        document.getElementById('craft-rot').value = placed[i].rot;
        document.getElementById('craft-rot-val').textContent = `${placed[i].rot}°`;
        document.getElementById('craft-scrape').value = placed[i].scrape;
        document.getElementById('craft-scrape-val').textContent = `${placed[i].scrape}%`;
        renderCraft();
        return;
      }
    }
  });

  canvas.addEventListener('mousemove', (e) => {
    if (!dragging || selectedIdx < 0) return;
    const r = canvas.getBoundingClientRect();
    placed[selectedIdx].x = ((e.clientX - r.left) / r.width) * canvas.width - dragOffX;
    placed[selectedIdx].y = ((e.clientY - r.top) / r.height) * canvas.height - dragOffY;
    renderCraft();
  });

  window.addEventListener('mouseup', () => { dragging = false; });

  document.getElementById('craft-clear-btn').addEventListener('click', () => {
    placed.length = 0;
    selectedIdx = -1;
    renderCraft();
  });

  document.getElementById('craft-export-btn').addEventListener('click', () => {
    const prevSel = selectedIdx;
    selectedIdx = -1;
    renderCraft();
    const link = document.createElement('a');
    link.download = `csninja-karrigan-${weapon}-craft.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    selectedIdx = prevSel;
    renderCraft();
  });

  renderCraft();
})();

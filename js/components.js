(function () {
  function renderHeader(activePage) {
    const host = document.getElementById('site-header-mount');
    if (!host) return;

    const links = [
      { id: 'home', label: 'Shrine HQ', href: 'index.html' },
      { id: 'karrigan', label: 'karrigan Shrine', href: 'karrigan.html' },
      { id: 'maps', label: 'Maps & Lineups', href: 'maps.html' },
      { id: 'training', label: 'IGL Lab', href: 'training.html' },
      { id: 'karrillion', label: 'Karrillion', href: 'karrillion.html' },
      { id: 'game', label: 'Guess the Map', href: 'guess-the-map.html' },
      { id: 'cases', label: 'Case & Craft', href: 'cases.html' }
    ];

    host.innerHTML = `
      <header class="site-header" id="site-header">
        <div class="topbar-meta">
          <div class="container topbar-inner">
            <span class="host-badge"><span class="pulse-dot"></span> NODE: CSNINJA // THE KARRIGAN SHRINE</span>
            <span>2x MAJOR CHAMPION &bull; ANTWERP '22 &bull; COLOGNE '26 &bull; INTEL GRAND SLAM S4 &bull; TEAM FALCONS IGL</span>
          </div>
        </div>
        <div class="container nav-inner">
          <a href="index.html" class="brand-logo" aria-label="Counter Strike Ninja Home">
            <div class="brand-mark">
              <img src="assets/images/karrigan/karrigan-falcons-headshot.jpg" alt="karrigan" style="width:100%;height:100%;object-fit:cover;border-radius:6px;" />
            </div>
            <div class="brand-text">
              <span class="brand-title">CSNinja // karrigan</span>
              <span class="brand-sub">the architect shrine &amp; cs2 lab</span>
            </div>
          </a>

          <nav class="nav-links" aria-label="Main navigation">
            ${links.map(l => `
              <a href="${l.href}" class="nav-link ${activePage === l.id ? 'active' : ''}">${l.label}</a>
            `).join('')}
          </nav>

          <div class="nav-cta-wrap">
            <a href="cases.html" class="nav-cta">Shrine Capsule</a>
          </div>

          <button class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Toggle Menu" aria-expanded="false">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M4 7h16M4 12h16M4 17h16"/>
            </svg>
          </button>
        </div>
      </header>
    `;

    const btn = document.getElementById('mobile-menu-btn');
    const header = document.getElementById('site-header');
    if (btn && header) {
      btn.addEventListener('click', () => {
        const isOpen = header.classList.toggle('nav-open');
        btn.setAttribute('aria-expanded', String(isOpen));
      });
    }
  }

  function renderFooter() {
    const mount = document.getElementById('site-footer-mount');
    if (!mount) return;
    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container footer-grid">
          <div>
            <strong style="font-family:var(--font-display);letter-spacing:0.06em;color:var(--text-primary);text-transform:uppercase;">Counter Strike Ninja // karrigan Shrine</strong>
            <div style="font-family:var(--font-mono);font-size:0.76rem;color:var(--text-muted);margin-top:0.25rem;">
              Hosted at <span style="color:var(--accent-gold);">csninja</span> · Dedicated to Finn "karrigan" Andersen · Team History Map · CS2 IGL Lab · Guess the Map · Case &amp; Sticker Craft.
            </div>
          </div>
          <div class="footer-links">
            <a href="index.html">csninja://shrine</a>
            <a href="karrigan.html">csninja://team-map</a>
            <a href="maps.html">csninja://lineups</a>
            <a href="training.html">csninja://igl-lab</a>
            <a href="karrillion.html">csninja://karrillion</a>
            <a href="guess-the-map.html">csninja://guess-unlimited</a>
            <a href="cases.html">csninja://cases-craft</a>
          </div>
        </div>
      </footer>
    `;
  }

  function renderRadarSvg(map, options = {}) {
    const showLabels = options.showLabels !== false;
    const rotateDeg = options.rotateDeg || 0;
    const zoomScale = options.zoomScale || 1;
    const panX = options.panX || 0;
    const panY = options.panY || 0;

    const fillMap = {
      site: 'rgba(245, 166, 35, 0.22)',
      lane: 'rgba(148, 163, 184, 0.14)',
      ct: 'rgba(56, 189, 248, 0.24)',
      t: 'rgba(239, 68, 68, 0.24)'
    };
    const strokeMap = {
      site: '#f5a623',
      lane: 'rgba(148, 163, 184, 0.45)',
      ct: '#38bdf8',
      t: '#ef4444'
    };

    const zonesMarkup = map.radar.zones.map(z => `
      <g>
        <rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="2.2"
          fill="${fillMap[z.type] || fillMap.lane}"
          stroke="${strokeMap[z.type] || strokeMap.lane}"
          stroke-width="0.9"/>
        ${showLabels ? `
          <text x="${z.x + z.w / 2}" y="${z.y + z.h / 2 + 1.2}"
            text-anchor="middle"
            fill="#f1f5f9"
            font-size="3.1"
            font-family="JetBrains Mono, monospace"
            font-weight="700">${z.label}</text>
        ` : ''}
      </g>
    `).join('');

    const pathsMarkup = map.radar.paths.map(d => `
      <path d="${d}" fill="none" stroke="rgba(226,232,240,0.45)" stroke-width="1.35" stroke-dasharray="2 1.6" stroke-linecap="round"/>
    `).join('');

    return `
      <svg class="radar-svg" viewBox="0 0 100 100" role="img" aria-label="${showLabels ? map.name + ' tactical radar' : 'Mystery tactical radar slice'}">
        <defs>
          <pattern id="radar-grid-${map.id}-${rotateDeg}" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="0.35"/>
          </pattern>
        </defs>
        <rect width="100" height="100" fill="#06090f"/>
        <rect width="100" height="100" fill="url(#radar-grid-${map.id}-${rotateDeg})"/>
        <g transform="translate(50 50) scale(${zoomScale}) rotate(${rotateDeg}) translate(${-50 + panX} ${-50 + panY})">
          ${pathsMarkup}
          ${zonesMarkup}
        </g>
        <circle cx="50" cy="50" r="48" fill="none" stroke="rgba(245,166,35,0.2)" stroke-width="0.6"/>
      </svg>
    `;
  }

  window.CSNINJA_UI = {
    renderHeader,
    renderFooter,
    renderRadarSvg
  };
})();

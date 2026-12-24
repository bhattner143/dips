/* ==========================================================================
   Dr. Dipankar Bhattacharya — Senior Robotics & Embodied AI Portfolio JS
   Standalone controller (works offline over file:// and http://)
   ========================================================================== */

(function () {
  'use strict';

  // 1. Theme Toggle (Light / Dark) with persistence
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('db_robotics_theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    root.setAttribute('data-theme', savedTheme);
  }

  function updateThemeButton() {
    const btn = document.getElementById('theme-toggle-btn');
    if (!btn) return;
    const isDark = root.getAttribute('data-theme') === 'dark';
    btn.innerHTML = isDark
      ? '<i class="fas fa-sun"></i><span>Light</span>'
      : '<i class="fas fa-moon"></i><span>Dark</span>';
  }

  document.addEventListener('DOMContentLoaded', function () {
    updateThemeButton();

    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        localStorage.setItem('db_robotics_theme', next);
        updateThemeButton();
      });
    }

    // 2. CV Dropdown Menu
    const cvDropdown = document.getElementById('cv-dropdown');
    const cvTrigger = document.getElementById('cv-dropdown-btn');
    if (cvDropdown && cvTrigger) {
      cvTrigger.addEventListener('click', function (e) {
        e.stopPropagation();
        cvDropdown.classList.toggle('open');
      });
      document.addEventListener('click', function () {
        cvDropdown.classList.remove('open');
      });
    }

    // 3. Cmd/Ctrl+K Quick Search Focus
    const globalSearchBtn = document.getElementById('quick-search-btn');
    const archiveSearchInput = document.getElementById('news-search-input');
    if (globalSearchBtn && archiveSearchInput) {
      globalSearchBtn.addEventListener('click', function () {
        archiveSearchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(function () { archiveSearchInput.focus(); }, 350);
      });
    }
    document.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (archiveSearchInput) {
          archiveSearchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setTimeout(function () { archiveSearchInput.focus(); }, 250);
        }
      }
    });

    // 4. Publications Domain Filter + Search + First-Author Toggle + BibTeX Drawers
    const pubFilterBtns = document.querySelectorAll('[data-pub-filter]');
    const pubSearchInput = document.getElementById('pub-search-input');
    const pubLeadOnlyBtn = document.getElementById('pub-lead-toggle');
    const pubCards = document.querySelectorAll('.pub-card');
    const pubCountEl = document.getElementById('pub-count-label');

    let activePubDomain = 'all';
    let leadOnly = false;

    function filterPublications() {
      const q = pubSearchInput ? pubSearchInput.value.trim().toLowerCase() : '';
      let visible = 0;
      pubCards.forEach(function (card) {
        const domains = (card.getAttribute('data-domain') || '').split(/\s+/);
        const isLead = card.getAttribute('data-lead') === 'true';
        const text = card.textContent.toLowerCase();

        const domainOk = activePubDomain === 'all' || domains.indexOf(activePubDomain) !== -1;
        const leadOk = !leadOnly || isLead;
        const queryOk = !q || text.indexOf(q) !== -1;

        const show = domainOk && leadOk && queryOk;
        card.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      if (pubCountEl) {
        if (activePubDomain === 'all' && !leadOnly && !q) {
          pubCountEl.textContent = 'Published in top-tier venues (IEEE T-ASE, T-CST, T-IE, RA-L, Soft Robotics, MMT, ICRA, IROS)';
        } else {
          pubCountEl.textContent = 'Filtered: ' + visible + ' matching entries';
        }
      }
    }

    pubFilterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        pubFilterBtns.forEach(function (b) { b.classList.remove('active'); });
        this.classList.add('active');
        activePubDomain = this.getAttribute('data-pub-filter');
        filterPublications();
      });
    });

    if (pubLeadOnlyBtn) {
      pubLeadOnlyBtn.addEventListener('click', function () {
        leadOnly = !leadOnly;
        this.classList.toggle('active', leadOnly);
        filterPublications();
      });
    }

    if (pubSearchInput) {
      pubSearchInput.addEventListener('input', filterPublications);
    }

    document.querySelectorAll('[data-bib-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const targetId = this.getAttribute('data-bib-toggle');
        const drawer = document.getElementById(targetId);
        if (drawer) drawer.classList.toggle('open');
      });
    });

    filterPublications();

    // 5. Chronological News & Milestone Archive Filter (Category + Year + Live Search + Collapse Toggle)
    const newsCatBtns = document.querySelectorAll('[data-news-cat]');
    const newsYearBtns = document.querySelectorAll('[data-news-year]');
    const newsPosts = document.querySelectorAll('#archive-feed .news-post');
    const newsCountEl = document.getElementById('news-count-label');
    const newsToggleAllBtn = document.getElementById('news-toggle-all-btn');

    let activeNewsCat = 'all';
    let activeNewsYear = 'all';
    let showAllNews = false;
    const INITIAL_LIMIT = 14;

    function filterNewsArchive() {
      const q = archiveSearchInput ? archiveSearchInput.value.trim().toLowerCase() : '';
      const isFiltering = activeNewsCat !== 'all' || activeNewsYear !== 'all' || q.length > 0;
      let matched = 0;
      let shown = 0;

      newsPosts.forEach(function (post) {
        const cat = post.getAttribute('data-category') || '';
        const yr = post.getAttribute('data-year') || '';
        const txt = post.textContent.toLowerCase();

        const catOk = activeNewsCat === 'all' || cat === activeNewsCat;
        const yrOk = activeNewsYear === 'all' || yr === activeNewsYear;
        const qOk = !q || txt.indexOf(q) !== -1;

        if (catOk && yrOk && qOk) {
          matched++;
          if (isFiltering || showAllNews || matched <= INITIAL_LIMIT) {
            post.style.display = '';
            shown++;
          } else {
            post.style.display = 'none';
          }
        } else {
          post.style.display = 'none';
        }
      });

      if (newsCountEl) {
        newsCountEl.textContent = 'Showing ' + shown + ' of ' + matched + ' matching milestones (' + newsPosts.length + ' total in archive)';
      }

      if (newsToggleAllBtn) {
        if (isFiltering || matched <= INITIAL_LIMIT) {
          newsToggleAllBtn.style.display = 'none';
        } else {
          newsToggleAllBtn.style.display = 'inline-flex';
          newsToggleAllBtn.innerHTML = showAllNews
            ? '<i class="fas fa-compress-alt"></i> Show recent ' + INITIAL_LIMIT + ' milestones'
            : '<i class="fas fa-layer-group"></i> Expand all ' + matched + ' milestones (2004–2026)';
        }
      }
    }

    newsCatBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        newsCatBtns.forEach(function (b) { b.classList.remove('active'); });
        this.classList.add('active');
        activeNewsCat = this.getAttribute('data-news-cat');
        filterNewsArchive();
      });
    });

    newsYearBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        newsYearBtns.forEach(function (b) { b.classList.remove('active'); });
        this.classList.add('active');
        activeNewsYear = this.getAttribute('data-news-year');
        filterNewsArchive();
      });
    });

    if (archiveSearchInput) {
      archiveSearchInput.addEventListener('input', filterNewsArchive);
    }

    if (newsToggleAllBtn) {
      newsToggleAllBtn.addEventListener('click', function () {
        showAllNews = !showAllNews;
        filterNewsArchive();
      });
    }

    filterNewsArchive();

    // 6. Universal Image Lightbox (for any non-blog image clicked on the page)
    window.openUniversalImage = function (src, caption) {
      const existing = document.querySelector('.universal-lightbox');
      if (existing) existing.remove();

      const modal = document.createElement('div');
      modal.className = 'universal-lightbox';
      modal.innerHTML =
        '<button class="universal-lightbox-close" aria-label="Close">&times;</button>' +
        '<img src="' + src + '" alt="' + (caption || 'Image preview').replace(/"/g, '&quot;') + '">' +
        (caption ? '<div class="universal-lightbox-caption">' + caption + '</div>' : '');

      function close() { modal.remove(); }
      modal.querySelector('.universal-lightbox-close').addEventListener('click', close);
      modal.addEventListener('click', function (e) {
        if (e.target === modal) close();
      });
      document.addEventListener('keydown', function escHandler(e) {
        if (e.key === 'Escape') {
          close();
          document.removeEventListener('keydown', escHandler);
        }
      });

      document.body.appendChild(modal);
    };

    // Attach zoom behavior to images outside blog cards / linked anchors
    document.querySelectorAll(
      '.profile-avatar, .sys-media img, .pub-thumb img, .tl-photos img, .roadmap-img-wrap img, .talk-thumbs img, .news-post .post-image img'
    ).forEach(function (img) {
      if (img.closest('a') || img.closest('.blog-card-preview')) return;
      img.addEventListener('click', function (e) {
        e.stopPropagation();
        window.openUniversalImage(this.getAttribute('src'), this.getAttribute('alt') || '');
      });
    });

    // 7. Render Mermaid diagrams inside Narrative CV when opened
    const narrativeDetails = document.getElementById('narrative-cv-details');
    let narrativeMermaidRendered = false;
    if (narrativeDetails) {
      narrativeDetails.addEventListener('toggle', function () {
        if (narrativeDetails.open && !narrativeMermaidRendered && window.mermaid) {
          narrativeMermaidRendered = true;
          window.mermaid.run({ nodes: narrativeDetails.querySelectorAll('.mermaid') });
        }
      });
    }

    // 8. Footer Year
    const yrSpan = document.getElementById('footer-year');
    if (yrSpan) yrSpan.textContent = new Date().getFullYear();
  });
})();

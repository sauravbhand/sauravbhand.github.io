/* ============================================================================
   Saurav Bhand — Interactive Layer & Dynamic Project Portfolio
   ============================================================================ */

(() => {
  'use strict';

  const STORAGE_KEY = 'saurav_bhand_local_projects_v1';
  const EMAIL = 'sauravbhand@gmail.com';

  // Fallback mirrors data/projects.json in case the page is opened via file://
  const DEFAULT_PROJECTS = [
    {
      id: 'medvoice',
      title: 'MedVoice',
      category: 'AI',
      status: 'Featured Build',
      year: '2025',
      featured: true,
      summary:
        'An AI-based product focused on voice-first workflows in healthcare — born out of testing whether modern speech and language models could remove friction from real-world clinical and communication tasks.',
      tech: ['AI', 'Voice Workflows', 'JavaScript', 'Product Design'],
      image: 'assets/images/project-medvoice.jpg',
      imageAlt: 'MedVoice AI voice intelligence visual by Saurav Bhand',
      liveUrl: '',
      repoUrl: '',
      note: "Highlighted in Saurav Bhand's LinkedIn portfolio",
    },
    {
      id: 'onewedev-builds',
      title: 'OneWeDev Web Archive',
      category: 'Ventures',
      status: 'Shipped',
      year: '2024–2025',
      featured: false,
      summary:
        'A collection of web development solutions, digital storefronts, and client experiments launched under OneWeDev — exploring practical business models alongside engineering execution.',
      tech: ['Web Apps', 'JavaScript', 'SEO', 'Client Delivery'],
      image: '',
      monogram: 'OWD',
      liveUrl: 'https://www.linkedin.com/in/saurav-bhand',
      repoUrl: '',
      note: 'Founder · Shrirampur, Maharashtra',
    },
    {
      id: 'elevate-ugc-network',
      title: 'Elevate Media Portfolio',
      category: 'Ventures',
      status: 'Live',
      year: '2025–Present',
      featured: false,
      summary:
        'Content production, creator systems, and UGC campaigns built through Elevate — combining narrative clarity, distribution strategy, and measurable digital marketing execution.',
      tech: ['Content Systems', 'UGC', 'Digital Marketing', 'Growth'],
      image: 'assets/images/venture-elevate.jpg',
      imageAlt: 'Elevate Media dark editorial studio visual',
      liveUrl: 'https://www.instagram.com/elevate.ugcnetwork/',
      repoUrl: '',
      note: 'Managing Partner · Elevate',
    },
    {
      id: 'saurav-substack',
      title: 'Notes & Essays on Substack',
      category: 'Experiments',
      status: 'Ongoing',
      year: '2026',
      featured: false,
      summary:
        'Long-form thinking at the intersection of physics, artificial intelligence, entrepreneurship, and the lessons learned while testing ideas in the real world.',
      tech: ['Writing', 'Physics', 'AI', 'Startups'],
      image: 'assets/images/venture-physics.jpg',
      imageAlt: 'Refracted light through glass prism symbolizing science and writing',
      liveUrl: 'https://sauravbhand.substack.com/',
      repoUrl: '',
      note: 'Published on Substack',
    },
  ];

  let baseProjects = [...DEFAULT_PROJECTS];
  let activeCategory = 'All';

  /* ---------- Utilities ---------- */

  function escapeHtml(value) {
    return String(value ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function sanitizeUrl(url) {
    if (!url) return '';
    const trimmed = String(url).trim();
    if (!trimmed) return '';
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    if (/^mailto:/i.test(trimmed)) return trimmed;
    return `https://${trimmed}`;
  }

  function getLocalProjects() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveLocalProjects(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage quota errors
    }
  }

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('visible');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.remove('visible');
    }, 2800);
  }

  function slugify(str) {
    return String(str || 'project')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || `project-${Date.now()}`;
  }

  function makeMonogram(title) {
    const words = String(title || 'SB').trim().split(/\s+/).filter(Boolean);
    if (words.length === 1) return words[0].slice(0, 3).toUpperCase();
    return words.slice(0, 3).map((w) => w[0]).join('').toUpperCase();
  }

  /* ---------- Header & Mobile Drawer ---------- */

  const header = document.querySelector('.site-header');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileClose = document.getElementById('mobile-drawer-close');

  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 36);
  }

  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  function setDrawerOpen(open) {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle('open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileToggle?.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
  }

  mobileToggle?.addEventListener('click', () => setDrawerOpen(true));
  mobileClose?.addEventListener('click', () => setDrawerOpen(false));
  mobileDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  /* ---------- Scroll Reveal ---------- */

  let revealObserver = null;
  function observeReveals() {
    const items = document.querySelectorAll('.reveal:not(.is-visible)');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
    }
    items.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Projects Rendering ---------- */

  const featuredContainer = document.getElementById('projects-featured');
  const gridContainer = document.getElementById('projects-grid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const draftBanner = document.getElementById('draft-banner');
  const draftCountEl = document.getElementById('draft-count');

  function renderTechTags(tags) {
    if (!Array.isArray(tags) || !tags.length) return '';
    return `<div class="tag-grid">${tags
      .slice(0, 5)
      .map((tag) => `<span class="pill-tag">${escapeHtml(tag)}</span>`)
      .join('')}</div>`;
  }

  function renderActionLinks(project) {
    const live = sanitizeUrl(project.liveUrl);
    const repo = sanitizeUrl(project.repoUrl);
    const links = [];
    if (live) {
      links.push(
        `<a class="inline-link" href="${escapeHtml(live)}" target="_blank" rel="noopener noreferrer">Visit ↗</a>`
      );
    }
    if (repo) {
      links.push(
        `<a class="inline-link" href="${escapeHtml(repo)}" target="_blank" rel="noopener noreferrer">Code ↗</a>`
      );
    }
    return links.join('');
  }

  function renderFeaturedCard(project) {
    const mediaHtml = project.image
      ? `<img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt || project.title)}" loading="lazy">`
      : `<span class="mark-wordmark">${escapeHtml(project.monogram || makeMonogram(project.title))}</span>`;

    return `
      <article class="editorial-card split-card reveal is-visible" data-project-id="${escapeHtml(project.id)}">
        <div class="split-media wide ${project.image ? '' : 'split-media-mark'}">
          ${mediaHtml}
        </div>
        <div class="split-body">
          <div class="project-top-row">
            <span class="card-kicker">${escapeHtml(project.category)} · ${escapeHtml(project.year || '2026')}</span>
            <span class="status-badge"><span class="status-dot"></span>${escapeHtml(project.status || 'Featured')}</span>
          </div>
          <h3 class="card-title">${escapeHtml(project.title)}</h3>
          <p class="card-text">${escapeHtml(project.summary)}</p>
          ${renderTechTags(project.tech)}
          <div class="project-footer">
            <span class="project-note">${escapeHtml(project.note || 'Built by Saurav Bhand')}</span>
            <div class="project-actions-links">
              ${renderActionLinks(project)}
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderProjectCard(project, isLocal = false) {
    const mediaHtml = project.image
      ? `<img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt || project.title)}" loading="lazy">`
      : `<span class="project-monogram">${escapeHtml(project.monogram || makeMonogram(project.title))}</span>`;

    const removeBtn = isLocal
      ? `<button type="button" class="draft-remove-btn" data-remove-id="${escapeHtml(project.id)}" aria-label="Remove local project ${escapeHtml(project.title)}">Remove Draft</button>`
      : '';

    return `
      <article class="project-card reveal is-visible" data-project-id="${escapeHtml(project.id)}">
        <div class="project-card-media">
          ${mediaHtml}
        </div>
        <div class="project-card-body">
          <div class="project-top-row">
            <span class="card-kicker">${escapeHtml(project.category)} · ${escapeHtml(project.year || '2026')}</span>
            <span class="status-badge"><span class="status-dot"></span>${escapeHtml(project.status || 'Live')}</span>
          </div>
          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <p class="project-desc">${escapeHtml(project.summary)}</p>
          ${renderTechTags(project.tech)}
          <div class="project-footer">
            <span class="project-note">${isLocal ? 'Saved in this browser draft' : escapeHtml(project.note || 'By Saurav Bhand')}</span>
            <div class="project-actions-links">
              ${removeBtn}
              ${renderActionLinks(project)}
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderAddPlaceholderCard() {
    return `
      <button type="button" class="project-card-add" id="open-add-card-btn">
        <span class="add-icon-ring" aria-hidden="true">+</span>
        <span class="add-card-title">Enlist Your Next Web App</span>
        <span class="add-card-text">Add a new project right here to preview it live and export ready-to-paste JSON for <code>data/projects.json</code>.</span>
      </button>
    `;
  }

  function getAllProjects() {
    const locals = getLocalProjects().map((p) => ({ ...p, _isLocal: true }));
    return [...locals, ...baseProjects.map((p) => ({ ...p, _isLocal: false }))];
  }

  function renderProjects() {
    if (!gridContainer || !featuredContainer) return;
    const all = getAllProjects();
    const localsCount = all.filter((p) => p._isLocal).length;

    if (draftBanner && draftCountEl) {
      draftBanner.classList.toggle('visible', localsCount > 0);
      draftCountEl.textContent = `${localsCount} local draft${localsCount === 1 ? '' : 's'} active in this browser.`;
    }

    const filtered =
      activeCategory === 'All'
        ? all
        : all.filter((p) => String(p.category).toLowerCase() === activeCategory.toLowerCase());

    const featured =
      activeCategory === 'All' ? filtered.find((p) => p.featured && !p._isLocal) : null;

    if (featured) {
      featuredContainer.innerHTML = renderFeaturedCard(featured);
      featuredContainer.style.display = 'block';
    } else {
      featuredContainer.innerHTML = '';
      featuredContainer.style.display = 'none';
    }

    const rest = featured ? filtered.filter((p) => p.id !== featured.id) : filtered;
    gridContainer.innerHTML =
      rest.map((p) => renderProjectCard(p, p._isLocal)).join('') + renderAddPlaceholderCard();

    // Wire remove buttons for local drafts
    gridContainer.querySelectorAll('[data-remove-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-remove-id');
        const next = getLocalProjects().filter((p) => p.id !== id);
        saveLocalProjects(next);
        renderProjects();
        showToast('Draft removed from browser.');
      });
    });

    // Wire inline Add card
    document.getElementById('open-add-card-btn')?.addEventListener('click', openModal);
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      activeCategory = btn.getAttribute('data-filter') || 'All';
      renderProjects();
    });
  });

  async function loadProjectsData() {
    try {
      const response = await fetch('data/projects.json', { cache: 'no-store' });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        baseProjects = data;
      }
    } catch {
      // Keep DEFAULT_PROJECTS fallback cleanly (e.g., local file:// preview)
    }
    renderProjects();
  }

  /* ---------- Enlist Project Modal ---------- */

  const modal = document.getElementById('project-modal');
  const openModalBtn = document.getElementById('open-add-project');
  const closeModalBtn = document.getElementById('modal-close-btn');
  const cancelModalBtn = document.getElementById('modal-cancel-btn');
  const projectForm = document.getElementById('add-project-form');
  const jsonPreview = document.getElementById('json-preview');
  const copyJsonBtn = document.getElementById('copy-all-json');
  const downloadJsonBtn = document.getElementById('download-all-json');

  function openModal() {
    if (!modal) return;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    setTimeout(() => document.getElementById('proj-title')?.focus(), 80);
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  openModalBtn?.addEventListener('click', openModal);
  closeModalBtn?.addEventListener('click', closeModal);
  cancelModalBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeModal();
      setDrawerOpen(false);
    }
  });

  function exportableProjectsArray() {
    return getAllProjects().map(({ _isLocal, ...clean }) => clean);
  }

  copyJsonBtn?.addEventListener('click', async () => {
    const json = JSON.stringify(exportableProjectsArray(), null, 2);
    try {
      await navigator.clipboard.writeText(json);
      showToast('Copied updated projects.json to clipboard.');
    } catch {
      showToast('Select and copy JSON from the preview box.');
    }
  });

  downloadJsonBtn?.addEventListener('click', () => {
    const json = JSON.stringify(exportableProjectsArray(), null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'projects.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Downloaded projects.json.');
  });

  projectForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const title = document.getElementById('proj-title').value.trim();
    if (!title) return;

    const techRaw = document.getElementById('proj-tech').value.trim();
    const newProject = {
      id: `${slugify(title)}-${Date.now().toString(36).slice(-4)}`,
      title,
      category: document.getElementById('proj-category').value,
      status: document.getElementById('proj-status').value,
      year: document.getElementById('proj-year').value.trim() || String(new Date().getFullYear()),
      featured: false,
      summary: document.getElementById('proj-summary').value.trim(),
      tech: techRaw
        ? techRaw.split(',').map((t) => t.trim()).filter(Boolean)
        : ['Web App'],
      image: '',
      monogram: makeMonogram(title),
      liveUrl: sanitizeUrl(document.getElementById('proj-live').value),
      repoUrl: sanitizeUrl(document.getElementById('proj-repo').value),
      note: 'Added via project manager',
    };

    const locals = getLocalProjects();
    locals.unshift(newProject);
    saveLocalProjects(locals);

    if (jsonPreview) {
      jsonPreview.textContent = JSON.stringify(newProject, null, 2);
      jsonPreview.classList.add('visible');
    }

    activeCategory = 'All';
    filterButtons.forEach((b) => {
      const isAll = b.getAttribute('data-filter') === 'All';
      b.classList.toggle('active', isAll);
      b.setAttribute('aria-pressed', String(isAll));
    });

    renderProjects();
    projectForm.reset();
    showToast(`Added "${title}" to preview. Export JSON to publish globally.`);
  });

  /* ---------- Copy Email ---------- */

  const copyEmailBtn = document.getElementById('copy-email-btn');
  copyEmailBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      copyEmailBtn.textContent = 'Copied';
      showToast('Email copied: sauravbhand@gmail.com');
      setTimeout(() => {
        copyEmailBtn.textContent = 'Copy';
      }, 2200);
    } catch {
      showToast(EMAIL);
    }
  });

  /* ---------- Contact Form (mailto composer) ---------- */

  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('contact-form-status');

  contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('cf-name').value.trim();
    const fromEmail = document.getElementById('cf-email').value.trim();
    const topic = document.getElementById('cf-topic').value;
    const message = document.getElementById('cf-message').value.trim();

    const subject = encodeURIComponent(`[${topic}] Message from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${fromEmail}\nTopic: ${topic}\n\n${message}`
    );

    if (formStatus) {
      formStatus.textContent = 'Opening your email client to send directly to sauravbhand@gmail.com…';
    }
    showToast('Draft ready in your email app.');
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  });

  /* ---------- Boot ---------- */
  observeReveals();
  loadProjectsData();
})();

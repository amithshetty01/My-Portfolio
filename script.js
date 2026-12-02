/* =========================================================
   AMITH SHETTY — Editorial / Swiss Brutalist Portfolio Script
   Pure Vanilla JavaScript (HTML5 + CSS3 + ES6+)
   ========================================================= */

const PORTFOLIO_CONFIG = {
  email: 'amithshetty0805@gmail.com',

  // Place your PDF at 'assets/Amith_Shetty_Resume.pdf' and flip resumeAvailable to true
  resumePath: 'assets/Amith_Shetty_Resume.pdf',
  resumeAvailable: true,

  // Set your Formspree or backend endpoint when connecting the contact form
  contactServiceEndpoint: null,
};

const PORTFOLIO_DATA = {
  projects: [
    {
      num: '01',
      id: 'adaptiq',
      layout: 'lead',
      title: 'AdaptIQ',
      captionLeft: 'ACADEMIC INDEX',
      captionRight: 'STUDY PORTAL',
      description:
        'A study-material website designed to organize academic resources for BCA, BCom, and BBA students across different academic years and semesters.',
      // Add confirmed technologies only, e.g. ['HTML', 'CSS', 'JavaScript']
      technologies: [],
      // Editable URLs — action buttons remain hidden until actual links are provided
      liveUrl: null,
      repoUrl: 'https://github.com/amithshetty01/Adapt-IQ',
    },
    {
      num: '02',
      id: 'private-lybreri',
      layout: 'archive',
      title: 'Private Lybreri',
      captionLeft: 'CATALOG ARCHIVE',
      captionRight: 'BOOK COLLECTION',
      description:
        'A simple web-based private library for browsing and managing a personal collection of books.',
      technologies: [],
      liveUrl: null,
      repoUrl: 'https://github.com/amithshetty01/Private-Lybreri',
    },
    {
      num: '03',
      id: 'spendwise',
      layout: 'ledger',
      title: 'SpendWise',
      captionLeft: 'EXPENSE LEDGER',
      captionRight: 'MANAGEMENT',
      description:
        'A premium, offline first personal finance tracker - Track expenses, manage budgets, analyse spending, and generate monthly reports.',
      technologies: [],
      liveUrl: null,
      repoUrl: 'https://github.com/amithshetty01/SpendWise',
    },
    {
      num: '04',
      id: 'medha-dhwayam',
      layout: 'banner',
      title: 'Medha Dhwayam',
      captionLeft: 'EVENT STAGE',
      captionRight: 'COLLEGE EVENT',
      description:
        'A fast-paced, buzzer-snapping arena engineered for intense competitive quiz battle.',
      technologies: [],
      liveUrl: null,
      repoUrl: 'https://github.com/amithshetty01/Medha-Dhwayam',
    },
  ],

  experience: {
    role: 'Software Development Internship',
    organization: 'Riders Techno Solutions',
    duration: '2.5 Months',
    responsibilities: 'Software Development Intern',
  },
};

const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.addEventListener('DOMContentLoaded', () => {
  initCopyrightYear();
  initSpecimenAnnotations();
  renderWorkShowcase();
  renderExperienceRow();
  initWorkOverlay();
  initNavigation();
  initRevealAnimations();
  initResumeNotice();
  initContactForm();
  initBackToTop();
  initEditorialInteractions();
});

function initCopyrightYear() {
  const el = document.getElementById('copyright-year');
  if (el) el.textContent = String(new Date().getFullYear());
}

/* =========================================================
   02 // Typographic Specimen Interactive Notes
   ========================================================= */
function initSpecimenAnnotations() {
  const tokens = Array.from(document.querySelectorAll('.spec-token'));
  const noteEl = document.getElementById('specimen-note-text');
  if (!tokens.length || !noteEl) return;

  const activate = (btn) => {
    tokens.forEach((t) => t.classList.remove('is-active'));
    btn.classList.add('is-active');
    noteEl.textContent = btn.dataset.note || '';
  };

  tokens.forEach((btn) => {
    btn.addEventListener('mouseenter', () => activate(btn));
    btn.addEventListener('click', () => activate(btn));
  });
}

/* =========================================================
   03 // Selected Work — Non-Uniform Editorial Showcase
   ========================================================= */
function buildEditorialArt(project) {
  const frame = document.createElement('div');
  frame.className = 'work-art-frame';
  frame.setAttribute('role', 'button');
  frame.setAttribute('tabindex', '0');
  frame.setAttribute('aria-label', `Inspect ${project.title}`);

  frame.innerHTML = `<div class="art-caption"><span>${project.captionLeft}</span><span>${project.captionRight}</span></div>`;

  if (project.id === 'adaptiq') {
    const art = document.createElement('div');
    art.className = 'swiss-adaptiq';
    art.innerHTML = `
      <div class="folio-col is-accent">
        <strong>BCA</strong>
        <div class="folio-rule short"></div>
        <div class="folio-rule"></div>
        <div class="folio-rule"></div>
      </div>
      <div class="folio-col">
        <strong>BCOM</strong>
        <div class="folio-rule short"></div>
        <div class="folio-rule"></div>
        <div class="folio-rule"></div>
      </div>
      <div class="folio-col">
        <strong>BBA</strong>
        <div class="folio-rule short"></div>
        <div class="folio-rule"></div>
        <div class="folio-rule"></div>
      </div>
    `;
    frame.appendChild(art);
  } else if (project.id === 'private-lybreri') {
    const lib = document.createElement('div');
    lib.className = 'swiss-library';
    lib.innerHTML = `
      <svg class="swiss-library-svg" viewBox="0 0 420 148" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Upright books on left -->
        <g class="lib-book">
          <rect x="34" y="34" width="20" height="86" fill="#EAE7DF" stroke="#171717" stroke-width="1.25" />
          <line x1="34" y1="46" x2="54" y2="46" stroke="#171717" stroke-width="1.25" />
          <line x1="34" y1="108" x2="54" y2="108" stroke="#171717" stroke-width="1.25" />
          <circle cx="44" cy="58" r="2" fill="#171717" />
        </g>
        <g class="lib-book">
          <rect x="57" y="20" width="15" height="100" fill="#171717" />
          <rect x="59" y="30" width="11" height="3" fill="#EAE7DF" />
          <line x1="59" y1="108" x2="70" y2="108" stroke="#EAE7DF" stroke-width="1" />
        </g>
        <g class="lib-book is-accent">
          <rect x="75" y="26" width="24" height="94" fill="#D14D2D" />
          <circle cx="87" cy="44" r="3" fill="#EAE7DF" />
          <line x1="79" y1="106" x2="95" y2="106" stroke="#EAE7DF" stroke-width="1.25" />
        </g>
        <g class="lib-book">
          <rect x="102" y="44" width="16" height="76" fill="#EAE7DF" stroke="#171717" stroke-width="1.25" />
          <circle cx="110" cy="60" r="2.2" fill="#D14D2D" />
          <line x1="102" y1="108" x2="118" y2="108" stroke="#171717" stroke-width="1" />
        </g>
        <g class="lib-book">
          <rect x="121" y="16" width="23" height="104" fill="#EAE7DF" stroke="#171717" stroke-width="1.25" />
          <rect x="121" y="24" width="23" height="10" fill="#171717" />
          <line x1="121" y1="106" x2="144" y2="106" stroke="#171717" stroke-width="1.25" />
        </g>
        <g class="lib-book">
          <rect x="147" y="34" width="14" height="86" fill="#171717" />
          <rect x="147" y="46" width="14" height="4" fill="#D14D2D" />
          <circle cx="154" cy="108" r="1.8" fill="#EAE7DF" />
        </g>

        <!-- Tilted leaning book -->
        <g class="lib-book lib-leaning" transform="rotate(-14 182 120)">
          <rect x="182" y="36" width="17" height="84" fill="#EAE7DF" stroke="#171717" stroke-width="1.25" />
          <line x1="182" y1="48" x2="199" y2="48" stroke="#171717" stroke-width="1.25" />
          <line x1="182" y1="107" x2="199" y2="107" stroke="#171717" stroke-width="1.25" />
          <circle cx="190.5" cy="59" r="2" fill="#D14D2D" />
        </g>

        <!-- Horizontal stack of books on right -->
        <g class="lib-stack">
          <rect x="238" y="104" width="86" height="16" fill="#171717" />
          <rect x="247" y="104" width="4" height="16" fill="#EAE7DF" />
          <line x1="262" y1="112" x2="314" y2="112" stroke="#EAE7DF" stroke-opacity="0.45" stroke-width="1" />

          <rect x="244" y="87" width="76" height="17" fill="#EAE7DF" stroke="#171717" stroke-width="1.25" />
          <line x1="252" y1="95.5" x2="304" y2="95.5" stroke="#171717" stroke-width="1" />
          <rect x="311" y="92" width="12" height="5" fill="#D14D2D" />

          <rect x="249" y="71" width="66" height="16" fill="#D14D2D" />
          <rect x="257" y="71" width="4" height="16" fill="#EAE7DF" />
          <line x1="270" y1="79" x2="305" y2="79" stroke="#EAE7DF" stroke-opacity="0.7" stroke-width="1" />
        </g>

        <!-- Upright books + geometric bookend on far right -->
        <g class="lib-book">
          <rect x="336" y="28" width="20" height="92" fill="#EAE7DF" stroke="#171717" stroke-width="1.25" />
          <line x1="336" y1="42" x2="356" y2="42" stroke="#171717" stroke-width="1.25" />
          <line x1="336" y1="108" x2="356" y2="108" stroke="#171717" stroke-width="1.25" />
          <circle cx="346" cy="54" r="2" fill="#171717" />
        </g>
        <g class="lib-book">
          <rect x="359" y="38" width="25" height="82" fill="#171717" />
          <rect x="359" y="48" width="25" height="3" fill="#EAE7DF" />
          <circle cx="371.5" cy="64" r="2.5" fill="#D14D2D" />
          <line x1="363" y1="108" x2="380" y2="108" stroke="#EAE7DF" stroke-width="1" />
        </g>
        <path d="M 387 72 L 387 120" stroke="#171717" stroke-width="2.5" />

        <!-- Architectural shelf plank and brackets -->
        <rect x="14" y="120" width="392" height="8" fill="#EAE7DF" stroke="#171717" stroke-width="1.25" />
        <path d="M 38 128 L 38 144 L 54 128 Z" fill="#171717" />
        <path d="M 382 128 L 382 144 L 366 128 Z" fill="#171717" />
      </svg>
    `;
    frame.appendChild(lib);
  } else if (project.id === 'spendwise') {
    const ledger = document.createElement('div');
    ledger.className = 'swiss-spendwise';
    ledger.innerHTML = `
      <svg class="swiss-spendwise-svg" viewBox="0 0 420 148" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="8" y="4" width="404" height="140" fill="#EAE7DF" stroke="#171717" stroke-width="1.25" />

        <!-- Currency coin badge & legend -->
        <circle cx="28" cy="21" r="9" fill="#D14D2D" />
        <path d="M 24.5 17.2 H 31.5 M 24.5 19.8 H 31.5 M 27 17.2 C 29.8 17.2 29.8 21.6 26.8 21.6 H 25.2 L 30.2 25.4" stroke="#EAE7DF" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" />
        <text x="44" y="24" fill="#171717" font-family="'IBM Plex Mono', monospace" font-size="8.5" letter-spacing="0.8">MONTHLY SPEND</text>

        <line x1="296" y1="21" x2="314" y2="21" stroke="#D14D2D" stroke-width="1.5" stroke-dasharray="3 2.5" />
        <text x="320" y="24" fill="#D14D2D" font-family="'IBM Plex Mono', monospace" font-size="8" letter-spacing="0.7">BUDGET CAP</text>

        <!-- Horizontal reference gridlines & Y-axis ticks -->
        <text x="20" y="45" fill="#706E67" font-family="'IBM Plex Mono', monospace" font-size="7.5">10k</text>
        <line x1="46" y1="42" x2="394" y2="42" stroke="#171717" stroke-opacity="0.14" stroke-width="1" stroke-dasharray="2.5 2.5" />

        <text x="24" y="83" fill="#706E67" font-family="'IBM Plex Mono', monospace" font-size="7.5">5k</text>
        <line x1="46" y1="80" x2="394" y2="80" stroke="#171717" stroke-opacity="0.14" stroke-width="1" stroke-dasharray="2.5 2.5" />

        <text x="29" y="121" fill="#706E67" font-family="'IBM Plex Mono', monospace" font-size="7.5">0</text>

        <!-- Axes -->
        <line x1="46" y1="36" x2="46" y2="118" stroke="#171717" stroke-width="1.15" />
        <line x1="46" y1="118" x2="394" y2="118" stroke="#171717" stroke-width="1.25" />

        <!-- Monthly bars (Jan - Jun) -->
        <rect x="64" y="84" width="38" height="34" fill="#171717" />
        <rect x="120" y="60" width="38" height="58" fill="#171717" />
        <rect class="sw-bar-accent" x="176" y="40" width="38" height="78" fill="#D14D2D" />
        <rect x="232" y="72" width="38" height="46" fill="#171717" />
        <rect x="288" y="63" width="38" height="55" fill="#171717" />
        <rect x="344" y="88" width="38" height="30" fill="#171717" />

        <!-- Budget limit line across bars -->
        <line x1="46" y1="56" x2="394" y2="56" stroke="#D14D2D" stroke-width="1.35" stroke-dasharray="4 3" />

        <!-- X-axis month labels -->
        <text x="83" y="132" text-anchor="middle" fill="#706E67" font-family="'IBM Plex Mono', monospace" font-size="8">JAN</text>
        <text x="139" y="132" text-anchor="middle" fill="#706E67" font-family="'IBM Plex Mono', monospace" font-size="8">FEB</text>
        <text x="195" y="132" text-anchor="middle" fill="#D14D2D" font-family="'IBM Plex Mono', monospace" font-size="8" font-weight="600">MAR</text>
        <text x="251" y="132" text-anchor="middle" fill="#706E67" font-family="'IBM Plex Mono', monospace" font-size="8">APR</text>
        <text x="307" y="132" text-anchor="middle" fill="#706E67" font-family="'IBM Plex Mono', monospace" font-size="8">MAY</text>
        <text x="363" y="132" text-anchor="middle" fill="#706E67" font-family="'IBM Plex Mono', monospace" font-size="8">JUN</text>
      </svg>
    `;
    frame.appendChild(ledger);
  } else {
    const quiz = document.createElement('div');
    quiz.className = 'swiss-quiz';
    quiz.innerHTML = `
      <div class="quiz-tile">A / Q01</div>
      <div class="quiz-tile is-red">B / LIVE</div>
      <div class="quiz-tile">C / Q03</div>
      <div class="quiz-tile">D / Q04</div>
    `;
    frame.appendChild(quiz);
  }

  frame.addEventListener('click', () => openWorkOverlay(project));
  frame.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openWorkOverlay(project);
    }
  });

  return frame;
}

function renderWorkShowcase() {
  const container = document.getElementById('work-showcase');
  if (!container) return;
  container.innerHTML = '';

  PORTFOLIO_DATA.projects.forEach((project) => {
    const piece = document.createElement('article');
    piece.className = 'work-piece reveal';

    const art = buildEditorialArt(project);

    const copy = document.createElement('div');
    copy.className = 'work-copy';

    const num = document.createElement('span');
    num.className = 'work-num';
    num.textContent = `PROJECT ${project.num}`;

    const title = document.createElement('h3');
    title.className = 'work-title';
    title.textContent = project.title;

    const desc = document.createElement('p');
    desc.className = 'work-desc';
    desc.textContent = project.description;

    copy.appendChild(num);
    copy.appendChild(title);
    copy.appendChild(desc);

    if (Array.isArray(project.technologies) && project.technologies.length > 0) {
      const ul = document.createElement('ul');
      ul.className = 'work-techs';
      project.technologies.forEach((tech) => {
        const li = document.createElement('li');
        li.textContent = tech;
        ul.appendChild(li);
      });
      copy.appendChild(ul);
    }

    const actions = document.createElement('div');
    actions.className = 'work-actions';

    if (project.repoUrl) {
      const inspectLink = document.createElement('a');
      inspectLink.href = project.repoUrl;
      inspectLink.target = '_blank';
      inspectLink.rel = 'noopener noreferrer';
      inspectLink.className = 'editorial-btn editorial-btn-outline btn-sm js-inspect-work';
      inspectLink.textContent = 'Inspect Project';
      actions.appendChild(inspectLink);
    } else {
      const inspectBtn = document.createElement('button');
      inspectBtn.type = 'button';
      inspectBtn.className = 'editorial-btn editorial-btn-outline btn-sm js-inspect-work';
      inspectBtn.textContent = 'Inspect Project';
      inspectBtn.addEventListener('click', () => openWorkOverlay(project));
      actions.appendChild(inspectBtn);
    }

    if (project.liveUrl) {
      const liveLink = document.createElement('a');
      liveLink.href = project.liveUrl;
      liveLink.target = '_blank';
      liveLink.rel = 'noopener noreferrer';
      liveLink.className = 'editorial-btn editorial-btn-solid btn-sm';
      liveLink.textContent = 'View Project \u2197';
      actions.appendChild(liveLink);
    }

    copy.appendChild(actions);
    piece.appendChild(art);
    piece.appendChild(copy);

    container.appendChild(piece);
  });
}

/* =========================================================
   Project Detail Editorial Overlay
   ========================================================= */
let openWorkOverlay = () => {};

function initWorkOverlay() {
  const overlay = document.getElementById('work-overlay');
  const scrim = document.getElementById('overlay-scrim');
  const closeBtn = document.getElementById('overlay-close');
  const numEl = document.getElementById('overlay-num');
  const titleEl = document.getElementById('overlay-title');
  const descEl = document.getElementById('overlay-desc');
  const artMount = document.getElementById('overlay-art-mount');
  const metaMount = document.getElementById('overlay-meta-mount');
  const actionsMount = document.getElementById('overlay-actions-mount');
  if (!overlay) return;

  const close = () => {
    overlay.hidden = true;
  };

  openWorkOverlay = (project) => {
    numEl.textContent = `PROJECT ${project.num} — EDITORIAL VIEW`;
    titleEl.textContent = project.title;
    descEl.textContent = project.description;

    artMount.innerHTML = '';
    const artClone = buildEditorialArt(project);
    artClone.removeAttribute('role');
    artClone.removeAttribute('tabindex');
    artClone.style.cursor = 'default';
    artMount.appendChild(artClone);

    metaMount.innerHTML = '';
    if (project.technologies.length > 0) {
      const ul = document.createElement('ul');
      ul.className = 'work-techs';
      project.technologies.forEach((t) => {
        const li = document.createElement('li');
        li.textContent = t;
        ul.appendChild(li);
      });
      metaMount.appendChild(ul);
    }

    actionsMount.innerHTML = '';
    if (project.liveUrl || project.repoUrl) {
      const row = document.createElement('div');
      row.className = 'work-actions';
      if (project.liveUrl) {
        row.innerHTML += `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="editorial-btn editorial-btn-solid btn-sm">View Project &nearr;</a>`;
      }
      if (project.repoUrl) {
        row.innerHTML += `<a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="editorial-link-action">GitHub Source</a>`;
      }
      actionsMount.appendChild(row);
    } else {
      const note = document.createElement('p');
      note.style.fontFamily = 'var(--font-mono)';
      note.style.fontSize = '0.78rem';
      note.style.color = 'var(--muted)';
      note.textContent =
        'Links and confirmed technologies can be added directly inside PORTFOLIO_DATA.projects in script.js.';
      actionsMount.appendChild(note);
    }

    overlay.hidden = false;
    closeBtn.focus();
  };

  closeBtn?.addEventListener('click', close);
  scrim?.addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !overlay.hidden) close();
  });
}

/* =========================================================
   04 // Experience Row Rendering
   ========================================================= */
function renderExperienceRow() {
  const slot = document.getElementById('experience-slot');
  if (!slot) return;

  const exp = PORTFOLIO_DATA.experience;
  slot.innerHTML = `
    <article class="ledger-row">
      <div class="ledger-type">EXPERIENCE</div>
      <div class="ledger-content">
        <h3>${exp.role}</h3>
        <div class="exp-meta-list">
          <div class="exp-meta-row">
            <span class="exp-meta-key">ORGANIZATION</span>
            <span class="${exp.organization ? 'exp-value' : 'exp-placeholder'}">${exp.organization || '[Add organization name]'}</span>
          </div>
          <div class="exp-meta-row">
            <span class="exp-meta-key">DURATION</span>
            <span class="${exp.duration ? 'exp-value' : 'exp-placeholder'}">${exp.duration || '[Add duration]'}</span>
          </div>
          <div class="exp-meta-row">
            <span class="exp-meta-key">ROLE</span>
            <span class="${exp.responsibilities ? 'exp-value' : 'exp-placeholder'}">${exp.responsibilities || '[Add role]'}</span>
          </div>
        </div>
      </div>
      <div class="ledger-tag">INTERNSHIP</div>
    </article>
  `;
}

/* =========================================================
   Navigation & Active Scroll Tracking
   ========================================================= */
function initNavigation() {
  const btn = document.getElementById('menu-btn');
  const nav = document.getElementById('site-nav');
  const links = Array.from(document.querySelectorAll('.nav-link[data-section]'));

  if (btn && nav) {
    const closeMenu = () => {
      nav.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
    };

    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });

    links.forEach((l) => l.addEventListener('click', closeMenu));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        closeMenu();
        btn.focus();
      }
    });

    document.addEventListener('click', (e) => {
      if (nav.classList.contains('is-open') && !nav.contains(e.target) && !btn.contains(e.target)) {
        closeMenu();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 720) closeMenu();
    });
  }

  const sectionIds = [
    'home',
    'about',
    'foundations',
    'work',
    'experience',
    'education',
    'certifications',
    'contact',
  ];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  const setActive = (id) => {
    let mapped = id;
    if (id === 'foundations') mapped = 'about';
    if (id === 'certifications') mapped = 'education';
    links.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === mapped);
    });
  };

  if ('IntersectionObserver' in window && sections.length) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0 },
    );
    sections.forEach((s) => obs.observe(s));
  }

  window.addEventListener(
    'scroll',
    () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 28) {
        setActive('contact');
      } else if (window.scrollY < 45) {
        setActive('home');
      }
    },
    { passive: true },
  );
}

/* =========================================================
   Scroll Reveal Observer
   ========================================================= */
function initRevealAnimations() {
  const nodes = Array.from(document.querySelectorAll('.reveal'));
  if (!nodes.length) return;

  if (prefersReduced() || !('IntersectionObserver' in window)) {
    nodes.forEach((n) => n.classList.add('is-visible'));
    return;
  }

  const obs = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -24px 0px' },
  );

  nodes.forEach((n) => obs.observe(n));
}

/* =========================================================
   Resume Notice Handling
   ========================================================= */
let toastTimeout = null;

function showNotice(html) {
  const region = document.getElementById('notice-region');
  if (!region) return;
  region.innerHTML = '';

  const toast = document.createElement('div');
  toast.className = 'notice-toast';
  toast.innerHTML = `<div>${html}</div>`;

  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'notice-close';
  close.setAttribute('aria-label', 'Dismiss notification');
  close.innerHTML = '&times;';
  close.addEventListener('click', () => {
    region.innerHTML = '';
  });

  toast.appendChild(close);
  region.appendChild(toast);

  if (toastTimeout) window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => {
    region.innerHTML = '';
  }, 6500);
}

function buildGmailComposeUrl(subject = '', body = '') {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: PORTFOLIO_CONFIG.email,
  });
  if (subject) params.set('su', subject);
  if (body) params.set('body', body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

function initResumeNotice() {
  document.querySelectorAll('.js-resume-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (PORTFOLIO_CONFIG.resumeAvailable && PORTFOLIO_CONFIG.resumePath) {
        const a = document.createElement('a');
        a.href = PORTFOLIO_CONFIG.resumePath;
        a.download = 'Amith_Shetty_Resume.pdf';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        return;
      }

      const gmailHref = buildGmailComposeUrl('Resume Request — Amith Shetty Portfolio');
      showNotice(
        `Resume PDF is not attached yet (configured path: <code>${PORTFOLIO_CONFIG.resumePath}</code>). <a href="${gmailHref}" target="_blank" rel="noopener noreferrer">Request via Gmail &nearr;</a>`,
      );
    });
  });
}

/* =========================================================
   Contact Form Validation & Honest Fallback
   ========================================================= */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const subjectInput = document.getElementById('contact-subject');
  const messageInput = document.getElementById('contact-message');
  const feedback = document.getElementById('form-feedback');

  const errors = {
    name: document.getElementById('err-name'),
    email: document.getElementById('err-email'),
    subject: document.getElementById('err-subject'),
    message: document.getElementById('err-message'),
  };

  const setErr = (input, errEl, msg) => {
    if (!input || !errEl) return;
    errEl.textContent = msg;
    input.classList.toggle('is-invalid', Boolean(msg));
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  };

  [
    [nameInput, 'name'],
    [emailInput, 'email'],
    [subjectInput, 'subject'],
    [messageInput, 'message'],
  ].forEach(([input, key]) => {
    input?.addEventListener('input', () => setErr(input, errors[key], ''));
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    feedback.className = 'form-status';
    feedback.textContent = '';

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const subject = subjectInput.value.trim();
    const message = messageInput.value.trim();

    let firstInvalid = null;

    if (name.length < 2) {
      setErr(nameInput, errors.name, 'Please enter your name (at least 2 characters).');
      firstInvalid = firstInvalid || nameInput;
    } else {
      setErr(nameInput, errors.name, '');
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setErr(emailInput, errors.email, 'Please enter a valid email address.');
      firstInvalid = firstInvalid || emailInput;
    } else {
      setErr(emailInput, errors.email, '');
    }

    if (subject.length < 2) {
      setErr(subjectInput, errors.subject, 'Please provide a subject.');
      firstInvalid = firstInvalid || subjectInput;
    } else {
      setErr(subjectInput, errors.subject, '');
    }

    if (message.length < 10) {
      setErr(messageInput, errors.message, 'Please enter a message (at least 10 characters).');
      firstInvalid = firstInvalid || messageInput;
    } else {
      setErr(messageInput, errors.message, '');
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    if (!PORTFOLIO_CONFIG.contactServiceEndpoint) {
      const composedBody = `From: ${name} (${email})\n\n${message}`;
      const gmailHref = buildGmailComposeUrl(subject, composedBody);
      const mailtoHref = `mailto:${PORTFOLIO_CONFIG.email}?subject=${encodeURIComponent(
        subject,
      )}&body=${encodeURIComponent(composedBody)}`;

      window.open(gmailHref, '_blank', 'noopener,noreferrer');

      feedback.className = 'form-status is-info';
      feedback.innerHTML = `Gmail compose opened with your message pre-filled for <strong>${PORTFOLIO_CONFIG.email}</strong> — click Send in Gmail to deliver it. If the tab did not open, <a href="${gmailHref}" target="_blank" rel="noopener noreferrer">open Gmail compose &nearr;</a> or use your <a href="${mailtoHref}">default mail app</a>.`;
      return;
    }

    const submitBtn = document.getElementById('contact-submit');
    if (submitBtn) submitBtn.disabled = true;

    try {
      const res = await fetch(PORTFOLIO_CONFIG.contactServiceEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      feedback.className = 'form-status is-ok';
      feedback.textContent = 'Message sent successfully.';
    } catch (_err) {
      feedback.className = 'form-status is-info';
      feedback.innerHTML = `Could not reach the form service right now. Email <a href="mailto:${PORTFOLIO_CONFIG.email}">${PORTFOLIO_CONFIG.email}</a> directly.`;
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

/* =========================================================
   Back to Top & Subtle Desktop Cursor / Parallax
   ========================================================= */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  btn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initEditorialInteractions() {
  const isFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!isFine || prefersReduced()) return;

  const cursor = document.getElementById('editorial-cursor');
  const comp = document.getElementById('swiss-composition');

  window.addEventListener(
    'mousemove',
    (e) => {
      document.body.classList.add('has-editorial-cursor');
      if (cursor) {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
      }
      if (comp && window.innerWidth > 980) {
        const dx = (e.clientX / window.innerWidth - 0.5) * 8;
        const dy = (e.clientY / window.innerHeight - 0.5) * 8;
        comp.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      }
    },
    { passive: true },
  );

  document.addEventListener('mouseleave', () => {
    document.body.classList.remove('has-editorial-cursor');
    if (comp) comp.style.transform = '';
  });

  const interactiveSel = 'a, button, input, textarea, .work-art-frame, .spec-token';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactiveSel)) document.body.classList.add('cursor-active');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactiveSel)) document.body.classList.remove('cursor-active');
  });
}

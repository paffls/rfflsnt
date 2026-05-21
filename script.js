/* ---------- Shared menu overlay ---------- */
const MENU_HTML = `
  <header class="site-header" style="position:absolute; background:transparent; backdrop-filter:none;">
    <a href="index.html" class="logo">RFFLSNT</a>
    <button class="nav-toggle" aria-label="Close menu" id="nav-close">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
        <line x1="6" y1="6" x2="18" y2="18"/>
        <line x1="18" y1="6" x2="6" y2="18"/>
      </svg>
    </button>
  </header>
  <nav>
    <a href="index.html" data-page="index">Home</a>
    <a href="profile.html" data-page="profile">
      <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg>
      My Profile
    </a>
    <a href="progress.html" data-page="progress">
      <svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="14" rx="2"/><circle cx="12" cy="13" r="4"/><path d="M8 6l1.5-2h5L16 6"/></svg>
      My Progress
    </a>
    <a href="foryou.html" data-page="foryou">
      <svg viewBox="0 0 24 24"><path d="M20.8 4.6c-2-2-5.2-2-7.2 0L12 6.2l-1.6-1.6c-2-2-5.2-2-7.2 0s-2 5.2 0 7.2L12 20.6l8.8-8.8c2-2 2-5.2 0-7.2z"/></svg>
      For You
    </a>
    <a href="book.html" data-page="book">
      <svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"/></svg>
      Book a Call
    </a>
    <a href="cookbook.html" data-page="cookbook">
      <svg viewBox="0 0 24 24"><path d="M4 5a2 2 0 012-2h12v18H6a2 2 0 01-2-2zM8 7h8M8 11h8"/></svg>
      CookBook
    </a>
    <a href="index.html#story" data-page="story">
      <svg viewBox="0 0 24 24"><path d="M20.8 4.6c-2-2-5.2-2-7.2 0L12 6.2l-1.6-1.6c-2-2-5.2-2-7.2 0s-2 5.2 0 7.2L12 20.6l8.8-8.8c2-2 2-5.2 0-7.2z"/></svg>
      My Story
    </a>
    <a href="contact.html" data-page="contact">
      <svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"/></svg>
      Contact
    </a>
  </nav>
`;

function setupMenu() {
  const overlay = document.getElementById('menu-overlay');
  if (!overlay) return;

  if (!overlay.innerHTML.trim()) {
    overlay.innerHTML = MENU_HTML;
  }

  const currentPage = (location.pathname.split('/').pop() || 'index.html').replace('.html', '') || 'index';
  overlay.querySelectorAll('nav a').forEach(a => {
    if (a.dataset.page === currentPage) a.classList.add('active');
  });

  const openBtn = document.getElementById('nav-open');
  const closeBtn = overlay.querySelector('#nav-close');

  openBtn?.addEventListener('click', () => {
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
  closeBtn?.addEventListener('click', () => {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

/* ---------- Home framework toggle + glass cursor ---------- */
function setupFrameworkToggle() {
  const buttons = document.querySelectorAll('.framework-btn');
  const title = document.getElementById('hero-title');
  const sub = document.getElementById('hero-sub');
  if (!buttons.length || !title) return;

  const data = {
    aesthetics: {
      title: 'Aesthetics<br/>Framework',
      sub: 'SCULPTING SYMMETRY, PROPORTION, AND PRECISION'
    },
    precision: {
      title: 'Precision<br/>Framework',
      sub: 'COMPETITION-GRADE TUNING FOR EVERY ANGLE'
    }
  };

  const restart = (el, cls) => {
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  };

  let currentFw = 'aesthetics';
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const fw = btn.dataset.fw;
      if (fw === currentFw) return;
      currentFw = fw;
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      title.innerHTML = data[fw].title;
      sub.textContent = data[fw].sub;
      restart(title, 'hero-text-swap');
      restart(sub, 'hero-sub-swap');
    });
  });
}

/* ---------- Parallax ---------- */
function setupParallax() {
  const layers = document.querySelectorAll('[data-parallax]');
  if (!layers.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let ticking = false;
  const update = () => {
    const vh = window.innerHeight;
    layers.forEach(layer => {
      const speed = parseFloat(layer.dataset.parallax) || 0.15;
      const frame = layer.parentElement;
      const rect = frame.getBoundingClientRect();
      if (rect.bottom < -200 || rect.top > vh + 200) return;
      const offset = (rect.top + rect.height / 2 - vh / 2) * speed;
      layer.style.transform = `translate3d(0, ${-offset}px, 0)`;
    });
    ticking = false;
  };

  const onScroll = () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
}

/* ---------- Scroll-triggered reveal ---------- */
function setupScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;
  if (!('IntersectionObserver' in window)) {
    items.forEach(i => i.classList.add('revealed'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -80px 0px' });
  items.forEach(item => observer.observe(item));
}

function setupGlassCursor() {
  const targets = document.querySelectorAll('.hero .btn');
  if (!targets.length) return;
  targets.forEach(btn => {
    btn.addEventListener('pointermove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      btn.style.setProperty('--mx', `${x}%`);
      btn.style.setProperty('--my', `${y}%`);
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.removeProperty('--mx');
      btn.style.removeProperty('--my');
    });
  });
}

/* ---------- Profile validators ---------- */
const V = {
  name(val) {
    const v = val.trim();
    if (!v) return null;
    if (v.length < 2) return 'Name is too short';
    if (v.length > 50) return 'Name is too long (max 50)';
    if (!/[a-zA-ZÀ-ÿ]/.test(v)) return 'Name must contain letters';
    if (!/^[a-zA-ZÀ-ÿ\s\-'.]+$/.test(v)) return 'Letters, spaces, hyphens, apostrophes only';
    if (/(.)\1{3,}/.test(v)) return 'Too many repeated characters';
    return null;
  },
  email(val) {
    const v = val.trim();
    if (!v) return null;
    if (v.length > 100) return 'Email is too long';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Enter a valid email';
    return null;
  },
  bio(val) {
    const v = val.trim();
    if (!v) return null;
    if (v.length < 4) return 'A bit more, please';
    if (v.length > 500) return `Keep it under 500 characters (${v.length} now)`;
    if (/(.)\1{5,}/.test(v)) return 'Too many repeated characters';
    if (/(https?:\/\/|www\.)/i.test(v)) return 'No links, please';
    const letters = v.replace(/[^a-zA-Z]/g, '');
    if (letters.length > 20 && letters === letters.toUpperCase()) return 'Easy on the caps lock';
    if (!/[aeiouAEIOU]/.test(letters) && letters.length > 6) return 'Looks like gibberish';
    return null;
  },
  weight(val) {
    const v = val.trim();
    if (!v) return null;
    if (v.length > 20) return 'Too long';
    const num = parseFloat(v);
    if (isNaN(num)) return 'Enter a number, e.g. 175 lbs';
    const isKg = /kg/i.test(v);
    if (isKg) {
      if (num < 40 || num > 225) return 'Out of realistic range (40–225 kg)';
    } else {
      if (num < 90 || num > 500) return 'Out of realistic range (90–500 lbs)';
    }
    return null;
  },
  bodyFat(val) {
    const v = val.trim();
    if (!v) return null;
    if (v.length > 10) return 'Too long';
    const num = parseFloat(v);
    if (isNaN(num)) return 'Enter a percentage, e.g. 10%';
    if (num < 3 || num > 50) return 'Out of realistic range (3–50%)';
    return null;
  },
  shortText(val, label) {
    const v = val.trim();
    if (!v) return null;
    if (v.length < 2) return `${label} is too short`;
    if (v.length > 200) return `${label} is too long (max 200)`;
    if (/(.)\1{4,}/.test(v)) return 'Too many repeated characters';
    if (/(https?:\/\/|www\.)/i.test(v)) return 'No links, please';
    const letters = v.replace(/[^a-zA-Z]/g, '');
    if (letters.length > 4 && !/[aeiouAEIOU]/.test(letters)) return 'Looks like gibberish';
    if (letters.length > 15 && letters === letters.toUpperCase()) return 'Easy on the caps lock';
    return null;
  }
};

const PROFILE_VALIDATORS = {
  name:           V.name,
  email:          V.email,
  bio:            V.bio,
  goal:           (v) => V.shortText(v, 'Goal'),
  experience:     (v) => V.shortText(v, 'Experience'),
  targetWeight:   V.weight,
  targetBodyFat:  V.bodyFat,
  physiqueStyle:  (v) => V.shortText(v, 'Style'),
  weakPoints:     (v) => V.shortText(v, 'Weak points'),
  timeline:       (v) => {
    const t = String(v).trim();
    if (!t) return null;
    const n = parseInt(t, 10);
    if (isNaN(n) || n < 1 || n > 260) return 'Timeline out of range';
    return null;
  }
};

function getErrorEl(input) {
  const field = input.closest('.field');
  let err = field.querySelector('.field-error');
  if (!err) {
    err = document.createElement('p');
    err.className = 'field-error';
    field.appendChild(err);
  }
  return err;
}
function showError(input, msg) {
  input.closest('.field').classList.add('error');
  getErrorEl(input).textContent = msg;
}
function clearError(input) {
  const field = input.closest('.field');
  field.classList.remove('error');
  const err = field.querySelector('.field-error');
  if (err) err.textContent = '';
}
function validateInput(input) {
  const validator = PROFILE_VALIDATORS[input.name];
  if (!validator) return true;
  const msg = validator(input.value);
  if (msg) { showError(input, msg); return false; }
  clearError(input);
  return true;
}

/* ---------- Avatar upload ---------- */
function resizeImage(file, maxSize = 256, quality = 0.88) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = e => {
      const im = new Image();
      im.onload = () => {
        const scale = Math.min(maxSize / im.width, maxSize / im.height, 1);
        const w = Math.round(im.width * scale);
        const h = Math.round(im.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        canvas.getContext('2d').drawImage(im, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      im.onerror = () => reject(new Error('Could not decode image'));
      im.src = e.target.result;
    };
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.readAsDataURL(file);
  });
}

function setupAvatarUpload() {
  const input = document.getElementById('avatar-input');
  const photoDiv = document.getElementById('avatar-photo');
  const label = input?.closest('.avatar-upload');
  const removeBtn = document.getElementById('avatar-remove');
  if (!input || !photoDiv || !label || !removeBtn) return;

  const KEY = 'rfflsnt-profile-pfp';
  const status = () => document.getElementById('save-status');

  const setStatus = (msg, isError = false) => {
    const s = status();
    if (!s) return;
    s.classList.toggle('save-status-error', isError);
    s.textContent = msg;
    if (msg) setTimeout(() => { if (s.textContent === msg) s.textContent = ''; }, 2200);
  };

  const showImage = (dataUrl) => {
    photoDiv.style.backgroundImage = `url("${dataUrl}")`;
    label.classList.add('has-photo');
    removeBtn.hidden = false;
  };
  const showDefault = () => {
    photoDiv.style.backgroundImage = '';
    label.classList.remove('has-photo');
    removeBtn.hidden = true;
  };

  const saved = localStorage.getItem(KEY);
  if (saved) showImage(saved);

  input.addEventListener('change', async () => {
    const file = input.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setStatus('That file is not an image.', true);
      input.value = '';
      return;
    }
    if (file.size > 8_000_000) {
      setStatus('Image too large (max 8 MB).', true);
      input.value = '';
      return;
    }

    try {
      const compressed = await resizeImage(file, 256, 0.88);
      try {
        localStorage.setItem(KEY, compressed);
      } catch (quotaErr) {
        setStatus('Storage full. Try a smaller image.', true);
        return;
      }
      showImage(compressed);
      setStatus('Photo updated.');
    } catch (err) {
      setStatus('Could not process that image.', true);
    }
    input.value = '';
  });

  removeBtn.addEventListener('click', () => {
    localStorage.removeItem(KEY);
    showDefault();
    setStatus('Photo removed.');
  });
}

/* ---------- Timeline control (weeks → years/months/weeks) ---------- */
function formatWeeks(weeks) {
  const total = Math.max(0, Math.floor(weeks));
  if (total === 0) return '0 weeks';
  const years = Math.floor(total / 48);
  const afterYears = total - years * 48;
  const months = Math.floor(afterYears / 4);
  const wks = afterYears - months * 4;
  const parts = [];
  if (years) parts.push(`${years} year${years > 1 ? 's' : ''}`);
  if (months) parts.push(`${months} month${months > 1 ? 's' : ''}`);
  if (wks) parts.push(`${wks} week${wks > 1 ? 's' : ''}`);
  return parts.join(' ');
}

function setupTimeline(form) {
  const display = form.querySelector('#timeline-display');
  const sub = form.querySelector('#timeline-sub');
  const slider = form.querySelector('#timeline-slider');
  const hidden = form.querySelector('#timeline-value');
  if (!display || !slider || !hidden) return null;

  const min = parseInt(slider.min, 10);
  const max = parseInt(slider.max, 10);
  const stepBtns = form.querySelectorAll('.timeline-step');

  const update = (val) => {
    val = Math.max(min, Math.min(max, val | 0));
    slider.value = val;
    hidden.value = val;
    display.textContent = formatWeeks(val);
    sub.textContent = `${val} ${val === 1 ? 'week' : 'weeks'} total`;
    stepBtns.forEach(btn => {
      const d = parseInt(btn.dataset.delta, 10);
      btn.disabled = (d < 0 && val <= min) || (d > 0 && val >= max);
    });
  };

  slider.addEventListener('input', () => update(parseInt(slider.value, 10)));
  stepBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      update(parseInt(hidden.value, 10) + parseInt(btn.dataset.delta, 10));
    });
  });

  return update;
}

/* ---------- Profile save ---------- */
function setupProfile() {
  const form = document.getElementById('profile-form');
  if (!form) return;

  const fields = Object.keys(PROFILE_VALIDATORS);
  const saved = JSON.parse(localStorage.getItem('rfflsnt-profile') || '{}');

  fields.forEach(f => {
    const el = form.querySelector(`[name="${f}"]`);
    if (el && saved[f]) el.value = saved[f];
  });

  const updateTimeline = setupTimeline(form);
  if (updateTimeline) {
    const startVal = parseInt(saved.timeline, 10);
    updateTimeline(isNaN(startVal) ? 12 : startVal);
  }

  const refreshDisplay = () => {
    const name = form.querySelector('[name="name"]').value.trim();
    const email = form.querySelector('[name="email"]').value.trim();
    document.getElementById('display-name').textContent = name || 'Your Name';
    document.getElementById('display-email').textContent = email || 'your@email.com';
  };
  refreshDisplay();

  fields.forEach(name => {
    const input = form.querySelector(`[name="${name}"]`);
    if (!input) return;
    input.addEventListener('blur', () => validateInput(input));
    input.addEventListener('input', () => {
      if (name === 'name' || name === 'email') refreshDisplay();
      if (input.closest('.field').classList.contains('error')) validateInput(input);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const status = document.getElementById('save-status');
    status.classList.remove('save-status-error');

    let firstInvalid = null;
    fields.forEach(name => {
      const input = form.querySelector(`[name="${name}"]`);
      if (input && !validateInput(input) && !firstInvalid) firstInvalid = input;
    });

    if (firstInvalid) {
      status.classList.add('save-status-error');
      status.textContent = 'Please fix the highlighted fields.';
      firstInvalid.focus();
      firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const data = {};
    fields.forEach(f => {
      const el = form.querySelector(`[name="${f}"]`);
      if (el) data[f] = el.value.trim();
    });
    localStorage.setItem('rfflsnt-profile', JSON.stringify(data));
    status.textContent = 'Profile saved.';
    setTimeout(() => { status.textContent = ''; }, 2500);
  });
}

/* ---------- Book a Call form ---------- */
function setupBookForm() {
  const form = document.getElementById('book-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    console.log('Application:', data);
    localStorage.setItem('rfflsnt-last-application', JSON.stringify({ ...data, ts: Date.now() }));
    document.getElementById('form-success').hidden = false;
    document.body.style.overflow = 'hidden';
  });
}

/* ---------- CookBook filters ---------- */
function setupRecipeFilters() {
  const filters = document.querySelectorAll('.filter[data-filter]');
  if (!filters.length) return;
  const cards = document.querySelectorAll('.recipe-card[data-tag]');

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      cards.forEach(card => {
        const tags = card.dataset.tag.split(' ');
        card.style.display = (f === 'all' || tags.includes(f)) ? '' : 'none';
      });
    });
  });
}

/* ---------- Progress wall ---------- */
const SEED_POSTS = [
  {
    id: 'seed-1',
    name: 'Marcus T.',
    title: '405 deadlift PR after years of stalling',
    category: 'PR / Strength',
    weeks: '36',
    story: "Hadn't pulled past 365 in two years. Six months into the Precision Framework I hit 405 for a single, cleaner than my old 365. The structure was the difference. Stopped programming myself.",
    likes: 142
  },
  {
    id: 'seed-2',
    name: 'Sara K.',
    title: 'Down 28 lbs, finally see my shoulders',
    category: 'Weight loss',
    weeks: '16',
    story: "I'd lost weight before and lost muscle with it. This time my arms and shoulders actually came in. The CookBook made the cut sustainable — nothing about it felt like a diet.",
    likes: 218
  },
  {
    id: 'seed-3',
    name: 'David L.',
    title: 'Hit my first real V-taper',
    category: 'Transformation',
    weeks: '24',
    story: "Always had a soft midsection no matter how lean I got. The framework's symmetry work fixed proportions I didn't know were off. Lighter than I was a year ago and look twice the size.",
    likes: 96
  },
  {
    id: 'seed-4',
    name: 'Priya M.',
    title: 'I stopped weighing myself daily',
    category: 'Mindset win',
    weeks: '12',
    story: "Biggest win wasn't the scale — it was getting my brain out of the scale. The framework gave me better signals to track. Sleep, lifts, photos. The number stopped owning me.",
    likes: 174
  },
  {
    id: 'seed-5',
    name: 'Andre J.',
    title: '+18 lbs lean mass in one block',
    category: 'Muscle gain',
    weeks: '20',
    story: "First real bulk where I didn't add a roll to my stomach. Macros from the framework, training from Aesthetics Block 2. Boring consistency, wild result.",
    likes: 211
  }
];

function renderPosts(filter = 'all') {
  const grid = document.getElementById('progress-grid');
  if (!grid) return;

  const user = JSON.parse(localStorage.getItem('rfflsnt-progress-posts') || '[]');
  const all = [...user, ...SEED_POSTS];
  const filtered = filter === 'all' ? all : all.filter(p => p.category === filter);

  if (!filtered.length) {
    grid.innerHTML = `<div class="empty-state">No posts yet. Be the first.</div>`;
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <article class="progress-card">
      <div class="progress-photo" ${p.photo ? `style="background-image: url('${p.photo}')"` : ''}>
        <span class="cat-badge">${p.category}</span>
      </div>
      <div class="progress-body">
        <h3>${escapeHtml(p.title)}</h3>
        <p class="progress-meta">${escapeHtml(p.name)}${p.weeks ? ` · ${p.weeks} weeks` : ''}</p>
        <p>${escapeHtml(p.story)}</p>
        <div class="progress-footer">
          <button class="like-btn ${isLiked(p.id) ? 'liked' : ''}" data-id="${p.id}">
            <svg viewBox="0 0 24 24"><path d="M20.8 4.6c-2-2-5.2-2-7.2 0L12 6.2l-1.6-1.6c-2-2-5.2-2-7.2 0s-2 5.2 0 7.2L12 20.6l8.8-8.8c2-2 2-5.2 0-7.2z"/></svg>
            <span>${(p.likes || 0) + (isLiked(p.id) ? 1 : 0)}</span>
          </button>
          <span class="progress-meta" style="margin:0;">${formatTime(p.ts)}</span>
        </div>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('.like-btn').forEach(btn => {
    btn.addEventListener('click', () => toggleLike(btn));
  });
}

function escapeHtml(s) {
  if (s == null) return '';
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function formatTime(ts) {
  if (!ts) return '';
  const diff = (Date.now() - ts) / 1000;
  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff/60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff/3600)}h ago`;
  return `${Math.floor(diff/86400)}d ago`;
}

function isLiked(id) {
  const likes = JSON.parse(localStorage.getItem('rfflsnt-likes') || '[]');
  return likes.includes(id);
}

function toggleLike(btn) {
  const id = btn.dataset.id;
  const likes = JSON.parse(localStorage.getItem('rfflsnt-likes') || '[]');
  const idx = likes.indexOf(id);
  if (idx >= 0) {
    likes.splice(idx, 1);
    btn.classList.remove('liked');
    const span = btn.querySelector('span');
    span.textContent = parseInt(span.textContent) - 1;
  } else {
    likes.push(id);
    btn.classList.add('liked');
    const span = btn.querySelector('span');
    span.textContent = parseInt(span.textContent) + 1;
  }
  localStorage.setItem('rfflsnt-likes', JSON.stringify(likes));
}

function setupProgress() {
  const grid = document.getElementById('progress-grid');
  if (!grid) return;

  renderPosts();

  const filters = document.querySelectorAll('.filter[data-pfilter]');
  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderPosts(btn.dataset.pfilter);
    });
  });

  const modal = document.getElementById('post-modal');
  const openBtn = document.getElementById('open-post');
  const closeBtn = document.getElementById('close-modal');
  const form = document.getElementById('post-form');

  openBtn?.addEventListener('click', () => modal.showModal());
  closeBtn?.addEventListener('click', () => modal.close());

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const photoFile = form.querySelector('[name="photo"]').files[0];
    let photoData = null;
    if (photoFile && photoFile.size < 3_000_000) {
      photoData = await new Promise(res => {
        const r = new FileReader();
        r.onload = () => res(r.result);
        r.readAsDataURL(photoFile);
      });
    }
    const post = {
      id: 'user-' + Date.now(),
      name: form.querySelector('[name="name"]').value.trim(),
      title: form.querySelector('[name="title"]').value.trim(),
      category: form.querySelector('[name="category"]').value,
      weeks: form.querySelector('[name="weeks"]').value,
      story: form.querySelector('[name="story"]').value.trim(),
      photo: photoData,
      likes: 0,
      ts: Date.now()
    };
    const posts = JSON.parse(localStorage.getItem('rfflsnt-progress-posts') || '[]');
    posts.unshift(post);
    localStorage.setItem('rfflsnt-progress-posts', JSON.stringify(posts));
    form.reset();
    modal.close();
    renderPosts();
  });
}

/* ---------- For You greeting from profile ---------- */
function setupForYou() {
  const greeting = document.getElementById('foryou-greeting');
  if (!greeting) return;
  const saved = JSON.parse(localStorage.getItem('rfflsnt-profile') || '{}');
  if (saved.name) {
    greeting.textContent = `Welcome back, ${saved.name.split(' ')[0]}. Here's what's queued.`;
  }
}

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', () => {
  setupMenu();
  setupFrameworkToggle();
  setupGlassCursor();
  setupParallax();
  setupScrollReveal();
  setupAvatarUpload();
  setupProfile();
  setupBookForm();
  setupRecipeFilters();
  setupProgress();
  setupForYou();
});

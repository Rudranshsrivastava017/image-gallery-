/* ══════════════════════════════════════════════════════════════
   NeoLens Gallery  —  script.js
   ══════════════════════════════════════════════════════════════ */

'use strict';

/* ════════════════════════════════════════════════════════════
   1.  IMAGE DATA
   ════════════════════════════════════════════════════════════ */
const images = [
  {
    id: 1, title: 'Aurora Borealis', cat: 'nature',
    sub: 'Iceland · Winter Night', likes: 312, tall: true,
    img: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=900&q=85'
  },
  {
    id: 2, title: 'Neon Tokyo', cat: 'city',
    sub: 'Japan · Night Life', likes: 487, tall: false,
    img: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=900&q=85'
  },
  {
    id: 3, title: 'Nebula Dreams', cat: 'space',
    sub: 'Hubble Space Telescope', likes: 621, tall: false,
    img: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=900&q=85'
  },
  {
    id: 4, title: 'Desert Silence', cat: 'travel',
    sub: 'Sahara Desert · Sunrise', likes: 204, tall: false,
    img: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=900&q=85'
  },
  {
    id: 5, title: 'Cyber Canvas', cat: 'art',
    sub: 'Digital Art · 2024', likes: 389, tall: true,
    img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900&q=85'
  },
  {
    id: 6, title: 'Forest Mist', cat: 'nature',
    sub: 'Norway · Autumn Season', likes: 276, tall: false,
    img: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=900&q=85'
  },
  {
    id: 7, title: 'Galaxy Spiral', cat: 'space',
    sub: 'Deep Space · ESO', likes: 743, tall: false,
    img: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=900&q=85'
  },
  {
    id: 8, title: 'Urban Reflections', cat: 'city',
    sub: 'New York City · Rain', likes: 198, tall: false,
    img: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=900&q=85'
  },
  {
    id: 9, title: 'Santorini Blue', cat: 'travel',
    sub: 'Santorini · Greece', likes: 512, tall: false,
    img: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=900&q=85'
  },
  {
    id: 10, title: 'Abstract Flux', cat: 'art',
    sub: 'Generative Art · AI', likes: 367, tall: true,
    img: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=900&q=85'
  },
  {
    id: 11, title: 'Machu Picchu', cat: 'travel',
    sub: 'Peru · Dawn Light', likes: 445, tall: false,
    img: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=900&q=85'
  },
  {
    id: 12, title: 'Ocean Storm', cat: 'nature',
    sub: 'Atlantic Ocean · Wild', likes: 331, tall: false,
    img: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=900&q=85'
  },
  {
    id: 13, title: 'Mars Surface', cat: 'space',
    sub: 'Perseverance Rover · 2022', likes: 598, tall: false,
    img: 'https://images.unsplash.com/photo-1614728263952-84ea256f9d4d?w=900&q=85'
  },
  {
    id: 14, title: 'Paris Dusk', cat: 'city',
    sub: 'Paris · France · Sunset', likes: 421, tall: false,
    img: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=900&q=85'
  },
  {
    id: 15, title: 'Pixel Dreams', cat: 'art',
    sub: 'Retro Aesthetic · Vibe', likes: 288, tall: true,
    img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=900&q=85'
  },
  {
    id: 16, title: 'Cherry Blossoms', cat: 'nature',
    sub: 'Japan · Spring', likes: 534, tall: false,
    img: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?w=900&q=85'
  },
  {
    id: 17, title: 'Dubai Heights', cat: 'city',
    sub: 'UAE · Aerial View', likes: 477, tall: false,
    img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900&q=85'
  },
  {
    id: 18, title: 'Bali Temple', cat: 'travel',
    sub: 'Bali · Indonesia · Dusk', likes: 356, tall: false,
    img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900&q=85'
  }
];

/* ════════════════════════════════════════════════════════════
   2.  STATE
   ════════════════════════════════════════════════════════════ */
const ITEMS_PER_PAGE = 9;
let currentPage     = 0;
let activeFilter    = 'all';
let filteredImages  = [...images];
let currentLbIndex  = 0;
const likedSet      = new Set();

/* ════════════════════════════════════════════════════════════
   3.  LOADER
   ════════════════════════════════════════════════════════════ */
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('hide'), 2300);
});

/* ════════════════════════════════════════════════════════════
   4.  STARS BACKGROUND
   ════════════════════════════════════════════════════════════ */
(function buildStars() {
  const container = document.getElementById('starsContainer');
  for (let i = 0; i < 130; i++) {
    const s    = document.createElement('div');
    s.className = 'star';
    const size  = (Math.random() * 2.5 + 0.4).toFixed(1);
    s.style.cssText = `
      width:${size}px; height:${size}px;
      top:${(Math.random() * 100).toFixed(2)}%;
      left:${(Math.random() * 100).toFixed(2)}%;
      --dur:${(Math.random() * 4 + 2).toFixed(1)}s;
      animation-delay:${(Math.random() * 5).toFixed(1)}s;
    `;
    container.appendChild(s);
  }
})();

/* ════════════════════════════════════════════════════════════
   5.  CUSTOM CURSOR
   ════════════════════════════════════════════════════════════ */
(function initCursor() {
  const dot  = document.getElementById('cursor');
  const ring = document.getElementById('cursorRing');
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  (function tick() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(tick);
  })();

  // Cursor hover enlarge
  document.addEventListener('mouseover', e => {
    if (e.target.matches('button, a, .gallery-card, .filter-btn, .lb-thumb, .ctrl-dot')) {
      dot.classList.add('hover');
      ring.style.borderColor = 'var(--cyan)';
    }
  });
  document.addEventListener('mouseout', e => {
    if (e.target.matches('button, a, .gallery-card, .filter-btn, .lb-thumb, .ctrl-dot')) {
      dot.classList.remove('hover');
      ring.style.borderColor = 'var(--purple)';
    }
  });
})();

/* ════════════════════════════════════════════════════════════
   6.  HAMBURGER / MOBILE MENU
   ════════════════════════════════════════════════════════════ */
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('open');
});

/* ════════════════════════════════════════════════════════════
   7.  CATEGORY FILTER
   ════════════════════════════════════════════════════════════ */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.cat;
    currentPage  = 0;
    applyFilter();
  });
});

function applyFilter() {
  filteredImages = activeFilter === 'all'
    ? [...images]
    : images.filter(img => img.cat === activeFilter);
  document.getElementById('galleryCount').textContent = filteredImages.length + ' IMAGES';
  renderGallery();
  renderDots();
}

/* ════════════════════════════════════════════════════════════
   8.  GALLERY RENDER
   ════════════════════════════════════════════════════════════ */
function renderGallery() {
  const grid  = document.getElementById('galleryGrid');
  grid.innerHTML = '';

  const start    = currentPage * ITEMS_PER_PAGE;
  const pageImgs = filteredImages.slice(start, start + ITEMS_PER_PAGE);

  if (pageImgs.length === 0) {
    grid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:80px 20px;
                  color:var(--text-muted);font-family:'Orbitron',sans-serif;
                  letter-spacing:3px;font-size:0.9rem;">
        NO IMAGES IN THIS CATEGORY
      </div>`;
    return;
  }

  const catColorMap = {
    nature: 'cat-nature', city: 'cat-city',
    space:  'cat-space',  art:  'cat-art', travel: 'cat-travel'
  };

  pageImgs.forEach((imgData, i) => {
    const globalIdx = filteredImages.indexOf(imgData);
    const isLiked   = likedSet.has(imgData.id);
    const delay     = (i * 0.07).toFixed(2) + 's';

    const card = document.createElement('div');
    card.className = 'gallery-card' + (imgData.tall ? ' tall' : '');
    card.style.animationDelay = delay;

    card.innerHTML = `
      <div class="card-img-wrap">
        <img src="${imgData.img}" alt="${imgData.title}" loading="lazy" />
      </div>
      <div class="card-overlay">
        <div class="card-glow-border"></div>
        <div class="card-cat ${catColorMap[imgData.cat]}">${imgData.cat.toUpperCase()}</div>
        <div class="card-title">${imgData.title}</div>
        <div class="card-actions">
          <button class="card-icon-btn ${isLiked ? 'liked' : ''}"
                  title="Like"
                  data-action="like"
                  data-id="${imgData.id}">♥</button>
          <button class="card-icon-btn"
                  title="Open lightbox"
                  data-action="open"
                  data-index="${globalIdx}">⤢</button>
        </div>
      </div>
      <div class="card-info">
        <span class="card-meta">${imgData.sub}</span>
        <span class="card-likes">♥ ${imgData.likes + (likedSet.has(imgData.id) ? 1 : 0)}</span>
      </div>
    `;

    /* Click delegation on card */
    card.addEventListener('click', e => {
      const btn = e.target.closest('[data-action]');
      if (!btn) {
        openLightbox(globalIdx); return;
      }
      if (btn.dataset.action === 'like')  { toggleLike(e, Number(btn.dataset.id)); }
      if (btn.dataset.action === 'open')  { openLightbox(Number(btn.dataset.index)); }
    });

    grid.appendChild(card);
  });
}

/* ════════════════════════════════════════════════════════════
   9.  PAGINATION DOTS
   ════════════════════════════════════════════════════════════ */
function renderDots() {
  const dotsEl   = document.getElementById('ctrlDots');
  const totalPgs = Math.ceil(filteredImages.length / ITEMS_PER_PAGE);
  dotsEl.innerHTML = '';

  for (let i = 0; i < totalPgs; i++) {
    const dot = document.createElement('div');
    dot.className = 'ctrl-dot' + (i === currentPage ? ' active' : '');
    dot.addEventListener('click', () => {
      currentPage = i;
      renderGallery();
      renderDots();
      scrollToGallery();
    });
    dotsEl.appendChild(dot);
  }
}

/* ── Previous / Next page buttons ── */
document.getElementById('prevPage').addEventListener('click', () => {
  const total = Math.ceil(filteredImages.length / ITEMS_PER_PAGE);
  currentPage = (currentPage - 1 + total) % total;
  renderGallery(); renderDots(); scrollToGallery();
});
document.getElementById('nextPage').addEventListener('click', () => {
  const total = Math.ceil(filteredImages.length / ITEMS_PER_PAGE);
  currentPage = (currentPage + 1) % total;
  renderGallery(); renderDots(); scrollToGallery();
});

function scrollToGallery() {
  document.getElementById('gallery').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ════════════════════════════════════════════════════════════
   10. LIKE TOGGLE
   ════════════════════════════════════════════════════════════ */
function toggleLike(e, id) {
  e.stopPropagation();
  if (likedSet.has(id)) likedSet.delete(id);
  else                   likedSet.add(id);
  renderGallery();
}

/* ════════════════════════════════════════════════════════════
   11. LIGHTBOX
   ════════════════════════════════════════════════════════════ */

/* ── Build thumbnail strip ── */
function buildThumbs() {
  const tc = document.getElementById('lbThumbs');
  tc.innerHTML = '';
  filteredImages.forEach((imgData, i) => {
    const t = document.createElement('div');
    t.className = 'lb-thumb' + (i === currentLbIndex ? ' active' : '');
    t.innerHTML = `<img src="${imgData.img}" alt="${imgData.title}" loading="lazy" />`;
    t.addEventListener('click', () => {
      currentLbIndex = i;
      updateLightbox();
    });
    tc.appendChild(t);
  });
}

/* ── Update lightbox content (image, title, counter, category) ── */
function updateLightbox() {
  const data  = filteredImages[currentLbIndex];
  const lbImg = document.getElementById('lbImg');

  /* Fade image out → swap src → fade in */
  lbImg.classList.add('loading');
  setTimeout(() => {
    lbImg.src = data.img;
    lbImg.alt = data.title;
    lbImg.onload = () => lbImg.classList.remove('loading');
    /* Fallback if onload already fired (cached) */
    if (lbImg.complete) lbImg.classList.remove('loading');
  }, 180);

  document.getElementById('lbTitle').textContent   = data.title;
  document.getElementById('lbSub').textContent     = data.sub;
  document.getElementById('lbCounter').textContent = `${currentLbIndex + 1} / ${filteredImages.length}`;
  document.getElementById('lbCatBadge').textContent = data.cat.toUpperCase();

  /* Sync thumbnail active state */
  document.querySelectorAll('.lb-thumb').forEach((t, i) =>
    t.classList.toggle('active', i === currentLbIndex)
  );

  /* Auto-scroll thumbnail into view */
  const activeTh = document.querySelector('.lb-thumb.active');
  if (activeTh) activeTh.scrollIntoView({ inline: 'center', behavior: 'smooth' });
}

/* ── Open lightbox ── */
function openLightbox(index) {
  currentLbIndex = index;
  buildThumbs();
  updateLightbox();
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

/* ── Close lightbox ── */
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

/* ── Navigate lightbox ── */
function lbPrev() {
  currentLbIndex = (currentLbIndex - 1 + filteredImages.length) % filteredImages.length;
  updateLightbox();
}
function lbNext() {
  currentLbIndex = (currentLbIndex + 1) % filteredImages.length;
  updateLightbox();
}

/* ── Event listeners ── */
document.getElementById('lbClose').addEventListener('click', closeLightbox);
document.getElementById('lbPrev').addEventListener('click', lbPrev);
document.getElementById('lbNext').addEventListener('click', lbNext);

/* Click outside image centre → close */
document.getElementById('lightbox').addEventListener('click', e => {
  const center = document.querySelector('.lb-center');
  const arrows = document.querySelectorAll('.lb-arrow');
  let clickedInside = center && center.contains(e.target);
  arrows.forEach(a => { if (a.contains(e.target)) clickedInside = true; });
  if (!clickedInside) closeLightbox();
});

/* Keyboard navigation */
document.addEventListener('keydown', e => {
  if (!document.getElementById('lightbox').classList.contains('open')) return;
  if (e.key === 'ArrowLeft'  || e.key === 'a') lbPrev();
  if (e.key === 'ArrowRight' || e.key === 'd') lbNext();
  if (e.key === 'Escape')                       closeLightbox();
});

/* Touch / swipe support */
let touchStartX = 0;
document.getElementById('lightbox').addEventListener('touchstart', e => {
  touchStartX = e.touches[0].clientX;
}, { passive: true });
document.getElementById('lightbox').addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 50) { dx < 0 ? lbNext() : lbPrev(); }
});

function openRandom() {
  // Ensure all images are available
  filteredImages = [...images];
  activeFilter   = 'all';
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.cat === 'all'));
  renderGallery(); renderDots();

  const idx = Math.floor(Math.random() * images.length);
  openLightbox(idx);
}


const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target); // fire once
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

renderGallery();
renderDots();
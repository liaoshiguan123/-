const gate = document.querySelector('#ageGate');
const confirmButton = document.querySelector('#confirmAge');
const leaveButton = document.querySelector('#leaveSite');

function enterSite() {
  localStorage.setItem('luma-age-confirmed', 'true');
  document.body.classList.remove('locked');
  gate.classList.add('hidden');
  setTimeout(() => gate.remove(), 350);
}

if (localStorage.getItem('luma-age-confirmed') === 'true') enterSite();
confirmButton?.addEventListener('click', enterSite);
leaveButton?.addEventListener('click', () => {
  window.location.href = 'https://www.google.com';
});

window.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) lucide.createIcons();

  const glowTargets = document.querySelectorAll('.feature-grid article, .accordion details, .closing, .age-panel');
  glowTargets.forEach((card, index) => {
    card.classList.add('border-glow-card');
    const edgeLight = document.createElement('span');
    edgeLight.className = 'edge-light';
    edgeLight.setAttribute('aria-hidden', 'true');
    card.prepend(edgeLight);

    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const dx = x - cx;
      const dy = y - cy;
      const kx = dx === 0 ? Infinity : cx / Math.abs(dx);
      const ky = dy === 0 ? Infinity : cy / Math.abs(dy);
      const proximity = Math.min(Math.max(1 / Math.min(kx, ky), 0), 1) * 100;
      let angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
      if (angle < 0) angle += 360;
      card.style.setProperty('--edge-proximity', proximity.toFixed(3));
      card.style.setProperty('--cursor-angle', `${angle.toFixed(3)}deg`);
    });

    if (index < 3 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTimeout(() => card.classList.add('sweep-active'), 180 + index * 130);
      setTimeout(() => card.classList.remove('sweep-active'), 1500 + index * 130);
    }
  });
});

const lightbox = document.querySelector('#lightbox');
const lightboxImage = lightbox?.querySelector('img');
const closeLightbox = () => {
  lightbox?.classList.remove('open');
  lightbox?.setAttribute('aria-hidden', 'true');
};

document.querySelectorAll('.gallery-item, .showcase-open').forEach((item) => {
  item.addEventListener('click', () => {
    lightboxImage.src = item.dataset.image;
    lightboxImage.alt = item.querySelector('img')?.alt || document.querySelector('.showcase-main')?.alt || 'Enlarged product view';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});

const showcaseMain = document.querySelector('.showcase-main');
const showcaseLabel = document.querySelector('#showcaseLabel');
const showcaseOpen = document.querySelector('.showcase-open');
document.querySelectorAll('.showcase-thumb').forEach((thumb) => {
  thumb.addEventListener('click', () => {
    document.querySelectorAll('.showcase-thumb').forEach((button) => button.classList.remove('active'));
    thumb.classList.add('active');
    showcaseMain.classList.add('switching');
    setTimeout(() => {
      showcaseMain.src = thumb.dataset.src;
      showcaseMain.alt = `EINSEO ${thumb.dataset.label}`;
      showcaseLabel.textContent = thumb.dataset.label;
      showcaseOpen.dataset.image = thumb.dataset.src;
      showcaseMain.classList.remove('switching');
    }, 160);
  });
});

lightbox?.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeLightbox();
});

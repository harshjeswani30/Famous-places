/* ── NAVBAR ── */
const navbar = document.querySelector('.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });
}

/* ── MOBILE MENU ── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const mobileClose = document.getElementById('mobile-close');
hamburger  && hamburger.addEventListener('click',  () => mobileMenu.classList.add('open'));
mobileClose && mobileClose.addEventListener('click', () => mobileMenu.classList.remove('open'));
mobileMenu  && mobileMenu.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => mobileMenu.classList.remove('open'))
);

/* ── SCROLL REVEAL ── */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('revealed'); revealObserver.unobserve(e.target); }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObserver.observe(el));

/* ── GALLERY LIGHTBOX ── */
const lightbox      = document.getElementById('lightbox');
const lightboxImg   = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');

document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    if (img && lightbox) {
      lightboxImg.src = img.src.replace('w=600', 'w=1600');
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  });
});

function closeLightbox() {
  lightbox && lightbox.classList.remove('open');
  document.body.style.overflow = '';
}
lightboxClose && lightboxClose.addEventListener('click', closeLightbox);
lightbox      && lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

/* ── SMOOTH PARALLAX (GSAP ScrollTrigger) ── */
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);

  // Promote all parallax elements to GPU layer upfront
  document.querySelectorAll(
    '.data-parallax, .place-hero-bg, .bg-cyber, .bg-aurora, .bg-orbs, .bg-grid'
  ).forEach(el => { el.style.willChange = 'transform'; });

  /* ── Hero Background: Zoom-on-scroll (no vertical drift) ── */
  const heroBg      = document.querySelector('.place-hero-bg');
  const heroSection = document.querySelector('.place-hero');
  if (heroBg && heroSection) {
    // Keep it pinned at center — only scale, never translate
    gsap.set(heroBg, { transformOrigin: '50% 50%' });
    gsap.fromTo(heroBg,
      { scale: 1 },
      {
        scale: 1.18,
        ease: 'none',
        scrollTrigger: {
          trigger: heroSection,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,           // smooth lag so zoom feels cinematic
          invalidateOnRefresh: true
        }
      }
    );
  }

  /* ── Generic .data-parallax (bg-grid, bg-orbs, etc.) ── */
  document.querySelectorAll('.data-parallax:not(.place-hero-bg)').forEach(el => {
    const section = el.closest('.parallax-section') || el.parentElement;
    const speed   = parseFloat(el.dataset.speed) || 0.2;
    gsap.fromTo(el,
      { yPercent: -speed * 40 },
      {
        yPercent: speed * 40,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
          invalidateOnRefresh: true
        }
      }
    );
  });

  /* ── bg-cyber subtle scale on destination pages ── */
  const bgCyber = document.querySelector('.bg-cyber');
  if (bgCyber) {
    gsap.fromTo(bgCyber,
      { scale: 1 },
      {
        scale: 1.1,
        ease: 'none',
        scrollTrigger: {
          trigger: bgCyber.closest('section, div') || document.body,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
          invalidateOnRefresh: true
        }
      }
    );
  }

  // Refresh after full page load for correct measurements
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}

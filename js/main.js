/* ── PARTICLE CANVAS (Static stars, no idle drift) ── */
const canvas = document.getElementById('particles-canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  function createParticle() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.3,
      alpha: Math.random() * 0.5 + 0.1,
      color: Math.random() > 0.6 ? '#FF6B35' : Math.random() > 0.5 ? '#F7B731' : '#0D7377'
    };
  }

  for (let i = 0; i < 100; i++) particles.push(createParticle());

  // Draw once — particles are static (no rAF drift loop)
  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }
  drawParticles();
  // Redraw on resize only
  window.addEventListener('resize', drawParticles);
}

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
hamburger && hamburger.addEventListener('click', () => mobileMenu.classList.add('open'));
mobileClose && mobileClose.addEventListener('click', () => mobileMenu.classList.remove('open'));
mobileMenu && mobileMenu.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => mobileMenu.classList.remove('open'))
);

/* ── TYPEWRITER EFFECT with Background Sync ── */
const typeWords = [
  { name: "Taj Mahal", img: "img/taj-mahal/tiago-rosado-mwV6PsB-7Bk-unsplash.jpg" },
  { name: "Jaipur", img: "img/jaiput pink city/jaiput 1.jpg" },
  { name: "Kerala Backwaters", img: "img/kerala backwaters/swastik-arora-6R_k1QF1LCw-unsplash.jpg" },
  { name: "Varanasi", img: "img/varanasi/amit-gaur-nuCkCU1-IBE-unsplash.jpg" },
  { name: "Ladakh", img: "img/leh ladakh/anmol-arora-3_tD7q0wVh0-unsplash.jpg" },
  { name: "Hampi", img: "img/hampi/adarsh-valamary-QvX4oiZqGPE-unsplash.jpg" },
  { name: "Goa Beaches", img: "img/goa beach/alexey-turenkov-bWJiSZjIgTM-unsplash.jpg" },
  { name: "Andaman Islands", img: "img/andaman island/tatonomusic-1X3YSIuqYeM-unsplash.jpg" },
  { name: "Sundarbans", img: "img/sundarban/maitheli-maitra-nZ2cEh8Qzcg-unsplash.jpg" },
  { name: "Rishikesh", img: "img/rishikesh/saurabh-kumar-qDvc3Q2G7lo-unsplash.jpg" },
  { name: "Rann of Kutch", img: "img/rann of kutch/rann-utsav-the-tent-city-Iy4XTLlru8A-unsplash.jpg" },
  { name: "Mysore Palace", img: "img/mysore palace/syed-ali-l2OdGlshGC0-unsplash.jpg" },
  { name: "Valley of Flowers", img: "img/valley of flowers/jayesh-joshi-bxcq0W1Pywk-unsplash.jpg" }
];

let wordIdx = 0, charIdx = 0, isDelet = false;
const typeEl = document.querySelector('.typewriter-text');
const bgActive = document.querySelector('.hero-bg-active');
const bgNext = document.querySelector('.hero-bg-next');

function updateHeroBg(imgUrl) {
  if (!bgActive || !bgNext) return;
  // Set next image
  bgNext.style.backgroundImage = `url('${imgUrl}')`;
  bgNext.style.opacity = '0.08';
  bgActive.style.opacity = '0';
  
  // Swap classes after transition
  setTimeout(() => {
    bgActive.style.backgroundImage = `url('${imgUrl}')`;
    bgActive.style.opacity = '0.08';
    bgNext.style.opacity = '0';
  }, 1500); // Matches CSS transition time
}

function typeLoop() {
  if (!typeEl) return;
  const currentObj = typeWords[wordIdx];
  const currentWord = currentObj.name;
  
  if (isDelet) {
    typeEl.textContent = currentWord.substring(0, charIdx - 1);
    charIdx--;
  } else {
    typeEl.textContent = currentWord.substring(0, charIdx + 1);
    charIdx++;
  }
  
  let speed = isDelet ? 40 : 100;
  
  if (!isDelet && charIdx === currentWord.length) { 
    speed = 2000; 
    isDelet = true; 
  }
  else if (isDelet && charIdx === 0) { 
    isDelet = false; 
    wordIdx = (wordIdx + 1) % typeWords.length; 
    speed = 500;
    // Switch background when starting a new word
    updateHeroBg(typeWords[wordIdx].img);
  }
  
  setTimeout(typeLoop, speed);
}
if (typeEl) setTimeout(typeLoop, 1500);

/* ── HERO VISUAL CARDS LOOP ── */
const allImagePool = [
  { name: "Taj Mahal", img: "img/taj-mahal/tiago-rosado-mwV6PsB-7Bk-unsplash.jpg" },
  { name: "Agra", img: "img/taj-mahal/jovyn-chamb-iWMfiInivp4-unsplash.jpg" },
  { name: "Jaipur", img: "img/jaiput pink city/jaiput 2.jpg" },
  { name: "Kerala", img: "img/kerala backwaters/v-p-shanker-V053m0I6Y_c-unsplash.jpg" },
  { name: "Varanasi", img: "img/varanasi/amit-gaur-nuCkCU1-IBE-unsplash.jpg" },
  { name: "Varanasi", img: "img/varanasi/aditya-prakash-rJcakYQpxkw-unsplash.jpg" },
  { name: "Ladakh", img: "img/leh ladakh/anmol-arora-3_tD7q0wVh0-unsplash.jpg" },
  { name: "Hampi", img: "img/hampi/adarsh-valamary-QvX4oiZqGPE-unsplash.jpg" },
  { name: "Hampi", img: "img/hampi/parul-gupta-UuyMc40kpv8-unsplash.jpg" },
  { name: "Goa", img: "img/goa beach/alexey-turenkov-bWJiSZjIgTM-unsplash.jpg" },
  { name: "Andaman", img: "img/andaman island/tatonomusic-1X3YSIuqYeM-unsplash.jpg" },
  { name: "Sundarban", img: "img/sundarban/maitheli-maitra-nZ2cEh8Qzcg-unsplash.jpg" },
  { name: "Rishikesh", img: "img/rishikesh/saurabh-kumar-qDvc3Q2G7lo-unsplash.jpg" },
  { name: "Kutch", img: "img/rann of kutch/rann-utsav-the-tent-city-Iy4XTLlru8A-unsplash.jpg" },
  { name: "Mysore", img: "img/mysore palace/syed-ali-l2OdGlshGC0-unsplash.jpg" },
  { name: "Valley of Flowers", img: "img/valley of flowers/majid-bashiri-dR_IkeyjEA4-unsplash.jpg" }
];

function setupCardLoop() {
  const cards = [
    document.getElementById('hero-card-1'),
    document.getElementById('hero-card-2'),
    document.getElementById('hero-card-3')
  ];

  let currentCardIndex = 0;

  function cycleCard() {
    const card = cards[currentCardIndex];
    if (!card) return;

    const activeImg = card.querySelector('.card-img.active');
    const nextImg = card.querySelector('.card-img.next');
    const label = card.querySelector('.card-glass span');

    // Pick random image from pool that isn't currently displayed
    const randomPick = allImagePool[Math.floor(Math.random() * allImagePool.length)];
    
    // Cross-fade logic
    nextImg.src = randomPick.img;
    
    setTimeout(() => {
      nextImg.classList.add('active');
      nextImg.classList.remove('next');
      activeImg.classList.add('next');
      activeImg.classList.remove('active');
      label.textContent = randomPick.name;
    }, 50);

    currentCardIndex = (currentCardIndex + 1) % cards.length;
  }

  // Initial Randomization
  cards.forEach(card => {
    const activeImg = card.querySelector('.card-img.active');
    const label = card.querySelector('.card-glass span');
    const randomPick = allImagePool[Math.floor(Math.random() * allImagePool.length)];
    activeImg.src = randomPick.img;
    label.textContent = randomPick.name;
  });

  setInterval(cycleCard, 5000); // Cycle one card every 5 seconds
}

/* ── GSAP HERO ENTRANCE ── */
if (typeof gsap !== 'undefined') {
  const tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.2 } });
  tl.fromTo('.hero-title',       { y: 40, opacity: 0 }, { y: 0, opacity: 1, delay: 0.3 })
    .fromTo('.hero-search-box',  { y: 30, opacity: 0 }, { y: 0, opacity: 1 }, '-=0.8')
    .fromTo('.hero-subtitle',    { y: 20, opacity: 0 }, { y: 0, opacity: 1 }, '-=0.9')
    .fromTo('.hero-buttons',     { y: 20, opacity: 0 }, { y: 0, opacity: 1 }, '-=1')
    .fromTo('.visual-card',
      { scale: 0.85, opacity: 0 },
      { scale: 1, opacity: 1, rotation: (i) => [-6, 4, 12][i], stagger: 0.15 },
      '-=1')
    .fromTo('.hero-stats-bar',   { y: 20, opacity: 0 }, { y: 0, opacity: 1 }, '-=1')
    .add(() => setupCardLoop(), "-=0.5");

  // 3D HERO MOUSE TILT
  const heroSection = document.querySelector('.hero');
  const heroVisuals = document.querySelector('.hero-visual-stack');
  const heroContent = document.querySelector('.hero-left');

  if (heroSection && heroVisuals && heroContent) {
    heroSection.addEventListener('mousemove', (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      const xPos = (clientX / innerWidth - 0.5) * 2; // -1 to 1
      const yPos = (clientY / innerHeight - 0.5) * 2; // -1 to 1

      gsap.to(heroVisuals, {
        rotationY: xPos * 10,
        rotationX: -yPos * 10,
        x: xPos * 20,
        y: yPos * 20,
        duration: 1.2,
        ease: 'power2.out'
      });

      gsap.to(heroContent, {
        x: xPos * -10,
        y: yPos * -10,
        duration: 2,
        ease: 'power3.out'
      });
    });
  }
}


/* ── COUNTER ANIMATION ── */
function animateCounter(el, target, suffix = '') {
  const duration = 2000;
  let start = null;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = (target < 10 ? (eased * target).toFixed(1) : Math.floor(eased * target)) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ── SCROLL REVEAL ── */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('revealed'); revealObserver.unobserve(e.target); }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObserver.observe(el));

/* Counter observer */
const counters = document.querySelectorAll('[data-count]');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounter(e.target, parseFloat(e.target.dataset.count), e.target.dataset.suffix || '');
      counterObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

/* ── SEARCH & FILTER ── */
const searchInput = document.getElementById('search-input');
const filterTabs  = document.querySelectorAll('.filter-tab');
const cards       = document.querySelectorAll('.place-card');

function filterCards() {
  if (!searchInput) return;
  const query = searchInput.value.toLowerCase().trim();
  const activeFilter = (document.querySelector('.filter-tab.active') || {}).dataset?.filter || 'all';
  cards.forEach(card => {
    const match = (!query || (card.dataset.title || '').includes(query) || (card.dataset.cat || '').includes(query))
      && (activeFilter === 'all' || card.dataset.cat === activeFilter);
    card.classList.toggle('card-hidden', !match);
  });
}
searchInput && searchInput.addEventListener('input', filterCards);
filterTabs.forEach(tab => tab.addEventListener('click', () => {
  filterTabs.forEach(t => t.classList.remove('active'));
  tab.classList.add('active');
  filterCards();
}));

/* ── SMOOTH PARALLAX & STARS (GSAP ScrollTrigger) ── */
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);

  // Promote parallax elements to their own GPU layer
  document.querySelectorAll('.data-parallax, .bg-cyber, .bg-aurora, .bg-orbs, .bg-grid, .stars-parallax').forEach(el => {
    el.style.willChange = 'transform';
  });

  // Universal Hyper-Parallax (3D Immersive Logic)
  document.querySelectorAll('.parallax-section').forEach(section => {
    // Array of layer groups (L1, L2, L3)
    const layerGroups = [
      ['.stars-l1', '.grid-l1'],
      ['.stars-l2', '.grid-l2'],
      ['.stars-l3', '.grid-l3']
    ];

    layerGroups.forEach((classes, i) => {
      classes.forEach(layerClass => {
        const layer = section.querySelector(layerClass);
        if (!layer) return;

      // Aggressive speed multipliers for 3D depth
      const speed = [0.15, 0.45, 0.95][i];
      const depth = [0, 50, 150][i];
      const rot   = [0, 1, 3][i];

      gsap.to(layer, {
        y: (window.innerHeight * speed),
        z: depth,
        rotateZ: rot,
        scale: 1 + (speed * 0.2),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1 // Adding a touch of smoothing for 3D feel
        }
      });
    });
  });
});

  // Generic parallax for all .data-parallax elements
  document.querySelectorAll('.data-parallax').forEach(el => {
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

  // bg-cyber subtle scale on the home page
  const bgCyber = document.querySelector('.bg-cyber');
  if (bgCyber) {
    gsap.fromTo(bgCyber,
      { scale: 1 },
      {
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: bgCyber.closest('section') || document.body,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
          invalidateOnRefresh: true
        }
      }
    );
  }

  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}

// =============================================
// Dr. Peñuñuri - Landing Page Scripts
// Animations, navigation, scroll effects
// =============================================

// --- Navbar scroll ---
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });

// --- Mobile menu ---
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('active'));
});

// --- Smooth scroll ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offset = navbar.offsetHeight + 20;
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - offset,
        behavior: 'smooth'
      });
    }
  });
});

// --- Intersection Observer for reveal animations ---
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -50px 0px'
});

// Observe all reveal elements
document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

// --- Staggered card animations ---
const staggerObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Find all sibling cards in the same grid
      const parent = entry.target.parentElement;
      const cards = parent.querySelectorAll('.bento-card, .testimonial-card');
      cards.forEach((card, i) => {
        setTimeout(() => {
          card.classList.add('visible');
        }, i * 120);
      });
      staggerObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -30px 0px'
});

// Observe the first card in each grid to trigger stagger
document.querySelectorAll('.bento-grid, .testimonials-grid').forEach(grid => {
  const firstCard = grid.querySelector('.bento-card, .testimonial-card');
  if (firstCard) staggerObserver.observe(firstCard);
});

// --- Parallax on hero glows ---
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        const glows = document.querySelectorAll('.hero-glow');
        glows.forEach((glow, i) => {
          const speed = 0.05 + (i * 0.03);
          glow.style.transform = `translateY(${scrolled * speed}px)`;
        });
      }
      ticking = false;
    });
    ticking = true;
  }
}, { passive: true });

// --- Active nav highlighting ---
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a:not(.nav-cta)');

const highlightNav = () => {
  const scrollY = window.scrollY + 120;
  sections.forEach(section => {
    const top = section.offsetTop - 120;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    if (scrollY >= top && scrollY < top + height) {
      navItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.style.color = 'var(--foreground)';
        } else {
          link.style.color = '';
        }
      });
    }
  });
};

window.addEventListener('scroll', highlightNav, { passive: true });

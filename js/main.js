/* Aura Archive — Main JS */
/* ─────────────────────────────────────────
   POPUP 1: Welcome / Newsletter (index.html)
   Appears after 3 seconds on the homepage
   ───────────────────────────────────────── */
function initWelcomePopup() {
  const overlay = document.getElementById('welcome-popup');
  if (!overlay) return;
  // Show after 3 seconds, only once per session
  if (!sessionStorage.getItem('popupShown')) {
    setTimeout(() => {
      overlay.classList.add('open');
      sessionStorage.setItem('popupShown', '1');
    }, 3000);
  }
  document.getElementById('popup-close-btn')?.addEventListener('click', () => {
    overlay.classList.remove('open');
  });
  document.getElementById('popup-subscribe-btn')?.addEventListener('click', () => {
    const email = document.getElementById('popup-email').value.trim();
    if (!email || !email.includes('@')) {
      // JS ALERT BOX (Requirement: 1 Alert box)
      alert('Please enter a valid email address to subscribe.');
      return;
    }
    overlay.classList.remove('open');
    // JS POPUP 2: Subscription success confirmation
    const success = document.getElementById('success-popup');
    if (success) success.classList.add('open');
  });
  document.getElementById('success-close-btn')?.addEventListener('click', () => {
    document.getElementById('success-popup')?.classList.remove('open');
  });
  // Close on overlay click
  [overlay, document.getElementById('success-popup')].forEach(el => {
    el?.addEventListener('click', e => { if (e.target === el) el.classList.remove('open'); });
  });
}



// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks  = document.querySelector('.nav-links');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// Mobile dropdown toggle
document.querySelectorAll('.nav-dropdown > a').forEach(link => {
  link.addEventListener('click', e => {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      link.parentElement.classList.toggle('open');
    }
  });
});

// Close nav on outside click
document.addEventListener('click', e => {
  if (navLinks && !navLinks.contains(e.target) && !navToggle.contains(e.target)) {
    navLinks.classList.remove('open');
  }
});

// Active nav link highlight
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
  const href = a.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    a.classList.add('active');
  }
});

// Lazy loading images (IntersectionObserver)
document.querySelectorAll('img[data-src]').forEach(img => {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        observer.disconnect();
      }
    });
  }, { rootMargin: '200px' });
  observer.observe(img);
});

// Init popups
initWelcomePopup();

// Fade-in on scroll
const fadeEls = document.querySelectorAll('.fade-in');
if (fadeEls.length) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  fadeEls.forEach(el => io.observe(el));
}

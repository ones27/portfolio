// ================= LANGUAGE TOGGLE (EN / SW) =================
const langToggle = document.getElementById('langToggle');
const langToggleLabel = document.getElementById('langToggleLabel');
const i18nElements = document.querySelectorAll('.i18n');

let currentLang = localStorage.getItem('site-lang') || 'en';

function applyLanguage(lang) {
  i18nElements.forEach((el) => {
    const htmlKey = lang === 'en' ? 'enHtml' : 'swHtml';
    const textKey = lang === 'en' ? 'en' : 'sw';

    if (el.dataset[htmlKey]) {
      el.innerHTML = el.dataset[htmlKey];
    } else if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.setAttribute('placeholder', el.dataset[textKey]);
    } else {
      el.textContent = el.dataset[textKey];
    }
  });

  document.documentElement.setAttribute('lang', lang);
  if (langToggleLabel) {
    langToggleLabel.textContent = lang === 'en' ? 'SW' : 'EN';
  }
  currentLang = lang;
  localStorage.setItem('site-lang', lang);
}

if (langToggle) {
  langToggle.addEventListener('click', () => {
    applyLanguage(currentLang === 'en' ? 'sw' : 'en');
  });
}

// Apply saved/default language on load
applyLanguage(currentLang);

// ================= NAV ACTIVE STATE ON SCROLL =================
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');

function setActiveLink() {
  let current = sections[0].id;
  const scrollPos = window.scrollY + window.innerHeight / 3;

  sections.forEach((section) => {
    if (scrollPos >= section.offsetTop) {
      current = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle('active', link.dataset.section === current);
  });
}

window.addEventListener('scroll', setActiveLink);
window.addEventListener('load', setActiveLink);

// Smooth-scroll on click (extra safety on top of CSS scroll-behavior)
navLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.getElementById(link.dataset.section);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ================= ANIMATED HERO STATS =================
function animateCount(el, endValue, suffix = '', duration = 1200) {
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const value = Math.round(eased * endValue);
    el.textContent = `${value}${suffix}`;
    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  }
  requestAnimationFrame(tick);
}

window.addEventListener('load', () => {
  const loadedEl = document.getElementById('statLoaded');
  const msEl = document.getElementById('statMs');
  if (loadedEl) animateCount(loadedEl, 6, '', 900);
  if (msEl) animateCount(msEl, 12, 'ms', 900);
});

// ================= SCROLL REVEAL =================
const revealTargets = document.querySelectorAll(
  '.project-card, .service-card, .about-left, .about-right, .contact-left, .contact-right'
);

revealTargets.forEach((el) => el.classList.add('reveal'));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealTargets.forEach((el) => observer.observe(el));

// ================= CONTACT FORM =================
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('nameField').value.trim();
    const email = document.getElementById('emailField').value.trim();
    const message = document.getElementById('messageField').value.trim();

    if (!name || !email || !message) {
      formStatus.style.color = '#ff5c72';
      formStatus.textContent = 'Please fill in every field before sending.';
      return;
    }

    // Placeholder for real submission logic (e.g. fetch to a backend or form service).
    formStatus.style.color = '#4ade80';
    formStatus.textContent = `Thanks, ${name}! Your message has been noted.`;
    contactForm.reset();
  });
}

// ================= FOOTER YEAR =================
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

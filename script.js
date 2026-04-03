// Language Toggle logic
const langToggleBtn = document.getElementById('langToggle');
const htmlTag = document.documentElement;
let currentLang = 'en';

langToggleBtn.addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'ar' : 'en';
  htmlTag.setAttribute('lang', currentLang);
  htmlTag.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
});

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.querySelector('.nav-links');

mobileMenuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Sticky Header & Scrollspy
const header = document.getElementById('header');
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  // Header shadow on scroll
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  // Scrollspy
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollY >= (sectionTop - 150)) {
      current = section.getAttribute('id');
    }
  });

  navItems.forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href').includes(current) && current !== null) {
      a.classList.add('active');
    }
  });
});

// Counters Animation
const counters = document.querySelectorAll('.counter');
const speed = 200;

const animateCounters = () => {
  counters.forEach(counter => {
    const target = +counter.getAttribute('data-target');
    const count = +counter.innerText;
    const inc = target / speed;

    if (count < target) {
      counter.innerText = Math.ceil(count + inc);
      setTimeout(() => animateCounters(), 10);
    } else {
      counter.innerText = target;
    }
  });
};

// Intersection Observer for Animations and Counters
const observerOptions = {
  threshold: 0.3
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      if (entry.target.classList.contains('stats')) {
        animateCounters();
        observer.unobserve(entry.target);
      }
      if (entry.target.classList.contains('fade-up')) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }
  });
}, observerOptions);

const statsSection = document.getElementById('stats');
if (statsSection) observer.observe(statsSection);

const fadeUpElements = document.querySelectorAll('.fade-up');
fadeUpElements.forEach(el => observer.observe(el));

// Close mobile menu on link click
navItems.forEach(item => {
  item.addEventListener('click', () => {
    if (navLinks.classList.contains('active')) {
      navLinks.classList.remove('active');
    }
  });
});

// Continuous Slider Logic
const sliderTracks = document.querySelectorAll('.slider-track');
sliderTracks.forEach(track => {
  const cards = Array.from(track.children);
  // Clone cards once and append them to the track to create an infinite loop
  cards.forEach(card => {
    const clone = card.cloneNode(true);
    // Remove IDs if any to avoid duplicate IDs
    clone.removeAttribute('id');
    track.appendChild(clone);
  });
});

// Lightbox Logic
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTitle = document.getElementById('lightbox-title');

function openLightbox(element) {
  if (!lightbox) return;
  const img = element.querySelector('img');
  const title = element.getAttribute('data-title') || '';
  lightboxImg.src = img.src;
  lightboxTitle.innerText = title;
  
  const pdfUrl = element.getAttribute('data-pdf-url');
  const downloadBtn = document.getElementById('lightbox-download-btn');
  if (downloadBtn) {
    if (pdfUrl) {
      downloadBtn.href = pdfUrl;
      downloadBtn.style.display = 'inline-flex';
    } else {
      downloadBtn.style.display = 'none';
      downloadBtn.href = '#';
    }
  }

  lightbox.style.display = "block";
}

function closeLightbox() {
  if (lightbox) lightbox.style.display = "none";
}

if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });
}

// Attach lightbox to gallery items manually
const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    // We add dummy title if not present
    if (!item.hasAttribute('data-title')) {
      item.setAttribute('data-title', item.querySelector('.gallery-caption').innerText);
    }
    openLightbox(item);
  });
});

// Video mute logic removed as the YouTube iframe is now permanently muted on autoplay


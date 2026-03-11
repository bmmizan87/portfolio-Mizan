// script.js – smooth animations, typing, counters, scrollReveal, canvas, navbar

// ==================== PRELOADER ====================
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  preloader.style.opacity = '0';
  preloader.style.visibility = 'hidden';
});

// ==================== FLOATING SHAPES BACKGROUND (canvas) ====================
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 6 + 1;
    this.speedX = Math.random() * 0.5 - 0.25;
    this.speedY = Math.random() * 0.5 - 0.25;
    this.color = `rgba(102, 252, 241, ${Math.random() * 0.3})`;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x > canvas.width) this.x = 0;
    else if (this.x < 0) this.x = canvas.width;
    if (this.y > canvas.height) this.y = 0;
    else if (this.y < 0) this.y = canvas.height;
  }
  draw() {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}
function initParticles(count = 80) {
  for (let i = 0; i < count; i++) particles.push(new Particle());
}
initParticles();

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  particles = [];
  initParticles(70);
});

// ==================== TYPING EFFECT ====================
const typedText = document.getElementById('typing');
const words = ['Government Polytechnic Instructor', 'Chemistry Graduate', 'Educator', 'Skill Mentor'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];
  if (isDeleting) {
    typedText.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedText.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
  }

  if (!isDeleting && charIndex === currentWord.length + 1) {
    isDeleting = true;
    setTimeout(typeEffect, 1500);
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    setTimeout(typeEffect, 200);
  } else {
    setTimeout(typeEffect, isDeleting ? 50 : 80);
  }
}
setTimeout(typeEffect, 1000);

// ==================== STICKY NAVBAR + ACTIVE LINK ====================
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  if (window.scrollY > 100) navbar.classList.add('sticky');
  else navbar.classList.remove('sticky');

  // active link highlight
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
});

// mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => navMenu.classList.remove('active'));
});

// ==================== SCROLL REVEAL ====================
const revealElements = document.querySelectorAll('.reveal');
function checkReveal() {
  const windowHeight = window.innerHeight;
  revealElements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 80) el.classList.add('active');
  });
}
window.addEventListener('scroll', checkReveal);
window.addEventListener('load', checkReveal);

// ==================== COUNTERS (animated on scroll) ====================
const counters = document.querySelectorAll('.counter');
let counted = false;
function startCounters() {
  counters.forEach(counter => {
    const updateCount = () => {
      const target = +counter.getAttribute('data-target');
      const current = +counter.innerText;
      const increment = target / 80;
      if (current < target) {
        counter.innerText = Math.ceil(current + increment);
        setTimeout(updateCount, 20);
      } else {
        counter.innerText = target;
      }
    };
    updateCount();
  });
}

// trigger counters when about section appears
const aboutSection = document.querySelector('#about');
window.addEventListener('scroll', function countersTrigger() {
  const aboutPos = aboutSection.getBoundingClientRect().top;
  if (aboutPos < window.innerHeight - 200 && !counted) {
    startCounters();
    counted = true;
    window.removeEventListener('scroll', countersTrigger);
  }
});

// ==================== SKILL BARS FILL ON SCROLL ====================
const skillBars = document.querySelectorAll('.progress-fill');
function fillSkills() {
  skillBars.forEach(bar => {
    const barPos = bar.getBoundingClientRect().top;
    if (barPos < window.innerHeight - 50 && bar.style.width === '0%' || bar.style.width === '') {
      const width = bar.getAttribute('data-width') || '85';
      bar.style.width = width + '%';
    }
  });
}
window.addEventListener('scroll', fillSkills);
window.addEventListener('load', fillSkills);

// ==================== CONTACT FORM SIMULATION (premium behaviour) ====================
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thank you! Your message has been sent (simulated).');
  contactForm.reset();
});

// ==================== BACK TO TOP BUTTON ====================
const backBtn = document.getElementById('backToTop');
backBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ==================== SMOOTH SCROLL FOR ANCHOR LINKS ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
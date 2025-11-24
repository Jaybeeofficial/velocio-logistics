const navLinks = document.getElementById("navLinks");
const menuToggle = document.getElementById("menuToggle");
const dropdown = document.getElementById("dropdown");

// Toggle menu open/close
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
  menuToggle.classList.toggle("active");
});








// Scroll Animation (fade-in)
const sections = document.querySelectorAll('.section');

window.addEventListener('scroll', () => {
  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if (top < windowHeight - 100) {
      sec.classList.add('visible');
    }
  });
});

window.addEventListener("load", function() {
  const preloader = document.getElementById("preloader");

  // Wait for 3 seconds minimum before hiding
  setTimeout(() => {
    preloader.classList.add("hidden");
  }, 3000);
});


// ===== Hero Background Fade Slideshow =====
const backgrounds = document.querySelectorAll('.hero-bg');
let current = 0;

function changeHeroBackground() {
  if (backgrounds.length === 0) return;  // <-- FIX: prevent errors if no hero-bg exists

  // remove active class from current
  backgrounds[current].classList.remove('active');

  // move to next image
  current = (current + 1) % backgrounds.length;

  // activate next image
  backgrounds[current].classList.add('active');
}

// Change every 5 seconds only if backgrounds exist
if (backgrounds.length > 0) {
  setInterval(changeHeroBackground, 5000);
}


// ===== Scroll Reveal Animation =====
function revealOnScroll() {
  const reveals = document.querySelectorAll(
    '.reveal-left, .reveal-right, .reveal-up, .reveal-down'
  );
  const triggerBottom = window.innerHeight * 0.85;

  reveals.forEach((el) => {
    const boxTop = el.getBoundingClientRect().top;

    if (boxTop < triggerBottom) {
      el.classList.add('active');
    } else {
      el.classList.remove('active');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);





// Floating contact toggle
const mainContactBtn = document.getElementById('mainContactBtn');
const contactFloating = document.querySelector('.contact-floating');
const mainIcon = mainContactBtn.querySelector('i');

mainContactBtn.addEventListener('click', () => {
  contactFloating.classList.toggle('active');

  if (contactFloating.classList.contains('active')) {
    mainIcon.classList.replace('fa-envelope', 'fa-xmark');
  } else {
    mainIcon.classList.replace('fa-xmark', 'fa-envelope');
  }
});


// ===== Count Up Animation (with + symbol visible) =====
const counters = document.querySelectorAll('.count');
const statsSection = document.querySelector('.stats-container');

function startCounting() {
  counters.forEach(counter => {
    counter.textContent = '0';
    const target = +counter.getAttribute('data-target');
    const duration = 2000; // 2 seconds
    const step = target / (duration / 16);
    let count = 0;

    const updateCount = () => {
      count += step;
      if (count < target) {
        counter.textContent = Math.ceil(count).toLocaleString() + '+';
        requestAnimationFrame(updateCount);
      } else {
        counter.textContent = target.toLocaleString() + '+';
      }
    };
    updateCount();
  });
}

// ===== Intersection Observer to Restart Animation =====
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startCounting();
      }
    });
  },
  { threshold: 0.4 } // Trigger when 40% of section is visible
);

observer.observe(statsSection);


const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");
const loginModal = document.getElementById("loginModal");
const closeModal = document.getElementById("closeModal");
const loginForm = document.getElementById("loginForm");
const dashboard = document.getElementById("dashboard");

const ADMIN_EMAIL = "admin@example.com";
const ADMIN_PASSWORD = "12345";

// Check login state on page load
window.addEventListener("load", () => {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  if (isLoggedIn) {
    loginBtn.style.display = "none";
    logoutBtn.style.display = "inline-block";
    dashboard.style.display = "block";
  } else {
    loginBtn.style.display = "inline-block";
    logoutBtn.style.display = "none";
    dashboard.style.display = "none";
    loginModal.style.display = "flex";
  }
});

// Open modal manually
loginBtn.addEventListener("click", () => {
  loginModal.style.display = "flex";
});

// Close modal
closeModal.addEventListener("click", () => {
  loginModal.style.display = "none";
});

// Close when clicking outside
window.addEventListener("click", e => {
  if (e.target === loginModal) loginModal.style.display = "none";
});

// Login form handler
loginForm.addEventListener("submit", e => {
  e.preventDefault();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    alert("Login successful!");
    localStorage.setItem("isLoggedIn", true);
    loginModal.style.display = "none";
    loginBtn.style.display = "none";
    logoutBtn.style.display = "inline-block";
    dashboard.style.display = "block";
  } else {
    alert("Invalid email or password");
  }
});

// Logout
logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("isLoggedIn");
  loginBtn.style.display = "inline-block";
  logoutBtn.style.display = "none";
  dashboard.style.display = "none";
  loginModal.style.display = "flex";
});





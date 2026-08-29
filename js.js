// DOM Elements
const cursorGlow = document.getElementById('cursorGlow');
const nameContainer = document.getElementById('nameContainer');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const navItems = document.querySelectorAll('.nav-item');

// Detect Touch Screen
const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

/* ==========================================================================
   1. Smooth Cursor Glow & Parallax Effect
   ========================================================================== */
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let currentX = mouseX;
let currentY = mouseY;

if (!isTouchDevice) {
  // Capture Mouse Position
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // 3D Parallax Movement for Text
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;

    // Move range (-20px to +20px)
    const moveX = (mouseX / windowWidth - 0.5) * 25;
    const moveY = (mouseY / windowHeight - 0.5) * 25;

    if (nameContainer) {
      nameContainer.style.transform = `translate3d(${moveX}px, ${moveY}px, 0) rotateX(${-moveY * 0.2}deg) rotateY(${moveX * 0.2}deg)`;
    }
  });

  // Smooth Interpolation for Glow Animation (Smooth Follow)
  function animateGlow() {
    currentX += (mouseX - currentX) * 0.1;
    currentY += (mouseY - currentY) * 0.1;

    if (cursorGlow) {
      cursorGlow.style.left = `${currentX}px`;
      cursorGlow.style.top = `${currentY}px`;
    }

    requestAnimationFrame(animateGlow);
  }

  animateGlow();
}

/* ==========================================================================
   2. Responsive Navbar Interactivity
   ========================================================================== */
// Toggle Hamburger Menu
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
  });
}

// Close Menu when clicking Links
navItems.forEach(item => {
  item.addEventListener('click', () => {
    if (navLinks.classList.contains('active')) {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('active');
    }
  });
});

// Close Menu when clicking Outside
document.addEventListener('click', (e) => {
  const isInsideNav = e.target.closest('.navbar');
  if (!isInsideNav && navLinks && navLinks.classList.contains('active')) {
    menuToggle.classList.remove('active');
    navLinks.classList.remove('active');
  }
});

/* ==========================================================================
   3. Custom 3D Tilt & Interactive Effect for Works Cards
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    // تم التعديل لاستهداف الكلاس .vault-card لضمان عمله مع التحديثات الجديدة
    const cards = document.querySelectorAll('.vault-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; 
            const y = e.clientY - rect.top;  
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // حساب زوايا الدوران
            const rotateX = ((y - centerY) / centerY) * -10; 
            const rotateY = ((x - centerX) / centerX) * 10;  

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        // إعادة الكارت إلى وضعه الأصلي عند خروج الماوس
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            card.style.transition = 'transform 0.5s ease';
        });

        // إزالة الـ transition عند دخول الماوس لضمان استجابة فورية وحركة ناعمة
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'none';
        });
    });
});
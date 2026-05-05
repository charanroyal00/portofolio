// ---------- TYPEWRITER EFFECT ----------
const typingTextElement = document.getElementById('typewriter');
const roles = [
    "Full Stack Developer", 
    "MERN Stack Developer", 
    "AI Enthusiast"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeEffect() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
        typingTextElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50; // Deleting speed
    } else {
        typingTextElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100; // Typing speed
    }

    // Determine state
    if (!isDeleting && charIndex === currentRole.length) {
        // Pause at the end
        isDeleting = true;
        typingSpeed = 2000;
    } else if (isDeleting && charIndex === 0) {
        // Switch to next role
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 500; // Pause before typing next
    }

    setTimeout(typeEffect, typingSpeed);
}

// Start typewriter when DOM loads
document.addEventListener('DOMContentLoaded', () => {
    if(typingTextElement) {
        setTimeout(typeEffect, 1000);
    }
});


// ---------- NAVBAR SCROLL EFFECT ----------
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});


// ---------- INTERSECTION OBSERVER FOR FADE-IN ----------
const fadeElements = document.querySelectorAll('.fade-in');
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const fadeObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('appear');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

fadeElements.forEach(el => fadeObserver.observe(el));


// ---------- MOUSE PARALLAX FOR CSS 3D ORBIT ----------
function initOrbitParallax() {
    const scene = document.querySelector('.orbit-scene');
    if (!scene) return;

    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;

    document.addEventListener('mousemove', (e) => {
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;
        targetX = ((e.clientY - cy) / cy) * 12;  // tilt up/down
        targetY = ((e.clientX - cx) / cx) * -12; // tilt left/right
    });

    function lerp(a, b, t) { return a + (b - a) * t; }

    function animate() {
        currentX = lerp(currentX, targetX, 0.05);
        currentY = lerp(currentY, targetY, 0.05);
        scene.style.transform = `rotateX(${currentX}deg) rotateY(${currentY}deg)`;
        requestAnimationFrame(animate);
    }

    animate();
}

window.addEventListener('load', () => {
    setTimeout(initOrbitParallax, 200);
});


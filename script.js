// Mobile Menu Toggle
const toggleBtn = document.getElementById('toggleBtn');
const navLinks = document.getElementById('navLinks');

// Debug: Check if elements exist
console.log('Toggle Button:', toggleBtn);
console.log('Nav Links:', navLinks);

if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        navLinks.classList.toggle('active');
        console.log('Menu toggled, Active:', navLinks.classList.contains('active'));
    });
} else {
    console.error('Toggle button or nav links not found!');
}

// Close menu when clicking on a navigation link
const navItems = document.querySelectorAll('#navLinks ul li a');
navItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && !toggleBtn.contains(e.target)) {
        navLinks.classList.remove('active');
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Skills Animation on Scroll
const skillContainers = document.querySelectorAll('.skill-container[data-percent]');
let animated = false;

const animateSkills = () => {
    skillContainers.forEach(container => {
        const percent = container.getAttribute('data-percent');
        const skill = container.querySelector('.skill');
        const span = skill.querySelector('span');
        
        const rect = container.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        if (rect.top < windowHeight && rect.bottom > 0 && !container.classList.contains('animated')) {
            container.classList.add('animated');
            let count = 0;
            const interval = setInterval(() => {
                if (count >= percent) {
                    clearInterval(interval);
                } else {
                    count++;
                    span.textContent = count + '%';
                    skill.style.background = `conic-gradient(#C3E600 ${count * 3.6}deg, #eee 0deg)`;
                }
            }, 20);
        }
    });
};

// Trigger animation on scroll and load
window.addEventListener('scroll', animateSkills);
window.addEventListener('load', animateSkills);

// GSAP Animations (optional - only if GSAP is loaded)
if (typeof gsap !== 'undefined') {
    gsap.from('.child-hero img', {
        opacity: 0,
        scale: 0.5,
        duration: 1,
        ease: 'back.out(1.7)'
    });

    gsap.from('.child-hero-right', {
        opacity: 0,
        x: 100,
        duration: 1,
        delay: 0.3
    });

    if (typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        gsap.from('.about-section', {
            scrollTrigger: {
                trigger: '.about-section',
                start: 'top 80%',
            },
            opacity: 0,
            y: 50,
            duration: 1
        });

        gsap.from('.project', {
            scrollTrigger: {
                trigger: '.project-banner',
                start: 'top 80%',
            },
            opacity: 0,
            y: 50,
            stagger: 0.2,
            duration: 0.8
        });
    }
}
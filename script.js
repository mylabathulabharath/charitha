// ============================================
// CHARITHA OTT - CELEBRATORY LANDING PAGE
// Interactive Animations & Effects
// ============================================

// ========== Confetti Animation for Hero Section ==========
function createConfetti() {
    const confettiContainer = document.getElementById('confetti');
    if (!confettiContainer) return;
    
    const colors = ['#10B981', '#3B82F6', '#F59E0B', '#FF3B3B', '#FFFFFF'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.width = Math.random() * 8 + 4 + 'px';
        confetti.style.height = Math.random() * 8 + 4 + 'px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.opacity = Math.random() * 0.5 + 0.5;
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        
        const animationDuration = Math.random() * 3 + 2;
        const animationDelay = Math.random() * 2;
        const horizontalMovement = (Math.random() - 0.5) * 200;
        
        confetti.style.animation = `confettiFall ${animationDuration}s ${animationDelay}s linear infinite`;
        confetti.style.setProperty('--horizontal', horizontalMovement + 'px');
        
        confettiContainer.appendChild(confetti);
    }
}

// Add confetti animation keyframes dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes confettiFall {
        0% {
            transform: translateY(0) translateX(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) translateX(var(--horizontal)) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========== Sparkle Animation for Celebration Banner ==========
function createSparkles() {
    const sparkleContainer = document.getElementById('sparkles');
    if (!sparkleContainer) return;
    
    const sparkleCount = 30;
    
    for (let i = 0; i < sparkleCount; i++) {
        const sparkle = document.createElement('div');
        sparkle.style.position = 'absolute';
        sparkle.style.width = '4px';
        sparkle.style.height = '4px';
        sparkle.style.backgroundColor = '#FFFFFF';
        sparkle.style.borderRadius = '50%';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.opacity = '0';
        sparkle.style.boxShadow = '0 0 6px rgba(255, 255, 255, 0.8)';
        
        const animationDuration = Math.random() * 2 + 1;
        const animationDelay = Math.random() * 3;
        
        sparkle.style.animation = `sparkle ${animationDuration}s ${animationDelay}s ease-in-out infinite`;
        
        sparkleContainer.appendChild(sparkle);
    }
}

// Add sparkle animation keyframes
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
    @keyframes sparkle {
        0%, 100% {
            opacity: 0;
            transform: scale(0);
        }
        50% {
            opacity: 1;
            transform: scale(1.5);
        }
    }
`;
document.head.appendChild(sparkleStyle);

// ========== Smooth Scroll for CTA Buttons ==========
document.addEventListener('DOMContentLoaded', function() {
    // Initialize animations
    createConfetti();
    createSparkles();
    
    // Floating AI Filters Button - Scroll to Section
    const aiFiltersFloat = document.getElementById('aiFiltersFloat');
    if (aiFiltersFloat) {
        aiFiltersFloat.addEventListener('click', function() {
            const celebrationSection = document.getElementById('celebration');
            if (celebrationSection) {
                const offset = 80; // Account for fixed banner
                const elementPosition = celebrationSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Add click animation
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 200);
            }
        });
    }
    
    // Add smooth scroll behavior to buttons
    const buttons = document.querySelectorAll('.cta-button, .banner-button');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Add ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255, 255, 255, 0.3)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s ease-out';
            ripple.style.pointerEvents = 'none';
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    // Add ripple animation
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);
});

// ========== Parallax Effect for Hero Section ==========
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.hero-section');
    const celebrationBanner = document.querySelector('.celebration-banner');
    
    if (heroSection) {
        const heroContent = heroSection.querySelector('.hero-content');
        if (heroContent) {
            // Only apply subtle parallax, no opacity fade
            heroContent.style.transform = `translateY(${scrolled * 0.1}px)`;
            // Keep opacity at 1 - no fading
            heroContent.style.opacity = 1;
        }
    }
    
    if (celebrationBanner) {
        const bannerContent = celebrationBanner.querySelector('.banner-content');
        if (bannerContent) {
            const bannerTop = celebrationBanner.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (bannerTop < windowHeight && bannerTop > -celebrationBanner.offsetHeight) {
                const progress = 1 - (bannerTop / windowHeight);
                bannerContent.style.transform = `translateY(${progress * 20}px)`;
                bannerContent.style.opacity = Math.min(1, progress + 0.3);
            }
        }
    }
});

// ========== Intersection Observer for Fade-in Animations ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe feature items and banner features
document.addEventListener('DOMContentLoaded', function() {
    const featureItems = document.querySelectorAll('.feature-item');
    const bannerFeatures = document.querySelectorAll('.banner-feature');
    
    featureItems.forEach(item => observer.observe(item));
    bannerFeatures.forEach(feature => observer.observe(feature));
});

// ========== Mouse Move Parallax Effect ==========
document.addEventListener('mousemove', function(e) {
    const gradientOrbs = document.querySelectorAll('.gradient-orb');
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    gradientOrbs.forEach((orb, index) => {
        const speed = (index + 1) * 0.02;
        const x = (mouseX - 0.5) * 100 * speed;
        const y = (mouseY - 0.5) * 100 * speed;
        
        orb.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// ========== Console Welcome Message ==========
console.log('%c🎉 Welcome to Charitha OTT! 🎉', 'font-size: 20px; font-weight: bold; color: #10B981;');
console.log('%cDeveloped by enyaMedia', 'font-size: 14px; color: #3B82F6;');
console.log('%cCreate Freely. Watch Together. Celebrate Stories.', 'font-size: 12px; color: #F59E0B;');


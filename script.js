/**
 * Interactivities for O Poder da Ação Landing Page
 * Toggles FAQ questions, triggers fade-in scroll reveals, and handles navigation.
 */

document.addEventListener('DOMContentLoaded', () => {
    initFaqAccordion();
    initScrollReveal();
    initHeaderScrollEffect();
});

/**
 * Initializes the FAQ Accordion interactive logic.
 * Toggles the expanded height of FAQ items on click.
 */
function initFaqAccordion() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const currentItem = question.parentElement;
            const isActive = currentItem.classList.contains('active');
            
            // Close all active items
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });
            
            // If the clicked item wasn't active, open it
            if (!isActive) {
                currentItem.classList.add('active');
            }
        });
    });
}

/**
 * Initializes the Scroll Reveal intersection observer.
 * Adds a '.revealed' class to elements when they enter the viewport.
 */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    // Once revealed, we don't need to observe it anymore
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1, // trigger when 10% of the element is visible
            rootMargin: '0px 0px -50px 0px' // offset to trigger slightly before/after scroll boundary
        });
        
        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        // Fallback: instantly reveal everything if browser lacks IntersectionObserver support
        revealElements.forEach(element => {
            element.classList.add('revealed');
        });
    }
}

/**
 * Header shadow and background opacity shift on scroll.
 */
function initHeaderScrollEffect() {
    const header = document.querySelector('.main-header');
    
    const handleScroll = () => {
        if (window.scrollY > 20) {
            header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
            header.style.backgroundColor = 'rgba(15, 23, 42, 0.95)';
        } else {
            header.style.boxShadow = 'none';
            header.style.backgroundColor = 'rgba(15, 23, 42, 0.85)';
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run initially
}

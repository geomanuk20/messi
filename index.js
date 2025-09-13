 // Mobile Menu Toggle
        const menuToggle = document.querySelector('.menu-toggle');
        const navLinks = document.querySelector('.nav-links');
        
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    // Close mobile menu if open
                    navLinks.classList.remove('active');
                    
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Scroll animation for all elements
        const animatedElements = document.querySelectorAll('.timeline-item, .trophy-item, .record-item, .gallery-item');
        
        function checkScroll() {
            animatedElements.forEach(element => {
                const position = element.getBoundingClientRect();
                
                // If element is visible in viewport
                if(position.top < window.innerHeight - 100) {
                    element.classList.add('visible');
                }
            });
        }
        
        // Check scroll on load and scroll
        window.addEventListener('load', checkScroll);
        window.addEventListener('scroll', checkScroll);
        
        // Initial check
        checkScroll();
document.addEventListener('DOMContentLoaded', () => {

    // 2. Active Navigation Section Highlighting on Scroll
    const sections = document.querySelectorAll('section.section-card');
    const navLinks = document.querySelectorAll('.nav-link');

    const highlightActiveNav = () => {
        let currentSectionId = 'home';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            // Adjust threshold so that when the element is centered or near the top, it highlights
            if (window.scrollY >= (sectionTop - sectionHeight / 3)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', highlightActiveNav);
    highlightActiveNav(); // Run once initially

    // 3. Scroll Reveal Animation using IntersectionObserver
    const observerOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealOnScroll = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                observer.unobserve(entry.target); // Animates once
            }
        });
    };

    const scrollObserver = new IntersectionObserver(revealOnScroll, observerOptions);

    // Apply reveal class and observe all sections
    sections.forEach((section, index) => {
        // Exclude home section from initial fade-in delay since it's already above the fold
        if (index > 0) {
            section.classList.add('reveal-hidden');
            scrollObserver.observe(section);
        }
    });

    // Also apply observer to grid cards inside about me for staggered effect
    const gridCards = document.querySelectorAll('.grid-card');
    gridCards.forEach((card, index) => {
        card.classList.add('reveal-hidden-card');
        card.style.transitionDelay = `${(index % 2) * 100}ms`;
        
        const cardObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-active-card');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
        
        cardObserver.observe(card);
    });

    // 4. Contact Form Submission & Validation
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Basic inputs extraction
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');
            
            // Basic validation
            if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
                showFormStatus('Please fill in all fields.', 'error');
                return;
            }

            // Construct WhatsApp link
            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const message = messageInput.value.trim();
            
            const formattedMessage = `*New Portfolio Message*\n\n*Name:* ${name}\n*Email:* ${email}\n\n*Message:*\n${message}`;
            const whatsappText = encodeURIComponent(formattedMessage);
            const whatsappLink = `https://wa.me/918610554060?text=${whatsappText}`;

            showFormStatus('Opening WhatsApp...', 'loading');
            
            setTimeout(() => {
                // Trigger the WhatsApp chat redirect
                window.open(whatsappLink, '_blank');
                
                // Transition to successful submission state in UI
                contactForm.innerHTML = `
                    <div class="form-success-container">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="success-icon"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                        <h3 class="success-title">WhatsApp Chat Opened!</h3>
                        <p class="success-message">Thank you for reaching out, ${name}. Your message has been formatted and prepared for delivery in WhatsApp to +91 8610554060.</p>
                        <button type="button" class="btn-submit" id="btnResetForm">Send Another Message</button>
                    </div>
                `;

                // Add reset function
                const btnReset = document.getElementById('btnResetForm');
                if (btnReset) {
                    btnReset.addEventListener('click', () => {
                        window.location.reload();
                    });
                }
            }, 1000);
        });
    }

    // Helper to display status messaging under the submit button
    const showFormStatus = (message, type) => {
        let statusDiv = document.querySelector('.form-status-message');
        if (!statusDiv) {
            statusDiv = document.createElement('div');
            statusDiv.className = 'form-status-message';
            contactForm.appendChild(statusDiv);
        }
        
        statusDiv.textContent = message;
        statusDiv.className = `form-status-message ${type}`;
        
        // Dynamic styling in js for rapid layout validation
        statusDiv.style.textAlign = 'center';
        statusDiv.style.marginTop = '16px';
        statusDiv.style.fontSize = '0.95rem';
        statusDiv.style.fontWeight = '600';
        
        if (type === 'error') {
            statusDiv.style.color = '#ff8080';
        } else if (type === 'loading') {
            statusDiv.style.color = '#e2abab';
        }
    };
});

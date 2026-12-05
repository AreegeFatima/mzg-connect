/* ==========================================================================
   MZG CONNECT – DIGITAL MUZAFFARGARH 2.0
   Interactive Vanilla JavaScript
========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    /* ----------------------------------------------------------------------
       1. NAVIGATION: STICKY SHADOW, MOBILE MENU & ACTIVE LINK HIGHLIGHTING
    ---------------------------------------------------------------------- */
    const navbar = document.getElementById('navbar');
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    // Toggle Mobile Menu
    hamburgerBtn.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('open');
        hamburgerBtn.classList.toggle('active');
        hamburgerBtn.setAttribute('aria-expanded', isOpen);
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            hamburgerBtn.classList.remove('active');
            hamburgerBtn.setAttribute('aria-expanded', 'false');
        });
    });

    // Sticky Shadow & Active Navigation Highlight on Scroll
    function handleScroll() {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        let currentSectionId = '';
        const scrollPosition = window.scrollY + 140;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    // Back-to-top button (bottom-left): appears after scrolling down
    let backToTopBtn = document.getElementById('backToTopBtn');
    if (!backToTopBtn) {
        backToTopBtn = document.createElement('button');
        backToTopBtn.type = 'button';
        backToTopBtn.id = 'backToTopBtn';
        backToTopBtn.className = 'back-to-top';
        backToTopBtn.setAttribute('aria-label', 'Back to top');
        backToTopBtn.title = 'Back to top';
        backToTopBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
        document.body.appendChild(backToTopBtn);
    }
    const getScrollY = () =>
        window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    const setScrollY = (y) => {
        window.scrollTo(0, y);
        document.documentElement.scrollTop = y;
        document.body.scrollTop = y;
    };
    const toggleBackToTop = () => {
        backToTopBtn.classList.toggle('show', getScrollY() > 200);
    };
    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    document.addEventListener('scroll', toggleBackToTop, { passive: true, capture: true });
    window.addEventListener('touchmove', toggleBackToTop, { passive: true });
    toggleBackToTop();

    // Own scroll animation (rAF): works on every mobile browser, no reliance on smooth-scroll support
    let scrollingTop = false;
    backToTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (scrollingTop) return;
        const startY = getScrollY();
        if (startY <= 0) return;
        const html = document.documentElement;
        const prevBehavior = html.style.scrollBehavior;
        html.style.scrollBehavior = 'auto';      // stop CSS smooth-scroll fighting the animation
        scrollingTop = true;
        const duration = Math.min(700, 250 + startY * 0.15);
        const t0 = performance.now();
        const step = (now) => {
            const p = Math.min((now - t0) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setScrollY(Math.round(startY * (1 - eased)));
            if (p < 1) {
                requestAnimationFrame(step);
            } else {
                setScrollY(0);
                html.style.scrollBehavior = prevBehavior;
                scrollingTop = false;
                toggleBackToTop();
            }
        };
        requestAnimationFrame(step);
    });

    /* ----------------------------------------------------------------------
       2. REAL-TIME BUSINESS SEARCH & FILTERING
    ---------------------------------------------------------------------- */
    const searchInput = document.getElementById('businessSearchInput');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    const resetSearchBtn = document.getElementById('resetSearchBtn');
    const businessCards = document.querySelectorAll('.business-card');
    const resultsCount = document.getElementById('resultsCount');
    const noResultsMessage = document.getElementById('noResultsMessage');
    const searchTermDisplay = document.getElementById('searchTermDisplay');
    const footerCategoryLinks = document.querySelectorAll('.footer-categories a[data-filter]');

    function filterBusinesses(query) {
        const normalizedQuery = query.trim().toLowerCase();
        let visibleCount = 0;

        // Show or hide clear button
        if (normalizedQuery.length > 0) {
            clearSearchBtn.classList.add('visible');
        } else {
            clearSearchBtn.classList.remove('visible');
        }

        businessCards.forEach(card => {
            const name = (card.getAttribute('data-name') || '').toLowerCase();
            const category = (card.getAttribute('data-category') || '').toLowerCase();

            if (name.includes(normalizedQuery) || category.includes(normalizedQuery)) {
                card.classList.remove('hidden');
                card.classList.add('visible');
                visibleCount++;
            } else {
                card.classList.add('hidden');
            }
        });

        // Update counter & empty state
        if (visibleCount === 0) {
            noResultsMessage.classList.remove('hidden');
            searchTermDisplay.textContent = query.trim();
            resultsCount.textContent = '0 businesses found';
        } else {
            noResultsMessage.classList.add('hidden');
            resultsCount.textContent =
                normalizedQuery === ''
                    ? `Showing all ${businessCards.length} local businesses`
                    : `Showing ${visibleCount} of ${businessCards.length} businesses`;
        }

        return visibleCount;
    }

    searchInput.addEventListener('input', (e) => {
        filterBusinesses(e.target.value);
    });

    function clearSearch() {
        searchInput.value = '';
        filterBusinesses('');
        searchInput.focus();
    }

    clearSearchBtn.addEventListener('click', clearSearch);
    resetSearchBtn.addEventListener('click', clearSearch);

    // Footer category quick-filter links
    footerCategoryLinks.forEach(link => {
        link.addEventListener('click', () => {
            const filterKeyword = link.getAttribute('data-filter');
            searchInput.value = filterKeyword;
            filterBusinesses(filterKeyword);
        });
    });

    /* ----------------------------------------------------------------------
       3. CONTACT FORM VALIDATION & WHATSAPP SUBMISSION
    ---------------------------------------------------------------------- */
    const contactForm = document.getElementById('contactForm');
    const fullNameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('emailAddress');
    const phoneInput = document.getElementById('phoneNumber');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    const formFeedback = document.getElementById('formFeedback');

    function setFieldError(inputEl, errorElId, message) {
        const errorEl = document.getElementById(errorElId);
        if (message) {
            inputEl.classList.add('invalid');
            errorEl.textContent = message;
            return false;
        } else {
            inputEl.classList.remove('invalid');
            errorEl.textContent = '';
            return true;
        }
    }

    function validateContactForm() {
        let isValid = true;

        const nameVal = fullNameInput.value.trim();
        const emailVal = emailInput.value.trim();
        const phoneVal = phoneInput.value.trim();
        const subjectVal = subjectInput.value.trim();
        const messageVal = messageInput.value.trim();

        if (nameVal.length < 2) {
            isValid = setFieldError(fullNameInput, 'fullNameError', 'Please enter your full name.') && isValid;
        } else {
            setFieldError(fullNameInput, 'fullNameError', '');
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailVal)) {
            isValid = setFieldError(emailInput, 'emailError', 'Please enter a valid email address.') && isValid;
        } else {
            setFieldError(emailInput, 'emailError', '');
        }

        const phoneDigits = phoneVal.replace(/\D/g, '');
        if (phoneDigits.length < 10) {
            isValid = setFieldError(phoneInput, 'phoneError', 'Please enter a valid phone number (e.g., 03017880286).') && isValid;
        } else {
            setFieldError(phoneInput, 'phoneError', '');
        }

        if (subjectVal.length < 3) {
            isValid = setFieldError(subjectInput, 'subjectError', 'Please enter a subject.') && isValid;
        } else {
            setFieldError(subjectInput, 'subjectError', '');
        }

        if (messageVal.length < 10) {
            isValid = setFieldError(messageInput, 'messageError', 'Please write a brief message (at least 10 characters).') && isValid;
        } else {
            setFieldError(messageInput, 'messageError', '');
        }

        return isValid;
    }

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        formFeedback.classList.add('hidden');

        if (!validateContactForm()) {
            return;
        }

        const formattedMessage =
            `Hello MZG Connect!%0A%0A` +
            `*Name:* ${encodeURIComponent(fullNameInput.value.trim())}%0A` +
            `*Email:* ${encodeURIComponent(emailInput.value.trim())}%0A` +
            `*Phone:* ${encodeURIComponent(phoneInput.value.trim())}%0A` +
            `*Subject:* ${encodeURIComponent(subjectInput.value.trim())}%0A` +
            `*Message:* ${encodeURIComponent(messageInput.value.trim())}`;

        const whatsappUrl = `https://wa.me/923017880286?text=${formattedMessage}`;

        formFeedback.textContent = 'Form validated! Opening WhatsApp to send your message directly to MZG Connect...';
        formFeedback.classList.remove('hidden');

        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });

    /* ----------------------------------------------------------------------
       4. FLOATING INTERACTIVE CHATBOT
    ---------------------------------------------------------------------- */
    const chatbotToggleBtn = document.getElementById('chatbotToggleBtn');
    const chatbotCloseBtn = document.getElementById('chatbotCloseBtn');
    const chatbotWindow = document.getElementById('chatbotWindow');
    const chatToggleIcon = document.getElementById('chatToggleIcon');
    const chatbotMessages = document.getElementById('chatbotMessages');
    const chatbotForm = document.getElementById('chatbotForm');
    const chatbotInput = document.getElementById('chatbotInput');
    const quickReplyBtns = document.querySelectorAll('.quick-reply-btn');

    let awaitingBusinessQuery = false;

    function toggleChatbot(forceState) {
        const shouldOpen = typeof forceState === 'boolean'
            ? forceState
            : !chatbotWindow.classList.contains('open');

        chatbotWindow.classList.toggle('open', shouldOpen);
        chatbotWindow.setAttribute('aria-hidden', !shouldOpen);

        if (shouldOpen) {
            chatToggleIcon.classList.remove('fa-comments');
            chatToggleIcon.classList.add('fa-xmark');
            setTimeout(() => chatbotInput.focus(), 200);
        } else {
            chatToggleIcon.classList.remove('fa-xmark');
            chatToggleIcon.classList.add('fa-comments');
        }
    }

    chatbotToggleBtn.addEventListener('click', () => toggleChatbot());
    chatbotCloseBtn.addEventListener('click', () => toggleChatbot(false));

    function appendChatMessage(text, sender = 'bot') {
        const msgDiv = document.createElement('div');
        msgDiv.className = `chat-msg ${sender === 'user' ? 'user-msg' : 'bot-msg'}`;
        const p = document.createElement('p');
        p.textContent = text;
        msgDiv.appendChild(p);
        chatbotMessages.appendChild(msgDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    function scrollToSection(sectionId) {
        const target = document.getElementById(sectionId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    }

    function handleQuickAction(action) {
        if (action === 'explore') {
            appendChatMessage('Explore Businesses', 'user');
            awaitingBusinessQuery = false;
            setTimeout(() => {
                appendChatMessage('Taking you to our local business directory in Muzaffargarh!', 'bot');
                scrollToSection('businesses');
            }, 250);
        } else if (action === 'find') {
            appendChatMessage('Find a Business', 'user');
            awaitingBusinessQuery = true;
            setTimeout(() => {
                appendChatMessage('Please type a business name or category (for example: "Baking", "Clothing", "Makeup", or "Construction") and I will filter the directory for you.', 'bot');
                chatbotInput.focus();
            }, 250);
        } else if (action === 'contact') {
            appendChatMessage('Contact MZG Connect', 'user');
            awaitingBusinessQuery = false;
            setTimeout(() => {
                appendChatMessage('Opening WhatsApp to connect you directly with MZG Connect (03017880286)...', 'bot');
                window.open('https://wa.me/923017880286?text=Hello%20MZG%20Connect!%20I%20need%20assistance.', '_blank', 'noopener,noreferrer');
            }, 250);
        } else if (action === 'register') {
            appendChatMessage('Register My Business', 'user');
            awaitingBusinessQuery = false;
            setTimeout(() => {
                appendChatMessage('Great! Let’s take you to the Contact Us section where you can submit your business details.', 'bot');
                scrollToSection('contact-us');
            }, 250);
        }
    }

    quickReplyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const action = btn.getAttribute('data-action');
            handleQuickAction(action);
        });
    });

    function processBotResponse(userText) {
        const lower = userText.toLowerCase();

        // If user clicked "Find a Business" or entered a search term
        if (awaitingBusinessQuery) {
            awaitingBusinessQuery = false;
            searchInput.value = userText;
            const matches = filterBusinesses(userText);
            scrollToSection('businesses');

            if (matches > 0) {
                appendChatMessage(`Found ${matches} matching business(es) for "${userText}"! I've scrolled to the results for you.`, 'bot');
            } else {
                appendChatMessage(`No businesses matched "${userText}". Try keywords like "Clothing", "Baking", "Beauty", "Handicrafts", or "Gifts".`, 'bot');
            }
            return;
        }

        // Keyword-based intelligent responses
        if (lower.includes('register') || lower.includes('list my business') || lower.includes('add business')) {
            appendChatMessage('You can register your business by filling out the form in our Contact Us section or messaging us on WhatsApp at 03017880286. Scrolling you there now!', 'bot');
            scrollToSection('contact-us');
        } else if (lower.includes('whatsapp') || lower.includes('contact') || lower.includes('phone') || lower.includes('number')) {
            appendChatMessage('You can reach MZG Connect directly on WhatsApp at 03017880286. Click "Contact Us" in the top bar or use the Contact section below!', 'bot');
        } else if (lower.includes('about') || lower.includes('what is mzg')) {
            appendChatMessage('MZG Connect – Digital Muzaffargarh 2.0 is a digital business directory helping local entrepreneurs in Muzaffargarh showcase their products and connect with customers.', 'bot');
            scrollToSection('about-us');
        } else if (lower.includes('salam') || lower.includes('hello') || lower.includes('hi')) {
            appendChatMessage('Wa-Alaikum-Assalam! How can I help you explore local businesses in Muzaffargarh today?', 'bot');
        } else {
            // Treat any business/category keyword as a live directory search
            searchInput.value = userText;
            const matches = filterBusinesses(userText);
            scrollToSection('businesses');

            if (matches > 0) {
                appendChatMessage(`I found ${matches} business(es) matching "${userText}" in our directory and filtered the list for you!`, 'bot');
            } else {
                appendChatMessage(`I couldn't find a direct match for "${userText}". You can browse all 10 local businesses in the Businesses section or message us on WhatsApp at 03017880286.`, 'bot');
                clearSearch();
            }
        }
    }

    chatbotForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = chatbotInput.value.trim();
        if (!text) return;

        appendChatMessage(text, 'user');
        chatbotInput.value = '';

        setTimeout(() => {
            processBotResponse(text);
        }, 300);
    });

    /* ----------------------------------------------------------------------
       5. SUBTLE REVEAL-ON-SCROLL OBSERVER
    ---------------------------------------------------------------------- */
    const revealElements = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: '0px 0px -30px 0px'
            }
        );

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        // Fallback for older browsers
        revealElements.forEach(el => el.classList.add('visible'));
    }

    /* ----------------------------------------------------------------------
       HERO VIDEO: REDUCED MOTION, PAUSE OFF-SCREEN, SOUND TOGGLE
    ---------------------------------------------------------------------- */
    const heroSection = document.getElementById('home');
    const heroVideo = document.querySelector('.hero-video');
    const heroSoundBtn = document.getElementById('heroSoundBtn');

    if (heroSection && heroVideo) {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

        const applyMotionPreference = () => {
            if (reduceMotion.matches) {
                heroVideo.removeAttribute('autoplay');
                heroVideo.pause(); // shows the still poster instead
            } else {
                heroVideo.play().catch(() => {});
            }
        };
        applyMotionPreference();
        if (reduceMotion.addEventListener) {
            reduceMotion.addEventListener('change', applyMotionPreference);
        }

        // Pause when the hero scrolls out of view (saves battery and data)
        if ('IntersectionObserver' in window) {
            new IntersectionObserver((entries) => {
                if (reduceMotion.matches) return;
                entries.forEach((entry) => {
                    if (entry.isIntersecting) heroVideo.play().catch(() => {});
                    else heroVideo.pause();
                });
            }, { threshold: 0.15 }).observe(heroSection);
        }

        // Sound toggle
        if (heroSoundBtn) {
            heroSoundBtn.addEventListener('click', () => {
                heroVideo.muted = !heroVideo.muted;
                const soundOn = !heroVideo.muted;
                heroSoundBtn.setAttribute('aria-pressed', soundOn);
                heroSoundBtn.setAttribute('aria-label', soundOn ? 'Turn video sound off' : 'Turn video sound on');
                heroSoundBtn.innerHTML = soundOn
                    ? '<i class="fa-solid fa-volume-high"></i>'
                    : '<i class="fa-solid fa-volume-xmark"></i>';
                if (soundOn) heroVideo.play().catch(() => {});
            });
        }
    }
});

/* ==========================================================================
   CUTE EXTRAS: stagger, floating bubbles, click sparkles, scroll progress
========================================================================== */
(function () {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Cards pop in one after another (3 per row on desktop)
    document.querySelectorAll('.business-grid .reveal, .features-grid .reveal').forEach((el, i) => {
        el.style.setProperty('--d', (i % 4) * 0.12 + 's');
    });

    // 2. Scroll progress bar
    const bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    const updateBar = () => {
        const max = document.documentElement.scrollHeight - innerHeight;
        bar.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
    };
    addEventListener('scroll', updateBar, { passive: true });
    updateBar();

    if (reduce) return;

    // 3. Floating bubbles in the hero
    const hero = document.getElementById('home');
    if (hero) {
        const colours = ['rgba(118,171,174,.45)', 'rgba(255,87,34,.32)', 'rgba(48,56,65,.18)'];
        for (let i = 0; i < 12; i++) {
            const b = document.createElement('span');
            const size = 8 + Math.random() * 20;
            b.className = 'bubble';
            b.setAttribute('aria-hidden', 'true');
            b.style.cssText =
                `width:${size}px;height:${size}px;left:${Math.random() * 60}%;` +
                `background:${colours[i % 3]};animation-duration:${9 + Math.random() * 9}s;` +
                `animation-delay:${-Math.random() * 12}s`;
            hero.appendChild(b);
        }
    }

    // 4. Sparkle burst when a button is clicked
    const glyphs = ['✦', '♥', '★', '✿'];
    const tints = ['#FF5722', '#76ABAE', '#303841'];
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.btn, .btn-visit, .btn-card-whatsapp, .quick-reply-btn, .btn-nav-whatsapp, .chatbot-toggle')) return;
        for (let i = 0; i < 8; i++) {
            const s = document.createElement('span');
            const angle = (Math.PI * 2 * i) / 8, dist = 34 + Math.random() * 30;
            s.className = 'spark';
            s.textContent = glyphs[i % glyphs.length];
            s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;color:${tints[i % 3]};` +
                `--dx:${Math.cos(angle) * dist}px;--dy:${Math.sin(angle) * dist}px`;
            document.body.appendChild(s);
            setTimeout(() => s.remove(), 800);
        }
    });
})();

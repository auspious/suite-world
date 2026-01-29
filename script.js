document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const preloader = document.getElementById('preloader');
    const header = document.getElementById('header');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const styleForm = document.getElementById('styleConciergeForm');
    const aiRecommendation = document.getElementById('aiRecommendation');
    const recommendationContent = document.getElementById('recommendationContent');
    const tryAgainBtn = document.getElementById('tryAgainBtn');
    const consultationForm = document.getElementById('consultationForm');
    const formSuccess = document.getElementById('formSuccess');

    // Preloader
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
        }, 1500);
    });

    // Navigation Toggle
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Header Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            navMenu.classList.remove('active'); // Close mobile menu on click

            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // AI Style Concierge Logic
    const suitRecommendations = {
        'business': {
            'slim': { title: 'The Modern Executive', desc: 'A sharp, slim-fit Navy or Charcoal suit with peak lapels. Pair with a crisp white shirt and no tie for a modern tech-leader look, or a silk tie for boardrooms.', img: 'assets/executive-collection.png' },
            'regular': { title: 'The Boardroom Classic', desc: 'A timeless classic-fit Charcoal suit. Double-breasted options add authority. Best worn with minimal accessories and black oxfords.', img: 'assets/executive-collection.png' },
            'default': { title: 'The Corporate Power Suit', desc: 'Deep Navy 2-piece wool suit. Versatile, authoritative, and essential for any professional in Harare.', img: 'assets/executive-collection.png' }
        },
        'wedding-groom': {
            'slim': { title: 'The Midnight Tuxedo', desc: 'A midnight blue tuxedo with black satin lapels. Outstanding elegance that stands out from the black-tie crowd.', img: 'assets/wedding-collection.png' },
            'regular': { title: 'The Classic Black Tie', desc: 'Traditional black tuxedo, single button, shawl collar. The definition of timeless sophistication for your big day.', img: 'assets/wedding-collection.png' },
            'default': { title: 'The Royal Wedding', desc: 'Three-piece Morning Suit with grey waistcoat. For the groom who appreciates traditional British tailored elegance.', img: 'assets/wedding-collection.png' }
        },
        'wedding-guest': {
            'default': { title: 'The Celebration Grey', desc: 'A mid-grey wool suit. Festive enough for a wedding but versatile for future potential. Pair with a pastel tie.', img: 'assets/executive-collection.png' }
        },
        'gala': {
            'default': { title: 'The Velvet Statement', desc: 'Black velvet dinner jacket. Luxuriously soft, distinctly premium, and perfect for evening galas in high society.', img: 'assets/wedding-collection.png' }
        },
        'default': {
            'default': { title: 'The Essential Navy', desc: 'A bespoke Navy suit in Italian wool. The most versatile garment a man can own. Perfect for almost any occasion.', img: 'assets/executive-collection.png' }
        }
    };

    if (styleForm) {
        styleForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const eventType = document.getElementById('eventType').value;
            const build = document.getElementById('build').value;

            // Simulating AI "Thinking"
            const submitBtn = styleForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span class="btn-text">Analyzing Profile...</span>';
            submitBtn.disabled = true;

            setTimeout(() => {
                // Get recommendation
                let rec = suitRecommendations['default']['default'];

                if (suitRecommendations[eventType]) {
                    if (suitRecommendations[eventType][build]) {
                        rec = suitRecommendations[eventType][build];
                    } else if (suitRecommendations[eventType]['default']) {
                        rec = suitRecommendations[eventType]['default'];
                    }
                }

                // Render result
                recommendationContent.innerHTML = `
                    <div class="recommendation-result-card">
                        <img src="${rec.img}" alt="${rec.title}" class="result-image">
                        <div class="result-details">
                            <h4>${rec.title}</h4>
                            <p>${rec.desc}</p>
                        </div>
                    </div>
                `;

                // Show result
                styleForm.style.display = 'none';
                aiRecommendation.classList.add('active');

                // Reset button
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
            }, 1200);
        });

        tryAgainBtn.addEventListener('click', () => {
            aiRecommendation.classList.remove('active');
            styleForm.style.display = 'block';
            styleForm.reset();
        });
    }

    // Consultation Form Submission
    if (consultationForm) {
        consultationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = consultationForm.querySelector('button');
            const originalText = btn.innerHTML;

            btn.innerHTML = '<span class="btn-text">Sending Request...</span>';

            setTimeout(() => {
                consultationForm.style.display = 'none';
                formSuccess.style.display = 'block';

                // Scroll to success message
                formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 1000);
        });
    }

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: stop observing once visible
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });

    // --- PREMIUM FEATURES ---

    // Custom Cursor & Spotlight Logic
    const cursorDot = document.createElement('div');
    cursorDot.classList.add('cursor-dot');
    document.body.appendChild(cursorDot);

    const cursorOutline = document.createElement('div');
    cursorOutline.classList.add('cursor-outline');
    document.body.appendChild(cursorOutline);

    const spotlight = document.createElement('div');
    spotlight.classList.add('spotlight-overlay');
    document.body.appendChild(spotlight);

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        // Move Cursor
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Animate Outline with slight delay/drift
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });

        // Update Spotlight
        spotlight.style.setProperty('--x', `${posX}px`);
        spotlight.style.setProperty('--y', `${posY}px`);
    });

    // Bespoke Studio Logic
    const bespokeForm = document.getElementById('bespokeForm');
    const previewImage = document.getElementById('bespokePreviewImage');
    const specsList = document.getElementById('specsList');
    const priceValue = document.getElementById('priceValue');

    const bespokeData = {
        images: {
            'business': {
                'scabal': 'assets/bespoke-navy-business.png',
                'velvet': 'assets/bespoke-black-tuxedo.png', // Fallback/Creative Choice
                'tweed': 'assets/bespoke-grey-check.png',
                'linen': 'assets/bespoke-beige-linen.png',
                'default': 'assets/bespoke-navy-business.png'
            },
            'wedding': {
                'velvet': 'assets/bespoke-black-tuxedo.png',
                'default': 'assets/bespoke-black-tuxedo.png'
            },
            'casual': {
                'tweed': 'assets/bespoke-grey-check.png',
                'linen': 'assets/bespoke-beige-linen.png',
                'default': 'assets/bespoke-grey-check.png'
            },
            'summer': {
                'default': 'assets/bespoke-beige-linen.png'
            }
        },
        prices: {
            'scabal': 1250,
            'velvet': 1450,
            'tweed': 1100,
            'linen': 950
        }
    };

    function updateBespokePreview() {
        if (!bespokeForm) return;

        const formData = new FormData(bespokeForm);
        const occasion = formData.get('occasion');
        const fabric = formData.get('fabric'); // Now gets value from radio
        const lapel = formData.get('lapel');
        const fit = formData.get('fit');
        const buttons = formData.get('buttons');

        // 1. Update Price
        const basePrice = bespokeData.prices[fabric] || 1200;
        // Simple multipliers
        let multiplier = 1;
        if (buttons === 'double') multiplier += 0.1;
        if (occasion === 'wedding') multiplier += 0.15;

        const finalPrice = Math.round(basePrice * multiplier);
        priceValue.textContent = `$${finalPrice.toLocaleString()}`;

        // 2. Update Image
        // Logic: Try Occasion + Fabric -> Occasion Default -> Fabric Default -> Global Default
        let newImageSrc = bespokeData.images['business']['default']; // Global Fallback

        if (bespokeData.images[occasion]) {
            if (bespokeData.images[occasion][fabric]) {
                newImageSrc = bespokeData.images[occasion][fabric];
            } else if (bespokeData.images[occasion]['default']) {
                newImageSrc = bespokeData.images[occasion]['default'];
            }
        } else if (bespokeData.images['business'][fabric]) {
            newImageSrc = bespokeData.images['business'][fabric];
        }

        if (previewImage.getAttribute('src') !== newImageSrc) {
            previewImage.classList.add('changing');
            setTimeout(() => {
                previewImage.src = newImageSrc;
                previewImage.onload = () => {
                    previewImage.classList.remove('changing');
                };
            }, 300);
        }

        // 3. Update Specs List
        // Need to get text from radio buttons for Fabric
        let fabricName = 'Custom Fabric';
        if (fabric === 'scabal') fabricName = "Scabal Super 120s Wool";
        if (fabric === 'velvet') fabricName = "Black Velvet";
        if (fabric === 'tweed') fabricName = "Grey Tweed";
        if (fabric === 'linen') fabricName = "Irish Linen";

        const lapelName = bespokeForm.querySelector(`select[name="lapel"] option[value="${lapel}"]`).text;
        const fitName = bespokeForm.querySelector(`select[name="fit"] option[value="${fit}"]`).text;

        let buttonText = "1 Button";
        if (buttons === '2') buttonText = "2 Buttons";
        if (buttons === 'double') buttonText = "Double Breasted";

        specsList.innerHTML = `
            <li><strong>Occasion:</strong> ${occasion.charAt(0).toUpperCase() + occasion.slice(1)}</li>
            <li><strong>Fabric:</strong> ${fabricName}</li>
            <li><strong>Style:</strong> ${lapelName}, ${buttonText}</li>
            <li><strong>Fit:</strong> ${fitName}</li>
        `;
    }

    if (bespokeForm) {
        bespokeForm.addEventListener('change', updateBespokePreview);
    }
});

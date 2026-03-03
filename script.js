document.addEventListener('DOMContentLoaded', () => {
    AOS.init({ once: true, offset: 100, duration: 800, easing: 'ease-in-out' });

    const splashScreen = document.getElementById('splash-screen');
    setTimeout(() => {
        splashScreen.style.opacity = '0';
        splashScreen.style.visibility = 'hidden';
    }, 2500);

    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
            document.body.classList.add('scrolled-down');
        } else {
            header.classList.remove('scrolled');
            document.body.classList.remove('scrolled-down');
        }
    });

    const mobileMenuIcon = document.getElementById('mobile-menu-icon');
    const navLinks = document.querySelector('.nav-links');

    mobileMenuIcon.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileMenuIcon.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.replace('fa-bars', 'fa-times');
        } else {
            icon.classList.replace('fa-times', 'fa-bars');
        }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', (e) => {
            // If it's a dropdown toggle, don't close the menu, just toggle the dropdown
            if (link.classList.contains('dropbtn')) {
                e.preventDefault();
                const parentLi = link.closest('.dropdown');
                if (parentLi) {
                    parentLi.classList.toggle('active');
                }
                return;
            }

            // For normal links, close the active mobile nav menu
            navLinks.classList.remove('active');
            const icon = mobileMenuIcon.querySelector('i');
            if (icon) {
                icon.classList.replace('fa-times', 'fa-bars');
            }
        });
    });

    // Parallax effect for Hero section
    const heroSection = document.getElementById('hero');
    window.addEventListener('scroll', () => {
        let scrollValue = window.scrollY;
        if (scrollValue < window.innerHeight) {
            heroSection.style.backgroundPositionY = (scrollValue * 0.4) + "px";
        }
    });

    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').substring(1) === current) {
                item.classList.add('active');
            }
        });
    });

    // FAQ Accordion Logic
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            // Close other open items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            // Toggle current item
            item.classList.toggle('active');
        });
    });

    // Newsletter Form Submission Prevent Default
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = newsletterForm.querySelector('input');
            if (input.value) {
                alert('آپ کی سبسکرپشن کامیابی سے درج ہو گئی ہے۔ شکریہ!');
                input.value = '';
            }
        });
    }

    // Box Slideshow Logic
    const boxOffers = [
        {
            icon: 'fa-truck-fast',
            title: 'مفت اور تیز ڈلیوری',
            desc: 'پورے پاکستان میں بغیر کسی اضافی چارجز کے'
        },
        {
            icon: 'fa-check-circle',
            title: 'پریمیم کوالٹی کی ضمانت',
            desc: '100% خالص اور اعلیٰ ترین معیار'
        },
        {
            icon: 'fa-exchange-alt',
            title: 'آسان ریٹرن پالیسی',
            desc: '7 دن کی منی بیک یا ایکسچینج کی سہولت'
        },
        {
            icon: 'fa-gem',
            title: 'مسحور کن خوشبو',
            desc: 'ایسی خوشبو جو آپ کی شخصیت کو چار چاند لگا دے'
        },
        {
            icon: 'fa-box-open',
            title: 'پریمیم پیکیجنگ',
            desc: 'رائل لکنگ باکس جو تحفے کے لیے بہترین ہے'
        }
    ];
    let currentBoxIndex = 0;
    const boxSliderContainer = document.getElementById('offer-slider-container');

    function playNextBoxOffer() {
        if (!boxSliderContainer) return;

        const offer = boxOffers[currentBoxIndex];

        // Create the new box
        const boxDiv = document.createElement('div');
        boxDiv.className = 'offer-box';
        boxDiv.innerHTML = `
            <i class="fas ${offer.icon}"></i>
            <div class="offer-box-content">
                <div class="offer-box-title">${offer.title}</div>
                <div class="offer-box-desc">${offer.desc}</div>
            </div>
        `;

        // Add to container
        boxSliderContainer.appendChild(boxDiv);

        // When the animation finishes, remove element and start next
        boxDiv.addEventListener('animationend', () => {
            boxDiv.remove();
            currentBoxIndex = (currentBoxIndex + 1) % boxOffers.length;
            playNextBoxOffer();
        });
    }

    // Start slider
    setTimeout(playNextBoxOffer, 500);

    // Video Modal Logic
    const openVideoBtn = document.getElementById('openVideoBtn');
    const videoModal = document.getElementById('videoModal');
    const closeVideoBtn = document.querySelector('.close-video');
    const promoVideo = document.getElementById('promoVideo');

    if (openVideoBtn && videoModal && closeVideoBtn && promoVideo) {
        openVideoBtn.addEventListener('click', (e) => {
            e.preventDefault();
            videoModal.classList.add('show');
            if (promoVideo.contentWindow && promoVideo.contentWindow.playCustomVideo) {
                promoVideo.contentWindow.playCustomVideo();
            }
        });

        closeVideoBtn.addEventListener('click', () => {
            videoModal.classList.remove('show');
            if (promoVideo.contentWindow && promoVideo.contentWindow.pauseCustomVideo) {
                promoVideo.contentWindow.pauseCustomVideo();
            }
        });

        // Close on clicking outside the iframe
        videoModal.addEventListener('click', (e) => {
            if (e.target === videoModal) {
                videoModal.classList.remove('show');
                if (promoVideo.contentWindow && promoVideo.contentWindow.pauseCustomVideo) {
                    promoVideo.contentWindow.pauseCustomVideo();
                }
            }
        });
    }
});

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Header Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu when clicking a link
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // Treatment Explorer Logic
    const treatments = {
        implant: {
            title: 'Implantologie Premium',
            text: 'Înlocuirea dinților lipsă cu soluții durabile și estetice, folosind implante din titan de cea mai înaltă calitate și tehnologie de ghidaj digital.'
        },
        orto: {
            title: 'Ortodonție Invizibilă',
            text: 'Alinierea perfectă a dinților folosind aparate dentare moderne, fixe sau mobile (Invisalign), personalizate pentru un confort maxim și rezultate rapide.'
        },
        estetica: {
            title: 'Estetică Dentară',
            text: 'Transformarea zâmbetului prin fațete ceramice ultra-subțiri, albire profesională cu laser și conceptul Digital Smile Design (DSD).'
        },
        canale: {
            title: 'Endodonție la Microscop',
            text: 'Tratamente de canal de înaltă precizie realizate sub microscop operator Zeiss, asigurând salvarea dinților naturali în condiții de siguranță maximă.'
        }
    };

    const treatmentDetail = document.getElementById('treatment-detail');
    const toothPoints = document.querySelectorAll('.tooth-point');

    window.showTreatment = function(type, element) {
        const data = treatments[type];
        if (!data || !treatmentDetail) return;

        // Update active state on diagram
        if (toothPoints) {
            toothPoints.forEach(p => p.classList.remove('active'));
        }
        
        if (element) {
            element.classList.add('active');
        } else {
            // Fallback for initial state or string-only calls
            const activePoint = Array.from(toothPoints).find(p => p.getAttribute('onclick').includes(type));
            if (activePoint) activePoint.classList.add('active');
        }

        // Animate and update text
        treatmentDetail.classList.remove('animate-detail');
        void treatmentDetail.offsetWidth; // Trigger reflow
        
        treatmentDetail.innerHTML = `
            <div class="animate-detail">
                <span style="color:var(--primary); font-weight:800; text-transform:uppercase; font-size:0.85rem; letter-spacing:1px; display:block; margin-bottom:0.5rem">Serviciul Selectat</span>
                <h3>${data.title}</h3>
                <p>${data.text}</p>
                <div style="display:flex; gap:1rem; align-items:center; margin-top:2rem">
                    <a href="programare.html" class="btn-primary" style="font-size:0.9rem; padding: 0.8rem 1.5rem">Programează o consultație</a>
                    <span style="font-weight:700; color:var(--navy); font-size:0.9rem">De la 250 RON</span>
                </div>
            </div>
        `;
    };

    // Before/After Slider Interaction
    const slider = document.getElementById('beforeAfterSlider');
    const afterImg = document.getElementById('afterImg');
    const handle = document.getElementById('sliderHandle');

    if (slider && afterImg && handle) {
        const moveSlider = (e) => {
            const rect = slider.getBoundingClientRect();
            let x = (e.pageX || e.touches[0].pageX) - rect.left - window.scrollX;
            let percent = (x / rect.width) * 100;
            
            if (percent < 0) percent = 0;
            if (percent > 100) percent = 100;

            afterImg.style.width = percent + '%';
            handle.style.left = percent + '%';
        };

        slider.addEventListener('mousemove', moveSlider);
        slider.addEventListener('touchmove', moveSlider);
    }

    // Booking System Interactions
    const days = document.querySelectorAll('.day:not(.empty)');
    days.forEach(day => {
        day.addEventListener('click', function() {
            days.forEach(d => d.classList.remove('active'));
            this.classList.add('active');
        });
    });

    const slots = document.querySelectorAll('.slot');
    slots.forEach(slot => {
        slot.addEventListener('click', function() {
            slots.forEach(s => s.classList.remove('selected'));
            this.classList.add('selected');
        });
    });

    // Smooth Scrolling for Anchors ONLY (starting with #)
    document.querySelectorAll('nav a, .hero-btns a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only prevent default and smooth scroll if it's an anchor on the current page
            if (href.startsWith('#') && href !== '#') {
                e.preventDefault();
                const targetElement = document.querySelector(href);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});

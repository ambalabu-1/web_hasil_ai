document.addEventListener('DOMContentLoaded', function() {

    // ======== ANIMASI FADE-IN SAAT SCROLL ========
    const sections = document.querySelectorAll('.section-container');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // ======== EFEK PARALLAX UNTUK BACKGROUND ========
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('body::before');
        const speed = scrolled * 0.5;
        
        // Update CSS custom property untuk parallax effect
        document.documentElement.style.setProperty('--scroll-y', `${speed}px`);
    });

    // ======== ANIMASI TYPING EFFECT UNTUK JUDUL ========
    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }

    // Terapkan typing effect ke judul utama
    const mainTitle = document.querySelector('#beranda h1');
    if (mainTitle) {
        const originalText = mainTitle.textContent;
        setTimeout(() => {
            typeWriter(mainTitle, originalText, 150);
        }, 1000);
    }

    // ======== ANIMASI HOVER UNTUK KARTU ========
    const cards = document.querySelectorAll('#tentang, #proyek, #kontak');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(102, 126, 234, 0.3)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 8px 32px rgba(31, 38, 135, 0.37)';
        });
    });

    // ======== EFEK CURSOR CUSTOM ========
    // Animasi cursor telah dihilangkan sesuai permintaan

    // ======== ANIMASI SMOOTH SCROLL UNTUK NAVIGASI ========
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Tambahkan efek highlight sementara
                targetSection.style.background = 'rgba(102, 126, 234, 0.1)';
                setTimeout(() => {
                    targetSection.style.background = '';
                }, 2000);
            }
        });
    });

    // ======== ANIMASI LOADING SCREEN ========
    const loadingScreen = document.createElement('div');
    loadingScreen.className = 'loading-screen';
    loadingScreen.innerHTML = `
        <div class="loading-content">
            <div class="loading-spinner"></div>
            <h2>Loading Portfolio...</h2>
        </div>
    `;
    document.body.appendChild(loadingScreen);

    // CSS untuk loading screen
    const loadingStyles = `
        .loading-screen {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #0c0c1d 0%, #1a1a2e 50%, #16213e 100%);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
            transition: opacity 0.5s ease, visibility 0.5s ease;
        }
        
        .loading-content {
            text-align: center;
            color: white;
        }
        
        .loading-spinner {
            width: 50px;
            height: 50px;
            border: 3px solid rgba(102, 126, 234, 0.3);
            border-top: 3px solid #667eea;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin: 0 auto 20px;
        }
        
        .loading-screen.hidden {
            opacity: 0;
            visibility: hidden;
        }
        
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;

    const loadingStyleSheet = document.createElement('style');
    loadingStyleSheet.textContent = loadingStyles;
    document.head.appendChild(loadingStyleSheet);

    // Sembunyikan loading screen setelah 2 detik
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        setTimeout(() => {
            loadingScreen.remove();
        }, 500);
    }, 2000);

    // ======== ANIMASI FLOATING ELEMENTS ========
    function createFloatingElement() {
        const element = document.createElement('div');
        element.className = 'floating-element';
        
        const size = Math.random() * 10 + 5;
        const left = Math.random() * 100;
        const animationDuration = Math.random() * 10 + 10;
        const opacity = Math.random() * 0.5 + 0.1;
        
        element.style.cssText = `
            position: fixed;
            width: ${size}px;
            height: ${size}px;
            background: radial-gradient(circle, rgba(102, 126, 234, ${opacity}) 0%, transparent 70%);
            border-radius: 50%;
            left: ${left}%;
            bottom: -20px;
            pointer-events: none;
            z-index: 1;
            animation: floatUp ${animationDuration}s linear infinite;
        `;
        
        document.body.appendChild(element);
        
        setTimeout(() => {
            element.remove();
        }, animationDuration * 1000);
    }

    // CSS untuk floating elements
    const floatingStyles = `
        @keyframes floatUp {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;

    const floatingStyleSheet = document.createElement('style');
    floatingStyleSheet.textContent = floatingStyles;
    document.head.appendChild(floatingStyleSheet);

    // Buat floating elements secara berkala
    setInterval(createFloatingElement, 3000);

    // ======== EFEK GLITCH UNTUK JUDUL ========
    function addGlitchEffect() {
        const title = document.querySelector('#beranda h1');
        if (title) {
            title.classList.add('glitch');
            setTimeout(() => {
                title.classList.remove('glitch');
            }, 500);
        }
    }

    // CSS untuk efek glitch
    const glitchStyles = `
        .glitch {
            position: relative;
            animation: glitch 0.3s ease-in-out;
        }
        
        .glitch::before,
        .glitch::after {
            content: attr(data-text);
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
        }
        
        .glitch::before {
            animation: glitch-1 0.3s ease-in-out;
            color: #ff0000;
            z-index: -1;
        }
        
        .glitch::after {
            animation: glitch-2 0.3s ease-in-out;
            color: #00ffff;
            z-index: -2;
        }
        
        @keyframes glitch {
            0%, 100% { transform: translate(0); }
            20% { transform: translate(-2px, 2px); }
            40% { transform: translate(-2px, -2px); }
            60% { transform: translate(2px, 2px); }
            80% { transform: translate(2px, -2px); }
        }
        
        @keyframes glitch-1 {
            0%, 100% { transform: translate(0); }
            20% { transform: translate(2px, -2px); }
            40% { transform: translate(-2px, 2px); }
            60% { transform: translate(-2px, -2px); }
            80% { transform: translate(2px, 2px); }
        }
        
        @keyframes glitch-2 {
            0%, 100% { transform: translate(0); }
            20% { transform: translate(-2px, -2px); }
            40% { transform: translate(2px, -2px); }
            60% { transform: translate(2px, 2px); }
            80% { transform: translate(-2px, 2px); }
        }
    `;

    const glitchStyleSheet = document.createElement('style');
    glitchStyleSheet.textContent = glitchStyles;
    document.head.appendChild(glitchStyleSheet);

    // Terapkan efek glitch secara acak
    setInterval(addGlitchEffect, 15000);

    // ======== NAVBAR SCROLL EFFECT ========
    const header = document.querySelector('.header');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollY = currentScrollY;
    });

    console.log('🚀 Portfolio loaded with advanced animations!');
    
    // ======== IMAGE MODAL FUNCTIONALITY ========
    console.log('Setting up image modal functionality...');
    
    // Check if modal exists
    const modal = document.getElementById('imageModal');
    if (!modal) {
        console.error('Modal HTML not found! Please check your HTML structure.');
        return;
    }
    
    console.log('Modal found:', modal);
    
    // Add click handlers to project images
    const proyekImages = document.querySelectorAll('.proyek-image');
    console.log('Found proyek images:', proyekImages.length);
    
    proyekImages.forEach((imageContainer, index) => {
        console.log(`Setting up image ${index + 1}:`, imageContainer);
        
        // Add click event listener
        imageContainer.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Image container clicked:', this);
            
            const img = this.querySelector('.project-img');
            if (img) {
                const imageSrc = img.src;
                const caption = img.alt;
                console.log('Opening modal for:', imageSrc, caption);
                openModal(imageSrc, caption);
            } else {
                console.error('No image found in container');
            }
        });
        
        // Add touch support for mobile
        let touchStartTime = 0;
        
        imageContainer.addEventListener('touchstart', function() {
            touchStartTime = Date.now();
        });
        
        imageContainer.addEventListener('touchend', function(e) {
            const touchEndTime = Date.now();
            const touchDuration = touchEndTime - touchStartTime;
            
            if (touchDuration < 200) {
                e.preventDefault();
                const img = this.querySelector('.project-img');
                if (img) {
                    openModal(img.src, img.alt);
                }
            }
        });
    });
    
    // Add click outside to close functionality
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Add escape key to close
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const modal = document.getElementById('imageModal');
            if (modal && modal.style.display === 'block') {
                closeModal();
            }
        }
    });
    
    console.log('Image modal setup complete');
});

// ======== MODAL FUNCTIONS ========
function openModal(imageSrc, caption) {
    console.log('🖼️ Opening modal with:', imageSrc, caption);
    
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');
    
    if (!modal || !modalImage || !modalCaption) {
        console.error('❌ Modal elements not found!');
        console.log('Modal:', modal);
        console.log('ModalImage:', modalImage);
        console.log('ModalCaption:', modalCaption);
        alert('Modal tidak ditemukan! Pastikan HTML sudah benar.');
        return;
    }
    
    // Show modal with proper display and opacity
    modal.style.display = 'block';
    modal.style.opacity = '1';
    modal.classList.add('modal-open');
    
    // Set image source and caption
    modalImage.src = imageSrc;
    modalCaption.textContent = caption;
    
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
    
    console.log('✅ Modal opened successfully');
    console.log('Modal display:', window.getComputedStyle(modal).display);
    console.log('Modal opacity:', window.getComputedStyle(modal).opacity);
    console.log('Modal z-index:', window.getComputedStyle(modal).zIndex);
}

function closeModal() {
    console.log('🔒 Closing modal');
    
    const modal = document.getElementById('imageModal');
    if (!modal) {
        console.error('❌ Modal not found!');
        return;
    }
    
    // Remove animation class and hide modal
    modal.classList.remove('modal-open');
    modal.style.opacity = '0';
    
    // Hide modal after animation
    setTimeout(() => {
        modal.style.display = 'none';
    }, 300);
    
    // Restore body scroll
    document.body.style.overflow = 'auto';
    
    console.log('✅ Modal closed successfully');
}

// Make functions globally available
window.openModal = openModal;
window.closeModal = closeModal;

// ======== LANGUAGE SYSTEM INITIALIZATION ========
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing language system...');
    
    // Wait a bit for translations.js to load
    setTimeout(() => {
        if (typeof initializeLanguage === 'function') {
            initializeLanguage();
            console.log('🌐 Language system initialized successfully');
        } else {
            console.error('❌ Language system not loaded properly');
        }
    }, 100);
});
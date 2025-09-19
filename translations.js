// ======== TRANSLATIONS DATA ========
const translations = {
    id: {
        // Page title
        'page-title': 'Portofolio | Ibnu Alfikri',
        
        // Navigation
        'nav-logo': 'Portofolio Saya',
        'nav-home': 'Beranda',
        'nav-about': 'Tentang Saya',
        'nav-projects': 'Proyek',
        'nav-contact': 'Kontak',
        
        // Home section
        'home-subtitle': 'Prodi Teknologi Rekayasa Perangkat Lunak',
        'home-university': 'Mahasiswa Politeknik Negeri Padang',
        
        // About section
        'about-title': 'Tentang Saya',
        'about-desc1': '"Saya adalah seorang anak muda yang suka belajar banyak hal tentang teknologi, saya mempunyai hobi seperti <strong>membuat robot</strong>, <strong>proyek IoT</strong>, <strong>bermain game</strong>, <strong>membuat game</strong>, <strong>membuat aplikasi</strong>, <strong>machine learning with IoT</strong> dan <strong>membuat web</strong> juga, tetapi hal tersebut tidak akan bisa saya lakukan dengan mulus tanpa <strong><u>AI</u></strong>, sehingga saya begitu sangat tertarik dengan <strong><u>AI</u></strong> dan ingin sekali untuk belajar dengan <strong><u>AI</u></strong> lebih dalam."',
        'about-desc2': '"Tidak hanya tentang ilmu, saya juga mempunyai hobi dalam bidang olahraga seperti <strong>olahraga angkat berat</strong> dan <strong>panco</strong>."',
        'timeline-start': 'Merintis',
        'timeline-goal': 'Membuka Lapangan Pekerjaan',
        'about-vision': '"Saya sangat ingin untuk membuka perusahaan sendiri agar saya bisa memberi pekerjaan kepada orang banyak yang membutuhkan pekerjaan."',
        
        // Biodata section
        'biodata-title': 'Biodata Saya',
        'biodata-city': 'Asal Kota',
        'biodata-birth': 'Tanggal Lahir',
        'biodata-birth-date': '11 Desember 2005',
        'education-title': 'Riwayat Pendidikan',
        'education-elementary': 'SD',
        'education-junior': 'SMP',
        'education-vocational': 'SMK',
        'education-vocational-major': 'Teknik Elektronika Industri',
        'education-college': 'Kuliah',
        'education-college-major': 'Teknologi Rekayasa Perangkat Lunak',
        
        // Projects section
        'projects-title': 'Proyek Saya',
        'image-overlay-text': 'Klik untuk memperbesar',
        'project-game-desc': 'Membuat game dengan <strong>Unity Engine</strong>',
        'project-game2-desc': 'Membuat game dengan <strong>Unreal Engine</strong>',
        'project-mobile-desc': 'Aplikasi pengontrol mikrokontroller dengan <strong>Flutter</strong>',
        'project-iot-desc': 'Proyek <strong>Internet of Things</strong>',
        'projects-note': '"Untuk robotik dan machine learning saya tidak ada gambarnya, dan saya malas untuk memfoto ulang, sekian terimakasih ^^:)"',
        
        // Contact section
        'contact-title': 'Hubungi Saya',
        'contact-desc': 'Jika anda ingin berdonasi, silahkan chat saya melalui WhatsApp.',
        'contact-button': 'Donasi via WhatsApp',
        
        // Footer
        'footer-text': '&copy; 2025 Ibnu Alfikri. Dibuat dengan ❤️ dan sahabatku AI.'
    },
    
    en: {
        // Page title
        'page-title': 'Portfolio | Ibnu Alfikri',
        
        // Navigation
        'nav-logo': 'My Portfolio',
        'nav-home': 'Home',
        'nav-about': 'About Me',
        'nav-projects': 'Projects',
        'nav-contact': 'Contact',
        
        // Home section
        'home-subtitle': 'Software Engineering Technology Program',
        'home-university': 'Student at Politeknik Negeri Padang',
        
        // About section
        'about-title': 'About Me',
        'about-desc1': '"I am a young person who loves learning many things about technology. I have hobbies such as <strong>making robots</strong>, <strong>IoT projects</strong>, <strong>playing games</strong>, <strong>making games</strong>, <strong>making applications</strong>, <strong>machine learning with IoT</strong> and <strong>making websites</strong> too, but I wouldn\'t be able to do all of this smoothly without <strong><u>AI</u></strong>, so I am very interested in <strong><u>AI</u></strong> and really want to learn more deeply about <strong><u>AI</u></strong>."',
        'about-desc2': '"Not only about knowledge, I also have hobbies in sports such as <strong>weightlifting</strong> and <strong>arm wrestling</strong>."',
        'timeline-start': 'Starting',
        'timeline-goal': 'Creating Job Opportunities',
        'about-vision': '"I really want to open my own company so I can provide jobs for many people who need work."',
        
        // Biodata section
        'biodata-title': 'My Biodata',
        'biodata-city': 'City of Origin',
        'biodata-birth': 'Date of Birth',
        'biodata-birth-date': 'December 11, 2005',
        'education-title': 'Educational Background',
        'education-elementary': 'Elementary School',
        'education-junior': 'Junior High School',
        'education-vocational': 'Vocational High School',
        'education-vocational-major': 'Industrial Electronics Engineering',
        'education-college': 'College',
        'education-college-major': 'Software Engineering Technology',
        
        // Projects section
        'projects-title': 'My Projects',
        'image-overlay-text': 'Click to enlarge',
        'project-game-desc': 'Creating games with <strong>Unity Engine</strong>',
        'project-game2-desc': 'Creating games with <strong>Unreal Engine</strong>',
        'project-mobile-desc': 'Microcontroller control application with <strong>Flutter</strong>',
        'project-iot-desc': '<strong>Internet of Things</strong> project',
        'projects-note': '"For robotics and machine learning, I don\'t have the images, and I\'m too lazy to take photos again, thank you ^^:)"',
        
        // Contact section
        'contact-title': 'Contact Me',
        'contact-desc': 'If you want to donate, please chat with me via WhatsApp.',
        'contact-button': 'Donate via WhatsApp',
        
        // Footer
        'footer-text': '&copy; 2025 Ibnu Alfikri. Made with ❤️ and my AI friend.'
    }
};

// ======== LANGUAGE FUNCTIONS ========
let currentLanguage = 'id';

function changeLanguage(lang) {
    currentLanguage = lang;
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;
    
    // Update all elements with data-lang-key
    const elements = document.querySelectorAll('[data-lang-key]');
    elements.forEach(element => {
        const key = element.getAttribute('data-lang-key');
        if (translations[lang] && translations[lang][key]) {
            element.innerHTML = translations[lang][key];
        }
    });
    
    // Update active language button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        }
    });
    
    // Save language preference
    localStorage.setItem('preferred-language', lang);
    
    console.log(`🌐 Language changed to: ${lang.toUpperCase()}`);
}

function initializeLanguage() {
    // Get saved language preference or default to Indonesian
    const savedLang = localStorage.getItem('preferred-language') || 'id';
    changeLanguage(savedLang);
    
    // Add event listeners to language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            changeLanguage(lang);
            
            // Add click animation
            btn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                btn.style.transform = '';
            }, 150);
        });
    });
    
    console.log('🌐 Language system initialized');
}

// Export functions for use in main script
window.changeLanguage = changeLanguage;
window.initializeLanguage = initializeLanguage;
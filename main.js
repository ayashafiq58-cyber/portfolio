
        const sections = document.querySelectorAll('section');
        const observerOptions = { threshold: 0.1 };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('opacity-100');
                    entry.target.style.transform = "translateY(0)";
                }
            });
        }, observerOptions);

        sections.forEach(section => {
            section.style.transition = "all 0.8s ease-out";
            section.style.transform = "translateY(20px)";
            section.classList.add('opacity-0');
            observer.observe(section);
        });

        const darkModeToggle = document.getElementById('darkModeToggle');
const themeIcon = document.getElementById('themeIcon');
const Body = document.body;

// فحص إذا كان المستخدم قد اختار وضعاً معيناً سابقاً
if (localStorage.getItem('theme') === 'light') {
    body.classList.add('light-mode');
    themeIcon.classList.replace('fa-moon', 'fa-sun');
}

darkModeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    
    // تغيير الأيقونة وحفظ الحالة
    if (body.classList.contains('light-mode')) {
        themeIcon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('theme', 'light');
    } else {
        themeIcon.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('theme', 'dark');
    }
});

const langToggle = document.getElementById('langToggle');
const body = document.body;

// قاموس بسيط للنصوص (يمكنك توسيعه)
const translations = {
    en: {
        home: "Home",
        about: "About",
        contact: "Contact Me",
        hi: "Hello World! I'm",
        cta: "Let's Talk"
    },
    ar: {
        home: "الرئيسية",
        about: "من أنا",
        contact: "تواصل معي",
        hi: "أهلاً بك! أنا",
        cta: "لنبدأ التحدث"
    }
};

// lang 
langToggle.addEventListener('click', () => {
    body.classList.toggle('rtl');
    
    if (body.classList.contains('rtl')) {
        langToggle.innerText = 'EN';
        updateText('ar');
        localStorage.setItem('lang', 'ar');
    } else {
        langToggle.innerText = 'AR';
        updateText('en');
        localStorage.setItem('lang', 'en');
    }
});

function updateText(lang) {
    // مثال لتغيير العناصر التي تمتلك Data Attribute
    // أضيفي data-key="home" مثلاً لكل رابط في الناف بار
    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        element.innerText = translations[lang][key];
    });
}
 
 
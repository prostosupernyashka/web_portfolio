// DOM Elements
const themeToggle = document.getElementById('themeToggle');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioGrid = document.querySelector('.portfolio-grid');
const contactForm = document.getElementById('contactForm');
const skillBars = document.querySelectorAll('.level-bar');

// Portfolio Data
const portfolioItems = [
    {
        id: 1,
        title: "3D Локация",
        category: "3d",
        description: "Стилизованная реализация локации",
        tools: "Blender, Cycles Render",
        image: "images/3dloc.jpg"
    },
    {
        id: 2,
        title: "Цифровые иллюстрации",
        category: "illustration",
        description: "Cерия портретных иллюстраций",
        tools: "Adobe Photoshop, Procreate",
        image: "images/Иллюстрация.jpg"
    },
    {
        id: 3,
        title: "Дизайн сайта",
        category: "web",
        description: "Магазин украшений",
        tools: "Figma, Adobe XD",
        image: "images/Веб.png"
    },
    {
        id: 4,
        title: "3D Персонаж",
        category: "3d",
        description: "Низкополигональная модель",
        tools: "Blender, Substance Painter",
        image: "images/3d.png"
    },
    {
        id: 5,
        title: "Комикс",
        category: "illustration",
        description: "Комикс",
        tools: "Procreate",
        image: "images/komi.jpg"
    },
    {
        id: 6,
        title: "UI/UX Дизайн",
        category: "web",
        description: "Мобильное приложение",
        tools: "Figma, Principle",
        image: "images/web.png"
    }
];

// Theme Toggle
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.classList.toggle('dark-theme', savedTheme === 'dark');
    updateThemeIcon();
}

function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeIcon();
}

function updateThemeIcon() {
    const icon = themeToggle.querySelector('i');
    if (document.body.classList.contains('dark-theme')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// Mobile Menu
function toggleMenu() {
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
}

// Smooth Scroll
function initSmoothScroll() {
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Close mobile menu if open
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
                
                // Scroll to section
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update active link
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
}

// Portfolio Filter
function initPortfolioFilter() {
    // Render portfolio items
    renderPortfolioItems(portfolioItems);
    
    // Filter functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter items
            const filter = this.dataset.filter;
            const filteredItems = filter === 'all' 
                ? portfolioItems 
                : portfolioItems.filter(item => item.category === filter);
            
            renderPortfolioItems(filteredItems);
        });
    });
}

function renderPortfolioItems(items) {
    portfolioGrid.innerHTML = '';
    
    items.forEach(item => {
        const portfolioItem = document.createElement('div');
        portfolioItem.className = 'portfolio-item';
        portfolioItem.dataset.category = item.category;
        
        portfolioItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="portfolio-image">
            <div class="portfolio-overlay">
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                <small>${item.tools}</small>
            </div>
        `;
        
        portfolioGrid.appendChild(portfolioItem);
    });
}

// Animate Skill Bars
function animateSkillBars() {
    skillBars.forEach(bar => {
        const level = bar.dataset.level;
        bar.style.width = `${level}%`;
    });
}

// Contact Form
function initContactForm() {
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Here you would typically send the data to a server
        console.log('Form submitted:', data);
        
        // Show success message
        alert('Сообщение отправлено! Я свяжусь с вами в ближайшее время.');
        this.reset();
    });
}

// Intersection Observer for animations
function initIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Observe elements
    document.querySelectorAll('.skill-category, .portfolio-item, .contact-card').forEach(el => {
        observer.observe(el);
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize theme
    initTheme();
    themeToggle.addEventListener('click', toggleTheme);
    
    // Initialize mobile menu
    menuToggle.addEventListener('click', toggleMenu);
    
    // Initialize smooth scroll
    initSmoothScroll();
    
    // Initialize portfolio
    initPortfolioFilter();
    
    // Initialize contact form
    initContactForm();
    
    // Initialize skill bars animation
    setTimeout(animateSkillBars, 500);
    
    // Initialize intersection observer
    initIntersectionObserver();
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.nav-menu') && !e.target.closest('.menu-toggle')) {
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Update active nav link on scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section');
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
});

// Handle window resize
window.addEventListener('resize', function() {
    if (window.innerWidth > 991.98) {
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
});
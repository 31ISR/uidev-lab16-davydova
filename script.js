const popupOverlay = document.getElementById('popup-overlay');
const showPopupBtn = document.getElementById('show-popup');
const closePopupBtn = document.querySelector('.popup-close');

showPopupBtn.addEventListener('click', () => {
    popupOverlay.classList.add('show');
    document.body.style.overflow = 'hidden';
});

closePopupBtn.addEventListener('click', () => {
    popupOverlay.classList.remove('show');
    document.body.style.overflow = 'auto';
});

popupOverlay.addEventListener('click', (e) => {
    if (e.target === popupOverlay) {
        popupOverlay.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
});

document.querySelectorAll('.accordion-header').forEach((header) => {
    header.addEventListener('click', () => {
        const content = header.nextElementSibling;
        const isActive = header.classList.contains('active');
        
        document.querySelectorAll('.accordion-header.active').forEach(otherHeader => {
            if (otherHeader !== header) {
                otherHeader.classList.remove('active');
                otherHeader.nextElementSibling.style.maxHeight = null;
            }
        });
        
        header.classList.toggle('active');
        content.style.maxHeight = header.classList.contains('active') ? content.scrollHeight + 'px' : null;
    });
    
    if (header === document.querySelectorAll('.accordion-header')[0]) {
        header.classList.add('active');
        header.nextElementSibling.style.maxHeight = header.nextElementSibling.scrollHeight + 'px';
    }
});


document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tabId = btn.getAttribute('data-tab');
        
        document.querySelectorAll('.tab-btn, .tab-content').forEach(el => el.classList.remove('active'));
        
        btn.classList.add('active');
        document.getElementById(tabId).classList.add('active');
    });
});

document.querySelectorAll('.tooltip').forEach(tooltip => {
    const tooltipText = tooltip.querySelector('.tooltip-text');
    
    tooltip.addEventListener('mouseenter', () => {
        tooltipText.style.display = 'block';
        tooltipText.style.opacity = '1';
    });
    
    tooltip.addEventListener('mouseleave', () => {
        tooltipText.style.display = 'none';
        tooltipText.style.opacity = '0';
    });
});

const slider = document.querySelector('.slider');
const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

function showSlide(n) {
    currentSlide = (n + slides.length) % slides.length;
    slider.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    document.querySelectorAll('.slider-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });
}


document.querySelector('.slider-arrow-right').addEventListener('click', () => showSlide(currentSlide + 1));
document.querySelector('.slider-arrow-left').addEventListener('click', () => showSlide(currentSlide - 1));

document.querySelectorAll('.slider-dot').forEach((dot, i) => {
    dot.addEventListener('click', () => showSlide(i));
});


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

showSlide(0);
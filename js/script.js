const catalogBtn = document.querySelector('.btn-catalog');
const catalogDropdown = document.querySelector('.catalog-dropdown');
catalogBtn.addEventListener('click', (e) =>{
    e.stopPropagation();
    catalogDropdown.classList.toggle('active');
});

document.addEventListener('click', (e) =>{
    if(!catalogDropdown.contains(e.target) && !catalogBtn.contains(e.target)){
        catalogDropdown.classList.remove('active');
    }
});

const userIcon = document.querySelectorAll('.icon-item')[0];
const cartIcon = document.querySelectorAll('.icon-item')[2];
const loginModal = document.getElementById('login-modal');
const cartModal = document.getElementById('cart-modal');
const closeBtn = document.querySelectorAll('.modal-close');
userIcon.addEventListener('click', () => loginModal.classList.add('active'));
cartIcon.addEventListener('click', () => cartModal.classList.add('active'));
closeBtn.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.target.closest('.modal-overlay').classList.remove('active');
    });
});
document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.classList.remove('active');
        }
    });
});

// Данные для слайдов
const slides = [
    {
        title: "Сцепление в сборе",
        subtitle: "0AMCLUTCH",
        price: "14 499,99 ₽",
        oldPrice: "18 550,99 ₽",
        img: "svg/avt-zap_main_page_v01 (1) 1.png"
    },
    {
        title: "Комплект фрикционных дисков",
        subtitle: "BW-SP-2 SONNAX",
        price: "4 430 ₽",
        oldPrice: "5 430 ₽",
        img: "svg/product-2.png" 
    },
    {
        title: "Обгонная муфта",
        subtitle: "Гидротрансформатор",
        price: "7 200 ₽",
        oldPrice: "9 000 ₽",
        img: "svg/avt-zap_main_page_v01 (1)йцу 5.png" 
    }
];

let currentSlide = 0;

// Находим элементы
const heroTitle = document.querySelector('.hero-txt h1');
const heroSubtitle = document.querySelector('.hero-txt .subtitle');
const heroPriceMain = document.querySelector('.price-main');
const heroPriceOld = document.querySelector('.price-old');
const heroImg = document.querySelector('.hero-img');
const dots = document.querySelectorAll('.dots span');
const prevBtn = document.querySelector('.arrow-btn.left');
const nextBtn = document.querySelector('.arrow-btn.right');

// Функция обновления слайда
function updateSlider(index) {
    const slide = slides[index];
    
    heroTitle.textContent = slide.title;
    heroSubtitle.textContent = slide.subtitle;
    heroPriceMain.textContent = slide.price;
    heroPriceOld.textContent = slide.oldPrice;
    heroImg.src = slide.img;

    // Обновляем активную точку
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

// Клик по стрелкам
nextBtn.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % slides.length; // Зацикливаем
    updateSlider(currentSlide);
});

prevBtn.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateSlider(currentSlide);
});

// Клик по точкам
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentSlide = index;
        updateSlider(currentSlide);
    });
});

const tabs = document.querySelectorAll('.tab');
const cards = document.querySelectorAll('.product-card');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const isSellTab = tab.textContent.trim() === 'Акции';

        cards.forEach(card => {
            if (isSellTab) {
                if (card.classList.contains('all-card')) {
                    card.style.display = 'none';
                } else {
                    card.style.display = 'flex';
                }
            } else {
                card.style.display = 'flex';
            }
        });
    });
});

document.querySelectorAll('.btn-heart').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        btn.classList.toggle('active');
    });
});

document.querySelectorAll('.nav-toggle').forEach(item => {
    item.addEventListener('click', () => {
        item.classList.toggle('open');
    });
});
// Non-blocking Google Fonts loading (keeps menu & scripts independent of font CDN speed)
const fontStylesheet = document.createElement('link');
fontStylesheet.rel = 'stylesheet';
fontStylesheet.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Unbounded:wght@400;700&display=swap';
fontStylesheet.addEventListener('load', () => {
    if (typeof updateStickyOffsets === 'function') {
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(updateStickyOffsets);
        else updateStickyOffsets();
    }
});
document.head.appendChild(fontStylesheet);

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// MOBILE NAVIGATION
const header = document.querySelector('header');
const burgerBtn = document.getElementById('burgerBtn');
const mainNav = document.getElementById('mainNav');

function closeMobileNav() {
    if (!mainNav.classList.contains('open')) return;
    mainNav.classList.remove('open');
    document.body.classList.remove('nav-open');
    burgerBtn.setAttribute('aria-expanded', 'false');
    burgerBtn.setAttribute('aria-label', 'Открыть меню');
}

burgerBtn.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    document.body.classList.toggle('nav-open', isOpen);
    burgerBtn.setAttribute('aria-expanded', String(isOpen));
    burgerBtn.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
});

mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMobileNav);
});

header.querySelector('.logo').addEventListener('click', closeMobileNav);

document.addEventListener('click', (event) => {
    if (mainNav.classList.contains('open') && !header.contains(event.target)) {
        closeMobileNav();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMobileNav();
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 768) closeMobileNav();
});

// ROUTE PROVIDER DIALOG
const routeDialog = document.getElementById('routeDialog');
const routeBtn = document.getElementById('routeBtn');
const routeDialogClose = document.getElementById('routeDialogClose');

if (routeDialog && routeBtn && routeDialogClose) {
    routeBtn.addEventListener('click', () => {
        if (routeDialog.open) return;
        routeDialog.showModal();
        document.body.classList.add('modal-open');
    });

    routeDialogClose.addEventListener('click', () => routeDialog.close());

    routeDialog.addEventListener('close', () => {
        document.body.classList.remove('modal-open');
    });

    routeDialog.addEventListener('click', (event) => {
        if (event.target !== routeDialog) return;
        const rect = routeDialog.getBoundingClientRect();
        const inside = event.clientX >= rect.left && event.clientX <= rect.right &&
                       event.clientY >= rect.top && event.clientY <= rect.bottom;
        if (!inside) routeDialog.close();
    });

    routeDialog.querySelectorAll('.route-provider').forEach(link => {
        link.addEventListener('click', () => routeDialog.close());
    });
}

// SPARKS
const heroSection = document.getElementById('heroSection');
function createSpark() {
    const spark = document.createElement('div');
    spark.classList.add('spark');
    spark.style.left = `${Math.random() * 100}%`;
    const size = Math.random() * 3 + 2;
    spark.style.width = `${size}px`;
    spark.style.height = `${size}px`;
    spark.style.setProperty('--drift', `${(Math.random() - 0.5) * 80}px`);
    const duration = Math.random() * 1.5 + 2;
    spark.style.animationDuration = `${duration}s`;
    heroSection.appendChild(spark);
    setTimeout(() => spark.remove(), duration * 1000);
}
setInterval(createSpark, 120);

// SCROLL ANIMATIONS
const fadeElements = document.querySelectorAll('.fade-up');
if (prefersReducedMotion.matches || !('IntersectionObserver' in window)) {
    fadeElements.forEach(el => el.classList.add('visible'));
} else {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    fadeElements.forEach(el => observer.observe(el));
}

// SCROLL PROGRESS BAR & BACK TO TOP
const scrollProgressBar = document.getElementById('scrollProgressBar');
const backToTopBtn = document.getElementById('backToTop');
const menuSection = document.getElementById('menu');
let scrollTicking = false;

function updateScrollProgress() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    scrollProgressBar.style.transform = `scaleX(${progress})`;
}

function updateBackToTop() {
    const menuTop = menuSection.offsetTop - 200;
    backToTopBtn.classList.toggle('visible', window.scrollY > menuTop);
}

window.addEventListener('scroll', () => {
    if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(() => {
            updateScrollProgress();
            updateBackToTop();
            updateScrollSpy();
            scrollTicking = false;
        });
    }
}, { passive: true });

function scrollToMenu() {
    menuSection.scrollIntoView({
        behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
        block: 'start'
    });
}
backToTopBtn.addEventListener('click', scrollToMenu);

// MENU DATA
const menuData = [
    { id: 1, cat: 'pork', title: 'Шея свинина', weight: '280 г', price: 460 },
    { id: 2, cat: 'pork', title: 'Стейк из шеи', weight: '350 г', price: 590 },
    { id: 3, cat: 'pork', title: 'Антрекот', weight: '350 г', price: 470 },
    { id: 4, cat: 'pork', title: 'Ребра свинина', weight: '470 г', price: 490 },
    { id: 5, cat: 'pork', title: 'Патрондаш', weight: '450 г', price: 660 },

    { id: 6, cat: 'chicken', title: 'Люля-кебаб курица', weight: '240 г', price: 360 },
    { id: 7, cat: 'chicken', title: 'Крылья', weight: '350 г', price: 340 },
    { id: 8, cat: 'chicken', title: 'Голень', weight: '400 г', price: 390 },
    { id: 9, cat: 'chicken', title: 'Филе курица', weight: '280 г', price: 380 },
    { id: 10, cat: 'chicken', title: 'Полутушка', weight: '1 шт', price: 490 },

    { id: 11, cat: 'turkey', title: 'Филе индейки', weight: '280 г', price: 460 },
    { id: 12, cat: 'turkey', title: 'Перепелка', weight: '1 шт', price: 420 },

    { id: 13, cat: 'beef', title: 'Люля-кебаб говядина', weight: '240 г', price: 420 },
    { id: 14, cat: 'beef', title: 'Мякоть говядина', weight: '280 г', price: 720 },

    { id: 15, cat: 'lamb', title: 'Мякоть баранина', weight: '280 г', price: 720 },
    { id: 16, cat: 'lamb', title: 'Антрекот баранина', weight: '350 г', price: 790 },

    { id: 17, cat: 'fish', title: 'Форель стейк', weight: '250 г', price: 790 },
    { id: 18, cat: 'fish', title: 'Дорада', weight: '1 шт', price: 940 },

    { id: 19, cat: 'sides', title: 'Овощи на углях', weight: '350 г', price: 340 },
    { id: 20, cat: 'sides', title: 'Шампиньоны на углях', weight: '250 г', price: 340 },
    { id: 21, cat: 'sides', title: 'Картофель на углях', weight: '200 г', price: 140 },
    { id: 22, cat: 'sides', title: 'Картофель Фри', weight: '200 г', price: 190 },
    { id: 23, cat: 'sides', title: 'Картофель по-деревенски', weight: '200 г', price: 160 },
    { id: 24, cat: 'sides', title: 'Овощная нарезка', weight: '200 г', price: 220 },

    { id: 25, cat: 'shawarma', title: 'Шаурма классическая', weight: '400 г', price: 360 },
    { id: 26, cat: 'shawarma', title: 'Шаурма с печеными овощами', weight: '400 г', price: 420 },

    { id: 27, cat: 'sauces', title: 'Соус Сырный', weight: '', price: 70 },
    { id: 28, cat: 'sauces', title: 'Соус Острый', weight: '', price: 70 },
    { id: 29, cat: 'sauces', title: 'Соус Чесночный', weight: '', price: 60 },
    { id: 30, cat: 'sauces', title: 'Соус томатный', weight: '', price: 60 },

    { id: 31, cat: 'bread', title: 'Лаваш', weight: '1 шт', price: 50 }
];

const grid = document.getElementById('menuGrid');
const filtersBar = document.querySelector('.filters');
const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
const menuCategories = filterButtons
    .map(b => ({ key: b.dataset.filter, title: b.innerText.trim() }))
    .filter(cat => cat.key !== 'all');

let cartTotalItems = 0;
let currentFilter = 'all';
let lastSpyKey = 'all';
let categorySections = [];

function renderCards(items) {
    return items.map(item => {
        const weightHtml = item.weight ? `<p class="card-weight">${item.weight}</p>` : '';
        return `
            <div class="card">
                <div class="card-placeholder">
                    <span>здесь будет фото</span>
                </div>
                <div class="card-body">
                    <h3>${item.title}</h3>
                    ${weightHtml}
                    <div class="card-footer">
                        <span class="price">${item.price} ₽</span>
                        <button class="add-btn" type="button" data-price="${item.price}" aria-label="Добавить ${item.title} в корзину">+</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function renderMenu(filter = 'all') {
    if (filter === 'all') {
        grid.innerHTML = menuCategories.map(({ key, title }) => {
            const items = menuData.filter(item => item.cat === key);
            if (!items.length) return '';
            const headingId = `cat-title-${key}`;
            return `
                <section class="menu-category" id="cat-${key}" data-category="${key}" aria-labelledby="${headingId}">
                    <h3 class="menu-category-title" id="${headingId}">${title}</h3>
                    <div class="menu-grid">${renderCards(items)}</div>
                </section>
            `;
        }).join('');
    } else {
        const items = menuData.filter(item => item.cat === filter);
        grid.innerHTML = `<div class="menu-grid">${renderCards(items)}</div>`;
    }
    categorySections = Array.from(grid.querySelectorAll('.menu-category'));
}

function scrollChipIntoView(btn) {
    if (!btn || !filtersBar || filtersBar.scrollWidth <= filtersBar.clientWidth) return;
    const barRect = filtersBar.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    const offsetInContent = (btnRect.left - barRect.left) + filtersBar.scrollLeft;
    const targetLeft = offsetInContent - (filtersBar.clientWidth - btnRect.width) / 2;
    filtersBar.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: prefersReducedMotion.matches ? 'auto' : 'smooth'
    });
}

function setActiveFilterChip(key, scrollChip = true) {
    filterButtons.forEach(btn => {
        const isActive = btn.dataset.filter === key;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
    });
    const activeBtn = filterButtons.find(b => b.dataset.filter === key);
    if (scrollChip) scrollChipIntoView(activeBtn);
}

function filterMenu(cat) {
    currentFilter = cat;
    renderMenu(cat);
    lastSpyKey = cat;
    setActiveFilterChip(cat, true);
}

// Highlight active category chip while scrolling through grouped ("Все") menu
function updateScrollSpy() {
    if (currentFilter !== 'all' || categorySections.length === 0) return;

    const headerBottom = header.getBoundingClientRect().bottom;
    const filtersBottom = filtersBar.getBoundingClientRect().bottom;
    if (menuSection.getBoundingClientRect().bottom < headerBottom + 80) return;

    const anchorY = Math.max(headerBottom, filtersBottom) + 16;
    let activeKey = 'all';
    for (const section of categorySections) {
        if (section.getBoundingClientRect().top <= anchorY) {
            activeKey = section.dataset.category;
        } else {
            break;
        }
    }

    if (activeKey !== lastSpyKey) {
        lastSpyKey = activeKey;
        setActiveFilterChip(activeKey, true);
    }
}

function updateStickyOffsets() {
    document.documentElement.style.setProperty('--header-height', `${header.offsetHeight}px`);
    if (filtersBar) {
        document.documentElement.style.setProperty('--filters-height', `${filtersBar.offsetHeight}px`);
    }
    updateScrollProgress();
    updateScrollSpy();
}

window.addEventListener('resize', updateStickyOffsets);
if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(updateStickyOffsets);
}

function addToCart(price, btn) {
    cartTotalItems++;
    document.getElementById('cartCount').innerText = cartTotalItems;
    const originalText = btn.innerText;
    btn.innerText = '✓';
    btn.classList.add('added');
    setTimeout(() => {
        btn.innerText = originalText;
        btn.classList.remove('added');
    }, 1000);
}

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterMenu(btn.dataset.filter);
        if (btn.dataset.filter === 'all') {
            menuSection.scrollIntoView({
                behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
                block: 'start'
            });
        }
    });
});

document.addEventListener('click', (event) => {
    const btn = event.target.closest('.add-btn');
    if (btn) {
        addToCart(Number(btn.dataset.price), btn);
    }
});

renderMenu();
updateStickyOffsets();

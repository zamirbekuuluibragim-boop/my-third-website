window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});


const reveal = () => {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 150) {
            el.classList.add('active');
        }
    });
};
window.addEventListener('scroll', reveal);
reveal();


const mobileNav = document.getElementById('sideNav');
const burgerBtn = document.getElementById('burgerBtn');
const closeNav = document.querySelector('.close-nav');
const mobileLinks = document.querySelectorAll('.mobile-links a');

if (burgerBtn && mobileNav) {
    burgerBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        mobileNav.classList.add('active');
    });
}

if (closeNav && mobileNav) {
    closeNav.addEventListener('click', () => mobileNav.classList.remove('active'));
}

mobileLinks.forEach(link => {
    link.addEventListener('click', () => mobileNav.classList.remove('active'));
});

if (mobileNav) {
    mobileNav.addEventListener('click', (e) => {
        e.stopPropagation();
    });
}

document.addEventListener('click', () => {
    if (mobileNav && mobileNav.classList.contains('active')) {
        mobileNav.classList.remove('active');
    }
});

mobileLinks.forEach(link => {
    link.addEventListener('click', () => mobileNav.classList.remove('active'));
});


const loginModal = document.getElementById('loginModal');
const authModal = document.getElementById('authModal');
const loginBtns = document.querySelectorAll('.login');
const signupBtns = document.querySelectorAll('.signup');
const closeModals = document.querySelectorAll('.close-modal');

loginBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        if (mobileNav) mobileNav.classList.remove('active');
        if (loginModal) loginModal.style.display = 'flex';
    });
});

signupBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        if (mobileNav) mobileNav.classList.remove('active');
        if (authModal) authModal.style.display = 'flex';
    });
});

closeModals.forEach(btn => {
    btn.addEventListener('click', () => {
        if (loginModal) loginModal.style.display = 'none';
        if (authModal) authModal.style.display = 'none';
    });
});

window.addEventListener('click', (e) => {
    if (e.target === loginModal) loginModal.style.display = 'none';
    if (e.target === authModal) authModal.style.display = 'none';
});

let cart = [];
const cartList = document.querySelector('.cart-items-list');
const totalPriceElement = document.getElementById('totalPrice');
const cartCountElement = document.querySelector('.cart-count');
const sideCart = document.getElementById('sideCart');
const cartBtn = document.getElementById('cartBtn');
const closeCart = document.querySelector('.close-cart');

if (cartBtn && sideCart) {
    cartBtn.addEventListener('click', () => sideCart.classList.add('active'));
}
if (closeCart && sideCart) {
    closeCart.addEventListener('click', () => sideCart.classList.remove('active'));
}

function updateCartUI() {
    cartList.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartList.innerHTML = '<p class="empty-msg">В корзине пока пусто</p>';
    } else {
        cart.forEach((item) => {
            total += item.price;
            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            itemElement.style.cssText = 'display:flex; justify-content:space-between; margin-bottom:10px; border-bottom:1px solid #eee; padding-bottom:5px; color: #2c1a0b;';
            itemElement.innerHTML = `<span>${item.name}</span> <b>${item.price} сом</b>`;
            cartList.appendChild(itemElement);
        });
    }
    totalPriceElement.innerText = total;
    cartCountElement.innerText = cart.length;
}

document.querySelectorAll('.menu-card').forEach(card => {
    const btn = card.querySelector('.add-btn');
    if (btn) {
        const name = card.querySelector('h3').innerText;
        const price = parseInt(card.querySelector('.price').innerText);

        btn.addEventListener('click', () => {
            cart.push({ name, price });

            btn.style.backgroundColor = '#ffd700';
            btn.innerHTML = "<i class='bx bx-check'></i>";
            if (cartBtn) cartBtn.style.transform = 'scale(1.2)';

            setTimeout(() => {
                btn.style.backgroundColor = '#2c1a0b';
                btn.innerHTML = "<i class='bx bx-plus'></i>";
                if (cartBtn) cartBtn.style.transform = 'scale(1)';
            }, 500);

            updateCartUI();
        });
    }
});

const clearBtn = document.getElementById('clearCartBtn');
if (clearBtn) {
    clearBtn.addEventListener('click', () => {
        if (cart.length > 0 && confirm('Вы уверены, что хотите очистить корзину?')) {
            cart = [];
            updateCartUI();

            clearBtn.innerText = 'Очищено!';
            setTimeout(() => {
                clearBtn.innerText = 'Очистить корзину';
            }, 1500);
        }
    });
}

const checkoutBtn = document.getElementById('checkoutBtn');
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Ваша корзина пуста!');
            return;
        }

        const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
        const paymentText = paymentMethod === 'cash' ? 'Наличными' : 'Картой (терминал/перевод)';
        const total = totalPriceElement.innerText;

        alert(`Заказ принят!\nСумма: ${total} сом\nОплата: ${paymentText}\n\nСпасибо за заказ!`);

        cart = [];
        updateCartUI();
        sideCart.classList.remove('active');
    });
}
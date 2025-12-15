import { ProductCatalog } from './components/product-catalog.js';
import { Cart } from './components/cart.js';
import { CartModal, Modal } from './components/modal.js';
import { ProductForm } from './components/product-form.js';
import { formatPrice } from './utils/helpers.js';

class MushroomShop {
    constructor() {
        this.productCatalog = new ProductCatalog('products-grid');
        this.cart = new Cart();
        this.cartModal = new CartModal('cart-modal');
        this.addProductModal = new Modal('add-product-modal');
        this.productForm = new ProductForm('product-form', 'image-preview');
        
        this.init();
    }

    init() {
        this.renderHeader();
        this.productCatalog.render();
        this.setupEventListeners();
    }

    renderHeader() {
        const header = document.getElementById('header');
        header.innerHTML = `
            <div class="header__content">
                <div>
                    <h1 class="header__title">Грибная Лавка</h1>
                    <p class="header__subtitle">Свежие грибы с доставкой</p>
                </div>
            </div>
        `;
    }

    setupEventListeners() {
        // Открытие корзины
        document.getElementById('cart-btn').addEventListener('click', () => {
            this.cart.render();
            this.updateSubtotal();
            this.cartModal.open();
        });

        // Открытие модального окна добавления товара
        document.getElementById('add-product-btn').addEventListener('click', () => {
            this.addProductModal.open();
        });

        // Закрытие модального окна добавления товара
        document.getElementById('modal-close').addEventListener('click', () => {
            this.addProductModal.close();
        });

        // Обработка добавления товара в корзину
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('add-to-cart-btn')) {
                const productId = e.target.dataset.id;
                const product = this.productCatalog.getProduct(productId);
                if (product) {
                    this.cart.addItem(product);
                    this.showNotification('Товар добавлен в корзину!');
                }
            }

            // Удаление товара из каталога
            if (e.target.classList.contains('delete-product-btn')) {
                const productId = e.target.dataset.id;
                if (confirm('Вы уверены, что хотите удалить этот товар?')) {
                    this.productCatalog.removeProduct(productId);
                    this.showNotification('Товар удален из каталога!');
                }
            }

            // Удаление товара из корзины
            if (e.target.classList.contains('cart-item__remove')) {
                const productId = e.target.dataset.id;
                this.cart.removeItem(productId);
                this.cart.render();
                this.updateSubtotal();
            }
        });

        // Применение промокода
        document.getElementById('apply-promocode-btn').addEventListener('click', () => {
            this.applyPromocode();
        });

        document.getElementById('promocode-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.applyPromocode();
            }
        });

        // Оформление заказа
        document.getElementById('checkout-btn').addEventListener('click', () => {
            if (this.cart.items.length > 0) {
                alert('Заказ оформлен! Спасибо за покупку!');
                this.cart.clear();
                this.cart.render();
                this.updateSubtotal();
                this.cartModal.close();
            } else {
                alert('Корзина пуста!');
            }
        });

        // Обработка формы добавления товара
        this.productForm.setSubmitHandler((productData) => {
            this.productCatalog.addProduct(productData);
            this.addProductModal.close();
            this.showNotification('Товар успешно добавлен!');
        });
    }

    applyPromocode() {
        const input = document.getElementById('promocode-input');
        const code = input.value.trim();
        
        if (!code) {
            this.showNotification('Введите промокод', 'error');
            return;
        }

        if (this.cart.applyPromocode(code)) {
            this.showNotification('Промокод применен! Скидка 200 рублей!');
            this.cart.render();
            this.updateSubtotal();
            input.value = '';
            input.disabled = true;
        } else {
            this.showNotification('Неверный промокод или он уже применен', 'error');
        }
    }

    updateSubtotal() {
        const subtotalElement = document.getElementById('subtotal-price');
        if (subtotalElement) {
            subtotalElement.textContent = formatPrice(this.cart.getSubtotalPrice());
        }
    }

    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        const backgroundColor = type === 'error' ? '#f44336' : '#2e7d32';
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${backgroundColor};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 1002;
            transform: translateX(400px);
            transition: transform 0.3s ease;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

// Инициализация приложения
document.addEventListener('DOMContentLoaded', () => {
    new MushroomShop();
});
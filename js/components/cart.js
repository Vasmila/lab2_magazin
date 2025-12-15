import { formatPrice } from '../utils/helpers.js';

export class Cart {
    constructor() {
        this.items = this.loadCart();
        this.discount = 0;
        this.promocodeApplied = false;
        this.updateCartCount();
    }

    loadCart() {
        const saved = localStorage.getItem('mushroomShopCart');
        return saved ? JSON.parse(saved) : [];
    }

    saveCart() {
        localStorage.setItem('mushroomShopCart', JSON.stringify(this.items));
    }

    addItem(product) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({
                ...product,
                quantity: 1
            });
        }
        
        this.saveCart();
        this.updateCartCount();
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartCount();
    }

    applyPromocode(code) {
        if (code === 'фыва' && !this.promocodeApplied) {
            this.discount = 200;
            this.promocodeApplied = true;
            return true;
        }
        return false;
    }

    updateCartCount() {
        const countElement = document.getElementById('cart-count');
        const totalCount = this.items.reduce((sum, item) => sum + item.quantity, 0);
        if (countElement) {
            countElement.textContent = totalCount;
        }
    }

    getTotalPrice() {
        const subtotal = this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
        return Math.max(0, subtotal - this.discount);
    }

    getSubtotalPrice() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    render() {
        const itemsContainer = document.getElementById('cart-items');
        const totalPriceElement = document.getElementById('cart-total-price');
        const promocodeSection = document.getElementById('promocode-section');
        const discountElement = document.getElementById('cart-discount');

        if (this.items.length === 0) {
            itemsContainer.innerHTML = '<div class="cart-empty">Корзина пуста</div>';
            if (promocodeSection) promocodeSection.style.display = 'none';
        } else {
            itemsContainer.innerHTML = this.items.map(item => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}" class="cart-item__image"
                         onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgZmlsbD0iI2Y1ZjVmNSI+PHJlY3Qgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMiIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+Tm8gSW1hZ2U8L3RleHQ+PC9zdmc+'">
                    <div class="cart-item__info">
                        <div class="cart-item__name">${item.name}</div>
                        <div class="cart-item__price">${formatPrice(item.price)} × ${item.quantity}</div>
                    </div>
                    <button class="cart-item__remove" data-id="${item.id}">🗑️</button>
                </div>
            `).join('');

            if (promocodeSection) {
                promocodeSection.style.display = 'block';
                if (discountElement) {
                    if (this.discount > 0) {
                        discountElement.innerHTML = `
                            <div class="cart-discount">
                                <span>Скидка по промокоду:</span>
                                <span>-${formatPrice(this.discount)}</span>
                            </div>
                        `;
                    } else {
                        discountElement.innerHTML = '';
                    }
                }
            }
        }

        if (totalPriceElement) {
            totalPriceElement.textContent = formatPrice(this.getTotalPrice());
        }
    }

    clear() {
        this.items = [];
        this.discount = 0;
        this.promocodeApplied = false;
        this.saveCart();
        this.updateCartCount();
    }
}
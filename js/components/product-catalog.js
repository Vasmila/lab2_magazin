import { formatPrice } from '../utils/helpers.js';

export class ProductCatalog {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.products = this.loadProducts();
    }

    loadProducts() {
        const saved = localStorage.getItem('mushroomShopProducts');
        if (saved) {
            return JSON.parse(saved);
        }

        // Начальные данные
        return [
            {
                id: '1',
                name: 'Белые грибы',
                price: 1500,
                description: 'Свежие белые грибы высшего качества',
                image: 'https://images.unsplash.com/photo-1570042225831-d98fa857a45c?w=400&h=300&fit=crop'
            },
            {
                id: '2',
                name: 'Лисички',
                price: 1200,
                description: 'Ароматные лесные лисички',
                image: 'https://images.unsplash.com/photo-1597840732727-3aea1860c548?w=400&h=300&fit=crop'
            },
            {
                id: '3',
                name: 'Подберёзовики',
                price: 800,
                description: 'Молодые подберёзовики',
                image: 'https://images.unsplash.com/photo-1516551060585-43aa5d5a3c3c?w=400&h=300&fit=crop'
            }
        ];
    }

    saveProducts() {
        localStorage.setItem('mushroomShopProducts', JSON.stringify(this.products));
    }

    render() {
        this.container.innerHTML = this.products.map(product => `
            <div class="product-card" data-id="${product.id}">
                <img src="${product.image}" alt="${product.name}" class="product-card__image" 
                     onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjgwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDI4MCAyMDAiIGZpbGw9IiNmNWY1ZjUiPjxyZWN0IHdpZHRoPSIyODAiIGhlaWdodD0iMjAwIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmWtaWxseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg=='">
                <div class="product-card__content">
                    <h3 class="product-card__name">${product.name}</h3>
                    <p class="product-card__description">${product.description}</p>
                    <div class="product-card__footer">
                        <span class="product-card__price">${formatPrice(product.price)}</span>
                        <button class="btn btn--primary btn--small add-to-cart-btn" 
                                data-id="${product.id}">
                            В корзину
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    addProduct(productData) {
        const newProduct = {
            id: generateId(),
            ...productData,
            image: productData.image || 'images/placeholder.jpg'
        };
        this.products.push(newProduct);
        this.saveProducts();
        this.render();
        return newProduct;
    }

    getProduct(id) {
        return this.products.find(product => product.id === id);
    }
}

export function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}
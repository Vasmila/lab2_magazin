import { generateId } from './product-catalog.js';

export class ProductForm {
    constructor(formId, previewId) {
        this.form = document.getElementById(formId);
        this.preview = document.getElementById(previewId);
        this.imageFile = null;
        this.setupEventListeners();
    }

    setupEventListeners() {
        const imageInput = document.getElementById('product-image');
        if (imageInput) {
            imageInput.addEventListener('change', (e) => this.handleImageSelect(e));
        }

        const cancelBtn = document.getElementById('cancel-btn');
        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => this.resetForm());
        }
    }

    handleImageSelect(event) {
        const file = event.target.files[0];
        if (file) {
            this.imageFile = file;
            const reader = new FileReader();
            reader.onload = (e) => {
                this.preview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
            };
            reader.readAsDataURL(file);
        }
    }

    getFormData() {
        const formData = new FormData(this.form);
        return {
            name: formData.get('name'),
            price: parseInt(formData.get('price')),
            description: formData.get('description'),
            image: this.imageFile ? URL.createObjectURL(this.imageFile) : null
        };
    }

    resetForm() {
        this.form.reset();
        this.preview.innerHTML = '';
        this.imageFile = null;
    }

    setSubmitHandler(handler) {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            handler(this.getFormData());
            this.resetForm();
        });
    }
}
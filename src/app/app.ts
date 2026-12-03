import { Component, computed, signal } from '@angular/core';
import { PRODUCTS, type CategoryFilter, type Product } from './products';

const priceFormatter = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly categories: CategoryFilter[] = ['Todos', 'Aceites', 'Aceitunas'];
  readonly products: readonly Product[] = PRODUCTS;
  readonly activeCategory = signal<CategoryFilter>('Todos');
  readonly cartOpen = signal(false);
  readonly cart = signal<Record<string, number>>({});
  readonly filteredProducts = computed(() => {
    const category = this.activeCategory();
    return category === 'Todos'
      ? this.products
      : this.products.filter((product) => product.category === category);
  });
  readonly cartItems = computed(() =>
    this.products
      .filter((product) => (this.cart()[product.id] ?? 0) > 0)
      .map((product) => ({ product, quantity: this.cart()[product.id] ?? 0 })),
  );
  readonly cartCount = computed(() =>
    Object.values(this.cart()).reduce((total, quantity) => total + quantity, 0),
  );
  readonly cartTotal = computed(() =>
    this.cartItems().reduce((total, { product, quantity }) => total + product.price * quantity, 0),
  );

  setCategory(category: CategoryFilter): void {
    this.activeCategory.set(category);
  }

  quantityFor(productId: string): number {
    return this.cart()[productId] ?? 0;
  }

  formatPrice(amount: number): string {
    return priceFormatter.format(amount);
  }

  addToCart(productId: string): void {
    const product = this.products.find((item) => item.id === productId);
    if (!product || product.isOutOfStock) {
      return;
    }

    this.cart.update((items) => ({
      ...items,
      [productId]: (items[productId] ?? 0) + 1,
    }));
  }

  decreaseQuantity(productId: string): void {
    this.cart.update((items) => {
      const quantity = items[productId] ?? 0;
      if (quantity <= 1) {
        const remainingItems = { ...items };
        delete remainingItems[productId];
        return remainingItems;
      }

      return { ...items, [productId]: quantity - 1 };
    });
  }

  removeFromCart(productId: string): void {
    this.cart.update((items) => {
      const remainingItems = { ...items };
      delete remainingItems[productId];
      return remainingItems;
    });
  }

  toggleCart(): void {
    this.cartOpen.update((open) => !open);
  }

  closeCart(): void {
    this.cartOpen.set(false);
  }

  createWhatsAppMessage(): string {
    const orderLines = this.cartItems().map(
      ({ product, quantity }) =>
        `${quantity} x ${product.name}${product.category === 'Aceitunas' ? ` - ${product.badge}` : ''} — ${this.formatPrice(product.price)} c/u = ${this.formatPrice(product.price * quantity)}`,
    );
    return `Hola! Estoy interesado en comprar:\n\n${orderLines.join('\n')}\n\nTotal: ${this.formatPrice(this.cartTotal())}\n\n¿Me confirman disponibilidad y opciones de entrega?`;
  }

  getWhatsAppUrl(): string {
    return `https://wa.me/5493416650434?text=${encodeURIComponent(this.createWhatsAppMessage())}`;
  }

  sendWhatsAppOrder(): void {
    if (this.cartItems().length === 0) {
      return;
    }

    window.open(this.getWhatsAppUrl(), '_blank', 'noopener,noreferrer');
    this.cart.set({});
    this.closeCart();
  }
}

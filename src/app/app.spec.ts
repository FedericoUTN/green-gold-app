import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the Green Gold brand in the hero', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.hero-brand img')?.getAttribute('alt')).toBe('Green Gold');
  });

  it('should list all nine product presentations', () => {
    const app = TestBed.createComponent(App).componentInstance;

    expect(app.products).toHaveLength(9);
    expect(app.products.filter((product) => product.name.includes('negras'))).toHaveLength(3);
    expect(app.products.filter((product) => product.name.includes('verdes'))).toHaveLength(5);
    expect(app.products.filter((product) => product.category === 'Aceites')).toHaveLength(1);
  });

  it('should keep the provided prices in the product data', () => {
    const app = TestBed.createComponent(App).componentInstance;

    expect(app.products.map(({ id, price }) => [id, price])).toEqual([
      ['negras-250g-doble-0', 6500],
      ['negras-500g-doble-0', 12100],
      ['negras-1kg-doble-0', 20800],
      ['verdes-250g-calibre-0', 4800],
      ['verdes-500g-calibre-0', 9000],
      ['verdes-1kg-calibre-0', 15800],
      ['verdes-500g-doble-0', 11200],
      ['verdes-1kg-doble-0', 19600],
      ['aceite-oliva', 20100],
    ]);
  });

  it('should show the out-of-stock artwork and prevent adding the product to the order', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    const product = app.products[0];
    if (!product) {
      throw new Error('Expected a product to be available for the test');
    }

    product.isOutOfStock = true;
    try {
      fixture.detectChanges();

      const card = fixture.nativeElement.querySelector('.product-card') as HTMLElement;
      const imageContainer = card.querySelector('.product-image') as HTMLElement;
      const image = imageContainer.querySelector('img') as HTMLImageElement;
      const addButton = card.querySelector('.add-button') as HTMLButtonElement;

      expect(imageContainer.classList.contains('out-of-stock')).toBe(true);
      expect(image.getAttribute('src')).toBe('/products/sin-stock-cartel.png');
      expect(addButton.disabled).toBe(true);
      addButton.click();
      app.addToCart(product.id);
      expect(app.quantityFor(product.id)).toBe(0);
    } finally {
      product.isOutOfStock = false;
    }
  });

  it('should show a delete button for selected products and hide the floating WhatsApp button while the order is open', async () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.remove-product-button')).toBeNull();
    expect(fixture.nativeElement.querySelector('.cart-button-fixed')).toBeNull();
    const whatsappButton = fixture.nativeElement.querySelector('.whatsapp-float') as HTMLAnchorElement;
    expect(whatsappButton).not.toBeNull();
    expect(whatsappButton.classList.contains('whatsapp-float-hidden')).toBe(false);

    app.addToCart('aceite-oliva');
    app.toggleCart();
    fixture.detectChanges();

    const pinnedCartButton = fixture.nativeElement.querySelector('.cart-button-fixed') as HTMLButtonElement;
    expect(pinnedCartButton).not.toBeNull();
    expect(pinnedCartButton.textContent).toContain('1');
    const deleteButton = fixture.nativeElement.querySelector('.remove-product-button') as HTMLButtonElement;
    expect(deleteButton).not.toBeNull();
    const oilActions = (fixture.nativeElement.querySelectorAll('.product-card')[8] as HTMLElement)
      .querySelectorAll('.product-actions button');
    expect(Array.from(oilActions).map((button) => button.textContent?.trim())).toEqual(['Borrar', 'Agregar']);
    expect(whatsappButton.classList.contains('whatsapp-float-hidden')).toBe(true);

    deleteButton.click();
    fixture.detectChanges();
    expect(app.quantityFor('aceite-oliva')).toBe(0);
    expect(fixture.nativeElement.querySelector('.cart-button-fixed')).toBeNull();

    app.closeCart();
    fixture.detectChanges();
    expect(whatsappButton.classList.contains('whatsapp-float-hidden')).toBe(false);
  });

  it('should include each product and its selected quantity in the WhatsApp message', () => {
    const app = TestBed.createComponent(App).componentInstance;
    app.addToCart('aceite-oliva');
    app.addToCart('aceite-oliva');
    app.addToCart('negras-500g-doble-0');

    expect(app.createWhatsAppMessage()).toContain('2 x Aceite de oliva · 1 L');
    expect(app.createWhatsAppMessage()).toContain('1 x Aceitunas negras · 500 g - TAMAÑO 00');
    expect(app.createWhatsAppMessage()).toContain('20.100,00 c/u');
    expect(app.createWhatsAppMessage()).toContain('Total:');
    expect(app.getWhatsAppUrl()).toContain('https://wa.me/5493416650434?text=');
    expect(decodeURIComponent(app.getWhatsAppUrl())).toContain('2 x Aceite de oliva · 1 L');
    expect(app.cartCount()).toBe(3);
    expect(app.cartTotal()).toBe(52300);
    expect(app.formatPrice(20100)).toContain('20.100,00');
  });

  it('should remove a product from the order when its quantity reaches zero', () => {
    const app = TestBed.createComponent(App).componentInstance;
    app.addToCart('verdes-500g-calibre-0');
    app.decreaseQuantity('verdes-500g-calibre-0');

    expect(app.cartCount()).toBe(0);
    expect(app.createWhatsAppMessage()).not.toContain('Aceitunas verdes tamaño 0 · 500 g');
  });

  it('should clear the order after opening WhatsApp so it cannot be submitted twice', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    const openWindow = vi.spyOn(window, 'open').mockReturnValue(null);
    app.addToCart('aceite-oliva');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.cart-button-fixed')).not.toBeNull();

    app.sendWhatsAppOrder();
    fixture.detectChanges();

    expect(openWindow).toHaveBeenCalledWith(
      expect.stringContaining('https://wa.me/5493416650434?text='),
      '_blank',
      'noopener,noreferrer',
    );
    expect(app.cartCount()).toBe(0);
    expect(app.cartOpen()).toBe(false);
    expect(fixture.nativeElement.querySelector('.cart-button-fixed')).toBeNull();
    openWindow.mockRestore();
  });
});

export type Category = 'Aceites' | 'Aceitunas';
export type CategoryFilter = 'Todos' | Category;

export interface Product {
  id: string;
  name: string;
  description: string;
  category: Category;
  image: string;
  imageAlt: string;
  imageClass: string;
  price: number;
  isOutOfStock: boolean;
  badge?: string;
}

export const PRODUCTS: readonly Product[] = [
  {
    id: 'negras-250g-doble-0',
    name: 'Aceitunas negras · 250 g',
    description: 'Frasco de 250 g · El Portezuelo',
    category: 'Aceitunas',
    image: '/products/aceitunas-negras-250g-00.png',
    imageAlt: 'Frasco de aceitunas negras tamaño 00 El Portezuelo de 250 gramos',
    imageClass: 'olive-image',
    price: 6500,
    isOutOfStock: false,
    badge: 'TAMAÑO 00',
  },
  {
    id: 'negras-500g-doble-0',
    name: 'Aceitunas negras · 500 g',
    description: 'Frasco de 500 g · El Portezuelo',
    category: 'Aceitunas',
    image: '/products/aceitunas-negras-500g-00.png',
    imageAlt: 'Frasco de aceitunas negras tamaño 00 El Portezuelo de 500 gramos',
    imageClass: 'olive-image',
    price: 12100,
    isOutOfStock: false,
    badge: 'TAMAÑO 00',
  },
  {
    id: 'negras-1kg-doble-0',
    name: 'Aceitunas negras · 1 kg',
    description: 'Frasco de 1 kg · El Portezuelo',
    category: 'Aceitunas',
    image: '/products/aceitunas-negras-1kg-00.png',
    imageAlt: 'Frasco de aceitunas negras tamaño 00 El Portezuelo de 1 kilogramo',
    imageClass: 'olive-image',
    price: 20800,
    isOutOfStock: false,
    badge: 'TAMAÑO 00',
  },
  {
    id: 'verdes-250g-calibre-0',
    name: 'Aceitunas verdes · 250 g',
    description: 'Frasco de 250 g · El Portezuelo',
    category: 'Aceitunas',
    image: '/products/aceitunas-verdes-250g-0.png',
    imageAlt: 'Frasco de aceitunas verdes tamaño 0 El Portezuelo de 250 gramos',
    imageClass: 'olive-image',
    price: 4800,
    isOutOfStock: false,
    badge: 'TAMAÑO 0',
  },
  {
    id: 'verdes-500g-calibre-0',
    name: 'Aceitunas verdes · 500 g',
    description: 'Frasco de 500 g · El Portezuelo',
    category: 'Aceitunas',
    image: '/products/aceitunas-verdes-500g-0.png',
    imageAlt: 'Frasco de aceitunas verdes tamaño 0 El Portezuelo de 500 gramos',
    imageClass: 'olive-image',
    price: 9000,
    isOutOfStock: false,
    badge: 'TAMAÑO 0',
  },
  {
    id: 'verdes-1kg-calibre-0',
    name: 'Aceitunas verdes · 1 kg',
    description: 'Frasco de 1 kg · El Portezuelo',
    category: 'Aceitunas',
    image: '/products/aceitunas-verdes-1kg-0.png',
    imageAlt: 'Frasco de aceitunas verdes tamaño 0 El Portezuelo de 1 kilogramo',
    imageClass: 'olive-image',
    price: 15800,
    isOutOfStock: false,
    badge: 'TAMAÑO 0',
  },
  {
    id: 'verdes-500g-doble-0',
    name: 'Aceitunas verdes · 500 g',
    description: 'Frasco de 500 g · El Portezuelo',
    category: 'Aceitunas',
    image: '/products/aceitunas-verdes-500g-00.png',
    imageAlt: 'Frasco de aceitunas verdes tamaño 00 El Portezuelo de 500 gramos',
    imageClass: 'olive-image',
    price: 11200,
    isOutOfStock: false,
    badge: 'TAMAÑO 00',
  },
  {
    id: 'verdes-1kg-doble-0',
    name: 'Aceitunas verdes · 1 kg',
    description: 'Frasco de 1 kg · El Portezuelo',
    category: 'Aceitunas',
    image: '/products/aceitunas-verdes-1kg-00.png',
    imageAlt: 'Frasco de aceitunas verdes tamaño 00 El Portezuelo de 1 kilogramo',
    imageClass: 'olive-image',
    price: 19600,
    isOutOfStock: false,
    badge: 'TAMAÑO 00',
  },
  {
    id: 'aceite-oliva',
    name: 'Aceite de oliva · 1 L',
    description: 'Botella de 1 litro · El Portezuelo',
    category: 'Aceites',
    image: '/products/aceite-extra-virgen.png',
    imageAlt: 'Botella de aceite de oliva extra virgen El Portezuelo de 1 litro',
    imageClass: 'oil-image',
    price: 20100,
    isOutOfStock: true,
    badge: 'EXTRA VIRGEN',
  },
];

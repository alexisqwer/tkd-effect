export type PageRoute =
  | 'inicio'
  | 'nuevo'
  | 'liquidacion'
  | 'tienda'
  | 'mayoristas'
  | 'personalizado'
  | 'contacto';

export type ProductCategory = 'Todos' | 'Doboks' | 'Protecciones' | 'Cinturones' | 'Entrenamiento';

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'Todos'>;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  isNew?: boolean;
  badge?: string;
  description: string;
  sizes: string[];
  colors: string[];
  image: string;
  specs: string[];
}

export interface CartItem {
  product: Product;
  size: string;
  color: string;
  quantity: number;
}

export interface HeroSlide {
  id: string;
  image: string;
  layout: 'product-banner' | 'sale-banner' | 'fighter-hero';
  eyebrow?: string;
  headlinePrimary: string;
  headlineAccent?: string;
  subline?: string;
  ctaLabel: string;
  ctaRoute: PageRoute;
  ctaVariant: 'blue-pill' | 'red-pill' | 'blue-rect';
}

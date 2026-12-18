import { HeroSlide, PageRoute } from '../types';

export const BRAND_CONFIG = {
  shortName: 'TKD',
  fullName: 'TKD EFFECT',
  tagline: 'Equipamiento Oficial de Taekwondo',
  freeShippingThreshold: 150000,
  email: 'ventas@tkdeffect.com',
  whatsappDisplay: '+54 9 (341) 561-1250',
  whatsappNumber: '5493415611250',
  instagramHandle: '@tkdeffect.oficial',
  instagramUrl: 'https://www.instagram.com/',
  facebookUrl: 'https://www.facebook.com/',
  location: 'Envíos a todo el país desde Rosario, Argentina',
  aboutText:
    'En TKD EFFECT diseñamos y equipamos a practicantes, competidores y academias de Taekwondo WT e ITF. Desde doboks de competición hasta protecciones homologadas, cinturones bordados y escudos de alto impacto: equipo de taekwondistas para taekwondistas.',
};

export const NAV_ITEMS: { id: PageRoute; label: string; isSale?: boolean }[] = [
  { id: 'inicio', label: 'INICIO' },
  { id: 'nuevo', label: 'NUEVO' },
  { id: 'liquidacion', label: 'LIQUIDACIÓN', isSale: true },
  { id: 'tienda', label: 'TIENDA' },
  { id: 'mayoristas', label: 'MAYORISTAS' },
  { id: 'personalizado', label: 'PERSONALIZADO' },
  { id: 'contacto', label: 'CONTACTO' },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-gear',
    image: `${import.meta.env.BASE_URL}images/hero-gear.jpg`,
    layout: 'product-banner',
    headlinePrimary: '¡PRODUCTOS',
    headlineAccent: 'NUEVOS!',
    subline: 'Línea Pro Sparring WT — Pecheras, tibiales y empeineras de alta absorción',
    ctaLabel: '¡COMPRA YA!',
    ctaRoute: 'nuevo',
    ctaVariant: 'blue-pill',
  },
  {
    id: 'slide-dobok',
    image: `${import.meta.env.BASE_URL}images/hero-dobok.jpg`,
    layout: 'product-banner',
    headlinePrimary: 'DOBOKS',
    headlineAccent: 'COMPETICIÓN',
    subline: 'Tela ultraliviana microperforada y corte tradicional WT / ITF',
    ctaLabel: '¡COMPRA YA!',
    ctaRoute: 'nuevo',
    ctaVariant: 'blue-pill',
  },
  {
    id: 'slide-belts',
    image: `${import.meta.env.BASE_URL}images/hero-belts.jpg`,
    layout: 'product-banner',
    headlinePrimary: 'CINTURONES',
    headlineAccent: 'Y PALETAS',
    subline: 'Cinturones negros bordados a medida y focos dobles reforzados',
    ctaLabel: '¡COMPRA YA!',
    ctaRoute: 'tienda',
    ctaVariant: 'blue-pill',
  },
  {
    id: 'slide-sale',
    image: `${import.meta.env.BASE_URL}images/hero-gear.jpg`,
    layout: 'sale-banner',
    eyebrow: 'TEMPORADA DE TORNEOS',
    headlinePrimary: '¡LIQUIDACIÓN!',
    headlineAccent: 'HASTA 40% OFF',
    subline: 'Últimas unidades en protecciones, doboks seleccionados y bolsos de dojang',
    ctaLabel: 'COMPRAR',
    ctaRoute: 'liquidacion',
    ctaVariant: 'red-pill',
  },
  {
    id: 'slide-fighter',
    image: `${import.meta.env.BASE_URL}images/hero-fighter.jpg`,
    layout: 'fighter-hero',
    eyebrow: 'EQUIPO DE ALTO RENDIMIENTO',
    headlinePrimary: 'DE TAEKWONDISTAS',
    headlineAccent: 'PARA TAEKWONDISTAS',
    ctaLabel: 'COMPRAR AHORA',
    ctaRoute: 'tienda',
    ctaVariant: 'blue-rect',
  },
];

export const INSTAGRAM_POSTS = [
  {
    id: 'ig-1',
    image: `${import.meta.env.BASE_URL}images/hero-fighter.jpg`,
    caption: 'Potencia y precisión en cada patada. Línea Kyorugi Pro 2026.',
    likes: 284,
    tag: 'KYORUGI PRO',
  },
  {
    id: 'ig-2',
    image: `${import.meta.env.BASE_URL}images/hero-dobok.jpg`,
    caption: 'Doboks oficiales con cuello negro y tejido respirable de competición.',
    likes: 196,
    tag: 'DOBOKS WT',
  },
  {
    id: 'ig-3',
    image: `${import.meta.env.BASE_URL}images/hero-gear.jpg`,
    caption: 'Protección total: pecheras reversibles azul/rojo con ajuste anatómico.',
    likes: 342,
    tag: 'PROTECCIONES',
  },
  {
    id: 'ig-4',
    image: `${import.meta.env.BASE_URL}images/hero-belts.jpg`,
    caption: 'Cinturones negros Master con bordado personalizado en oro o blanco.',
    likes: 418,
    tag: 'BORDADOS',
  },
];

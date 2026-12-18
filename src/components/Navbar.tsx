import { useEffect, useState } from 'react';
import { Menu, Search, ShoppingCart, X } from 'lucide-react';
import { BRAND_CONFIG, NAV_ITEMS } from '../data/brand';
import { PageRoute } from '../types';

interface NavbarProps {
  activeRoute: PageRoute;
  cartCount: number;
  searchQuery: string;
  onNavigate: (route: PageRoute) => void;
  onOpenCart: () => void;
  onSearchChange: (q: string) => void;
}

export function Navbar({
  activeRoute,
  cartCount,
  searchQuery,
  onNavigate,
  onOpenCart,
  onSearchChange,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (route: PageRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-[#262626] transition-shadow duration-200 ${
        scrolled ? 'shadow-[0_4px_18px_rgba(0,0,0,0.45)] border-b border-white/10' : 'border-b border-white/5'
      }`}
    >
      <div className="mx-auto flex h-[60px] max-w-[1440px] items-center justify-between px-4 lg:px-6">
        {/* Brand Logo (Left) */}
        <button
          type="button"
          onClick={() => handleNavClick('inicio')}
          className="flex items-center gap-2 text-left focus:outline-none cursor-pointer group"
          aria-label="Ir al inicio"
        >
          <span className="font-['Poppins'] text-2xl font-black italic tracking-tight text-white">
            {BRAND_CONFIG.shortName}
          </span>
          {/* Stylized Taekwondo kick + belt emblem */}
          <svg
            viewBox="0 0 36 36"
            className="h-8 w-8 transition-transform duration-200 group-hover:scale-105"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="18" cy="18" r="16" stroke="white" strokeWidth="2.2" />
            <path d="M8 14.5C12 10.5 24 10.5 28 14.5" stroke="#c8102e" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M8 21.5C12 25.5 24 25.5 28 21.5" stroke="#1d63dc" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M7 18H29" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </button>

        {/* Desktop Nav Menu (Center) */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Menú principal">
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.id;
            if (item.isSale) {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`mx-1 rounded-[5px] px-3 py-1.5 text-[13px] font-bold tracking-wide text-white transition cursor-pointer ${
                    isActive
                      ? 'bg-[#a50d26] ring-2 ring-white/40'
                      : 'bg-[#c8102e] hover:bg-[#a50d26]'
                  }`}
                >
                  {item.label}
                </button>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`rounded-[5px] px-3 py-1.5 text-[13px] font-semibold tracking-wide transition cursor-pointer ${
                  isActive
                    ? 'bg-[#424242] text-white'
                    : 'text-white/90 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Utility & CTA Group (Right) */}
        <div className="flex items-center gap-2">
          {/* Cart Button */}
          <button
            type="button"
            onClick={onOpenCart}
            className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#383838] text-white transition hover:bg-[#4a4a4a] cursor-pointer"
            aria-label="Abrir carrito"
          >
            <ShoppingCart className="h-4 w-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#c8102e] px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>

          {/* Search Toggle */}
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full bg-[#383838] text-white transition hover:bg-[#4a4a4a] cursor-pointer"
            aria-label="Buscar productos"
          >
            <Search className="h-4 w-4" />
          </button>

          {/* Desktop CTA Button */}
          <button
            type="button"
            onClick={() => handleNavClick('contacto')}
            className="hidden lg:inline-flex items-center rounded-[5px] bg-[#424242] px-4 py-1.5 text-[14px] font-medium text-white transition hover:bg-[#555555] cursor-pointer"
          >
            Contáctenos
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="flex lg:hidden h-9 w-9 items-center justify-center rounded-[5px] bg-[#383838] text-white hover:bg-[#4a4a4a] cursor-pointer"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-white/10 bg-[#1f1f1f] px-4 py-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onNavigate('tienda');
              setSearchOpen(false);
            }}
            className="mx-auto flex max-w-2xl items-center gap-2"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (activeRoute !== 'tienda' && activeRoute !== 'nuevo' && activeRoute !== 'liquidacion') {
                  onNavigate('tienda');
                }
              }}
              placeholder="Buscar dobok, pechera hogu, cinturón, empeinera..."
              className="w-full rounded-[5px] border border-white/15 bg-[#2d2d2d] px-3.5 py-2 text-sm text-white placeholder-white/45 focus:border-[#1d63dc] focus:outline-none"
              autoFocus
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="rounded-[5px] bg-[#3a3a3a] px-3 py-2 text-xs text-white/80 hover:bg-[#4a4a4a] cursor-pointer"
              >
                Limpiar
              </button>
            )}
            <button
              type="submit"
              className="rounded-[5px] bg-[#1d63dc] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1752b8] cursor-pointer"
            >
              Buscar
            </button>
          </form>
        </div>
      )}

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#262626] px-4 py-4 space-y-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`block w-full rounded-[5px] px-3 py-2.5 text-left text-sm font-bold tracking-wide transition cursor-pointer ${
                  item.isSale
                    ? 'bg-[#c8102e] text-white'
                    : isActive
                      ? 'bg-[#424242] text-white'
                      : 'text-white/90 hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar producto..."
              className="w-full rounded-[5px] border border-white/15 bg-[#1c1c1c] px-3 py-2 text-sm text-white placeholder-white/45 focus:outline-none"
            />
          </div>
        </div>
      )}
    </header>
  );
}

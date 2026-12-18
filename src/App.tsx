import { useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { FeaturesSection } from './components/FeaturesSection';
import { Footer } from './components/Footer';
import { HeroCarousel } from './components/HeroCarousel';
import { InstagramSection } from './components/InstagramSection';
import { Navbar } from './components/Navbar';
import { ContactPage, CustomOrderPage, WholesalePage } from './components/SecondaryPages';
import { ShopSection } from './components/ShopSection';
import { CartItem, PageRoute, Product } from './types';

export function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>('inicio');
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const handleNavigate = (route: PageRoute) => {
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product: Product, size: string, color: string) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id && item.size === size && item.color === color,
      );
      if (existingIdx >= 0) {
        return prev.map((item, idx) =>
          idx === existingIdx ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...prev, { product, size, color, quantity: 1 }];
    });
  };

  const handleUpdateQty = (index: number, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item, idx) => (idx === index ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (index: number) => {
    setCartItems((prev) => prev.filter((_, idx) => idx !== index));
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col concrete-bg text-white">
      <Navbar
        activeRoute={activeRoute}
        cartCount={cartCount}
        searchQuery={searchQuery}
        onNavigate={handleNavigate}
        onOpenCart={() => setCartOpen(true)}
        onSearchChange={setSearchQuery}
      />

      {/* Offset for fixed 60px header */}
      <main className="flex-1 pt-[60px]">
        {activeRoute === 'inicio' && (
          <>
            <HeroCarousel onNavigate={handleNavigate} />
            <FeaturesSection onNavigate={handleNavigate} />
            <ShopSection
              mode="featured"
              searchQuery={searchQuery}
              onAddToCart={handleAddToCart}
              onNavigate={handleNavigate}
            />
            <InstagramSection />
          </>
        )}

        {activeRoute === 'tienda' && (
          <ShopSection mode="tienda" searchQuery={searchQuery} onAddToCart={handleAddToCart} />
        )}

        {activeRoute === 'nuevo' && (
          <ShopSection mode="nuevo" searchQuery={searchQuery} onAddToCart={handleAddToCart} />
        )}

        {activeRoute === 'liquidacion' && (
          <ShopSection mode="liquidacion" searchQuery={searchQuery} onAddToCart={handleAddToCart} />
        )}

        {activeRoute === 'mayoristas' && <WholesalePage />}

        {activeRoute === 'personalizado' && <CustomOrderPage />}

        {activeRoute === 'contacto' && <ContactPage />}
      </main>

      <Footer onNavigate={handleNavigate} />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />
    </div>
  );
}

export default App;

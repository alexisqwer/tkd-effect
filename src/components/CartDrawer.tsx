import { Minus, Plus, ShoppingCart, Trash2, Truck, X } from 'lucide-react';
import { BRAND_CONFIG } from '../data/brand';
import { formatARS } from '../data/products';
import { CartItem } from '../types';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  if (!open) return null;

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const freeShippingRemaining = Math.max(0, BRAND_CONFIG.freeShippingThreshold - subtotal);
  const shippingProgress = Math.min(100, (subtotal / BRAND_CONFIG.freeShippingThreshold) * 100);

  const buildWhatsAppCheckoutUrl = () => {
    const lines = items.map(
      (item) =>
        `• ${item.quantity}x ${item.product.name} (${item.size}, ${item.color}) — ${formatARS(
          item.product.price * item.quantity,
        )}`,
    );
    const text = [
      `Hola ${BRAND_CONFIG.fullName}! Quiero confirmar este pedido de Taekwondo:`,
      '',
      ...lines,
      '',
      `Total estimado: ${formatARS(subtotal)}`,
      freeShippingRemaining === 0 ? 'Envío: ¡GRATIS!' : 'Envío: A coordinar',
    ].join('\n');
    return `https://api.whatsapp.com/send?phone=${BRAND_CONFIG.whatsappNumber}&text=${encodeURIComponent(
      text,
    )}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-[2px]">
      <div className="flex h-full w-full max-w-md flex-col bg-[#222222] text-white shadow-2xl border-l border-white/10">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingCart className="h-5 w-5 text-[#1d63dc]" />
            <h2 className="font-['Poppins'] text-lg font-bold uppercase tracking-wide">
              Tu Carrito
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-white/70 hover:bg-white/10 hover:text-white cursor-pointer"
            aria-label="Cerrar carrito"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free Shipping Bar */}
        <div className="border-b border-white/10 bg-[#1a1a1a] px-5 py-3">
          <div className="flex items-center gap-2 text-xs text-white/90">
            <Truck className="h-4 w-4 text-[#1d63dc] shrink-0" />
            {freeShippingRemaining === 0 ? (
              <span>
                ¡Tenés <strong className="text-[#1d63dc]">ENVÍO GRATIS</strong> a todo el país!
              </span>
            ) : (
              <span>
                Te faltan <strong>{formatARS(freeShippingRemaining)}</strong> para envío{' '}
                <strong className="text-[#1d63dc]">¡GRATIS!</strong>
              </span>
            )}
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-[#1d63dc] transition-all duration-300"
              style={{ width: `${shippingProgress}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <ShoppingCart className="h-12 w-12 text-white/25 mb-3" />
              <p className="text-sm text-white/70">Tu carrito de Taekwondo está vacío.</p>
              <button
                type="button"
                onClick={onClose}
                className="mt-4 rounded-[5px] bg-[#1d63dc] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1752b8] cursor-pointer"
              >
                Explorar tienda
              </button>
            </div>
          ) : (
            items.map((item, idx) => (
              <div
                key={`${item.product.id}-${item.size}-${item.color}`}
                className="flex gap-3 rounded-[6px] border border-white/10 bg-[#2a2a2a] p-3"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="h-20 w-20 rounded-[4px] object-cover shrink-0 bg-[#141414]"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-['Poppins'] text-sm font-bold leading-tight text-white truncate">
                    {item.product.name}
                  </h3>
                  <p className="mt-0.5 text-[11px] text-white/60">
                    {item.size} · {item.color}
                  </p>
                  <p className="mt-1 text-sm font-bold text-white">
                    {formatARS(item.product.price * item.quantity)}
                  </p>

                  <div className="mt-2 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-[4px] border border-white/15 bg-[#1e1e1e]">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(idx, -1)}
                        className="p-1.5 text-white/80 hover:text-white cursor-pointer"
                        aria-label="Disminuir cantidad"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="px-2.5 text-xs font-bold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(idx, 1)}
                        className="p-1.5 text-white/80 hover:text-white cursor-pointer"
                        aria-label="Aumentar cantidad"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveItem(idx)}
                      className="text-white/50 hover:text-[#c8102e] transition cursor-pointer"
                      aria-label="Eliminar producto"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-white/10 bg-[#1a1a1a] p-5 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-white/70">Subtotal</span>
              <span className="font-['Poppins'] text-xl font-extrabold text-white">
                {formatARS(subtotal)}
              </span>
            </div>

            <a
              href={buildWhatsAppCheckoutUrl()}
              target="_blank"
              rel="noreferrer"
              className="block w-full rounded-[5px] bg-[#c8102e] py-3 text-center text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#a50d26]"
            >
              Finalizar pedido por WhatsApp
            </a>

            <button
              type="button"
              onClick={onClearCart}
              className="block w-full text-center text-xs text-white/50 hover:text-white cursor-pointer"
            >
              Vaciar carrito
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

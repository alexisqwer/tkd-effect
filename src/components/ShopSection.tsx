import { useMemo, useState } from 'react';
import { Check, ShoppingBag, Tag } from 'lucide-react';
import { PRODUCTS, formatARS } from '../data/products';
import { PageRoute, Product, ProductCategory } from '../types';

interface ShopSectionProps {
  mode: 'featured' | 'tienda' | 'nuevo' | 'liquidacion';
  searchQuery: string;
  onAddToCart: (product: Product, size: string, color: string) => void;
  onNavigate?: (route: PageRoute) => void;
}

const CATEGORIES: ProductCategory[] = ['Todos', 'Doboks', 'Protecciones', 'Cinturones', 'Entrenamiento'];

export function ShopSection({ mode, searchQuery, onAddToCart, onNavigate }: ShopSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('Todos');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [selectedColors, setSelectedColors] = useState<Record<string, string>>({});
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS;

    if (mode === 'nuevo') {
      list = list.filter((p) => p.isNew);
    } else if (mode === 'liquidacion') {
      list = list.filter((p) => typeof p.discountPercent === 'number' && p.discountPercent > 0);
    } else if (mode === 'featured') {
      list = list.slice(0, 4);
    }

    if (mode === 'tienda' && selectedCategory !== 'Todos') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q),
      );
    }

    return list;
  }, [mode, selectedCategory, searchQuery]);

  const handleAdd = (product: Product) => {
    const size = selectedSizes[product.id] ?? product.sizes[0];
    const color = selectedColors[product.id] ?? product.colors[0];
    onAddToCart(product, size, color);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  const title =
    mode === 'nuevo'
      ? 'Lanzamientos Nuevos'
      : mode === 'liquidacion'
        ? 'Liquidación — Hasta 40% OFF'
        : mode === 'featured'
          ? 'Destacados de la Tienda'
          : 'Catálogo Completo de Taekwondo';

  const subtitle =
    mode === 'liquidacion'
      ? 'Últimas tallas y promociones de temporada con descuento directo.'
      : mode === 'nuevo'
        ? 'Lo último en doboks de competición, protecciones WT y cinturones bordados.'
        : 'Equipamiento técnico seleccionado para entrenamiento y torneos.';

  return (
    <section className="w-full bg-[#262626] py-12 px-4 sm:px-8">
      <div className="mx-auto max-w-[1320px]">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span
              className={`inline-flex items-center gap-1.5 rounded-[4px] px-2.5 py-1 text-[11px] font-bold uppercase tracking-widest text-white mb-2 ${
                mode === 'liquidacion' ? 'bg-[#c8102e]' : 'bg-[#0047a0]'
              }`}
            >
              <Tag className="h-3 w-3" />
              {mode === 'liquidacion' ? 'OUTLET TKD' : mode === 'nuevo' ? 'TEMPORADA 2026' : 'TIENDA OFICIAL'}
            </span>
            <h2 className="font-['Poppins'] text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
              {title}
            </h2>
            <p className="mt-1 text-sm text-white/70">{subtitle}</p>
          </div>

          {mode === 'featured' && onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('tienda')}
              className="self-start md:self-auto rounded-[5px] border border-white/25 bg-[#333333] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#1d63dc] hover:border-[#1d63dc] cursor-pointer"
            >
              Ver todo el catálogo →
            </button>
          )}
        </div>

        {/* Category Filter Pills (shown in full tienda mode) */}
        {mode === 'tienda' && (
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                    active
                      ? 'bg-[#1d63dc] text-white shadow'
                      : 'bg-[#363636] text-white/80 hover:bg-[#464646] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-[8px] border border-white/10 bg-[#1f1f1f] p-10 text-center">
            <p className="text-base text-white/80">
              No encontramos productos para &ldquo;{searchQuery}&rdquo;.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const activeSize = selectedSizes[product.id] ?? product.sizes[0];
              const activeColor = selectedColors[product.id] ?? product.colors[0];
              const isAdded = justAddedId === product.id;

              return (
                <article
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-[6px] border border-white/10 bg-[#1e1e1e] transition duration-200 hover:border-white/25 hover:-translate-y-0.5 shadow-[0_4px_14px_rgba(0,0,0,0.28)]"
                >
                  {/* Image + Badge */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141414]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1e1e1e] via-transparent to-transparent opacity-60" />

                    {product.badge && (
                      <span
                        className={`absolute top-3 left-3 rounded-[4px] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow ${
                          product.discountPercent ? 'bg-[#c8102e]' : 'bg-[#1d63dc]'
                        }`}
                      >
                        {product.badge}
                      </span>
                    )}

                    <span className="absolute top-3 right-3 rounded-[4px] bg-black/70 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/80">
                      {product.category}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-['Poppins'] text-base font-bold leading-snug text-white">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/70 line-clamp-2">
                      {product.description}
                    </p>

                    {/* Specs chips */}
                    <ul className="mt-3 space-y-1 text-[11px] text-white/60">
                      {product.specs.slice(0, 2).map((spec) => (
                        <li key={spec} className="flex items-center gap-1.5">
                          <span className="h-1 w-1 rounded-full bg-[#1d63dc]" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Selectors */}
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] uppercase tracking-wider text-white/50 mb-1">
                          Talle / Medida
                        </label>
                        <select
                          value={activeSize}
                          onChange={(e) =>
                            setSelectedSizes((prev) => ({ ...prev, [product.id]: e.target.value }))
                          }
                          className="w-full rounded-[4px] border border-white/15 bg-[#2a2a2a] px-2 py-1.5 text-xs text-white focus:border-[#1d63dc] focus:outline-none"
                        >
                          {product.sizes.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase tracking-wider text-white/50 mb-1">
                          Color
                        </label>
                        <select
                          value={activeColor}
                          onChange={(e) =>
                            setSelectedColors((prev) => ({ ...prev, [product.id]: e.target.value }))
                          }
                          className="w-full rounded-[4px] border border-white/15 bg-[#2a2a2a] px-2 py-1.5 text-xs text-white focus:border-[#1d63dc] focus:outline-none"
                        >
                          {product.colors.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Price + Add to Cart */}
                    <div className="mt-auto pt-4 flex items-center justify-between gap-2 border-t border-white/10 mt-4">
                      <div>
                        {product.originalPrice && (
                          <span className="block text-xs text-white/45 line-through">
                            {formatARS(product.originalPrice)}
                          </span>
                        )}
                        <span className="font-['Poppins'] text-lg font-extrabold text-white">
                          {formatARS(product.price)}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAdd(product)}
                        className={`inline-flex items-center gap-1.5 rounded-[5px] px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-white transition cursor-pointer ${
                          isAdded
                            ? 'bg-emerald-600'
                            : 'bg-[#c8102e] hover:bg-[#a50d26]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Agregado
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="h-3.5 w-3.5" />
                            Agregar
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

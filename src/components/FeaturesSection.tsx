import { Truck } from 'lucide-react';
import { BRAND_CONFIG } from '../data/brand';
import { formatARS } from '../data/products';
import { PageRoute } from '../types';

interface FeaturesSectionProps {
  onNavigate: (route: PageRoute) => void;
}

export function FeaturesSection({ onNavigate }: FeaturesSectionProps) {
  return (
    <section className="w-full bg-[#262626] pt-10 pb-8 px-4 sm:px-8">
      <div className="mx-auto max-w-[1320px]">
        {/* Top Divider matching Fight Effect s_hr */}
        <hr className="border-t border-white/15 mb-12" />

        {/* 2-Column Symmetric Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-start text-center py-4">
          {/* Left Column: National Shipping */}
          <div className="flex flex-col items-center px-4">
            <Truck className="h-16 w-16 text-white mb-5 stroke-[1.75]" aria-hidden="true" />
            <h2 className="font-['Poppins'] text-lg font-medium uppercase tracking-wide text-white max-w-sm">
              ENVÍOS A TODO EL PAÍS RÁPIDO Y SEGURO
            </h2>
            <p className="mt-2 text-sm sm:text-[15px] text-white/90">
              <span className="font-bold text-[#1d63dc]">¡GRATIS!</span> EN COMPRAS MAYORES A{' '}
              {formatARS(BRAND_CONFIG.freeShippingThreshold)}
            </p>
          </div>

          {/* Right Column: Custom Academy Apparel */}
          <div className="flex flex-col items-center px-4">
            <button
              type="button"
              onClick={() => onNavigate('personalizado')}
              className="group flex flex-col items-center cursor-pointer focus:outline-none"
            >
              {/* White outline Dobok / Shirt vector matching Fight Effect's linked apparel icon */}
              <svg
                viewBox="0 0 64 64"
                className="h-16 w-16 text-white mb-5 transition-transform duration-200 group-hover:scale-105"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 10 L32 24 L42 10" />
                <path d="M22 10 L12 16 L6 28 L15 32 L18 24 L18 54 L46 54 L46 24 L49 32 L58 28 L52 16 L42 10" />
                <path d="M18 37 H46" stroke="#c8102e" strokeWidth="3" />
                <path d="M29 37 L25 46" stroke="#c8102e" strokeWidth="2.5" />
                <path d="M35 37 L39 46" stroke="#c8102e" strokeWidth="2.5" />
              </svg>
              <h2 className="font-['Poppins'] text-lg font-medium uppercase tracking-wide text-white max-w-sm group-hover:text-[#1d63dc] transition-colors">
                INDUMENTARIA PERSONALIZADA PARA TU ACADEMIA
              </h2>
              <span className="mt-2 text-xs font-semibold uppercase tracking-widest text-[#c8102e]">
                Doboks, pecheras y cinturones con tu escudo →
              </span>
            </button>
          </div>
        </div>

        {/* Bottom Divider matching Fight Effect s_hr */}
        <hr className="border-t border-white/15 mt-12" />
      </div>
    </section>
  );
}

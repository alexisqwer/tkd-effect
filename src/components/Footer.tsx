import { Mail, MessageCircle } from 'lucide-react';
import { BRAND_CONFIG } from '../data/brand';
import { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="w-full bg-[#262626] border-t border-white/10 text-white">
      <div className="mx-auto max-w-[1140px] px-6 pt-10 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8">
          {/* Column 1: Enlaces de Interés */}
          <div className="md:col-span-3">
            <h5 className="font-['Poppins'] text-[18px] font-medium mb-3 text-white">
              Enlaces de Interés
            </h5>
            <ul className="space-y-1.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('inicio')}
                  className="text-white/80 hover:text-[#1d63dc] transition cursor-pointer"
                >
                  Inicio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('tienda')}
                  className="text-white/80 hover:text-[#1d63dc] transition cursor-pointer"
                >
                  Productos
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('mayoristas')}
                  className="text-white/80 hover:text-[#1d63dc] transition cursor-pointer"
                >
                  Academias y Mayoristas
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contacto')}
                  className="text-white/80 hover:text-[#1d63dc] transition cursor-pointer"
                >
                  Contáctenos
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Acerca de */}
          <div className="md:col-span-5">
            <h5 className="font-['Poppins'] text-[18px] font-medium mb-3 text-white">
              Acerca de
            </h5>
            <p className="text-[14px] leading-relaxed text-white/90 bg-black/55 px-3 py-2.5 rounded-[4px] border-l-2 border-[#c8102e]">
              {BRAND_CONFIG.aboutText}
            </p>
          </div>

          {/* Column 3: Contacte con nosotros */}
          <div className="md:col-span-4">
            <h5 className="font-['Poppins'] text-[18px] font-medium mb-3 text-white">
              Contacte con nosotros
            </h5>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 text-[#1d63dc] shrink-0" />
                <button
                  type="button"
                  onClick={() => onNavigate('contacto')}
                  className="text-white/90 hover:text-white underline-offset-2 hover:underline cursor-pointer"
                >
                  Contáctenos
                </button>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-white/80 shrink-0" />
                <a
                  href={`mailto:${BRAND_CONFIG.email}`}
                  className="text-white/90 hover:text-white"
                >
                  {BRAND_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#25D366] text-[10px] font-black text-black shrink-0">
                  W
                </span>
                <a
                  href={`https://api.whatsapp.com/send?phone=${BRAND_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/90 hover:text-white"
                >
                  {BRAND_CONFIG.whatsappDisplay}
                </a>
              </li>
            </ul>

            {/* Social Media Circular White Buttons matching Fight Effect */}
            <div className="mt-4 flex items-center gap-2.5">
              <a
                href={BRAND_CONFIG.facebookUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#262626] shadow-sm transition hover:scale-105"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.7v3h2.6v8h3.2z" />
                </svg>
              </a>
              <a
                href={BRAND_CONFIG.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#262626] shadow-sm transition hover:scale-105"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-[#1e1e1e] border-t border-white/10 py-3.5 px-6">
        <div className="mx-auto flex max-w-[1140px] flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/60">
          <span>Copyright © {BRAND_CONFIG.fullName} — Equipamiento de Taekwondo · Creado por Alexis Vazquez</span>
          <span>{BRAND_CONFIG.location}</span>
        </div>
      </div>
    </footer>
  );
}

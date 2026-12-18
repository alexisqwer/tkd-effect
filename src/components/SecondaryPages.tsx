import { FormEvent, useState } from 'react';
import { Award, CheckCircle2, Mail, MapPin, MessageCircle, PackageCheck, ShieldCheck } from 'lucide-react';
import { BRAND_CONFIG } from '../data/brand';

export function WholesalePage() {
  return (
    <section className="w-full bg-[#262626] py-14 px-4 sm:px-8">
      <div className="mx-auto max-w-[1140px]">
        <span className="inline-block rounded-[4px] bg-[#1d63dc] px-3 py-1 text-xs font-bold uppercase tracking-widest text-white mb-3">
          PROGRAMA ACADEMIAS & DOJANGS
        </span>
        <h1 className="font-['Poppins'] text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
          Ventas <span className="text-[#c8102e]">Mayoristas</span> para Sabonim y Escuelas
        </h1>
        <p className="mt-4 max-w-2xl text-base text-white/80 leading-relaxed">
          Equipamos tu academia con precios diferenciales por volumen en doboks iniciales, cinturones Kup/Dan,
          pecheras Hogu, paletas dobles y escudos de pateo con envío prioritario a todo el país.
        </p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              tier: 'Pack Inicial Dojang',
              min: 'Desde 10 unidades',
              discount: '20% OFF',
              desc: 'Ideal para nuevas aperturas o renovaciones de alumnos iniciales (doboks + cinturones).',
              accent: 'border-white/15',
            },
            {
              tier: 'Pack Competencia',
              min: 'Desde 25 unidades',
              discount: '30% OFF',
              desc: 'Incluye mix de doboks Kyorugi/ITF, pecheras reversibles, empeineras y cascos.',
              accent: 'border-[#1d63dc]',
            },
            {
              tier: 'Alianza Federación / Red',
              min: '+50 unidades',
              discount: '38% OFF',
              desc: 'Stock reservado, reposición programada para exámenes y personalización con escudo.',
              accent: 'border-[#c8102e]',
            },
          ].map((card) => (
            <div
              key={card.tier}
              className={`rounded-[6px] border ${card.accent} bg-[#1e1e1e] p-6 flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-white/60">
                    {card.min}
                  </span>
                  <span className="rounded-[4px] bg-[#c8102e] px-2.5 py-0.5 text-xs font-extrabold text-white">
                    {card.discount}
                  </span>
                </div>
                <h2 className="mt-3 font-['Poppins'] text-xl font-bold text-white">{card.tier}</h2>
                <p className="mt-2 text-sm text-white/75 leading-relaxed">{card.desc}</p>
              </div>

              <a
                href={`https://api.whatsapp.com/send?phone=${BRAND_CONFIG.whatsappNumber}&text=${encodeURIComponent(
                  `Hola! Quiero consultar lista mayorista (${card.tier}) para mi academia de Taekwondo.`,
                )}`}
                target="_blank"
                rel="noreferrer"
                className="mt-6 block rounded-[5px] bg-[#424242] py-2.5 text-center text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#1d63dc]"
              >
                Solicitar lista mayorista
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CustomOrderPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="w-full bg-[#262626] py-14 px-4 sm:px-8">
      <div className="mx-auto max-w-[1140px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-6">
          <span className="inline-block rounded-[4px] bg-[#c8102e] px-3 py-1 text-xs font-bold uppercase tracking-widest text-white mb-3">
            EQUIPO A MEDIDA
          </span>
          <h1 className="font-['Poppins'] text-3xl sm:text-4xl font-black uppercase tracking-tight text-white">
            Indumentaria <span className="text-[#1d63dc]">Personalizada</span> para tu Equipo
          </h1>
          <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed">
            Bordamos y estampamos el escudo de tu Dojang en espalda, pecho, pantalones, cinturones negros y
            bolsos de torneo. Trabajamos con moldería oficial WT e ITF.
          </p>

          <div className="mt-8 space-y-4">
            {[
              {
                icon: Award,
                title: 'Cinturones Negros Bordados',
                text: 'Nombre, escuela y barras Dan en hilo dorado, plateado o blanco de alta definición.',
              },
              {
                icon: ShieldCheck,
                title: 'Doboks con Escudo Oficial',
                text: 'Sublimación o bordado directo sin perder la respiración del tejido técnico.',
              },
              {
                icon: PackageCheck,
                title: 'Mínimo Accesible',
                text: 'Pedidos personalizados desde 8 conjuntos para delegaciones y torneos regionales.',
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-3 rounded-[6px] bg-[#1e1e1e] p-4 border border-white/10">
                <item.icon className="h-5 w-5 text-[#1d63dc] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-['Poppins'] text-sm font-bold text-white">{item.title}</h3>
                  <p className="text-xs text-white/70 mt-0.5">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 rounded-[8px] border border-white/15 bg-[#1e1e1e] p-6 sm:p-8">
          {submitted ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto mb-3" />
              <h2 className="font-['Poppins'] text-xl font-bold text-white">¡Solicitud enviada!</h2>
              <p className="mt-2 text-sm text-white/75">
                Recibimos tu pedido de personalización. Nuestro equipo de diseño se comunicará a la brevedad.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 rounded-[5px] bg-[#1d63dc] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white cursor-pointer"
              >
                Enviar otra consulta
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-['Poppins'] text-xl font-bold uppercase text-white">
                Cotizá tu equipamiento
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-white/70 mb-1">Nombre / Sabonim</label>
                  <input
                    required
                    type="text"
                    placeholder="Ej. Prof. Martín Gómez"
                    className="w-full rounded-[5px] border border-white/15 bg-[#2a2a2a] px-3 py-2 text-sm text-white focus:border-[#1d63dc] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/70 mb-1">Nombre de la Academia</label>
                  <input
                    required
                    type="text"
                    placeholder="Ej. Dojang Tigres del Sur"
                    className="w-full rounded-[5px] border border-white/15 bg-[#2a2a2a] px-3 py-2 text-sm text-white focus:border-[#1d63dc] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-white/70 mb-1">WhatsApp o Teléfono</label>
                  <input
                    required
                    type="tel"
                    placeholder="+54 9 ..."
                    className="w-full rounded-[5px] border border-white/15 bg-[#2a2a2a] px-3 py-2 text-sm text-white focus:border-[#1d63dc] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/70 mb-1">Cantidad estimada</label>
                  <select className="w-full rounded-[5px] border border-white/15 bg-[#2a2a2a] px-3 py-2 text-sm text-white focus:border-[#1d63dc] focus:outline-none">
                    <option>8 a 15 unidades</option>
                    <option>16 a 30 unidades</option>
                    <option>Más de 30 unidades</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs text-white/70 mb-1">Detalles (colores, estilo WT/ITF, bordados)</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Contanos qué prendas querés personalizar y la fecha aproximada del torneo o examen..."
                  className="w-full rounded-[5px] border border-white/15 bg-[#2a2a2a] px-3 py-2 text-sm text-white focus:border-[#1d63dc] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-[5px] bg-[#c8102e] py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#a50d26] cursor-pointer"
              >
                Solicitar presupuesto personalizado
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <section className="w-full bg-[#262626] py-14 px-4 sm:px-8">
      <div className="mx-auto max-w-[1140px] grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-5">
          <span className="inline-block rounded-[4px] bg-[#1d63dc] px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">
            ATENCIÓN DIRECTA
          </span>
          <h1 className="font-['Poppins'] text-3xl sm:text-4xl font-black uppercase text-white">
            Contáctenos
          </h1>
          <p className="text-sm text-white/75 leading-relaxed">
            Asesoramiento de talles para niños y adultos, envíos a todo el país y cotizaciones para academias.
          </p>

          <div className="space-y-3 pt-2">
            <a
              href={`https://api.whatsapp.com/send?phone=${BRAND_CONFIG.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-[6px] border border-white/10 bg-[#1e1e1e] p-4 hover:border-[#25D366]/60 transition"
            >
              <MessageCircle className="h-5 w-5 text-[#25D366]" />
              <div>
                <p className="text-xs text-white/50 uppercase">WhatsApp Ventas</p>
                <p className="text-sm font-bold text-white">{BRAND_CONFIG.whatsappDisplay}</p>
              </div>
            </a>

            <a
              href={`mailto:${BRAND_CONFIG.email}`}
              className="flex items-center gap-3 rounded-[6px] border border-white/10 bg-[#1e1e1e] p-4 hover:border-[#1d63dc]/60 transition"
            >
              <Mail className="h-5 w-5 text-[#1d63dc]" />
              <div>
                <p className="text-xs text-white/50 uppercase">Email</p>
                <p className="text-sm font-bold text-white">{BRAND_CONFIG.email}</p>
              </div>
            </a>

            <div className="flex items-center gap-3 rounded-[6px] border border-white/10 bg-[#1e1e1e] p-4">
              <MapPin className="h-5 w-5 text-[#c8102e]" />
              <div>
                <p className="text-xs text-white/50 uppercase">Despachos</p>
                <p className="text-sm font-bold text-white">{BRAND_CONFIG.location}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-[8px] border border-white/15 bg-[#1e1e1e] p-6 sm:p-8">
          {sent ? (
            <div className="py-12 text-center">
              <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto mb-3" />
              <h2 className="font-['Poppins'] text-xl font-bold text-white">¡Mensaje enviado!</h2>
              <p className="mt-2 text-sm text-white/75">Te responderemos muy pronto.</p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-6 rounded-[5px] bg-[#1d63dc] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white cursor-pointer"
              >
                Escribir otro mensaje
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-4"
            >
              <h2 className="font-['Poppins'] text-xl font-bold uppercase text-white">
                Envianos tu consulta
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  required
                  type="text"
                  placeholder="Tu nombre"
                  className="w-full rounded-[5px] border border-white/15 bg-[#2a2a2a] px-3 py-2.5 text-sm text-white focus:border-[#1d63dc] focus:outline-none"
                />
                <input
                  required
                  type="email"
                  placeholder="Tu correo electrónico"
                  className="w-full rounded-[5px] border border-white/15 bg-[#2a2a2a] px-3 py-2.5 text-sm text-white focus:border-[#1d63dc] focus:outline-none"
                />
              </div>
              <input
                required
                type="text"
                placeholder="Asunto (ej. Talles de Dobok o Pechera Hogu)"
                className="w-full rounded-[5px] border border-white/15 bg-[#2a2a2a] px-3 py-2.5 text-sm text-white focus:border-[#1d63dc] focus:outline-none"
              />
              <textarea
                required
                rows={4}
                placeholder="Escribí tu mensaje..."
                className="w-full rounded-[5px] border border-white/15 bg-[#2a2a2a] px-3 py-2.5 text-sm text-white focus:border-[#1d63dc] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-[5px] bg-[#c8102e] px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#a50d26] cursor-pointer"
              >
                Enviar mensaje
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

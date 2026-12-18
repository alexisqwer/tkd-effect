import { ExternalLink, Heart, Instagram } from 'lucide-react';
import { BRAND_CONFIG, INSTAGRAM_POSTS } from '../data/brand';

export function InstagramSection() {
  return (
    <section className="w-full bg-[#262626] pb-14 px-4 sm:px-8">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#262626]">
              <Instagram className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-['Poppins'] text-lg font-bold uppercase tracking-wide text-white">
                Seguinos en Instagram
              </h2>
              <p className="text-sm text-white/65">{BRAND_CONFIG.instagramHandle}</p>
            </div>
          </div>

          <a
            href={BRAND_CONFIG.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-[5px] bg-[#1d63dc] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#1752b8]"
          >
            Ver perfil completo
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {INSTAGRAM_POSTS.map((post) => (
            <a
              key={post.id}
              href={BRAND_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square overflow-hidden rounded-[6px] bg-[#1a1a1a] border border-white/10"
            >
              <img
                src={post.image}
                alt={post.caption}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
              <span className="absolute top-3 left-3 rounded-[4px] bg-[#c8102e] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                {post.tag}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-xs leading-snug text-white/90 line-clamp-2">{post.caption}</p>
                <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-white/75">
                  <Heart className="h-3.5 w-3.5 fill-[#c8102e] text-[#c8102e]" />
                  <span>{post.likes}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Instagram, MapPin, Phone } from 'lucide-react';
import { CircularBrandLogo } from './CircularBrandLogo';
import { buildWhatsAppUrl, PROFESSIONAL_INFO } from '../data/content';

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#E2D3C9] bg-[#EFE4DC] pt-12 pb-22 md:pb-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 left-1/4 h-48 w-48 rounded-full bg-[#E5D4C8]/65"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 border-b border-[#DFD0C6] pb-8 lg:flex-row lg:items-center">
          <div className="flex items-center gap-3.5">
            <CircularBrandLogo size="md" className="border border-[#DFCDC4]" />
            <div>
              <p className="font-serif text-xl font-medium text-[#2B2321]">
                {PROFESSIONAL_INFO.name}
              </p>
              <p className="text-xs text-[#6B5A55]">
                {PROFESSIONAL_INFO.specialty} · {PROFESSIONAL_INFO.city}
              </p>
            </div>
          </div>

          <nav
            aria-label="Navegação do rodapé"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-[#544743]"
          >
            <a href="#inicio" className="hover:text-[#2B2321]">
              Início
            </a>
            <a href="#sobre" className="hover:text-[#2B2321]">
              Sobre
            </a>
            <a href="#tratamentos" className="hover:text-[#2B2321]">
              Tratamentos
            </a>
            <a href="#resultados" className="hover:text-[#2B2321]">
              Resultados
            </a>
            <a href="#contato" className="hover:text-[#2B2321]">
              Contato
            </a>
          </nav>

          <div className="flex flex-wrap items-center gap-5 text-[13px] text-[#544743]">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#2B2321] hover:text-[#8C6D69]"
            >
              <Phone className="h-3.5 w-3.5 text-[#9D7F7B]" strokeWidth={1.75} />
              <span className="tabular-nums">{PROFESSIONAL_INFO.whatsappFormatted}</span>
            </a>

            <a
              href={PROFESSIONAL_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#2B2321]"
            >
              <Instagram className="h-3.5 w-3.5 text-[#9D7F7B]" strokeWidth={1.6} />
              <span>{PROFESSIONAL_INFO.instagramHandle}</span>
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-[#6B5A55] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PROFESSIONAL_INFO.name} · Todos os direitos reservados.
          </p>
          <p className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#9D7F7B]" strokeWidth={1.6} />
            <span>{PROFESSIONAL_INFO.city}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

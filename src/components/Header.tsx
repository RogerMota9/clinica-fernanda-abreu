import { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { CircularBrandLogo } from './CircularBrandLogo';
import { buildWhatsAppUrl, PROFESSIONAL_INFO } from '../data/content';

const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Tratamentos', href: '#tratamentos' },
  { label: 'Resultados', href: '#resultados' },
  { label: 'Contato', href: '#contato' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2D3C9] bg-[#EFE4DC]/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 md:h-18 lg:px-10">
        {/* Zone 1: Circular Logo + Wordmark */}
        <a
          href="#inicio"
          className="flex shrink-0 items-center gap-3 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9D7F7B]"
        >
          <CircularBrandLogo size="sm" className="border border-[#DFCDC4]" />
          <span className="font-serif text-xl font-medium tracking-tight text-[#2B2321] sm:text-[22px]">
            {PROFESSIONAL_INFO.name}
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-6 text-[13px] font-medium text-[#544743] lg:flex xl:gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#2B2321] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#9D7F7B] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Direct WhatsApp Phone Link + Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-[#9D7F7B] px-4 py-2 text-xs font-medium text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#876965] md:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span className="tabular-nums">{PROFESSIONAL_INFO.whatsappFormatted}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#2B2321] hover:bg-[#E5D5CA] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Tablet/Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E2D3C9] bg-[#F7F1ED] px-5 py-4 lg:hidden">
          <nav aria-label="Navegação móvel" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center border-b border-[#EADFD7] text-sm font-medium text-[#2B2321]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-4 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#9D7F7B] px-5 text-sm font-medium text-[#FFFFFF]"
            >
              <Phone className="h-4 w-4" strokeWidth={1.75} />
              <span>Agendar · {PROFESSIONAL_INFO.whatsappFormatted}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

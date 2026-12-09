import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/content';

export function FloatingWhatsApp() {
  const waUrl = buildWhatsAppUrl();

  return (
    <>
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar avaliação pelo WhatsApp"
        className="fixed right-6 bottom-6 z-30 hidden h-12 items-center gap-2 rounded-full bg-[#9D7F7B] px-5 text-xs font-medium text-[#FFFFFF] shadow-[0_12px_28px_-10px_rgba(43,35,33,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#876965] md:inline-flex"
      >
        <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
        <span>WhatsApp</span>
      </a>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E2D3C9] bg-[#FBF8F6]/95 px-4 py-1.5 backdrop-blur-md md:hidden">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-10 w-full items-center justify-center gap-2 rounded-full bg-[#9D7F7B] px-4 text-xs font-medium text-[#FFFFFF]"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
          <span>Agendar avaliação pelo WhatsApp</span>
        </a>
      </div>
    </>
  );
}

import { FormEvent, useState } from 'react';
import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, PROFESSIONAL_INFO } from '../data/content';

const INTEREST_OPTIONS = [
  'Criolipólise',
  'Estética Integrativa Facial',
  'Protocolo Personalizado',
  'Avaliação Integrativa',
];

const SHIFT_OPTIONS = ['Manhã', 'Tarde', 'Indiferente'];

export function BookingSection() {
  const [name, setName] = useState('');
  const [interest, setInterest] = useState(INTEREST_OPTIONS[0]);
  const [shift, setShift] = useState(SHIFT_OPTIONS[0]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setError('Por favor, informe seu nome antes de abrir o WhatsApp.');
      return;
    }

    setError('');
    const noteLine = notes.trim() ? `\nQueixa ou objetivo: ${notes.trim()}` : '';
    const msg = `Olá, Fernanda! Meu nome é ${trimmed}. Gostaria de agendar minha avaliação presencial em ${interest} (preferência: ${shift}).${noteLine}`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contato" className="bg-[#FFFFFF] py-16 sm:py-22 lg:py-26">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Left: Direct Contact Details */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#8C6D69] uppercase">
              Agendamento
            </p>
            <h2
              className="font-display mt-2 font-normal text-[#2B2321] leading-[1.1]"
              style={{
                fontSize: 'clamp(2rem, 3.4vw, 3rem)',
                textWrap: 'balance',
              }}
            >
              Agende sua avaliação pelo WhatsApp
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#544743]">
              Converse diretamente com a equipe de {PROFESSIONAL_INFO.name} para verificar horários
              disponíveis em {PROFESSIONAL_INFO.city} e iniciar seu plano de cuidado.
            </p>
          </div>

          <div className="mt-8 space-y-4 border-t border-[#EFE6E0] pt-6 text-sm text-[#544743]">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 font-medium text-[#2B2321] hover:text-[#8C6D69]"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#9D7F7B]" strokeWidth={1.6} />
              <span className="tabular-nums">{PROFESSIONAL_INFO.whatsappFormatted}</span>
            </a>

            <a
              href={PROFESSIONAL_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 hover:text-[#2B2321]"
            >
              <Instagram className="h-4 w-4 shrink-0 text-[#9D7F7B]" strokeWidth={1.6} />
              <span>{PROFESSIONAL_INFO.instagramHandle}</span>
            </a>

            <div className="flex items-center gap-3">
              <MapPin className="h-4 w-4 shrink-0 text-[#9D7F7B]" strokeWidth={1.6} />
              <span>{PROFESSIONAL_INFO.city}</span>
            </div>
          </div>
        </div>

        {/* Right: Clean Guided WhatsApp Launcher */}
        <div className="rounded-2xl bg-[#FBF6F3] p-6 sm:p-9 lg:col-span-7">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label htmlFor="booking-name" className="block text-xs font-medium text-[#2B2321]">
                Seu nome completo *
              </label>
              <input
                id="booking-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Digite seu nome"
                className="mt-1.5 h-11 w-full rounded-lg border border-[#E2D3C9] bg-[#FFFFFF] px-3.5 text-sm text-[#2B2321] placeholder:text-[#9E8E87] focus:border-[#9D7F7B] focus:outline-none"
              />
              {error && (
                <p role="alert" className="mt-1.5 text-xs text-[#A3423C]">
                  {error}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-interest"
                  className="block text-xs font-medium text-[#2B2321]"
                >
                  Tratamento de interesse
                </label>
                <select
                  id="booking-interest"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#E2D3C9] bg-[#FFFFFF] px-3 text-sm text-[#2B2321] focus:border-[#9D7F7B] focus:outline-none"
                >
                  {INTEREST_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="booking-shift" className="block text-xs font-medium text-[#2B2321]">
                  Melhor período
                </label>
                <select
                  id="booking-shift"
                  value={shift}
                  onChange={(e) => setShift(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#E2D3C9] bg-[#FFFFFF] px-3 text-sm text-[#2B2321] focus:border-[#9D7F7B] focus:outline-none"
                >
                  {SHIFT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="booking-notes" className="block text-xs font-medium text-[#2B2321]">
                Queixa ou objetivo (opcional)
              </label>
              <input
                id="booking-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ex.: Avaliação facial, Criolipólise, protocolo personalizado..."
                className="mt-1.5 h-11 w-full rounded-lg border border-[#E2D3C9] bg-[#FFFFFF] px-3.5 text-sm text-[#2B2321] placeholder:text-[#9E8E87] focus:border-[#9D7F7B] focus:outline-none"
              />
            </div>

            <div className="pt-1">
              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#9D7F7B] px-7 py-3.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#876965] sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                <span>Agendar minha avaliação pelo WhatsApp</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

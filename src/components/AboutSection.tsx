import { Instagram } from 'lucide-react';
import { PILLARS, PROFESSIONAL_INFO } from '../data/content';

export function AboutSection() {
  return (
    <section id="sobre" className="bg-[#FFFFFF] pt-16 pb-10 sm:pt-22 sm:pb-12 lg:pt-26">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            className="font-display font-normal text-[#2B2321] leading-[1.12]"
            style={{
              fontSize: 'clamp(2rem, 3.4vw, 3rem)',
              textWrap: 'balance',
            }}
          >
            Cuidado integrativo além da superfície
          </h2>

          <p className="mt-5 text-base leading-relaxed text-[#544743] sm:text-[17px]">
            Em {PROFESSIONAL_INFO.city}, {PROFESSIONAL_INFO.name} dedica{' '}
            {PROFESSIONAL_INFO.experienceYears} de prática à compreensão individual de cada paciente.
            Antes de definir qualquer conduta facial ou corporal, a consulta investiga a origem real
            de cada queixa.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs text-[#7D6460]">
            <a
              href={PROFESSIONAL_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#2B2321] hover:text-[#8C6D69]"
            >
              <Instagram className="h-3.5 w-3.5 text-[#9D7F7B]" strokeWidth={1.6} />
              <span>{PROFESSIONAL_INFO.instagramHandle}</span>
            </a>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{PROFESSIONAL_INFO.instagramPosts} publicações</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{PROFESSIONAL_INFO.instagramFollowers} seguidores</span>
          </div>
        </div>

        {/* Clean 4-column typographic pillars */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#EFE6E0] pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => (
            <div key={pillar.title} className="text-center lg:text-left">
              <h3 className="font-serif text-xl font-medium text-[#2B2321]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#544743]">{pillar.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

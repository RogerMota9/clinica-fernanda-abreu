import { ArrowUpRight, Check } from 'lucide-react';
import { buildWhatsAppUrl, TREATMENTS } from '../data/content';

export function TreatmentsSection() {
  return (
    <section id="tratamentos" className="bg-[#FFFFFF] pt-8 pb-16 sm:pt-12 sm:pb-22 lg:pb-26">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#EFE6E0] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#8C6D69] uppercase">
              Tratamentos
            </p>
            <h2
              className="font-display mt-2 font-normal text-[#2B2321] leading-[1.12]"
              style={{
                fontSize: 'clamp(1.9rem, 3vw, 2.75rem)',
                textWrap: 'balance',
              }}
            >
              Especialidades conduzidas sob medida
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#544743]">
            Cada procedimento começa pela avaliação presencial para definir a conduta mais segura e
            eficaz para o seu caso.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {TREATMENTS.map((item) => {
            const waUrl = buildWhatsAppUrl(
              `Olá, Fernanda! Gostaria de agendar uma avaliação para ${item.title}.`
            );

            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl bg-[#FAF6F3] p-7 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#8C6D69]">
                    <span className="font-medium tracking-wide">{item.area}</span>
                    <span className="font-serif text-lg text-[#B49793] tabular-nums">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="font-serif mt-4 text-2xl font-medium text-[#2B2321] sm:text-[26px]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#544743]">
                    {item.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-[#EADFD7] pt-5">
                    {item.evaluationSteps.map((step) => (
                      <li
                        key={step}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#544743]"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9D7F7B]"
                          strokeWidth={1.75}
                        />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#9D7F7B] px-5 py-2.5 text-xs font-medium text-[#FFFFFF] whitespace-nowrap transition-colors hover:bg-[#876965]"
                  >
                    <span>Agendar avaliação</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

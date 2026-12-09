import { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { RESULT_RECORDS, ResultRecord } from '../data/content';

type FilterValue = 'all' | 'facial' | 'corporal';

export function ResultsSection() {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [activeRecord, setActiveRecord] = useState<ResultRecord | null>(null);

  const filteredRecords =
    filter === 'all'
      ? RESULT_RECORDS
      : RESULT_RECORDS.filter((record) => record.category === filter);

  useEffect(() => {
    if (!activeRecord) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveRecord(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeRecord]);

  return (
    <section
      id="resultados"
      className="bg-[#EFE4DC] py-16 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#8C6D69] uppercase">
              Resultados Reais
            </p>
            <h2
              className="font-display mt-2 max-w-lg font-normal text-[#2B2321] leading-[1.12]"
              style={{
                fontSize: 'clamp(1.9rem, 3.2vw, 2.85rem)',
                textWrap: 'balance',
              }}
            >
              Acompanhamento facial e corporal
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filtrar resultados"
            className="inline-flex w-fit items-center gap-1 rounded-full bg-[#FFFFFF]/70 p-1"
          >
            {(
              [
                { id: 'all', label: 'Todos' },
                { id: 'facial', label: 'Facial' },
                { id: 'corporal', label: 'Corporal' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`min-h-[38px] cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  filter === tab.id
                    ? 'bg-[#9D7F7B] text-[#FFFFFF]'
                    : 'text-[#544743] hover:text-[#2B2321]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filteredRecords.map((record) => (
            <figure
              key={record.id}
              className="group flex flex-col rounded-2xl bg-[#FFFFFF] p-3 shadow-[0_12px_36px_-24px_rgba(43,35,33,0.18)]"
            >
              <button
                type="button"
                onClick={() => setActiveRecord(record)}
                aria-label={`Ampliar registro: ${record.title}`}
                className="relative aspect-square w-full cursor-pointer overflow-hidden rounded-xl bg-[#F9F5F2] p-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9D7F7B]"
              >
                <img
                  src={record.image}
                  alt={record.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF]/95 text-[#2B2321] shadow-xs">
                  <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                </span>
              </button>

              <figcaption className="px-2 pt-4 pb-2">
                <p className="text-xs font-medium text-[#8C6D69]">{record.categoryLabel}</p>
                <h3 className="font-serif mt-1 text-xl font-medium text-[#2B2321]">
                  {record.title}
                </h3>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-8 text-xs text-[#6B5A55]">
          Registros clínicos reais sem manipulação nos resultados. Cada protocolo é indicado após
          avaliação presencial.
        </p>
      </div>

      {activeRecord && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B2321]/80 p-4 backdrop-blur-xs"
          onClick={() => setActiveRecord(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-[#FFFFFF] p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4">
              <div>
                <p className="text-xs font-medium text-[#8C6D69]">{activeRecord.categoryLabel}</p>
                <h3 id="lightbox-title" className="font-serif text-2xl font-medium text-[#2B2321]">
                  {activeRecord.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveRecord(null)}
                aria-label="Fechar ampliação"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#2B2321] hover:bg-[#F5ECE7]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="aspect-square w-full overflow-hidden rounded-xl bg-[#F9F5F2] p-2">
              <img
                src={activeRecord.image}
                alt={activeRecord.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

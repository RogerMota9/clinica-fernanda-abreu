import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CircularBrandLogo } from './CircularBrandLogo';
import { buildWhatsAppUrl, PROFESSIONAL_INFO } from '../data/content';

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#EFE4DC] pt-10 pb-0 sm:pt-14 lg:pt-16"
    >
      {/* Subtle organic blush spheres */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-72 w-72 rounded-full bg-[#E5D4C8]/65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-[#E5D4C8]/60 sm:h-80 sm:w-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 -right-12 h-48 w-48 rounded-full bg-[#E5D4C8]/55 sm:h-64 sm:w-64"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="order-2 pb-12 text-center lg:order-1 lg:col-span-6 lg:pb-20 lg:text-left"
        >
          <p className="text-sm font-medium tracking-wide text-[#8C6D69]">
            {PROFESSIONAL_INFO.specialty} · {PROFESSIONAL_INFO.city}
          </p>

          <h1
            className="font-display mx-auto mt-3 max-w-xl font-normal text-[#2B2321] leading-[1.06] tracking-[-0.015em] lg:mx-0"
            style={{
              fontSize: 'clamp(2.4rem, 4.7vw, 4.35rem)',
              textWrap: 'balance',
            }}
          >
            Trato <em className="italic text-[#7D5E5A]">a causa</em>, não só a queixa.
          </h1>

          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-[#544743] sm:text-[17px] lg:mx-0">
            {PROFESSIONAL_INFO.name} une {PROFESSIONAL_INFO.experienceYears} de experiência em
            Estética Integrativa Facial e é referência em Criolipólise, com protocolos
            personalizados para resultados naturais.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#9D7F7B] px-8 py-3.5 text-sm font-medium text-[#FFFFFF] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#876965] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B2321]"
            >
              Agendar avaliação
            </a>

            <a
              href="#tratamentos"
              className="group inline-flex min-h-[44px] items-center gap-2 px-3 py-2 text-sm font-medium text-[#2B2321] whitespace-nowrap shrink-0 transition-colors hover:text-[#7D5E5A]"
            >
              <span>Conhecer tratamentos</span>
              <ArrowRight
                className="h-4 w-4 text-[#8C6D69] transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.5}
              />
            </a>
          </div>
        </motion.div>

        {/* Right Clean Arch Composition without curved text */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.06 }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-6 lg:self-end"
        >
          <div className="flex w-[264px] flex-col items-center rounded-t-full bg-[#B49793] px-5 pt-6 pb-8 sm:w-[330px] sm:px-7 sm:pt-8 sm:pb-10 lg:w-[360px] xl:w-[400px] xl:pt-9 xl:pb-12">
            <CircularBrandLogo
              size="hero"
              className="border-4 border-[#FBF8F6]/85 shadow-[0_24px_48px_-20px_rgba(43,35,33,0.3)]"
            />
            <p className="mt-4 text-xs font-medium tracking-wide text-[#FBF8F6]">
              {PROFESSIONAL_INFO.name} · {PROFESSIONAL_INFO.instagramHandle}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

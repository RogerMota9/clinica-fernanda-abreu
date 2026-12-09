import { useState } from 'react';
import { PROFESSIONAL_INFO } from '../data/content';

interface CircularBrandLogoProps {
  size?: 'sm' | 'md' | 'hero';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<CircularBrandLogoProps['size']>, string> = {
  sm: 'h-9 w-9 sm:h-10 sm:w-10',
  md: 'h-11 w-11',
  hero: 'h-56 w-56 sm:h-68 sm:w-68 lg:h-76 lg:w-76 xl:h-[330px] xl:w-[330px]',
};

export function CircularBrandLogo({ size = 'sm', className = '' }: CircularBrandLogoProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full bg-[#F6EFEA] ${SIZE_CLASSES[size]} ${className}`}
    >
      {!hasError ? (
        <img
          src={PROFESSIONAL_INFO.portraitImage}
          alt="Fernanda Abreu — Estética Integrativa"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full scale-[1.13] object-cover object-[50%_47%]"
        />
      ) : (
        <div
          className="flex h-full w-full items-center justify-center bg-[#F6EFEA] font-serif text-[#2B2321]"
          aria-label="Fernanda Abreu"
        >
          <span className={size === 'hero' ? 'text-5xl' : 'text-sm font-medium'}>FA</span>
        </div>
      )}
    </div>
  );
}

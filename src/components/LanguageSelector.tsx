import React, { useEffect, useRef, useState } from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { LANGUAGE_OPTIONS, type LanguageCode } from '../i18n/translations';

const FlagIcon: React.FC<{ code: LanguageCode; className?: string }> = ({
  code,
  className = 'h-4 w-6',
}) => {
  switch (code) {
    case 'pt':
      // Brazil flag
      return (
        <svg
          viewBox="0 0 28 20"
          className={`${className} shrink-0 rounded-[2px]`}
          aria-hidden="true"
        >
          <rect width="28" height="20" fill="#009B3A" />
          <polygon points="14,2 25.5,10 14,18 2.5,10" fill="#FEDF00" />
          <circle cx="14" cy="10" r="4.6" fill="#002776" />
          <path
            d="M9.6 8.8 Q14 7.4 18.4 10.6"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.05"
          />
        </svg>
      );
    case 'es':
      // Spain flag
      return (
        <svg
          viewBox="0 0 28 20"
          className={`${className} shrink-0 rounded-[2px]`}
          aria-hidden="true"
        >
          <rect width="28" height="20" fill="#AA151B" />
          <rect y="5" width="28" height="10" fill="#F1BF00" />
          <rect x="6.5" y="7.5" width="3.5" height="5" rx="0.8" fill="#AA151B" />
          <rect x="7.3" y="8.3" width="1.9" height="3.2" rx="0.3" fill="#F1BF00" />
        </svg>
      );
    case 'en':
      // USA flag
      return (
        <svg
          viewBox="0 0 28 20"
          className={`${className} shrink-0 rounded-[2px]`}
          aria-hidden="true"
        >
          <rect width="28" height="20" fill="#FFFFFF" />
          {[0, 2, 4, 6, 8, 10, 12].map((i) => (
            <rect
              key={i}
              y={(i * 20) / 13}
              width="28"
              height={20 / 13 + 0.15}
              fill="#B22234"
            />
          ))}
          <rect width="12" height="10.8" fill="#3C3B6E" />
          {[2, 4.5, 7, 9.5].map((cx) =>
            [2, 4.5, 7, 9.2].map((cy) => (
              <circle
                key={`${cx}-${cy}`}
                cx={cx}
                cy={cy}
                r="0.55"
                fill="#FFFFFF"
              />
            ))
          )}
        </svg>
      );
    case 'fr':
    default:
      // France flag
      return (
        <svg
          viewBox="0 0 28 20"
          className={`${className} shrink-0 rounded-[2px]`}
          aria-hidden="true"
        >
          <rect width="9.34" height="20" fill="#002654" />
          <rect x="9.33" width="9.34" height="20" fill="#FFFFFF" />
          <rect x="18.66" width="9.34" height="20" fill="#ED2939" />
        </svg>
      );
  }
};

export const LanguageSelector: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const currentOption =
    LANGUAGE_OPTIONS.find((item) => item.code === language) ??
    LANGUAGE_OPTIONS[0];

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={`${t.header.languageMenuLabel}: ${currentOption.label}`}
        aria-haspopup="menu"
        aria-expanded={open}
        title={currentOption.label}
        className="inline-flex h-10 items-center gap-1.5 rounded-sm border border-[#C5A869]/35 bg-[#141416] px-2.5 text-[#DFC486] transition-colors duration-200 hover:border-[#C5A869] hover:bg-[#1E1E22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A869]"
      >
        <Globe className="h-3.5 w-3.5 shrink-0 text-[#C5A869]" aria-hidden="true" />
        <FlagIcon code={language} className="h-3.5 w-5" />
      </button>

      {open && (
        <div
          role="menu"
          aria-label={t.header.languageMenuLabel}
          className="absolute right-0 z-[70] mt-2 flex flex-col items-center gap-1.5 rounded-sm border border-[#C5A869]/45 bg-[#141416]/98 p-2 shadow-2xl backdrop-blur-md"
        >
          {LANGUAGE_OPTIONS.map((option) => {
            const isActive = option.code === language;
            return (
              <button
                key={option.code}
                type="button"
                role="menuitemradio"
                aria-checked={isActive}
                aria-label={option.label}
                title={option.label}
                onClick={() => {
                  setLanguage(option.code);
                  setOpen(false);
                }}
                className={`inline-flex h-9 w-11 items-center justify-center rounded-sm border transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A869] ${
                  isActive
                    ? 'scale-105 border-[#DFC486] bg-[#C5A869]/20 ring-1 ring-[#C5A869]/60'
                    : 'border-white/10 bg-[#0A0A0A] opacity-80 hover:border-[#C5A869]/60 hover:opacity-100'
                }`}
              >
                <FlagIcon code={option.code} className="h-5 w-7" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

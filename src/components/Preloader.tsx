import React, { useEffect, useState } from 'react';
import { BARBERSHOP_INFO } from '../data/barbershopData';
import { useLanguage } from '../i18n/LanguageContext';

const TOTAL_DURATION_MS = 2000;
const COUNT_DURATION_MS = 1650;

export const Preloader: React.FC = () => {
  const { t } = useLanguage();
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setRemoved(true);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const tNorm = Math.min(1, elapsed / COUNT_DURATION_MS);
      const eased = 1 - Math.pow(1 - tNorm, 3);
      setProgress(Math.round(eased * 100));

      if (tNorm < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    const fadeTimer = window.setTimeout(() => {
      setProgress(100);
      setFading(true);
    }, COUNT_DURATION_MS);

    const removeTimer = window.setTimeout(() => {
      setRemoved(true);
    }, TOTAL_DURATION_MS);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (removed) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A0A0A] px-6 ${
        fading ? 'preloader-exit' : ''
      }`}
    >
      <div className="flex w-full max-w-xs flex-col items-center gap-6">
        <img
          src={BARBERSHOP_INFO.logoUrl}
          alt={BARBERSHOP_INFO.name}
          referrerPolicy="no-referrer"
          className="h-24 w-auto object-contain sm:h-28"
        />

        <div className="w-full space-y-2.5">
          <div className="h-[2px] w-full overflow-hidden bg-[#1E1E22]">
            <div
              className="h-full w-full origin-left bg-gradient-to-r from-[#8A703B] via-[#DFC486] to-[#C5A869]"
              style={{
                transform: `scaleX(${progress / 100})`,
              }}
            />
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="tracking-[0.2em] text-[#C5A869] uppercase">
              {t.preloader.subtitle}
            </span>
            <span className="font-mono-tabular font-semibold text-[#DFC486]">
              {progress}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

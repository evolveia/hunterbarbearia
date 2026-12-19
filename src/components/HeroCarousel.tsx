import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Sparkles,
  Calendar,
} from 'lucide-react';
import { BARBERSHOP_INFO, HERO_SLIDES } from '../data/barbershopData';
import { useLanguage } from '../i18n/LanguageContext';

interface HeroCarouselProps {
  onOpenBooking: () => void;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({ onOpenBooking }) => {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [scrollOffset, setScrollOffset] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        setScrollOffset(Math.min(window.scrollY * 0.16, 90));
        rafId = 0;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.playbackRate = 0.5;
    if (HERO_SLIDES[activeIndex]?.type === 'video') {
      video.play().catch(() => {
        // Ignore autoplay restriction errors gracefully
      });
    }
  }, [activeIndex]);

  const goToPrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const localizedSlide = t.hero.slides[activeIndex] ?? t.hero.slides[0];

  return (
    <section
      id="hero"
      aria-label={`Destaques da ${BARBERSHOP_INFO.name}`}
      className="relative flex min-h-[88vh] w-full items-end overflow-hidden bg-[#0A0A0A] pt-20 pb-24 sm:min-h-[92vh] sm:items-center sm:pb-20"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') goToPrev();
        if (e.key === 'ArrowRight') goToNext();
      }}
    >
      {/* Background Slides with Parallax */}
      <div
        className="absolute inset-0 z-0 overflow-hidden"
        style={{
          transform: `translate3d(0, ${scrollOffset}px, 0) scale(1.04)`,
          willChange: 'transform',
        }}
      >
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
            >
              {slide.type === 'video' ? (
                <video
                  ref={videoRef}
                  src={slide.src}
                  poster={slide.poster}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className={`h-full w-full object-cover ${slide.objectPosition}`}
                />
              ) : (
                <img
                  src={slide.src}
                  alt={slide.alt}
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover transition-transform duration-[6500ms] ease-out ${
                    slide.objectPosition
                  } ${isActive ? 'scale-105' : 'scale-100'}`}
                />
              )}
            </div>
          );
        })}

        {/* Measured Contrast Scrims */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/96 via-[#0A0A0A]/86 to-[#0A0A0A]/48" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/30 to-[#0A0A0A]/65" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-4 text-xs font-medium tracking-[0.14em] text-[#DFC486] uppercase sm:text-sm">
            {localizedSlide.kicker}
          </p>

          <h1
            className="font-display text-[clamp(2.1rem,4.2vw,3.75rem)] leading-[1.1] font-semibold tracking-tight text-white"
            style={{ textWrap: 'balance' }}
          >
            {localizedSlide.title}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F4F4F0]/88 sm:text-lg">
            {localizedSlide.description}
          </p>

          {/* Primary & Secondary Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenBooking}
              className="btn-gold-sheen inline-flex items-center gap-2.5 rounded-sm bg-gradient-to-r from-[#C5A869] to-[#DFC486] px-6 py-3.5 text-sm font-semibold whitespace-nowrap text-[#0A0A0A] transition-transform duration-200 hover:brightness-105 active:scale-[0.98]"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>{t.hero.bookAppointment}</span>
            </button>

            <a
              href="#diagnostico-ia"
              className="inline-flex items-center gap-2.5 rounded-sm border border-[#C5A869]/50 bg-[#141416]/80 px-6 py-3.5 text-sm font-semibold whitespace-nowrap text-[#F4F4F0] backdrop-blur-sm transition-colors duration-200 hover:border-[#DFC486] hover:bg-[#1E1E22]"
            >
              <Sparkles className="h-4 w-4 text-[#C5A869]" aria-hidden="true" />
              <span>{t.hero.runDiagnostics}</span>
            </a>
          </div>

          {/* Institutional Trust Strip */}
          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-white/15 pt-6 sm:grid-cols-3 sm:gap-6">
            <div>
              <p className="font-mono-tabular text-lg font-semibold text-white">
                {BARBERSHOP_INFO.rating} {t.hero.ratingSuffix}
              </p>
              <p className="text-xs text-[#F4F4F0]/70">
                {t.hero.reviewsCaption}
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                {t.hero.teaTitle}
              </p>
              <p className="text-xs text-[#F4F4F0]/70">{t.hero.teaCaption}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                {t.hero.clubTitle}
              </p>
              <p className="text-xs text-[#F4F4F0]/70">{t.hero.clubCaption}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Carousel Controls & Page Indicators */}
      <div className="absolute right-0 bottom-5 left-0 z-20 mx-auto flex max-w-[1440px] items-center justify-between pl-4 pr-20 sm:px-6 lg:px-8">
        <div
          role="tablist"
          aria-label="Seleção de slides do banner"
          className="flex items-center gap-2.5"
        >
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            const slideText = t.hero.slides[index];
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Slide ${index + 1}: ${slideText?.title ?? slide.title}`}
                onClick={() => setActiveIndex(index)}
                className={`group flex h-8 items-center gap-2 rounded-sm px-1.5 transition-opacity ${
                  isActive ? 'opacity-100' : 'opacity-55 hover:opacity-85'
                }`}
              >
                <span
                  className={`block h-1 transition-all duration-300 ${
                    isActive
                      ? 'w-9 bg-[#DFC486]'
                      : 'w-4 bg-white/40 group-hover:bg-white/70'
                  }`}
                />
                <span className="hidden font-mono-tabular text-[11px] text-[#F4F4F0] sm:inline">
                  0{index + 1}
                  {slide.type === 'video' ? ` · ${t.hero.videoLabel}` : ''}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? t.hero.resumeSlides : t.hero.pauseSlides}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 bg-[#141416]/85 text-[#F4F4F0] backdrop-blur-sm transition-colors hover:border-[#C5A869] hover:text-[#DFC486]"
          >
            {isPaused ? (
              <Play className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Pause className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={goToPrev}
            aria-label={t.hero.prevSlide}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 bg-[#141416]/85 text-[#F4F4F0] backdrop-blur-sm transition-colors hover:border-[#C5A869] hover:text-[#DFC486]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goToNext}
            aria-label={t.hero.nextSlide}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 bg-[#141416]/85 text-[#F4F4F0] backdrop-blur-sm transition-colors hover:border-[#C5A869] hover:text-[#DFC486]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};

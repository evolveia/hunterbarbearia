import React, { useEffect, useState } from 'react';
import { Calendar, Download, Menu, X } from 'lucide-react';
import { BARBERSHOP_INFO } from '../data/barbershopData';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSelector } from './LanguageSelector';

interface HeaderProps {
  onOpenBooking: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBooking }) => {
  const { t } = useLanguage();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();

  const navItems = [
    { label: t.nav.services, href: '#servicos' },
    { label: t.nav.tea, href: '#inclusao-tea' },
    { label: t.nav.diagnostics, href: '#diagnostico-ia' },
    { label: t.nav.products, href: '#produtos' },
    { label: t.nav.promotions, href: '#promocoes' },
    { label: t.nav.team, href: '#equipe' },
    { label: t.nav.club, href: '#clube-hunter' },
    { label: t.nav.contact, href: '#contato' },
  ];

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
      setScrollProgress(progress);
      setScrolled(scrollTop > 24);
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        updateScroll();
        rafId = 0;
      });
    };

    updateScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-colors duration-200 ${
          scrolled
            ? 'border-b border-white/10 bg-[#0A0A0A]/92 backdrop-blur-md'
            : 'border-b border-white/5 bg-[#0A0A0A]/70 backdrop-blur-sm'
        }`}
      >
        {/* Top gold scroll progress bar */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full origin-left bg-gradient-to-r from-[#8A703B] via-[#DFC486] to-[#C5A869]"
          style={{
            transform: `scaleX(${scrollProgress})`,
            willChange: 'transform',
          }}
        />

        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand Logo */}
          <a
            href="#hero"
            aria-label={`${BARBERSHOP_INFO.name} - Voltar ao início`}
            className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A869]"
          >
            <img
              src={BARBERSHOP_INFO.logoUrl}
              alt={BARBERSHOP_INFO.name}
              referrerPolicy="no-referrer"
              className="h-9 w-auto object-contain sm:h-11"
            />
          </a>

          {/* Zone 2: Single-line Navigation Links */}
          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-4 xl:flex 2xl:gap-5"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="shrink-0 whitespace-nowrap text-[13px] font-medium text-[#F4F4F0]/80 transition-colors duration-200 hover:text-[#DFC486] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A869]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language Flag Icon + Actions */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <LanguageSelector />

            {!isInstalled && isInstallable && (
              <button
                type="button"
                onClick={install}
                className="hidden items-center gap-1.5 rounded-sm border border-[#C5A869]/40 bg-[#141416] px-3 py-2 text-xs font-medium whitespace-nowrap text-[#DFC486] transition-colors hover:border-[#C5A869] hover:bg-[#1E1E22] sm:inline-flex"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.header.installApp}</span>
              </button>
            )}

            {!isInstalled && isIOS && !isInstallable && (
              <button
                type="button"
                onClick={() => setShowIOSGuide(true)}
                className="hidden items-center gap-1.5 rounded-sm border border-[#C5A869]/40 bg-[#141416] px-3 py-2 text-xs font-medium whitespace-nowrap text-[#DFC486] transition-colors hover:border-[#C5A869] sm:inline-flex"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.header.iosApp}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenBooking}
              className="btn-gold-sheen inline-flex h-10 shrink-0 items-center gap-1.5 rounded-sm bg-gradient-to-r from-[#C5A869] to-[#DFC486] px-2.5 text-xs font-semibold whitespace-nowrap text-[#0A0A0A] transition-transform duration-200 hover:brightness-105 active:scale-[0.98] sm:gap-1.5 sm:px-3.5 sm:text-[13px]"
            >
              <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.header.bookNow}</span>
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? t.header.closeMenu : t.header.openMenu}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 bg-[#141416] text-[#F4F4F0] transition-colors hover:border-[#C5A869]/60 xl:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Tablet / Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-white/10 bg-[#0A0A0A]/98 px-4 py-5 backdrop-blur-lg xl:hidden">
            <nav
              aria-label="Navegação móvel"
              className="mx-auto grid max-w-3xl grid-cols-2 gap-2 sm:grid-cols-4"
            >
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-sm border border-white/10 bg-[#141416] px-3 py-3 text-sm font-medium text-[#F4F4F0] transition-colors hover:border-[#C5A869]/60 hover:text-[#DFC486]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            {!isInstalled && (isInstallable || isIOS) && (
              <div className="mx-auto mt-3 max-w-3xl">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    if (isInstallable) {
                      void install();
                    } else {
                      setShowIOSGuide(true);
                    }
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-sm border border-[#C5A869]/40 bg-[#141416] py-3 text-sm font-medium text-[#DFC486]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{t.header.installPwaMobile}</span>
                </button>
              </div>
            )}
          </div>
        )}
      </header>

      {/* iOS Safari Install Guide Modal */}
      {showIOSGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-install-title"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-sm rounded-md border border-[#C5A869]/35 bg-[#141416] p-6 text-[#F4F4F0]">
            <h3
              id="ios-install-title"
              className="font-display text-xl font-semibold text-white"
            >
              {t.header.iosGuideTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#F4F4F0]/80">
              {t.header.iosGuideStep1}
              <br />
              {t.header.iosGuideStep2}
            </p>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="mt-5 w-full rounded-sm bg-[#C5A869] py-2.5 text-sm font-semibold text-[#0A0A0A]"
            >
              {t.header.iosGuideGotIt}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

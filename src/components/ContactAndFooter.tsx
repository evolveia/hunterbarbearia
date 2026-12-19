import React, { useState } from 'react';
import {
  Clock,
  CreditCard,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  QrCode,
  Smartphone,
  Star,
} from 'lucide-react';
import {
  BARBERSHOP_INFO,
  LOCATIONS,
  SOCIAL_LINKS,
  buildWhatsAppUrl,
} from '../data/barbershopData';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';

const SocialIcon: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'x':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.326v21.348C0 23.403.597 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.597 1.323-1.326V1.326C24 .597 23.405 0 22.675 0z" />
        </svg>
      );
    case 'instagram':
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
        </svg>
      );
  }
};

export const ContactAndFooter: React.FC = () => {
  const { t } = useLanguage();
  const [activeLocationId, setActiveLocationId] = useState<string>(LOCATIONS[0].id);
  const activeLocation =
    LOCATIONS.find((loc) => loc.id === activeLocationId) ?? LOCATIONS[0];
  const generalWhatsApp = buildWhatsAppUrl(
    'Olá, Hunter - Barbearia Premium! Gostaria de falar com a recepção.'
  );

  return (
    <>
      <section
        id="contato"
        className="scroll-mt-20 border-t border-white/10 bg-[#0A0A0A] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-medium tracking-[0.18em] text-[#C5A869] uppercase">
                  {t.contact.kicker}
                </p>
                <h2
                  className="font-display mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  {t.contact.heading}
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#F4F4F0]/75">
                {t.brandDescription}
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            {/* Details Column */}
            <Reveal delayMs={60} className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-sm border border-white/10 bg-[#141416] p-6 sm:p-8">
                <div className="space-y-6">
                  {/* Google Rating */}
                  <div className="flex items-center justify-between border-b border-white/10 pb-5">
                    <div>
                      <p className="text-xs font-medium text-[#C5A869] uppercase">
                        {t.contact.reputationLabel}
                      </p>
                      <p className="mt-1 flex items-center gap-2 font-mono-tabular text-xl font-semibold text-white">
                        <span>{BARBERSHOP_INFO.rating}</span>
                        <span className="flex items-center text-[#DFC486]">
                          <Star className="h-4 w-4 fill-[#DFC486]" aria-hidden="true" />
                          <Star className="h-4 w-4 fill-[#DFC486]" aria-hidden="true" />
                          <Star className="h-4 w-4 fill-[#DFC486]" aria-hidden="true" />
                          <Star className="h-4 w-4 fill-[#DFC486]" aria-hidden="true" />
                          <Star className="h-4 w-4 fill-[#DFC486]" aria-hidden="true" />
                        </span>
                      </p>
                      <p className="mt-0.5 text-xs text-[#F4F4F0]/70">
                        {t.contact.onGoogleMaps}
                      </p>
                    </div>
                  </div>

                  {/* Locations (3 Shopping Malls) */}
                  <div className="space-y-2.5">
                    <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                      <MapPin
                        className="h-4 w-4 shrink-0 text-[#C5A869]"
                        aria-hidden="true"
                      />
                      <span>{t.contact.addressTitle}</span>
                    </h3>
                    <div className="space-y-2" role="tablist" aria-label={t.contact.addressTitle}>
                      {LOCATIONS.map((loc) => {
                        const isSelected = loc.id === activeLocation.id;
                        return (
                          <button
                            key={loc.id}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            onClick={() => setActiveLocationId(loc.id)}
                            className={`w-full rounded-sm border p-3 text-left transition-colors ${
                              isSelected
                                ? 'border-[#C5A869] bg-[#C5A869]/12'
                                : 'border-white/10 bg-[#0A0A0A]/60 hover:border-[#C5A869]/50'
                            }`}
                          >
                            <p
                              className={`text-xs font-semibold sm:text-sm ${
                                isSelected ? 'text-[#DFC486]' : 'text-white'
                              }`}
                            >
                              {loc.name}
                            </p>
                            <p className="mt-0.5 text-xs leading-relaxed text-[#F4F4F0]/75">
                              {loc.address}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-3.5">
                    <Clock
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#C5A869]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        {t.contact.hoursTitle}
                      </h3>
                      <p className="mt-1 font-mono-tabular text-xs leading-relaxed text-[#F4F4F0]/80 sm:text-sm">
                        {activeLocation.hoursWeekday}
                      </p>
                      <p className="mt-0.5 font-mono-tabular text-xs leading-relaxed text-[#F4F4F0]/80 sm:text-sm">
                        {activeLocation.hoursSunday}
                      </p>
                    </div>
                  </div>

                  {/* Payment Methods */}
                  <div className="border-t border-white/10 pt-5">
                    <h3 className="text-xs font-semibold tracking-[0.12em] text-[#C5A869] uppercase">
                      {t.contact.paymentsTitle}
                    </h3>
                    <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs text-[#F4F4F0]/85">
                      <div className="flex items-center gap-2">
                        <CreditCard
                          className="h-4 w-4 text-[#DFC486]"
                          aria-hidden="true"
                        />
                        <span>{t.contact.creditDebit}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <QrCode
                          className="h-4 w-4 text-[#DFC486]"
                          aria-hidden="true"
                        />
                        <span>{t.contact.pix}</span>
                      </div>
                      <div className="col-span-2 flex items-center gap-2">
                        <Smartphone
                          className="h-4 w-4 text-[#DFC486]"
                          aria-hidden="true"
                        />
                        <span>{t.contact.nfc}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Links */}
                <div className="mt-7 flex flex-col gap-2.5 border-t border-white/10 pt-5 sm:flex-row">
                  <a
                    href={activeLocation.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold-sheen inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#C5A869] px-4 py-3 text-xs font-semibold whitespace-nowrap text-[#0A0A0A]"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.contact.openMaps}</span>
                  </a>
                  <a
                    href={generalWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm border border-[#C5A869]/45 bg-[#0A0A0A] px-4 py-3 text-xs font-semibold whitespace-nowrap text-[#DFC486] transition-colors hover:border-[#C5A869]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.contact.whatsappOfficial}</span>
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Interactive Google Maps Embed */}
            <Reveal delayMs={120} className="lg:col-span-7">
              <div className="flex h-full min-h-[380px] flex-col overflow-hidden rounded-sm border border-white/10 bg-[#141416]">
                <iframe
                  key={activeLocation.id}
                  title={`Mapa de localização da ${BARBERSHOP_INFO.name} — ${activeLocation.name}`}
                  src={activeLocation.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[340px] w-full flex-1 border-0 grayscale-[25%] invert-[92%] contrast-[92%]"
                />
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0A0A0A] px-5 py-3 text-xs text-[#F4F4F0]/75">
                  <span>
                    <strong className="text-[#DFC486]">{activeLocation.name}</strong>{' '}
                    · {activeLocation.shortAddress}
                  </span>
                  <a
                    href={activeLocation.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#DFC486] hover:underline"
                  >
                    <span>{t.contact.viewOnGoogle}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Quiet Corporate Footer */}
      <footer className="border-t border-white/10 bg-[#0A0A0A] py-12">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="flex items-center gap-4">
            <img
              src={BARBERSHOP_INFO.logoUrl}
              alt={BARBERSHOP_INFO.name}
              referrerPolicy="no-referrer"
              className="h-12 w-auto object-contain sm:h-14"
            />
            <div>
              <p className="font-display text-base font-semibold text-white">
                {BARBERSHOP_INFO.name}
              </p>
              <p className="max-w-md text-xs text-[#F4F4F0]/65">
                {BARBERSHOP_INFO.shortAddress}
              </p>
            </div>
          </div>

          <nav
            aria-label="Links do rodapé"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#F4F4F0]/70"
          >
            <a href="#servicos" className="hover:text-[#DFC486]">
              {t.footer.services}
            </a>
            <a href="#inclusao-tea" className="hover:text-[#DFC486]">
              {t.footer.tea}
            </a>
            <a href="#diagnostico-ia" className="hover:text-[#DFC486]">
              {t.footer.diagnostics}
            </a>
            <a href="#produtos" className="hover:text-[#DFC486]">
              {t.footer.products}
            </a>
            <a href="#clube-hunter" className="hover:text-[#DFC486]">
              {t.footer.club}
            </a>
            <a
              href={generalWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#DFC486] hover:underline"
            >
              {BARBERSHOP_INFO.whatsappDisplay}
            </a>
          </nav>
        </div>

        <div className="mx-auto mt-8 flex max-w-[1440px] flex-col items-start justify-between gap-4 border-t border-white/10 px-4 pt-6 text-xs text-[#F4F4F0]/50 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {BARBERSHOP_INFO.name} — {t.footer.rights}
          </p>

          <div
            aria-label={`Redes sociais da ${BARBERSHOP_INFO.name}`}
            className="flex items-center gap-2.5"
          >
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 bg-[#141416] text-[#C5A869] transition-colors duration-200 hover:border-[#C5A869] hover:text-[#DFC486]"
              >
                <SocialIcon id={social.id} />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
};

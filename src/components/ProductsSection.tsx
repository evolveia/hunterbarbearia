import React, { useMemo, useState } from 'react';
import { Award, Check, Minus, Plus, ShoppingBag } from 'lucide-react';
import {
  AMBASSADOR_LINE,
  PRODUCTS,
  buildWhatsAppUrl,
  formatBRL,
} from '../data/barbershopData';
import type { ProductItem } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';

const ProductApothecaryGraphic: React.FC<{ product: ProductItem }> = ({
  product,
}) => {
  const isAmazon = product.accentTone === 'amazon';
  const strokeAccent = isAmazon ? '#59B890' : '#C5A869';
  const glowColor = isAmazon
    ? 'rgba(31, 78, 61, 0.45)'
    : 'rgba(197, 168, 105, 0.25)';

  return (
    <div
      className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-sm border border-white/10 bg-[#0A0A0A]"
      style={{
        backgroundImage: `radial-gradient(circle at 50% 55%, ${glowColor}, transparent 68%)`,
      }}
    >
      <svg
        viewBox="0 0 180 140"
        className="h-32 w-40"
        aria-hidden="true"
        fill="none"
      >
        {product.bottleStyle === 'jar' && (
          <g>
            <rect
              x="44"
              y="38"
              width="92"
              height="18"
              rx="3"
              fill="#C5A869"
              stroke="#DFC486"
              strokeWidth="1.2"
            />
            <rect
              x="40"
              y="56"
              width="100"
              height="58"
              rx="6"
              fill="#141416"
              stroke={strokeAccent}
              strokeWidth="1.4"
            />
            <rect
              x="54"
              y="72"
              width="72"
              height="26"
              rx="2"
              fill="#0A0A0A"
              stroke="#C5A869"
              strokeOpacity="0.6"
            />
            <text
              x="90"
              y="88"
              textAnchor="middle"
              fill="#DFC486"
              fontSize="8"
              fontFamily="Playfair Display, serif"
              letterSpacing="1.8"
            >
              HUNTER
            </text>
          </g>
        )}

        {product.bottleStyle === 'dropper' && (
          <g>
            <rect x="81" y="14" width="18" height="22" rx="9" fill="#1E1E22" />
            <rect
              x="76"
              y="34"
              width="28"
              height="12"
              rx="2"
              fill="#C5A869"
            />
            <path
              d="M68 48C68 45 73 44 90 44C107 44 112 45 112 48L116 58V114C116 118 112 122 108 122H72C68 122 64 118 64 114V58L68 48Z"
              fill="#1B130B"
              stroke={strokeAccent}
              strokeWidth="1.5"
            />
            <rect
              x="71"
              y="68"
              width="38"
              height="40"
              rx="2"
              fill="#0A0A0A"
              stroke="#C5A869"
              strokeOpacity="0.7"
            />
            <text
              x="90"
              y="91"
              textAnchor="middle"
              fill="#DFC486"
              fontSize="7"
              fontFamily="Playfair Display, serif"
              letterSpacing="1.2"
            >
              BIOATIVO
            </text>
          </g>
        )}

        {product.bottleStyle === 'pump' && (
          <g>
            <path d="M84 22H106V28H84V22Z" fill="#C5A869" />
            <rect x="86" y="28" width="8" height="12" fill="#8A703B" />
            <rect
              x="77"
              y="38"
              width="26"
              height="10"
              rx="2"
              fill="#C5A869"
            />
            <rect
              x="64"
              y="48"
              width="52"
              height="74"
              rx="6"
              fill="#141416"
              stroke={strokeAccent}
              strokeWidth="1.4"
            />
            <rect
              x="72"
              y="66"
              width="36"
              height="40"
              rx="2"
              fill="#0A0A0A"
              stroke="#C5A869"
              strokeOpacity="0.65"
            />
            <text
              x="90"
              y="89"
              textAnchor="middle"
              fill="#DFC486"
              fontSize="7.5"
              fontFamily="Playfair Display, serif"
              letterSpacing="1.2"
            >
              BALM
            </text>
          </g>
        )}

        {product.bottleStyle === 'tube' && (
          <g>
            <rect
              x="78"
              y="18"
              width="24"
              height="16"
              rx="2"
              fill="#C5A869"
            />
            <rect
              x="62"
              y="34"
              width="56"
              height="90"
              rx="8"
              fill="#141416"
              stroke={strokeAccent}
              strokeWidth="1.4"
            />
            <rect
              x="70"
              y="56"
              width="40"
              height="48"
              rx="2"
              fill="#0A0A0A"
              stroke="#C5A869"
              strokeOpacity="0.65"
            />
            <text
              x="90"
              y="82"
              textAnchor="middle"
              fill="#DFC486"
              fontSize="7"
              fontFamily="Playfair Display, serif"
              letterSpacing="1.2"
            >
              JABORANDI
            </text>
          </g>
        )}
      </svg>
      <span className="absolute right-3 bottom-2.5 font-mono-tabular text-[11px] text-[#F4F4F0]/60">
        {product.volume}
      </span>
    </div>
  );
};

export const ProductsSection: React.FC = () => {
  const { t } = useLanguage();
  const [quantities, setQuantities] = useState<Record<string, number>>({
    'pomada-matte-hunter': 1,
  });

  const updateQty = (id: string, delta: number) => {
    setQuantities((prev) => {
      const next = Math.max(0, (prev[id] ?? 0) + delta);
      return { ...prev, [id]: next };
    });
  };

  const cartSummary = useMemo(() => {
    const catalog = [
      ...PRODUCTS.map((p) => ({ id: p.id, name: p.name, price: p.price })),
      ...AMBASSADOR_LINE.map((a) => ({ id: a.id, name: a.name, price: a.price })),
    ];
    const items = catalog
      .filter((item) => (quantities[item.id] ?? 0) > 0)
      .map((item) => ({
        product: item,
        qty: quantities[item.id] ?? 0,
        subtotal: (quantities[item.id] ?? 0) * item.price,
      }));
    const totalCount = items.reduce((acc, item) => acc + item.qty, 0);
    const totalValue = items.reduce((acc, item) => acc + item.subtotal, 0);
    return { items, totalCount, totalValue };
  }, [quantities]);

  const whatsappCheckoutUrl = useMemo(() => {
    if (cartSummary.items.length === 0) {
      return buildWhatsAppUrl(
        'Olá, Hunter - Barbearia Premium! Gostaria de informações sobre os Produtos Hunter e Kits Hunter.'
      );
    }
    const itemLines = cartSummary.items.map(
      (item) =>
        `• ${item.qty}x ${item.product.name} (${formatBRL(item.subtotal)})`
    );
    return buildWhatsAppUrl(
      [
        `Olá, Hunter - Barbearia Premium! Quero comprar os seguintes Produtos Hunter:`,
        ``,
        ...itemLines,
        ``,
        `*Total do pedido:* ${formatBRL(cartSummary.totalValue)}`,
        `Aguardo confirmação para retirada na loja ou envio.`,
      ].join('\n')
    );
  }, [cartSummary]);

  return (
    <section
      id="produtos"
      className="scroll-mt-20 border-t border-white/10 bg-[#0A0A0A] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.18em] text-[#C5A869] uppercase">
                {t.products.kicker}
              </p>
              <h2
                className="font-display mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                {t.products.heading}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#F4F4F0]/75">
              {t.products.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((product, idx) => {
            const qty = quantities[product.id] ?? 0;
            return (
              <Reveal key={product.id} delayMs={idx * 70}>
                <article className="luxury-card flex h-full flex-col justify-between rounded-sm border border-white/10 bg-[#141416] p-5">
                  <div>
                    <ProductApothecaryGraphic product={product} />

                    <p className="mt-4 text-xs text-[#C5A869]">
                      {product.category}
                    </p>
                    <h3 className="font-display mt-1 text-xl font-semibold text-white">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 text-xs font-medium text-[#8DE0B9]">
                      {product.bioactive}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[#F4F4F0]/75">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="font-mono-tabular text-lg font-semibold text-[#DFC486]">
                      {formatBRL(product.price)}
                    </span>

                    <div className="flex items-center gap-2 rounded-sm border border-white/15 bg-[#0A0A0A] px-1.5 py-1">
                      <button
                        type="button"
                        aria-label={`Remover uma unidade de ${product.name}`}
                        onClick={() => updateQty(product.id, -1)}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-sm text-[#F4F4F0]/80 transition-colors hover:bg-[#1E1E22] hover:text-white"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-5 text-center font-mono-tabular text-xs font-semibold text-white">
                        {qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Adicionar uma unidade de ${product.name}`}
                        onClick={() => updateQty(product.id, 1)}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-sm text-[#DFC486] transition-colors hover:bg-[#1E1E22]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Kits e Produtos Hunter */}
        <Reveal delayMs={90}>
          <div className="mt-14 border-t border-white/10 pt-12">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.18em] text-[#DFC486] uppercase">
                  <Award className="h-3.5 w-3.5 text-[#C5A869]" aria-hidden="true" />
                  <span>{t.products.exclusiveKicker}</span>
                </p>
                <h3
                  className="font-display mt-2 text-2xl font-semibold text-white sm:text-3xl"
                  style={{ textWrap: 'balance' }}
                >
                  {t.products.exclusiveHeading}
                </h3>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-[#F4F4F0]/70 sm:text-sm">
                {t.products.exclusiveSubtitle}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {AMBASSADOR_LINE.map((item, idx) => {
                const qty = quantities[item.id] ?? 0;
                return (
                  <Reveal key={item.id} delayMs={idx * 70}>
                    <article className="luxury-card flex h-full flex-col justify-between overflow-hidden rounded-sm border border-[#C5A869]/35 bg-[#141416]">
                      <div>
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0A0A0A]">
                          <img
                            src={item.image}
                            alt={item.name}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                          />
                          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#141416] via-[#141416]/45 to-transparent" />
                          <span className="absolute bottom-3 left-4 font-mono-tabular text-[11px] font-medium text-[#DFC486]">
                            {item.badge}
                          </span>
                        </div>

                        <div className="p-6">
                          <p className="text-xs font-medium text-[#C5A869]">
                            {item.category}
                          </p>
                          <h4 className="font-display mt-1 text-2xl font-semibold text-white">
                            {item.name}
                          </h4>
                          <p className="mt-1.5 text-xs font-medium text-[#8DE0B9]">
                            {item.bioactive}
                          </p>
                          <p className="mt-3 text-xs leading-relaxed text-[#F4F4F0]/75">
                            {item.description}
                          </p>

                          <div className="mt-4 border-t border-white/10 pt-3">
                            <p className="text-[11px] font-semibold tracking-wider text-[#F4F4F0]/80 uppercase">
                              {t.products.includedLabel}
                            </p>
                            <ul className="mt-2 space-y-1.5">
                              {item.includedProducts.map((prod) => (
                                <li
                                  key={prod}
                                  className="flex items-start gap-2 text-xs text-[#F4F4F0]/80"
                                >
                                  <Check
                                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C5A869]"
                                    aria-hidden="true"
                                  />
                                  <span>{prod}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-white/10 px-6 py-4">
                        <span className="font-mono-tabular text-xl font-semibold text-[#DFC486]">
                          {formatBRL(item.price)}
                        </span>

                        <div className="flex items-center gap-2 rounded-sm border border-white/15 bg-[#0A0A0A] px-1.5 py-1">
                          <button
                            type="button"
                            aria-label={`Remover uma unidade de ${item.name}`}
                            onClick={() => updateQty(item.id, -1)}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-sm text-[#F4F4F0]/80 transition-colors hover:bg-[#1E1E22] hover:text-white"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-5 text-center font-mono-tabular text-xs font-semibold text-white">
                            {qty}
                          </span>
                          <button
                            type="button"
                            aria-label={`Adicionar uma unidade de ${item.name}`}
                            onClick={() => updateQty(item.id, 1)}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-sm text-[#DFC486] transition-colors hover:bg-[#1E1E22]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Cart Summary Bar */}
        <Reveal delayMs={100}>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-sm border border-[#C5A869]/40 bg-[#141416] p-5 sm:flex-row sm:items-center sm:px-7">
            <div>
              <p className="text-xs font-medium text-[#C5A869] uppercase">
                {t.products.orderSummary}
              </p>
              {cartSummary.totalCount > 0 ? (
                <p className="mt-1 text-sm text-white">
                  <span className="font-mono-tabular font-semibold">
                    {cartSummary.totalCount}
                  </span>{' '}
                  {cartSummary.totalCount === 1
                    ? t.products.itemSingular
                    : t.products.itemPlural}{' '}
                  · {t.products.totalLabel}:{' '}
                  <span className="font-mono-tabular font-semibold text-[#DFC486]">
                    {formatBRL(cartSummary.totalValue)}
                  </span>
                </p>
              ) : (
                <p className="mt-1 text-sm text-[#F4F4F0]/70">
                  {t.products.emptyCart}
                </p>
              )}
            </div>

            <a
              href={whatsappCheckoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-sheen inline-flex items-center gap-2 rounded-sm bg-gradient-to-r from-[#C5A869] to-[#DFC486] px-6 py-3 text-sm font-semibold whitespace-nowrap text-[#0A0A0A]"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>{t.products.buyWhatsapp}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

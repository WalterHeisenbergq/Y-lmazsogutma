import React from 'react';
import { Reveal } from './Reveal';

interface BrandAsset {
  name: string;
  src: string;
  sizeClass: string;
  extraClass?: string;
}

const WHITE_GOODS_BRANDS: BrandAsset[] = [
  { name: 'Arçelik', src: '/brands/arcelik.svg', sizeClass: 'h-6 w-26' },
  { name: 'Beko', src: '/brands/beko.svg', sizeClass: 'h-8 w-20' },
  { name: 'Bosch', src: '/brands/bosch.svg', sizeClass: 'h-6 w-26' },
  { name: 'Siemens', src: '/brands/siemens.svg', sizeClass: 'h-4.5 w-28' },
  { name: 'Vestel', src: '/brands/vestel.svg', sizeClass: 'h-5 w-26' },
  { name: 'Profilo', src: '/brands/profilo.svg', sizeClass: 'h-7 w-24' },
  { name: 'Samsung', src: '/brands/samsung.svg', sizeClass: 'h-4.5 w-28' },
  { name: 'LG', src: '/brands/lg.svg', sizeClass: 'h-9 w-9' },
  { name: 'Altus', src: '/brands/altus.png', sizeClass: 'h-16 w-28', extraClass: 'mix-blend-multiply' },
  { name: 'Regal', src: '/brands/regal.svg', sizeClass: 'h-5.5 w-26' },
  { name: 'Electrolux', src: '/brands/electrolux.svg', sizeClass: 'h-6 w-28' },
  { name: 'Indesit', src: '/brands/indesit.svg', sizeClass: 'h-6.5 w-24' },
  { name: 'Grundig', src: '/brands/grundig.svg', sizeClass: 'h-3.5 w-28' },
  { name: 'Hotpoint', src: '/brands/hotpoint.svg', sizeClass: 'h-16 w-26' },
];

const SMALL_APPLIANCE_BRANDS: BrandAsset[] = [
  { name: 'Philips', src: '/brands/philips.svg', sizeClass: 'h-5.5 w-28' },
  { name: 'Dyson', src: '/brands/dyson.svg', sizeClass: 'h-7 w-24' },
  { name: 'Roborock', src: '/brands/roborock.svg', sizeClass: 'h-5 w-28' },
  { name: 'Tefal', src: '/brands/tefal.svg', sizeClass: 'h-6 w-24' },
  { name: 'Rowenta', src: '/brands/rowenta.svg', sizeClass: 'h-6 w-26' },
  { name: 'Fakir', src: '/brands/fakir.svg', sizeClass: 'h-8 w-24' },
  { name: 'Braun', src: '/brands/braun.svg', sizeClass: 'h-7 w-20' },
  { name: 'Miele', src: '/brands/miele.svg', sizeClass: 'h-6 w-24' },
  { name: 'Xiaomi', src: '/brands/xiaomi.svg', sizeClass: 'h-9 w-9' },
  { name: 'De’Longhi', src: '/brands/delonghi.svg', sizeClass: 'h-16 w-28' },
  { name: 'Kärcher', src: '/brands/karcher.svg', sizeClass: 'h-6 w-26' },
];

export const BrandsMarquee: React.FC = () => {
  return (
    <section id="markalar" className="border-b border-[#E2E8F0] bg-white pb-10 pt-5 sm:pb-20 sm:pt-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-5 flex flex-col items-center justify-between gap-1.5 text-center sm:mb-7 sm:flex-row sm:gap-2 sm:text-left">
            <div>
              <span className="glass-pill inline-block rounded-full px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#0052CC] sm:px-3.5 sm:text-[11px]">
                25+ Güncel Marka Uzmanlığı
              </span>
              <h2 className="mt-2 font-display text-lg font-extrabold leading-snug text-[#0A0A0A] sm:text-2xl">
                Beyaz Eşya, Soğutma ve Küçük Ev Aletlerinde Tüm Lider Markalar
              </h2>
            </div>
            <p className="hidden text-xs font-medium text-[#64748B] sm:block">
              Atakum merkezli tüm Samsun genelinde orijinal parça desteği
            </p>
          </div>
        </Reveal>
      </div>

      {/* Dual Counter-Scrolling Full-Color Glass Capsule Marquees */}
      <div className="space-y-2.5 sm:space-y-3.5">
        {/* Row 1: White Goods & Cooling (Scrolling Left) */}
        <div className="marquee-wrapper relative overflow-hidden py-1 sm:py-1.5">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent sm:w-28"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white to-transparent sm:w-28"
            aria-hidden="true"
          />

          <div className="animate-marquee items-center">
            {[0, 1].map((track) => (
              <div
                key={`wg-${track}`}
                className="flex shrink-0 items-center gap-2.5 pr-2.5 sm:gap-3.5 sm:pr-3.5"
                aria-hidden={track === 1}
              >
                {WHITE_GOODS_BRANDS.map((brand) => (
                  <div
                    key={`wg-${track}-${brand.name}`}
                    title={`${brand.name} Özel Teknik Servis`}
                    className="glass-pill group flex h-12 w-32 shrink-0 items-center justify-center rounded-full px-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-[#0052CC]/35 hover:bg-white hover:shadow-[0_14px_30px_-12px_rgba(0,82,204,0.22)] sm:h-15 sm:w-44 sm:px-5"
                  >
                    <img
                      src={brand.src}
                      alt={`${brand.name} logosu`}
                      loading="eager"
                      className={`${brand.sizeClass} ${brand.extraClass ?? ''} max-h-7 sm:max-h-none object-contain transition-transform duration-300 group-hover:scale-108`}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Small Home Appliances (Scrolling Right - Opposite Direction!) */}
        <div className="marquee-wrapper relative overflow-hidden py-1 sm:py-1.5">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent sm:w-28"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white to-transparent sm:w-28"
            aria-hidden="true"
          />

          <div className="animate-marquee-reverse items-center">
            {[0, 1].map((track) => (
              <div
                key={`sa-${track}`}
                className="flex shrink-0 items-center gap-2.5 pr-2.5 sm:gap-3.5 sm:pr-3.5"
                aria-hidden={track === 1}
              >
                {SMALL_APPLIANCE_BRANDS.map((brand) => (
                  <div
                    key={`sa-${track}-${brand.name}`}
                    title={`${brand.name} Küçük Ev Aletleri Servisi`}
                    className="glass-pill group flex h-12 w-32 shrink-0 items-center justify-center rounded-full px-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-[#0052CC]/35 hover:bg-white hover:shadow-[0_14px_30px_-12px_rgba(0,82,204,0.22)] sm:h-15 sm:w-44 sm:px-5"
                  >
                    <img
                      src={brand.src}
                      alt={`${brand.name} logosu`}
                      loading="eager"
                      className={`${brand.sizeClass} ${brand.extraClass ?? ''} max-h-7 sm:max-h-none object-contain transition-transform duration-300 group-hover:scale-108`}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

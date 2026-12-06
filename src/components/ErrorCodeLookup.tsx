import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  BatteryWarning,
  CheckCircle2,
  ChevronDown,
  Clock,
  DoorOpen,
  Droplets,
  Fan,
  Filter,
  Flame,
  Info,
  Lock,
  Plug,
  Search,
  ShieldAlert,
  Snowflake,
  Sparkles,
  Waves,
  Wrench,
  X,
} from 'lucide-react';
import {
  ERROR_CODES,
  FAULT_SIGNS,
  type ErrorBrandGroup,
  type ErrorDeviceCategory,
  type FaultSignSymbolKey,
} from '../data/errorCodesData';
import type { FormPrefill } from './QuickDiagnosis';
import { Reveal } from './Reveal';

interface ErrorCodeLookupProps {
  onPrefillForm: (data: FormPrefill) => void;
}

const CATEGORY_TABS: Array<'Tümü' | ErrorDeviceCategory> = [
  'Tümü',
  'Buzdolabı',
  'Çamaşır Makinesi',
  'Bulaşık Makinesi',
  'Klima',
  'Kurutma & Fırın',
  'Küçük Ev Aletleri',
];

const BRAND_GROUPS: Array<'Tüm Markalar' | ErrorBrandGroup> = [
  'Tüm Markalar',
  'Arçelik / Beko / Altus / Grundig',
  'Bosch / Siemens / Profilo',
  'Vestel / Regal / Seg',
  'Samsung',
  'LG',
  'Electrolux / AEG / Zanussi',
  'Indesit / Hotpoint / Whirlpool',
  'Miele',
  'Hoover / Candy / Franke / Teka',
  'Daikin / Mitsubishi / Toshiba',
  'Baymak / Airfel / Gree / Midea / ECA',
  'Dyson / Roborock / Xiaomi / Philips / DeLonghi / Tefal',
];

const PAGE_STEP = 12;

const SYMBOL_ICON_MAP: Record<FaultSignSymbolKey, React.FC<{ className?: string }>> = {
  exclamation: AlertTriangle,
  faucet: Droplets,
  lock: Lock,
  wrench: Wrench,
  tank: Waves,
  filter: Filter,
  snowflake: Snowflake,
  calc: Sparkles,
  foam: Waves,
  clock: Clock,
  door: DoorOpen,
  battery: BatteryWarning,
  fan: Fan,
  flame: Flame,
  salt: Sparkles,
  plug: Plug,
};

const TONE_CLASS_MAP = {
  red: 'border-rose-200 bg-rose-50 text-rose-600',
  amber: 'border-amber-200 bg-amber-50 text-amber-600',
  blue: 'border-[#0052CC]/25 bg-[#EFF6FF] text-[#0052CC]',
  slate: 'border-[#CBD5E1] bg-white text-[#334155]',
} as const;

const getSeverityBadge = (severity: 'Evde Kontrol' | 'Servis Gerekli' | 'Bilgi (Arıza Değil)') => {
  if (severity === 'Evde Kontrol') {
    return {
      cls: 'bg-emerald-50 text-emerald-700',
      Icon: CheckCircle2,
    };
  }
  if (severity === 'Bilgi (Arıza Değil)') {
    return {
      cls: 'bg-sky-50 text-sky-700',
      Icon: Info,
    };
  }
  return {
    cls: 'bg-[#EFF6FF] text-[#0052CC]',
    Icon: ShieldAlert,
  };
};

export const ErrorCodeLookup: React.FC<ErrorCodeLookupProps> = ({ onPrefillForm }) => {
  const [activeTab, setActiveTab] = useState<'codes' | 'signs'>('codes');
  const [query, setQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<'Tümü' | ErrorDeviceCategory>('Tümü');
  const [selectedBrand, setSelectedBrand] = useState<'Tüm Markalar' | ErrorBrandGroup>(
    'Tüm Markalar',
  );
  const [visibleLimit, setVisibleLimit] = useState<number>(8);

  const brandCounts = useMemo(() => {
    const map = new Map<string, number>();
    map.set('Tüm Markalar', ERROR_CODES.length);
    for (const item of ERROR_CODES) {
      map.set(item.brandGroup, (map.get(item.brandGroup) ?? 0) + 1);
    }
    return map;
  }, []);

  const filteredCodes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ERROR_CODES.filter((item) => {
      const matchCat = selectedCategory === 'Tümü' || item.category === selectedCategory;
      const matchBrand = selectedBrand === 'Tüm Markalar' || item.brandGroup === selectedBrand;
      if (!matchCat || !matchBrand) return false;
      if (!q) return true;
      return (
        item.code.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.brandGroup.toLowerCase().includes(q) ||
        item.device.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.firstCheck.toLowerCase().includes(q)
      );
    });
  }, [query, selectedCategory, selectedBrand]);

  const filteredSigns = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAULT_SIGNS.filter((item) => {
      const matchCat = selectedCategory === 'Tümü' || item.category === selectedCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.aliases.toLowerCase().includes(q) ||
        item.devices.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.firstCheck.toLowerCase().includes(q)
      );
    });
  }, [query, selectedCategory]);

  const displayedCodes =
    query.trim().length > 0 ? filteredCodes : filteredCodes.slice(0, visibleLimit);

  const hasMoreCodes = query.trim().length === 0 && filteredCodes.length > visibleLimit;

  const handleResetFilters = () => {
    setQuery('');
    setSelectedCategory('Tümü');
    setSelectedBrand('Tüm Markalar');
    setVisibleLimit(8);
  };

  return (
    <section id="hata-kodlari" className="border-b border-[#E2E8F0] bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto mb-8 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#0052CC]">
              30+ Marka • {ERROR_CODES.length} Hata Kodu &amp; {FAULT_SIGNS.length} Arıza İşareti
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0A0A0A]">
              Tüm Markalar Hata Kodu &amp; Arıza İşareti Rehberi
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
              Arçelik, Beko, Bosch, Siemens, Samsung, LG, Vestel, Miele, Daikin, Mitsubishi, Dyson,
              Roborock, Philips, DeLonghi ve daha fazlası: ekrandaki kodu veya yanıp sönen sembolü
              arayın, çözümünü anında görün.
            </p>
          </div>
        </Reveal>

        {/* Primary Mode Switcher: Hata Kodları vs Arıza İşaretleri */}
        <div className="mb-6 flex justify-center">
          <div className="inline-flex rounded-full border border-[#E2E8F0] bg-[#F8FAFC] p-1">
            <button
              type="button"
              onClick={() => setActiveTab('codes')}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold transition-all sm:text-sm ${
                activeTab === 'codes'
                  ? 'bg-[#0052CC] text-white shadow-sm'
                  : 'text-[#475569] hover:text-[#0A0A0A]'
              }`}
            >
              <span>Hata Kodları</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] ${
                  activeTab === 'codes'
                    ? 'bg-white/20 text-white'
                    : 'bg-white text-[#64748B] ring-1 ring-[#E2E8F0]'
                }`}
              >
                {filteredCodes.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('signs')}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold transition-all sm:text-sm ${
                activeTab === 'signs'
                  ? 'bg-[#0052CC] text-white shadow-sm'
                  : 'text-[#475569] hover:text-[#0A0A0A]'
              }`}
            >
              <AlertTriangle className="h-3.5 w-3.5" />
              <span>Arıza İşaretleri &amp; Semboller</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] ${
                  activeTab === 'signs'
                    ? 'bg-white/20 text-white'
                    : 'bg-white text-[#64748B] ring-1 ring-[#E2E8F0]'
                }`}
              >
                {filteredSigns.length}
              </span>
            </button>
          </div>
        </div>

        {/* Clean Search + Brand Select Bar */}
        <div className="mx-auto mb-5 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-12">
          <div
            className={`relative flex items-center rounded-full border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-1.5 focus-within:border-[#0052CC] focus-within:bg-white ${
              activeTab === 'codes' ? 'sm:col-span-7' : 'sm:col-span-12'
            }`}
          >
            <Search className="h-4.5 w-4.5 shrink-0 text-[#0052CC]" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleLimit(8);
              }}
              placeholder={
                activeTab === 'codes'
                  ? 'Kod, marka veya arıza arayın (Örn: E15, CH05, 4C, U0, Daikin, Dyson...)'
                  : 'Sembol veya uyarı arayın (Örn: musluk, ünlem, anahtar, kireç, tank...)'
              }
              aria-label="Hata kodu veya arıza işareti ara"
              className="h-9 w-full bg-transparent px-3 text-sm text-[#0A0A0A] placeholder:text-[#64748B] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Temizle"
                className="p-1 text-[#64748B] hover:text-[#0A0A0A]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {activeTab === 'codes' && (
            <div className="relative sm:col-span-5">
              <select
                aria-label="Markaya göre filtrele"
                value={selectedBrand}
                onChange={(e) => {
                  setSelectedBrand(e.target.value as 'Tüm Markalar' | ErrorBrandGroup);
                  setVisibleLimit(8);
                }}
                className="h-12 w-full appearance-none rounded-full border border-[#CBD5E1] bg-[#F8FAFC] pl-4 pr-10 text-xs font-bold leading-none text-[#0A0A0A] focus:border-[#0052CC] focus:bg-white focus:outline-none"
                style={{ WebkitAppearance: 'none', MozAppearance: 'none' }}
              >
                {BRAND_GROUPS.map((bg) => (
                  <option key={bg} value={bg}>
                    {bg} ({brandCounts.get(bg) ?? 0})
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            </div>
          )}
        </div>

        {/* Device Category Pills (Swipeable Rail on Mobile, Centered Wrap on Desktop) */}
        <div className="no-scrollbar -mx-4 mb-6 flex gap-1.5 overflow-x-auto px-4 pb-1 sm:mb-7 md:mx-0 md:flex-wrap md:items-center md:justify-center md:overflow-visible md:px-0 md:pb-0">
          {CATEGORY_TABS.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setVisibleLimit(8);
                }}
                className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#0052CC] text-white'
                    : 'bg-[#F8FAFC] text-[#475569] hover:bg-[#EFF6FF] hover:text-[#0052CC]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Results Count Info */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
          <span>
            {activeTab === 'codes' ? (
              <>
                Toplam <strong className="text-[#0A0A0A]">{filteredCodes.length}</strong> hata kodu
                eşleşti
                {query.trim() && filteredSigns.length > 0 && (
                  <>
                    {' '}
                    •{' '}
                    <button
                      type="button"
                      onClick={() => setActiveTab('signs')}
                      className="font-bold text-[#0052CC] hover:underline"
                    >
                      {filteredSigns.length} arıza işareti de bulundu →
                    </button>
                  </>
                )}
              </>
            ) : (
              <>
                Toplam <strong className="text-[#0A0A0A]">{filteredSigns.length}</strong> panel
                sembolü ve arıza işareti listeleniyor
              </>
            )}
          </span>
          {(query || selectedCategory !== 'Tümü' || selectedBrand !== 'Tüm Markalar') && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="font-semibold text-[#0052CC] hover:underline"
            >
              Filtreleri Temizle
            </button>
          )}
        </div>

        {/* TAB 1: ERROR CODES */}
        {activeTab === 'codes' ? (
          displayedCodes.length === 0 ? (
            <div className="mx-auto max-w-lg rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-7 text-center">
              <p className="font-display text-sm font-bold text-[#0A0A0A]">
                Aradığınız kriterde hata kodu bulunamadı.
              </p>
              {filteredSigns.length > 0 ? (
                <div className="mt-3">
                  <p className="text-xs text-[#475569]">
                    Aramanızla eşleşen{' '}
                    <strong className="text-[#0A0A0A]">{filteredSigns.length} arıza işareti</strong>{' '}
                    var!
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('signs')}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#0052CC] px-5 py-2 text-xs font-bold text-white"
                  >
                    <span>Arıza İşaretlerini Göster</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <>
                  <p className="mt-1.5 text-xs text-[#475569]">
                    Cihazınızın ekranındaki kodu doğrudan servis formuna yazın, Samsun ekibimiz
                    size ücretsiz ön bilgi versin.
                  </p>
                  <a
                    href="#servis-talebi"
                    onClick={(e) => {
                      e.preventDefault();
                      onPrefillForm({
                        issue: query
                          ? `Ekranda görünen hata kodu: ${query}`
                          : 'Hata kodu hakkında bilgi istiyorum.',
                      });
                    }}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#0052CC] px-5 py-2 text-xs font-bold text-white"
                  >
                    <span>Ustaya Sor</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </>
              )}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {displayedCodes.map((entry) => {
                  const badge = getSeverityBadge(entry.severity);
                  const BadgeIcon = badge.Icon;
                  return (
                    <article
                      key={`${entry.brandGroup}-${entry.brand}-${entry.code}-${entry.category}`}
                      className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 transition-colors hover:border-[#CBD5E1] hover:bg-white"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-lg bg-[#0052CC] px-2.5 py-1 font-display text-xs font-extrabold text-white">
                              {entry.code}
                            </span>
                            <span className="text-xs font-bold text-[#0A0A0A]">{entry.brand}</span>
                          </div>

                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badge.cls}`}
                          >
                            <BadgeIcon className="h-3 w-3" />
                            {entry.severity}
                          </span>
                        </div>

                        <p className="mt-3 text-sm font-semibold leading-relaxed text-[#0A0A0A]">
                          {entry.meaning}
                        </p>

                        <p className="mt-2 rounded-xl border border-[#E2E8F0]/80 bg-white px-3.5 py-2.5 text-xs leading-relaxed text-[#475569]">
                          <strong className="text-[#0A0A0A]">İlk Kontrol: </strong>
                          {entry.firstCheck}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-[#E2E8F0]/70 pt-3">
                        <span className="text-[11px] font-medium text-[#64748B]">
                          {entry.device}
                        </span>
                        <a
                          href="#servis-talebi"
                          onClick={(e) => {
                            e.preventDefault();
                            onPrefillForm({
                              deviceType: entry.deviceOption,
                              brand: entry.brand.split(' / ')[0],
                              issue: `${entry.code} hata kodu uyarısı (${entry.meaning})`,
                            });
                          }}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#0052CC] hover:text-[#003D99]"
                        >
                          <span>Bu Kod İçin Servis Çağır</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Clean Progressive Pagination */}
              {query.trim().length === 0 && filteredCodes.length > 8 && (
                <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
                  {hasMoreCodes && (
                    <>
                      <button
                        type="button"
                        onClick={() => setVisibleLimit((prev) => prev + PAGE_STEP)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#0052CC] px-6 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#003D99]"
                      >
                        <span>
                          Daha Fazla Kod Göster (+
                          {Math.min(PAGE_STEP, filteredCodes.length - visibleLimit)})
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setVisibleLimit(filteredCodes.length)}
                        className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 py-2.5 text-xs font-bold text-[#0A0A0A] transition-colors hover:border-[#0052CC] hover:text-[#0052CC]"
                      >
                        <span>Tümünü Göster ({filteredCodes.length})</span>
                      </button>
                    </>
                  )}
                  {visibleLimit > 8 && (
                    <button
                      type="button"
                      onClick={() => setVisibleLimit(8)}
                      className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 py-2.5 text-xs font-bold text-[#475569] transition-colors hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
                    >
                      <span>Listeyi Daralt</span>
                    </button>
                  )}
                </div>
              )}
            </>
          )
        ) : /* TAB 2: PANEL FAULT SIGNS & SYMBOLS */
        filteredSigns.length === 0 ? (
          <div className="mx-auto max-w-lg rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-7 text-center">
            <p className="font-display text-sm font-bold text-[#0A0A0A]">
              Aradığınız kriterde arıza işareti bulunamadı.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-3 rounded-full bg-[#EFF6FF] px-4 py-2 text-xs font-bold text-[#0052CC]"
            >
              Tüm İşaretleri Göster
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredSigns.map((sign) => {
              const SymbolIcon = SYMBOL_ICON_MAP[sign.symbolKey];
              const badge = getSeverityBadge(sign.severity);
              const BadgeIcon = badge.Icon;
              return (
                <article
                  key={sign.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 transition-colors hover:border-[#CBD5E1] hover:bg-white"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${TONE_CLASS_MAP[sign.badgeTone]}`}
                        >
                          <SymbolIcon className="h-5 w-5" />
                        </span>
                        <div>
                          <h3 className="font-display text-sm font-extrabold text-[#0A0A0A] sm:text-base">
                            {sign.title}
                          </h3>
                          <p className="text-[11px] font-semibold text-[#64748B]">{sign.aliases}</p>
                        </div>
                      </div>

                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badge.cls}`}
                      >
                        <BadgeIcon className="h-3 w-3" />
                        {sign.severity}
                      </span>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-[#1E293B] sm:text-sm">
                      {sign.meaning}
                    </p>

                    <p className="mt-2.5 rounded-xl border border-[#E2E8F0]/80 bg-white px-3.5 py-2.5 text-xs leading-relaxed text-[#475569]">
                      <strong className="text-[#0A0A0A]">Ne Yapmalısınız? </strong>
                      {sign.firstCheck}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#E2E8F0]/70 pt-3">
                    <span className="text-[11px] font-medium text-[#64748B]">{sign.devices}</span>
                    {sign.severity !== 'Bilgi (Arıza Değil)' && (
                      <a
                        href="#servis-talebi"
                        onClick={(e) => {
                          e.preventDefault();
                          onPrefillForm({
                            deviceType: sign.deviceOption,
                            issue: `Ekranda ${sign.title} uyarısı yanıyor.`,
                          });
                        }}
                        className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#0052CC] hover:text-[#003D99]"
                      >
                        <span>Servis Çağır</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Calculator, Sun, Building2, Users, Maximize2, Store } from 'lucide-react';
import { AirConditionerIcon } from './ApplianceIcons';
import type { FormPrefill } from './QuickDiagnosis';

interface BtuCalculatorProps {
  onRequestService: (prefill: FormPrefill) => void;
}

type SunLevel = 'shade' | 'normal' | 'sunny';
type FloorType = 'middle' | 'roof';
type CeilingType = 'standard' | 'high';
type SpaceType = 'home' | 'office' | 'cafe';
type PeopleCount = '1-2' | '3-5' | '6-10' | '10+';

const AREA_PRESETS = [15, 25, 40, 65, 100, 140];

export const BtuCalculator: React.FC<BtuCalculatorProps> = ({ onRequestService }) => {
  const [area, setArea] = useState<number>(28);
  const [sun, setSun] = useState<SunLevel>('normal');
  const [floor, setFloor] = useState<FloorType>('middle');
  const [ceiling, setCeiling] = useState<CeilingType>('standard');
  const [spaceType, setSpaceType] = useState<SpaceType>('home');
  const [people, setPeople] = useState<PeopleCount>('1-2');

  const result = useMemo(() => {
    const safeArea = Math.max(8, Math.min(250, area || 10));

    // Samsun Karadeniz climate base factor (~430 BTU / m²)
    let rawBtu = safeArea * 430;

    if (sun === 'shade') rawBtu *= 0.92;
    if (sun === 'sunny') rawBtu *= 1.16;

    if (floor === 'roof') rawBtu *= 1.14;
    if (ceiling === 'high') rawBtu *= 1.15;

    if (spaceType === 'office') rawBtu *= 1.12;
    if (spaceType === 'cafe') rawBtu *= 1.28;

    if (people === '3-5') rawBtu += 1400;
    if (people === '6-10') rawBtu += 3600;
    if (people === '10+') rawBtu += 6800;

    let recommendedBtu = '9.000 BTU';
    let unitType = 'Duvar Tipi Split İnverter';
    let note = 'Küçük ve orta odalar için sessiz, yüksek verimli ideal kapasite.';

    if (rawBtu <= 9500) {
      recommendedBtu = '9.000 BTU';
      unitType = 'Duvar Tipi Split İnverter';
      note = 'Yatak odası ve küçük çalışma odaları için sessiz, ekonomik kapasite.';
    } else if (rawBtu <= 13000) {
      recommendedBtu = '12.000 BTU';
      unitType = 'Duvar Tipi Split İnverter';
      note = 'Standart salon ve geniş odalarda en dengeli soğutma ve düşük tüketim sağlar.';
    } else if (rawBtu <= 16000) {
      recommendedBtu = '15.000 BTU';
      unitType = 'Duvar Tipi Split İnverter';
      note = 'Orta-geniş salon ve güneş alan odalar için ekstra konforlu ara kapasite.';
    } else if (rawBtu <= 19500) {
      recommendedBtu = '18.000 BTU';
      unitType = 'Duvar Tipi Split İnverter';
      note = 'Geniş salonlar, güneş alan veya çatı katı odalar için ideal güçlü kapasite.';
    } else if (rawBtu <= 25500) {
      recommendedBtu = '24.000 BTU';
      unitType = 'Duvar Tipi / Kompakt Salon Tipi';
      note = 'Çok geniş salonlar, açık mutfaklı alanlar ve orta boy iş yerleri için uygundur.';
    } else if (rawBtu <= 32500) {
      recommendedBtu = '30.000 BTU';
      unitType = 'Salon Tipi / Kaset Tipi İnverter';
      note = 'Büyük ofisler, geniş mağazalar ve dubleks yaşam alanları için önerilir.';
    } else if (rawBtu <= 40000) {
      recommendedBtu = '36.000 BTU';
      unitType = 'Salon Tipi / Kaset Tipi';
      note = 'Yoğun kullanım alanları, geniş mağaza ve restoran bölümleri için güçlü çözüm.';
    } else if (rawBtu <= 52000) {
      recommendedBtu = '48.000 BTU';
      unitType = 'Ticari Salon / Kaset / Kanallı';
      note = 'Kafe, restoran, showroom ve yüksek tavanlı ticari mekanlar için profesyonel sınıf.';
    } else if (rawBtu <= 64000) {
      recommendedBtu = '60.000 BTU';
      unitType = 'Ticari Salon / Multi-Split / VRF';
      note = 'Büyük ticari alanlarda tek büyük ünite veya 2×30.000 BTU dengeli dağılım önerilir.';
    } else {
      const unitsCount = Math.ceil(rawBtu / 48000);
      recommendedBtu = `${unitsCount} × 48.000 BTU`;
      unitType = 'Çoklu Ünite / VRF Sistemi';
      note =
        'Bu büyüklükteki alanlarda tek noktadan üfleme yerine çoklu ünite veya VRF sistemle homojen iklimlendirme önerilir.';
    }

    const roundedBtu = Math.round(rawBtu / 100) * 100;
    const coolingKw = (roundedBtu * 0.00029307).toFixed(1);

    return {
      rawBtu: roundedBtu,
      coolingKw,
      recommendedBtu,
      unitType,
      note,
    };
  }, [area, sun, floor, ceiling, spaceType, people]);

  return (
    <section id="btu-hesaplayici" className="border-b border-[#E2E8F0] bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#0052CC]">
            <Calculator className="h-3.5 w-3.5" />
            Gelişmiş Kapasite Aracı
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#0A0A0A] sm:text-3xl">
            Ev & İş Yeri Klima BTU Hesaplayıcı (10 – 150 m²)
          </h2>
          <p className="mt-2 text-sm text-[#475569]">
            Samsun iklim şartlarına göre odanız veya işletmeniz için 9.000 BTU’dan çoklu VRF
            sistemlere kadar en doğru kapasiteyi hesaplayın.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-8 lg:grid-cols-12 lg:items-center">
          {/* Left Controls */}
          <div className="space-y-5 lg:col-span-7">
            {/* Area Slider + Direct Input + Presets */}
            <div>
              <div className="mb-2 flex items-center justify-between gap-2">
                <label htmlFor="btu-area" className="text-xs font-bold text-[#0A0A0A]">
                  Mekan Alanı (m²)
                </label>
                <div className="flex items-center gap-1.5">
                  <input
                    type="number"
                    min={8}
                    max={250}
                    value={area}
                    onChange={(e) => setArea(Math.max(8, Math.min(250, Number(e.target.value) || 8)))}
                    aria-label="Metrekare değeri"
                    className="h-8 w-18 rounded-lg border border-[#CBD5E1] bg-white px-2 text-center font-display text-xs font-extrabold text-[#0052CC] focus:border-[#0052CC] focus:outline-none"
                  />
                  <span className="text-xs font-bold text-[#475569]">m²</span>
                </div>
              </div>
              <input
                id="btu-area"
                type="range"
                min={10}
                max={150}
                step={1}
                value={Math.min(150, area)}
                onChange={(e) => setArea(Number(e.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[#CBD5E1] accent-[#0052CC]"
              />
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {AREA_PRESETS.map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setArea(val)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                      area === val
                        ? 'bg-[#0052CC] text-white'
                        : 'border border-[#E2E8F0] bg-white text-[#475569] hover:border-[#0052CC]/40'
                    }`}
                  >
                    {val} m²
                  </button>
                ))}
              </div>
            </div>

            {/* Space Type + Sun Exposure */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#0A0A0A]">
                  <Store className="h-3.5 w-3.5 text-[#0052CC]" />
                  Mekan Tipi
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: 'home', label: 'Ev / Oda' },
                      { id: 'office', label: 'Ofis' },
                      { id: 'cafe', label: 'Kafe / Dükkan' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSpaceType(opt.id)}
                      className={`rounded-xl border px-2 py-2 text-[11px] font-bold transition-colors ${
                        spaceType === opt.id
                          ? 'border-[#0052CC] bg-[#0052CC] text-white'
                          : 'border-[#E2E8F0] bg-white text-[#334155] hover:border-[#0052CC]/40'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#0A0A0A]">
                  <Sun className="h-3.5 w-3.5 text-[#0052CC]" />
                  Güneş Alma Durumu
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: 'shade', label: 'Gölge' },
                      { id: 'normal', label: 'Normal' },
                      { id: 'sunny', label: 'Güneşli' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSun(opt.id)}
                      className={`rounded-xl border px-2 py-2 text-[11px] font-bold transition-colors ${
                        sun === opt.id
                          ? 'border-[#0052CC] bg-[#0052CC] text-white'
                          : 'border-[#E2E8F0] bg-white text-[#334155] hover:border-[#0052CC]/40'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Floor, Ceiling & People */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#0A0A0A]">
                  <Building2 className="h-3.5 w-3.5 text-[#0052CC]" />
                  Kat
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      { id: 'middle', label: 'Ara Kat' },
                      { id: 'roof', label: 'Çatı Katı' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFloor(opt.id)}
                      className={`rounded-xl border px-2 py-2 text-[11px] font-bold transition-colors ${
                        floor === opt.id
                          ? 'border-[#0052CC] bg-[#0052CC] text-white'
                          : 'border-[#E2E8F0] bg-white text-[#334155] hover:border-[#0052CC]/40'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#0A0A0A]">
                  <Maximize2 className="h-3.5 w-3.5 text-[#0052CC]" />
                  Tavan
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      { id: 'standard', label: 'Normal' },
                      { id: 'high', label: '3.2m+' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setCeiling(opt.id)}
                      className={`rounded-xl border px-2 py-2 text-[11px] font-bold transition-colors ${
                        ceiling === opt.id
                          ? 'border-[#0052CC] bg-[#0052CC] text-white'
                          : 'border-[#E2E8F0] bg-white text-[#334155] hover:border-[#0052CC]/40'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#0A0A0A]">
                  <Users className="h-3.5 w-3.5 text-[#0052CC]" />
                  Kişi Sayısı
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {(['1-2', '3-5', '6-10', '10+'] as const).map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => setPeople(cnt)}
                      className={`rounded-xl border px-2 py-1.5 text-[11px] font-bold transition-colors ${
                        people === cnt
                          ? 'border-[#0052CC] bg-[#0052CC] text-white'
                          : 'border-[#E2E8F0] bg-white text-[#334155] hover:border-[#0052CC]/40'
                      }`}
                    >
                      {cnt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Result Card */}
          <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-7 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#0052CC]">
                <AirConditionerIcon className="h-6 w-6" />
              </span>
              <span className="rounded-full bg-[#F8FAFC] px-3 py-1 text-[11px] font-semibold text-[#64748B]">
                Hesaplanan: ~{result.rawBtu.toLocaleString('tr-TR')} BTU
              </span>
            </div>

            <p className="mt-5 text-xs font-bold uppercase tracking-[0.1em] text-[#0052CC]">
              Önerilen Klima Kapasitesi
            </p>
            <p className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-4xl">
              {result.recommendedBtu}
            </p>
            <p className="mt-1 text-xs font-bold text-[#0052CC]">
              {result.unitType} • ~{result.coolingKw} kW Soğutma
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">{result.note}</p>

            <button
              type="button"
              onClick={() =>
                onRequestService({
                  deviceType: 'Klima',
                  issue: `${area} m² alan için ${result.recommendedBtu} (${result.unitType}) klima montaj / keşif talebi.`,
                })
              }
              className="btn-sheen mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0052CC] px-5 text-xs font-bold text-white transition-colors hover:bg-[#003D99] sm:text-sm"
            >
              <span>Klima Keşif & Montaj Talebi Oluştur</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

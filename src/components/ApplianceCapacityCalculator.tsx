import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Home, Users, Sparkles, Snowflake } from 'lucide-react';
import {
  DishwasherIcon,
  RefrigeratorIcon,
  WashingMachineIcon,
} from './ApplianceIcons';
import type { FormPrefill } from './QuickDiagnosis';

interface ApplianceCapacityCalculatorProps {
  onRequestService: (prefill: FormPrefill) => void;
}

type HouseholdSize = '1-2' | '3-4' | '5-6' | '7+';
type UsageLevel = 'light' | 'normal' | 'heavy';
type FreezerNeed = 'standard' | 'high';

export const ApplianceCapacityCalculator: React.FC<ApplianceCapacityCalculatorProps> = ({
  onRequestService,
}) => {
  const [household, setHousehold] = useState<HouseholdSize>('3-4');
  const [usage, setUsage] = useState<UsageLevel>('normal');
  const [freezerNeed, setFreezerNeed] = useState<FreezerNeed>('standard');

  const rec = useMemo(() => {
    const peopleFactor =
      household === '1-2' ? 1 : household === '3-4' ? 2 : household === '5-6' ? 3 : 4;
    const usageBoost = usage === 'light' ? 0 : usage === 'normal' ? 1 : 2;
    const freezerBoost = freezerNeed === 'high' ? 1 : 0;

    // Fridge Net Volume (Liters)
    const minLiters = 260 + peopleFactor * 70 + freezerBoost * 55 + (usageBoost === 2 ? 30 : 0);
    const maxLiters = minLiters + 80;
    const fridgeWidth = maxLiters >= 560 ? '75–84 cm Geniş / Gardırop Tipi' : '70 cm Standart No-Frost';

    // Washing Machine (kg)
    const washerKg =
      peopleFactor === 1
        ? usageBoost >= 1
          ? 8
          : 7
        : peopleFactor === 2
          ? usageBoost === 2
            ? 10
            : 9
          : peopleFactor === 3
            ? usageBoost === 2
              ? 11
              : 10
            : 12;

    // Dryer (kg) — matched >= washer kg for wrinkle-free drying
    const dryerKg = Math.min(10, Math.max(8, washerKg));

    // Dishwasher place settings
    const dishwasherPlaces =
      peopleFactor === 1 && usageBoost === 0
        ? '10 – 12 Kişilik (45/60 cm)'
        : peopleFactor <= 2
          ? '13 – 14 Kişilik (60 cm • 3. Çekmeceli)'
          : '14 – 16 Kişilik (Geniş İç Hacim • 3 Sepet)';

    const extraTip =
      freezerNeed === 'high'
        ? 'Yüksek kışlık stok için buzdolabını aşırı doldurmak yerine ek olarak 6–7 çekmeceli ayrı bir derin dondurucu tercih etmek kompresör ömrünü uzatır.'
        : 'Çamaşır ve kurutma makinesini aynı kg kapasitesinde seçmek, tek seferde tam yük kurutma ve daha az kırışıklık sağlar.';

    return {
      fridgeLiters: `${minLiters} – ${maxLiters} Litre`,
      fridgeWidth,
      washerText: `${washerKg} kg • 1200–1400 Devir`,
      dryerText: `${dryerKg} kg Isı Pompalı`,
      dishwasherPlaces,
      extraTip,
    };
  }, [household, usage, freezerNeed]);

  return (
    <section
      id="kapasite-hesaplayici"
      className="border-b border-[#E2E8F0] bg-white py-12 lg:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#0052CC]">
            <Home className="h-3.5 w-3.5" />
            Doğru Kapasite Rehberi
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#0A0A0A] sm:text-3xl">
            Ailenize Göre İdeal Beyaz Eşya Kapasite Seçici
          </h2>
          <p className="mt-2 text-sm text-[#475569]">
            Ev halkı sayısına ve kullanım sıklığına göre buzdolabı litre hacmi, çamaşır/kurutma kg
            değeri ve bulaşık makinesi kapasitesini anında görün.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-8 lg:grid-cols-12 lg:items-start">
          {/* Left Inputs */}
          <div className="space-y-5 lg:col-span-5">
            <div>
              <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#0A0A0A]">
                <Users className="h-3.5 w-3.5 text-[#0052CC]" />
                Evdeki Kişi Sayısı
              </p>
              <div className="grid grid-cols-2 gap-2">
                {(['1-2', '3-4', '5-6', '7+'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setHousehold(opt)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors ${
                      household === opt
                        ? 'border-[#0052CC] bg-[#0052CC] text-white'
                        : 'border-[#E2E8F0] bg-white text-[#334155] hover:border-[#0052CC]/40'
                    }`}
                  >
                    {opt} Kişi
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#0A0A0A]">
                <Sparkles className="h-3.5 w-3.5 text-[#0052CC]" />
                Yıkama &amp; Mutfak Yoğunluğu
              </p>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'light', label: 'Hafif' },
                    { id: 'normal', label: 'Standart' },
                    { id: 'heavy', label: 'Yoğun' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setUsage(opt.id)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors ${
                      usage === opt.id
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
                <Snowflake className="h-3.5 w-3.5 text-[#0052CC]" />
                Kışlık / Dondurucu Stok İhtiyacı
              </p>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: 'standard', label: 'Standart Kullanım' },
                    { id: 'high', label: 'Yüksek Stok (Kışlık)' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFreezerNeed(opt.id)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors ${
                      freezerNeed === opt.id
                        ? 'border-[#0052CC] bg-[#0052CC] text-white'
                        : 'border-[#E2E8F0] bg-white text-[#334155] hover:border-[#0052CC]/40'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <p className="rounded-2xl border border-[#0052CC]/20 bg-[#EFF6FF]/70 p-3.5 text-xs leading-relaxed text-[#1E3A8A]">
              <strong className="font-bold text-[#0052CC]">Usta Tavsiyesi: </strong>
              {rec.extraTip}
            </p>
          </div>

          {/* Right Output Grid */}
          <div className="rounded-3xl border border-[#E2E8F0] bg-white p-5 sm:p-6 lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#0052CC]">
              {household} Kişilik Ev İçin Önerilen Kapasiteler
            </p>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0052CC]">
                    <RefrigeratorIcon className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-bold text-[#64748B]">Buzdolabı Net Hacmi</span>
                </div>
                <p className="mt-3 font-display text-xl font-extrabold text-[#0A0A0A]">
                  {rec.fridgeLiters}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#475569]">{rec.fridgeWidth}</p>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0052CC]">
                    <WashingMachineIcon className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-bold text-[#64748B]">Çamaşır Makinesi</span>
                </div>
                <p className="mt-3 font-display text-xl font-extrabold text-[#0A0A0A]">
                  {rec.washerText}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#475569]">
                  İnverter motor • Yorgan yıkamaya uygun
                </p>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0052CC]">
                    <WashingMachineIcon className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-bold text-[#64748B]">Kurutma Makinesi</span>
                </div>
                <p className="mt-3 font-display text-xl font-extrabold text-[#0A0A0A]">
                  {rec.dryerText}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#475569]">
                  Düşük elektrik tüketen A++ ısı pompalı
                </p>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0052CC]">
                    <DishwasherIcon className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-bold text-[#64748B]">Bulaşık Makinesi</span>
                </div>
                <p className="mt-3 font-display text-base font-extrabold text-[#0A0A0A] sm:text-lg">
                  {rec.dishwasherPlaces}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#475569]">
                  Yarım yük + Eco 50°C programlı
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onRequestService({
                  deviceType: 'Buzdolabı / Derin Dondurucu',
                  issue: `${household} kişilik ev için yeni beyaz eşya kurulumu / teknik danışmanlık talep ediyorum.`,
                })
              }
              className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0052CC] px-5 text-xs font-bold text-white transition-colors hover:bg-[#003D99] sm:text-sm"
            >
              <span>Kurulum &amp; Yerleşim Desteği İste</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

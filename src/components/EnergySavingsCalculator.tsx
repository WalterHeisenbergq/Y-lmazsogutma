import React, { useMemo, useState } from 'react';
import { Zap, ArrowUpRight, TrendingDown } from 'lucide-react';
import {
  AirConditionerIcon,
  RefrigeratorIcon,
  WashingMachineIcon,
  CommercialChillerIcon,
} from './ApplianceIcons';
import type { FormPrefill } from './QuickDiagnosis';

interface EnergySavingsCalculatorProps {
  onRequestService: (prefill: FormPrefill) => void;
}

type ApplianceKey = 'ac' | 'fridge' | 'washer' | 'commercial';
type ConditionKey = 'dirty' | 'very-dirty' | 'old-seal';

const APPLIANCES = [
  {
    id: 'ac' as const,
    label: 'Klima',
    deviceOption: 'Klima',
    icon: AirConditionerIcon,
    baseMonthlyKwh: 195,
    rateTl: 2.6,
    rateLabel: 'Mesken (~2,60 ₺/kWh)',
    tip: 'Yıllık iç-dış ünite temizliği ve doğru gaz basıncı elektrik tüketimini %18–25 azaltır.',
  },
  {
    id: 'fridge' as const,
    label: 'Buzdolabı',
    deviceOption: 'Buzdolabı / Derin Dondurucu',
    icon: RefrigeratorIcon,
    baseMonthlyKwh: 58,
    rateTl: 2.6,
    rateLabel: 'Mesken (~2,60 ₺/kWh)',
    tip: 'Arka kondenser temizliği, doğru +4°C/-18°C ayarı ve sağlam kapı contası kompresörü korur.',
  },
  {
    id: 'washer' as const,
    label: 'Çamaşır / Bulaşık',
    deviceOption: 'Çamaşır / Kurutma Makinesi',
    icon: WashingMachineIcon,
    baseMonthlyKwh: 46,
    rateTl: 2.6,
    rateLabel: 'Mesken (~2,60 ₺/kWh)',
    tip: 'Kireçlenmiş rezistans suyu daha geç ısıtır ve program süresini uzatarak elektrik harcamasını artırır.',
  },
  {
    id: 'commercial' as const,
    label: 'Ticari Dolap',
    deviceOption: 'Ticari Soğutma / Soğuk Oda',
    icon: CommercialChillerIcon,
    baseMonthlyKwh: 480,
    rateTl: 4.5,
    rateLabel: 'Ticarethane (~4,50 ₺/kWh)',
    tip: 'Tıkalı kondenser ve zayıf fan motoru ticari dolaplarda elektrik faturasını %30’a kadar şişirir.',
  },
];

const CONDITIONS: { id: ConditionKey; label: string; wasteRatio: number }[] = [
  { id: 'dirty', label: '1+ Yıldır Bakım Yapılmadı', wasteRatio: 0.18 },
  { id: 'very-dirty', label: '2+ Yıl Bakımsız / Kireçli', wasteRatio: 0.27 },
  { id: 'old-seal', label: 'Conta / Gaz / Sensör Sorunlu', wasteRatio: 0.34 },
];

export const EnergySavingsCalculator: React.FC<EnergySavingsCalculatorProps> = ({
  onRequestService,
}) => {
  const [applianceId, setApplianceId] = useState<ApplianceKey>('ac');
  const [condition, setCondition] = useState<ConditionKey>('dirty');
  const [unitCount, setUnitCount] = useState<number>(1);

  const selectedAppliance =
    APPLIANCES.find((a) => a.id === applianceId) ?? APPLIANCES[0];
  const selectedCondition =
    CONDITIONS.find((c) => c.id === condition) ?? CONDITIONS[0];

  const stats = useMemo(() => {
    const cleanMonthlyKwh = selectedAppliance.baseMonthlyKwh * unitCount;
    const extraWasteKwh = cleanMonthlyKwh * selectedCondition.wasteRatio;
    const currentMonthlyKwh = cleanMonthlyKwh + extraWasteKwh;

    const monthlySavingsTl = Math.round(extraWasteKwh * selectedAppliance.rateTl);
    const yearlySavingsTl = monthlySavingsTl * 12;
    const yearlySavedKwh = Math.round(extraWasteKwh * 12);
    const savingPct = Math.round((extraWasteKwh / currentMonthlyKwh) * 100);

    return {
      cleanMonthlyKwh: Math.round(cleanMonthlyKwh),
      currentMonthlyKwh: Math.round(currentMonthlyKwh),
      monthlySavingsTl,
      yearlySavingsTl,
      yearlySavedKwh,
      savingPct,
    };
  }, [selectedAppliance, selectedCondition, unitCount]);

  return (
    <section
      id="tasarruf-hesaplayici"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#0052CC]">
            <Zap className="h-3.5 w-3.5" />
            Enerji & Bakım Tasarrufu
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#0A0A0A] sm:text-3xl">
            Bakım Yapıldığında Yılda Ne Kadar Elektrik Tasarrufu Sağlarsınız?
          </h2>
          <p className="mt-2 text-sm text-[#475569]">
            Bakımsız, kireçli veya contası yıpranmış cihazlar her ay faturanıza gizli maliyet
            ekler. Tahmini tasarrufunuzu hemen görün.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 rounded-3xl border border-[#E2E8F0] bg-white p-5 sm:p-8 lg:grid-cols-12 lg:items-center">
          {/* Left Inputs */}
          <div className="space-y-5 lg:col-span-7">
            <div>
              <p className="mb-2 text-xs font-bold text-[#0A0A0A]">Cihaz Türünü Seçin</p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {APPLIANCES.map((item) => {
                  const Icon = item.icon;
                  const active = item.id === applianceId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setApplianceId(item.id)}
                      className={`flex flex-col items-center gap-2 rounded-2xl border p-3.5 text-center transition-colors ${
                        active
                          ? 'border-[#0052CC] bg-[#0052CC] text-white'
                          : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#0052CC]/40 hover:bg-white'
                      }`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.8} />
                      <span className="text-xs font-bold">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-bold text-[#0A0A0A]">Cihazın Mevcut Durumu</p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {CONDITIONS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCondition(c.id)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors ${
                      condition === c.id
                        ? 'border-[#0052CC] bg-[#EFF6FF] text-[#0052CC]'
                        : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:bg-white'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label htmlFor="savings-units" className="text-xs font-bold text-[#0A0A0A]">
                  Cihaz Adedi
                </label>
                <span className="text-xs font-extrabold text-[#0052CC]">{unitCount} Adet</span>
              </div>
              <input
                id="savings-units"
                type="range"
                min={1}
                max={6}
                step={1}
                value={unitCount}
                onChange={(e) => setUnitCount(Number(e.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[#CBD5E1] accent-[#0052CC]"
              />
            </div>

            <p className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-xs leading-relaxed text-[#475569]">
              <strong className="text-[#0A0A0A]">Bilgi: </strong>
              {selectedAppliance.tip} ({selectedAppliance.rateLabel})
            </p>
          </div>

          {/* Right Result Box */}
          <div className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-7 lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                <TrendingDown className="h-3.5 w-3.5" />
                ~%{stats.savingPct} Daha Az Tüketim
              </span>
              <span className="text-xs font-semibold text-[#64748B]">
                {stats.yearlySavedKwh} kWh / yıl
              </span>
            </div>

            <p className="mt-5 text-xs font-bold uppercase tracking-[0.1em] text-[#0052CC]">
              Yıllık Tahmini Elektrik Tasarrufu
            </p>
            <p className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-4xl">
              ~{stats.yearlySavingsTl.toLocaleString('tr-TR')} ₺
              <span className="text-base font-bold text-[#64748B]"> / yıl</span>
            </p>
            <p className="mt-1 text-xs font-medium text-[#475569]">
              Aylık ortalama <strong>~{stats.monthlySavingsTl.toLocaleString('tr-TR')} ₺</strong>{' '}
              fatura avantajı
            </p>

            {/* Simple Visual Comparison Bars */}
            <div className="mt-5 space-y-2.5 text-xs">
              <div>
                <div className="mb-1 flex justify-between font-semibold text-[#475569]">
                  <span>Bakımsız Mevcut Tüketim</span>
                  <span>{stats.currentMonthlyKwh} kWh/ay</span>
                </div>
                <div className="h-2 w-full rounded-full bg-[#E2E8F0]">
                  <div className="h-2 w-full rounded-full bg-[#94A3B8]" />
                </div>
              </div>
              <div>
                <div className="mb-1 flex justify-between font-semibold text-[#0052CC]">
                  <span>Bakım Sonrası Verimli Tüketim</span>
                  <span>{stats.cleanMonthlyKwh} kWh/ay</span>
                </div>
                <div className="h-2 w-full rounded-full bg-[#E2E8F0]">
                  <div
                    className="h-2 rounded-full bg-[#0052CC] transition-all duration-300"
                    style={{
                      width: `${Math.round((stats.cleanMonthlyKwh / stats.currentMonthlyKwh) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onRequestService({
                  deviceType: selectedAppliance.deviceOption,
                  issue: `${unitCount} adet ${selectedAppliance.label} için periyodik bakım ve enerji verimliliği kontrolü talep ediyorum.`,
                })
              }
              className="btn-sheen mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0052CC] px-5 text-xs font-bold text-white transition-colors hover:bg-[#003D99] sm:text-sm"
            >
              <span>Bakım Randevusu Oluştur</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

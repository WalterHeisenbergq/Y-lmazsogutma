import React, { useMemo, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Scale, ShieldAlert, TrendingUp } from 'lucide-react';
import type { FormPrefill } from './QuickDiagnosis';

interface RepairVsReplaceCalculatorProps {
  onRequestService: (prefill: FormPrefill) => void;
}

const DEVICES = [
  { id: 'fridge', label: 'Buzdolabı', deviceOption: 'Buzdolabı / Derin Dondurucu', lifespan: 14, defaultNewPrice: 36000, defaultRepair: 4500 },
  { id: 'washer', label: 'Çamaşır Makinesi', deviceOption: 'Çamaşır / Kurutma Makinesi', lifespan: 12, defaultNewPrice: 24000, defaultRepair: 3200 },
  { id: 'dishwasher', label: 'Bulaşık Makinesi', deviceOption: 'Bulaşık Makinesi', lifespan: 12, defaultNewPrice: 22000, defaultRepair: 3000 },
  { id: 'ac', label: 'Klima', deviceOption: 'Klima', lifespan: 14, defaultNewPrice: 34000, defaultRepair: 4800 },
  { id: 'oven', label: 'Fırın / Ankastre', deviceOption: 'Fırın / Ocak / Ankastre', lifespan: 14, defaultNewPrice: 18000, defaultRepair: 2200 },
] as const;

export const RepairVsReplaceCalculator: React.FC<RepairVsReplaceCalculatorProps> = ({
  onRequestService,
}) => {
  const [deviceId, setDeviceId] = useState<(typeof DEVICES)[number]['id']>('fridge');
  const [age, setAge] = useState<number>(6);
  const [repairCost, setRepairCost] = useState<number>(4500);
  const [newPrice, setNewPrice] = useState<number>(36000);

  const selectedDevice = DEVICES.find((d) => d.id === deviceId) ?? DEVICES[0];

  const handleSelectDevice = (id: (typeof DEVICES)[number]['id']) => {
    setDeviceId(id);
    const dev = DEVICES.find((d) => d.id === id);
    if (dev) {
      setRepairCost(dev.defaultRepair);
      setNewPrice(dev.defaultNewPrice);
    }
  };

  const analysis = useMemo(() => {
    const safeNew = Math.max(5000, newPrice);
    const ratioPct = Math.round((repairCost / safeNew) * 100);
    const cashSaved = Math.max(0, safeNew - repairCost);
    const remainingYears = Math.max(1, selectedDevice.lifespan - age);

    // Classic 50% appliance technician rule adjusted for age
    const maxSmartPct = age <= 5 ? 48 : age <= 9 ? 38 : 26;

    if (ratioPct <= maxSmartPct && age < selectedDevice.lifespan) {
      return {
        verdict: 'Tamir Ettirmek Çok Daha Mantıklı',
        tone: 'emerald' as const,
        ratioPct,
        cashSaved,
        remainingYears,
        summary: `Tamir maliyeti yeni muadil cihazın yalnızca %${ratioPct}’i kadar. Orijinal parça ve 1 yıl servis garantisiyle cihazınızı ortalama ${remainingYears} yıl daha güvenle kullanıp ${cashSaved.toLocaleString('tr-TR')} ₺ tasarruf edebilirsiniz.`,
      };
    }

    if (ratioPct <= maxSmartPct + 12 && age <= selectedDevice.lifespan) {
      return {
        verdict: 'Sınırda — Usta Ön Ekspertizi Önerilir',
        tone: 'amber' as const,
        ratioPct,
        cashSaved,
        remainingYears,
        summary: `Cihaz yaşı (${age} yıl) ve %${ratioPct} maliyet oranı sınır bölgesinde. Gövde pası veya ikinci bir gizli arıza yoksa tamir hâlâ avantajlı olabilir; yerinde kısa kontrolle net karar verilebilir.`,
      };
    }

    return {
      verdict: 'Yeni Cihaz Daha Ekonomik Olabilir',
      tone: 'blue' as const,
      ratioPct,
      cashSaved,
      remainingYears,
      summary: `${age} yaşındaki bir cihazda yeni bedelin %${ratioPct}’i tutarında onarım uzun vadede ekonomik olmayabilir. Yine de başka bir ustadan yüksek fiyat aldıysanız bizden ücretsiz ikinci görüş alabilirsiniz.`,
    };
  }, [age, repairCost, newPrice, selectedDevice.lifespan]);

  return (
    <section
      id="tamir-yeni-hesaplayici"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-12 lg:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#0052CC]">
            <Scale className="h-3.5 w-3.5" />
            Maliyet &amp; Ömür Analizi
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#0A0A0A] sm:text-3xl">
            Tamir mi Ettirmeli, Yeni Cihaz mı Almalı?
          </h2>
          <p className="mt-2 text-sm text-[#475569]">
            Cihazınızın yaşını ve tahmini tamir tutarını girin; ekonomik olarak hangisinin mantıklı
            olduğunu şeffaf hesapla görün.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 rounded-3xl border border-[#E2E8F0] bg-white p-5 sm:p-8 lg:grid-cols-12 lg:items-center">
          {/* Left Inputs */}
          <div className="space-y-5 lg:col-span-7">
            <div>
              <p className="mb-2 text-xs font-bold text-[#0A0A0A]">Cihaz Türü</p>
              <div className="flex flex-wrap gap-2">
                {DEVICES.map((dev) => (
                  <button
                    key={dev.id}
                    type="button"
                    onClick={() => handleSelectDevice(dev.id)}
                    className={`rounded-full px-3.5 py-2 text-xs font-bold transition-colors ${
                      deviceId === dev.id
                        ? 'bg-[#0052CC] text-white'
                        : 'border border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#0052CC]/40'
                    }`}
                  >
                    {dev.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="rr-age" className="text-xs font-bold text-[#0A0A0A]">
                  Cihazın Yaşı
                </label>
                <span className="font-display text-xs font-extrabold text-[#0052CC]">
                  {age} Yıl
                </span>
              </div>
              <input
                id="rr-age"
                type="range"
                min={1}
                max={16}
                step={1}
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[#CBD5E1] accent-[#0052CC]"
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="rr-repair" className="text-xs font-bold text-[#0A0A0A]">
                  Tahmini Tamir Maliyeti
                </label>
                <span className="font-display text-xs font-extrabold text-[#0052CC]">
                  {repairCost.toLocaleString('tr-TR')} ₺
                </span>
              </div>
              <input
                id="rr-repair"
                type="range"
                min={1000}
                max={18000}
                step={250}
                value={repairCost}
                onChange={(e) => setRepairCost(Number(e.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[#CBD5E1] accent-[#0052CC]"
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="rr-new" className="text-xs font-bold text-[#0A0A0A]">
                  Muadil Yeni Cihaz Fiyatı
                </label>
                <span className="font-display text-xs font-extrabold text-[#0A0A0A]">
                  {newPrice.toLocaleString('tr-TR')} ₺
                </span>
              </div>
              <input
                id="rr-new"
                type="range"
                min={10000}
                max={75000}
                step={1000}
                value={newPrice}
                onChange={(e) => setNewPrice(Number(e.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[#CBD5E1] accent-[#0052CC]"
              />
            </div>
          </div>

          {/* Right Verdict Card */}
          <div className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-7 lg:col-span-5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                analysis.tone === 'emerald'
                  ? 'bg-emerald-50 text-emerald-700'
                  : analysis.tone === 'amber'
                    ? 'bg-amber-50 text-amber-700'
                    : 'bg-[#EFF6FF] text-[#0052CC]'
              }`}
            >
              {analysis.tone === 'emerald' ? (
                <CheckCircle2 className="h-3.5 w-3.5" />
              ) : analysis.tone === 'amber' ? (
                <ShieldAlert className="h-3.5 w-3.5" />
              ) : (
                <TrendingUp className="h-3.5 w-3.5" />
              )}
              <span>Tamir / Yeni Oranı: %{analysis.ratioPct}</span>
            </span>

            <h3 className="mt-4 font-display text-xl font-extrabold text-[#0A0A0A]">
              {analysis.verdict}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">{analysis.summary}</p>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#E2E8F0] pt-4">
              <div>
                <p className="text-[11px] font-semibold text-[#64748B]">Cebinizde Kalan Tutar</p>
                <p className="mt-0.5 font-display text-lg font-extrabold text-[#0052CC]">
                  {analysis.cashSaved.toLocaleString('tr-TR')} ₺
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-[#64748B]">Tahmini Kalan Ömür</p>
                <p className="mt-0.5 font-display text-lg font-extrabold text-[#0A0A0A]">
                  ~{analysis.remainingYears} Yıl
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onRequestService({
                  deviceType: selectedDevice.deviceOption,
                  issue: `${age} yaşındaki ${selectedDevice.label} cihazım için ücretsiz ön fiyat ve tamir değerlendirmesi almak istiyorum.`,
                })
              }
              className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0052CC] px-5 text-xs font-bold text-white transition-colors hover:bg-[#003D99] sm:text-sm"
            >
              <span>Şeffaf Tamir Fiyatı &amp; İkinci Görüş Al</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

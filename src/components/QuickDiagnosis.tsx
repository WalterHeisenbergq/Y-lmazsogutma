import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Info,
  MessageCircle,
  Phone,
  ShieldCheck,
  Timer,
  Wrench,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { DIAGNOSIS_DEVICES, type DiagnosisSymptom } from '../data/diagnosticsData';
import { CONTACT_INFO } from '../data/siteData';
import { APPLIANCE_ICON_MAP } from './ApplianceIcons';
import { Reveal } from './Reveal';

export interface FormPrefill {
  deviceType?: string;
  brand?: string;
  issue?: string;
}

interface QuickDiagnosisProps {
  onPrefillForm: (data: FormPrefill) => void;
}

const getUrgencyStyle = (urgency: DiagnosisSymptom['urgency']) => {
  switch (urgency) {
    case 'Acil Müdahale':
      return {
        badge: 'border-rose-200 bg-rose-50 text-rose-700',
        dot: 'bg-rose-500',
      };
    case 'Öncelikli Servis':
      return {
        badge: 'border-amber-200 bg-amber-50 text-amber-700',
        dot: 'bg-amber-500',
      };
    default:
      return {
        badge: 'border-[#0052CC]/25 bg-[#EFF6FF] text-[#0052CC]',
        dot: 'bg-[#0052CC]',
      };
  }
};

export const QuickDiagnosis: React.FC<QuickDiagnosisProps> = ({ onPrefillForm }) => {
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>(DIAGNOSIS_DEVICES[0].id);
  const currentDevice =
    DIAGNOSIS_DEVICES.find((d) => d.id === selectedDeviceId) ?? DIAGNOSIS_DEVICES[0];

  const [selectedSymptomId, setSelectedSymptomId] = useState<string>(
    DIAGNOSIS_DEVICES[0].symptoms[0].id,
  );
  const currentSymptom =
    currentDevice.symptoms.find((s) => s.id === selectedSymptomId) ?? currentDevice.symptoms[0];

  const handleSelectDevice = (deviceId: string) => {
    setSelectedDeviceId(deviceId);
    const nextDev = DIAGNOSIS_DEVICES.find((d) => d.id === deviceId);
    if (nextDev?.symptoms[0]) setSelectedSymptomId(nextDev.symptoms[0].id);
  };

  const urgencyStyle = getUrgencyStyle(currentSymptom.urgency);

  const whatsappDiagnosisUrl = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Merhaba Yılmaz Soğutma, sitedeki Hızlı Ön Tespit üzerinden yazıyorum.\nCihaz: ${currentDevice.deviceOption}\nBelirti: ${currentSymptom.label}`,
  )}`;

  return (
    <section id="ariza-tespit" className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#0052CC]">
              Hızlı Ön Tespit Asistanı
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0A0A0A]">
              Sorununuzu Seçin, Olası Nedeni Anında Görün
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
              Cihazınızı ve yaşadığınız belirtiyi seçin; olası arıza nedenini, şüpheli yedek
              parçaları ve servis çağırmadan önce yapabileceğiniz kontrolleri anında görüntüleyin.
            </p>
          </div>
        </Reveal>

        <div className="rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-[0_12px_36px_-18px_rgba(15,23,42,0.08)] sm:p-8">
          {/* Step 1: Device Selector */}
          <div className="border-b border-[#E2E8F0] pb-6">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#64748B]">
                1. Cihazınızı Seçin ({DIAGNOSIS_DEVICES.length} Kategori)
              </span>
              <span className="hidden text-xs font-medium text-[#64748B] sm:inline">
                Seçili: <strong className="text-[#0A0A0A]">{currentDevice.label}</strong>
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {DIAGNOSIS_DEVICES.map((device) => {
                const Icon = APPLIANCE_ICON_MAP[device.iconName];
                const active = device.id === currentDevice.id;
                return (
                  <button
                    key={device.id}
                    type="button"
                    onClick={() => handleSelectDevice(device.id)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold transition-all ${
                      active
                        ? 'bg-[#0052CC] text-white shadow-[0_8px_18px_-8px_rgba(0,82,204,0.65)]'
                        : 'border border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#0052CC]/40 hover:bg-white hover:text-[#0A0A0A]'
                    }`}
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.8} />
                    <span>{device.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2 & Step 3: Symptoms List + Detailed Technician Report */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left: Symptoms List */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div>
                <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.1em] text-[#64748B]">
                  2. Yaşadığınız Belirtiyi Seçin
                </p>
                <div className="space-y-2.5">
                  {currentDevice.symptoms.map((symptom) => {
                    const active = symptom.id === currentSymptom.id;
                    const symStyle = getUrgencyStyle(symptom.urgency);
                    return (
                      <button
                        key={symptom.id}
                        type="button"
                        onClick={() => setSelectedSymptomId(symptom.id)}
                        className={`group flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all ${
                          active
                            ? 'border-[#0052CC] bg-[#EFF6FF]/75 text-[#0052CC] shadow-[0_8px_20px_-14px_rgba(0,82,204,0.45)]'
                            : 'border-[#E2E8F0] bg-white text-[#1E293B] hover:border-[#CBD5E1] hover:bg-[#F8FAFC]'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                              active ? symStyle.dot : 'bg-[#CBD5E1] group-hover:bg-[#94A3B8]'
                            }`}
                          />
                          <div>
                            <span className="block text-sm font-bold leading-snug">
                              {symptom.label}
                            </span>
                            <span className="mt-0.5 block text-[11px] font-medium text-[#64748B]">
                              {symptom.urgency} • {symptom.repairDuration}
                            </span>
                          </div>
                        </div>
                        <ChevronRight
                          className={`h-4 w-4 shrink-0 transition-transform ${
                            active
                              ? 'translate-x-0.5 text-[#0052CC]'
                              : 'text-[#CBD5E1] group-hover:text-[#64748B]'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Custom Issue Fallback Card */}
              <div className="rounded-2xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-4">
                <p className="text-xs font-bold text-[#0A0A0A]">
                  Yaşadığınız sorun listede yok mu?
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                  Cihazınızın ekranındaki hatayı veya sesini WhatsApp’tan video/fotoğraf olarak
                  gönderin, ustamız ücretsiz ön bilgi versin.
                </p>
                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#0052CC] hover:underline"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp’tan Ustaya Sor</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Right: Rich Diagnostic Report */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6 lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${currentDevice.id}-${currentSymptom.id}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="flex h-full flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    {/* Top Status Pills */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold ${urgencyStyle.badge}`}
                      >
                        <AlertTriangle className="h-3 w-3" />
                        <span>{currentSymptom.urgency}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-[11px] font-semibold text-[#334155]">
                        <Wrench className="h-3 w-3 text-[#0052CC]" />
                        <span>{currentSymptom.serviceMode}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-[11px] font-semibold text-[#334155]">
                        <Clock className="h-3 w-3 text-[#0052CC]" />
                        <span>{currentSymptom.estimatedTime}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-[11px] font-semibold text-[#334155]">
                        <Timer className="h-3 w-3 text-[#0052CC]" />
                        <span>İşlem: {currentSymptom.repairDuration}</span>
                      </span>
                    </div>

                    {/* Probable Cause */}
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#0052CC]">
                        3. Usta Ön Teşhis Raporu
                      </p>
                      <h3 className="mt-1 font-display text-lg font-extrabold text-[#0A0A0A]">
                        Olası Arıza Nedeni
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                        {currentSymptom.probableCause}
                      </p>
                    </div>

                    {/* Suspected Real Spare Parts with Studio Photos */}
                    <div>
                      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#64748B]">
                        Kontrol Edilecek Başlıca Parçalar
                      </p>
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {currentSymptom.suspectParts.map((part) => (
                          <div
                            key={part.name}
                            className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-white p-2.5"
                          >
                            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-[#E2E8F0] bg-white p-1">
                              <img
                                src={part.image}
                                alt={part.name}
                                loading="lazy"
                                className="h-full w-full object-contain"
                              />
                            </div>
                            <div className="min-w-0">
                              <span className="block truncate font-display text-xs font-bold text-[#0A0A0A]">
                                {part.name}
                              </span>
                              <span className="mt-0.5 block text-[11px] text-[#64748B]">
                                1 Yıl Garantili Yedek Parça
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 2 Quick Self-Checks Before Calling */}
                    <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                      <p className="text-xs font-bold text-[#0A0A0A]">
                        Servis Çağırmadan Önce Hızlı Kontroller
                      </p>
                      <ul className="mt-2.5 space-y-2">
                        {currentSymptom.quickChecks.map((check) => (
                          <li
                            key={check}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[#334155]"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0052CC]" />
                            <span>{check}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technician Pro Tip */}
                    <div className="flex items-start gap-2.5 rounded-xl border border-[#0052CC]/20 bg-[#EFF6FF]/75 p-3.5 text-xs leading-relaxed text-[#1E3A8A]">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0052CC]" />
                      <p>
                        <strong className="font-bold text-[#0052CC]">Usta Tavsiyesi: </strong>
                        {currentSymptom.userTip}
                      </p>
                    </div>
                  </div>

                  {/* Guarantee Micro-strip & Action Buttons */}
                  <div className="border-t border-[#E2E8F0] pt-4">
                    <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-semibold text-[#475569]">
                      <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#0052CC]" />
                        Onayınız alınmadan işlem yapılmaz
                      </span>
                      <span>•</span>
                      <span>1 Yıl Parça &amp; İşçilik Garantisi</span>
                    </div>

                    <div className="flex flex-col gap-2.5 sm:flex-row">
                      <button
                        type="button"
                        onClick={() =>
                          onPrefillForm({
                            deviceType: currentDevice.deviceOption,
                            issue: `Ön Tespit: ${currentSymptom.label}`,
                          })
                        }
                        className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#0052CC] px-5 text-xs font-bold text-white transition-colors hover:bg-[#003D99] sm:text-sm"
                      >
                        <span>Formu Bu Arıza İle Doldur</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </button>

                      <a
                        href={whatsappDiagnosisUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-4 text-xs font-bold text-[#0A0A0A] transition-colors hover:border-[#0052CC] hover:text-[#0052CC]"
                      >
                        <MessageCircle className="h-4 w-4 text-[#0052CC]" />
                        <span>WhatsApp</span>
                      </a>

                      <a
                        href={CONTACT_INFO.phoneHref}
                        className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-4 text-xs font-bold text-[#0A0A0A] transition-colors hover:border-[#0052CC] hover:text-[#0052CC]"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#0052CC]" />
                        <span>Ara</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

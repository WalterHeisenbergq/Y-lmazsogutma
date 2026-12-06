import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
  Send,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CONTACT_INFO, SERVICES, type ServiceGroup } from '../data/siteData';
import type { FormPrefill } from './QuickDiagnosis';
import { getBusinessStatus } from '../utils/businessHours';
import { APPLIANCE_ICON_MAP } from './ApplianceIcons';
import { Reveal } from './Reveal';

interface ServiceRequestSectionProps {
  prefill: (FormPrefill & { id: number }) | null;
}

interface FormData {
  fullName: string;
  phone: string;
  deviceType: string;
  brand: string;
  issue: string;
}

const FORM_GROUPS: ServiceGroup[] = ['Beyaz Eşya & Soğutma', 'Küçük Ev Aletleri'];

export const ServiceRequestSection: React.FC<ServiceRequestSectionProps> = ({ prefill }) => {
  const [deviceGroup, setDeviceGroup] = useState<ServiceGroup>('Beyaz Eşya & Soğutma');
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    phone: '',
    deviceType: SERVICES[0].deviceOption,
    brand: '',
    issue: '',
  });
  const [submittedData, setSubmittedData] = useState<(FormData & { refCode: string }) | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const liveStatus = getBusinessStatus();

  useEffect(() => {
    if (!prefill) return;
    if (prefill.deviceType) {
      const matched = SERVICES.find((s) => s.deviceOption === prefill.deviceType);
      if (matched) setDeviceGroup(matched.group);
    }
    setFormData((prev) => ({
      ...prev,
      deviceType: prefill.deviceType ?? prev.deviceType,
      brand: prefill.brand !== undefined ? prefill.brand : prev.brand,
      issue: prefill.issue !== undefined ? prefill.issue : prev.issue,
    }));
    setSubmittedData(null);
  }, [prefill]);

  const visibleDevices = SERVICES.filter((s) => s.group === deviceGroup);

  const handleGroupSwitch = (nextGroup: ServiceGroup) => {
    setDeviceGroup(nextGroup);
    const first = SERVICES.find((s) => s.group === nextGroup);
    if (first) setFormData((prev) => ({ ...prev, deviceType: first.deviceOption }));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim() || !formData.brand.trim()) {
      setErrorMessage('Lütfen Ad Soyad, Telefon ve Marka alanlarını eksiksiz doldurun.');
      return;
    }
    const refCode = `YS-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedData({ ...formData, refCode });
  };

  const buildWhatsAppLink = (data: FormData & { refCode: string }) => {
    const lines = [
      `Merhaba Yılmaz Soğutma, web sitesi üzerinden servis talebi oluşturdum.`,
      `Talep No: ${data.refCode}`,
      `Ad Soyad: ${data.fullName}`,
      `Telefon: ${data.phone}`,
      `Cihaz Türü: ${data.deviceType}`,
      `Marka: ${data.brand}`,
      data.issue.trim() ? `Arıza Açıklaması: ${data.issue.trim()}` : '',
    ].filter(Boolean);

    return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleReset = () => {
    setSubmittedData(null);
    setDeviceGroup('Beyaz Eşya & Soğutma');
    setFormData({
      fullName: '',
      phone: '',
      deviceType: SERVICES[0].deviceOption,
      brand: '',
      issue: '',
    });
  };

  return (
    <section id="iletisim" className="bg-white px-3 py-10 sm:px-6 sm:py-16 lg:py-22">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div
            id="servis-talebi"
            className="scroll-mt-24 grid grid-cols-1 overflow-hidden rounded-[24px] border border-[#E2E8F0] bg-white shadow-[0_18px_48px_-28px_rgba(15,23,42,0.12)] sm:rounded-[28px] lg:grid-cols-12"
          >
            {/* Left: Calm, Clear Contact Column */}
            <div className="flex flex-col justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-r">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-[11px] font-bold text-[#0F172A] sm:px-3.5">
                  <span className="relative flex h-2 w-2">
                    {liveStatus.isOpen && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                    )}
                    <span
                      className={`relative inline-flex h-2 w-2 rounded-full ${
                        liveStatus.isOpen ? 'bg-emerald-500' : 'bg-amber-500'
                      }`}
                    />
                  </span>
                  <span>{liveStatus.shortLabel}</span>
                </div>

                <h2 className="mt-3.5 font-display text-2xl font-extrabold leading-tight tracking-tight text-[#0A0A0A] sm:mt-4 sm:text-3xl">
                  Hemen Arayın veya Kayıt Bırakın
                </h2>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#475569] sm:mt-3 sm:text-sm">
                  Atakum merkezli ekibimize doğrudan ulaşın ya da formu doldurun; 15 dakika içinde
                  sizi arayalım.
                </p>

                <div className="mt-5 grid grid-cols-2 gap-2 sm:mt-7 sm:grid-cols-1 sm:gap-3">
                  <motion.a
                    href={CONTACT_INFO.phoneHref}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.99 }}
                    className="btn-sheen group flex items-center justify-center gap-2 rounded-2xl bg-[#0052CC] px-3 py-3 text-white shadow-[0_12px_26px_-12px_rgba(0,82,204,0.55)] transition-colors hover:bg-[#003D99] sm:justify-between sm:px-5 sm:py-4"
                  >
                    <div className="flex items-center gap-2 sm:gap-3">
                      <Phone className="h-4 w-4 shrink-0 sm:h-4.5 sm:w-4.5" />
                      <span className="whitespace-nowrap font-display text-xs font-bold sm:text-base">
                        {CONTACT_INFO.phoneDisplay}
                      </span>
                    </div>
                    <span className="hidden items-center gap-1 text-xs font-semibold text-white/90 sm:inline-flex">
                      <span>Hemen Ara</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </motion.a>

                  <motion.a
                    href={CONTACT_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.99 }}
                    className="group flex items-center justify-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white px-3 py-3 text-[#0A0A0A] transition-colors hover:border-[#0052CC]/40 sm:justify-between sm:px-5 sm:py-4"
                  >
                    <div className="flex items-center gap-2 sm:gap-3">
                      <MessageCircle className="h-4 w-4 shrink-0 text-[#0052CC] sm:h-4.5 sm:w-4.5" />
                      <span className="whitespace-nowrap font-display text-xs font-bold sm:hidden">
                        WhatsApp
                      </span>
                      <span className="hidden font-display text-base font-bold sm:inline">
                        {CONTACT_INFO.whatsappDisplay}
                      </span>
                    </div>
                    <span className="hidden items-center gap-1 text-xs font-semibold text-[#0052CC] sm:inline-flex">
                      <span>WhatsApp</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </motion.a>
                </div>
              </div>

              <div className="mt-5 space-y-2.5 border-t border-[#E2E8F0] pt-4 text-[11.5px] text-[#475569] sm:mt-8 sm:space-y-3 sm:pt-6 sm:text-xs">
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0052CC]" />
                  <div className="w-full space-y-1">
                    {CONTACT_INFO.workingHours.map((item) => (
                      <div key={item.label} className="flex justify-between gap-2">
                        <span>{item.label}</span>
                        <span className="font-bold text-[#0A0A0A]">{item.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0052CC]" />
                  <span className="font-medium text-[#0A0A0A]">{CONTACT_INFO.address}</span>
                </div>
              </div>
            </div>

            {/* Right: Clean, Spacious, Subtle-Motion Form */}
            <div className="bg-white p-5 sm:p-10 lg:col-span-7">
              <AnimatePresence mode="wait">
                {submittedData ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="flex h-full flex-col justify-center py-4"
                  >
                    <div className="flex items-center gap-3.5">
                      <motion.div
                        initial={{ scale: 0.7 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                        className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0052CC] text-white"
                      >
                        <CheckCircle2 className="h-6 w-6" />
                      </motion.div>
                      <div>
                        <p className="text-xs font-bold text-[#0052CC]">
                          Talep No: {submittedData.refCode}
                        </p>
                        <h3 className="font-display text-xl font-extrabold text-[#0A0A0A]">
                          Servis Talebiniz Alındı
                        </h3>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                      Ekibimiz en kısa sürede <strong>{submittedData.phone}</strong> numarasından
                      sizi arayacaktır. İsterseniz tek tıkla WhatsApp’tan da iletebilirsiniz.
                    </p>

                    <dl className="mt-5 grid grid-cols-1 gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-xs text-[#64748B]">Ad Soyad</dt>
                        <dd className="font-semibold text-[#0A0A0A]">{submittedData.fullName}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#64748B]">Telefon</dt>
                        <dd className="font-semibold text-[#0A0A0A]">{submittedData.phone}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#64748B]">Cihaz</dt>
                        <dd className="font-semibold text-[#0A0A0A]">{submittedData.deviceType}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#64748B]">Marka</dt>
                        <dd className="font-semibold text-[#0A0A0A]">{submittedData.brand}</dd>
                      </div>
                    </dl>

                    <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                      <a
                        href={buildWhatsAppLink(submittedData)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#0052CC] px-6 text-sm font-bold text-white transition-colors hover:bg-[#003D99]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Bilgileri WhatsApp ile Gönder</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 text-sm font-bold text-[#0A0A0A] transition-colors hover:border-[#0052CC] hover:text-[#0052CC]"
                      >
                        <RotateCcw className="h-4 w-4" />
                        <span>Yeni Talep</span>
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#0A0A0A]">
                      Hızlı Servis Talep Formu
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#64748B]">
                      Cihazınızı seçin, iletişim bilgilerinizi bırakın.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                      <AnimatePresence>
                        {errorMessage && (
                          <motion.div
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            role="alert"
                            className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700"
                          >
                            {errorMessage}
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Clean Device Category Switch + Icon Buttons */}
                      <div>
                        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                          <label className="text-xs font-bold text-[#0A0A0A]">Cihaz Türü *</label>
                          <div className="inline-flex rounded-full border border-[#E2E8F0] bg-[#F8FAFC] p-0.5">
                            {FORM_GROUPS.map((g) => {
                              const active = deviceGroup === g;
                              return (
                                <button
                                  key={g}
                                  type="button"
                                  onClick={() => handleGroupSwitch(g)}
                                  className={`relative rounded-full px-3.5 py-1 text-[11px] font-bold transition-colors ${
                                    active ? 'text-white' : 'text-[#475569] hover:text-[#0052CC]'
                                  }`}
                                >
                                  {active && (
                                    <motion.span
                                      layoutId="contactDeviceGroupTab"
                                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                      className="absolute inset-0 rounded-full bg-[#0052CC]"
                                    />
                                  )}
                                  <span className="relative z-10">
                                    {g === 'Beyaz Eşya & Soğutma'
                                      ? 'Beyaz Eşya'
                                      : 'Küçük Ev Aletleri'}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <AnimatePresence mode="wait">
                          <motion.div
                            key={deviceGroup}
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            transition={{ duration: 0.16 }}
                            className="grid grid-cols-2 gap-2 sm:grid-cols-3"
                          >
                            {visibleDevices.map((service) => {
                              const Icon = APPLIANCE_ICON_MAP[service.iconName];
                              const active = formData.deviceType === service.deviceOption;
                              return (
                                <motion.button
                                  key={service.id}
                                  type="button"
                                  whileTap={{ scale: 0.98 }}
                                  onClick={() =>
                                    setFormData((prev) => ({
                                      ...prev,
                                      deviceType: service.deviceOption,
                                    }))
                                  }
                                  className={`flex items-center gap-2 rounded-xl border px-2.5 py-2.5 text-left text-[11px] font-bold leading-tight transition-colors sm:px-3 sm:text-xs ${
                                    active
                                      ? 'border-[#0052CC] bg-[#EFF6FF] text-[#0052CC]'
                                      : 'border-[#E2E8F0] bg-white text-[#334155] hover:border-[#CBD5E1] hover:bg-[#F8FAFC]'
                                  }`}
                                >
                                  <Icon className="h-4 w-4 shrink-0 text-[#0052CC]" strokeWidth={1.8} />
                                  <span>{service.shortLabel}</span>
                                </motion.button>
                              );
                            })}
                          </motion.div>
                        </AnimatePresence>
                      </div>

                      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                        <input
                          name="fullName"
                          type="text"
                          required
                          autoComplete="name"
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="Ad Soyad *"
                          aria-label="Ad Soyad"
                          className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-sm text-[#0A0A0A] placeholder:text-[#64748B] transition-all focus:border-[#0052CC] focus:bg-white focus:ring-4 focus:ring-[#0052CC]/10 focus:outline-none"
                        />
                        <input
                          name="phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Telefon (05XX XXX XX XX) *"
                          aria-label="Telefon Numarası"
                          className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-sm text-[#0A0A0A] placeholder:text-[#64748B] transition-all focus:border-[#0052CC] focus:bg-white focus:ring-4 focus:ring-[#0052CC]/10 focus:outline-none"
                        />
                      </div>

                      <input
                        name="brand"
                        type="text"
                        required
                        value={formData.brand}
                        onChange={handleChange}
                        placeholder="Cihaz Markası * (Örn: Arçelik, Bosch, Dyson, Philips)"
                        aria-label="Cihaz Markası"
                        className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-sm text-[#0A0A0A] placeholder:text-[#64748B] transition-all focus:border-[#0052CC] focus:bg-white focus:ring-4 focus:ring-[#0052CC]/10 focus:outline-none"
                      />

                      <textarea
                        name="issue"
                        rows={3}
                        value={formData.issue}
                        onChange={handleChange}
                        placeholder="Kısa arıza açıklaması ve ilçeniz (Örn: Atakum, buzdolabı soğutmuyor)"
                        aria-label="Kısa Arıza Açıklaması"
                        className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0A0A0A] placeholder:text-[#64748B] transition-all focus:border-[#0052CC] focus:bg-white focus:ring-4 focus:ring-[#0052CC]/10 focus:outline-none"
                      />

                      <motion.button
                        type="submit"
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        className="btn-sheen inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0052CC] px-8 text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(0,82,204,0.5)] transition-colors hover:bg-[#003D99] sm:w-auto"
                      >
                        <Send className="h-4 w-4" />
                        <span>Servis Talebi Oluştur</span>
                      </motion.button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

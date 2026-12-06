import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CONTACT_INFO, HERO_STATS, SERVICES, type ServiceGroup } from '../data/siteData';
import { getBusinessStatus } from '../utils/businessHours';
import { APPLIANCE_ICON_MAP } from './ApplianceIcons';

interface HeroProps {
  onQuickSelectDevice: (deviceOption: string) => void;
}

const HERO_PICKER_GROUPS: ServiceGroup[] = ['Beyaz Eşya & Soğutma', 'Küçük Ev Aletleri'];

export const Hero: React.FC<HeroProps> = ({ onQuickSelectDevice }) => {
  const [pickerGroup, setPickerGroup] = useState<ServiceGroup>('Beyaz Eşya & Soğutma');
  const [status, setStatus] = useState(() => getBusinessStatus());
  const pickerServices = SERVICES.filter((s) => s.group === pickerGroup);

  useEffect(() => {
    const id = window.setInterval(() => setStatus(getBusinessStatus()), 60000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white pb-10 pt-6 sm:pb-20 sm:pt-14 lg:pb-22 lg:pt-16">
      {/* Ultra-Subtle Calm Top Ambient Tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 68% 45% at 50% 0%, rgba(0, 82, 204, 0.06), transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Centered Calm Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          {/* Live Status & Samsun Location Pill (Compact Single-Line on Mobile, Full on Desktop) */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-bold sm:px-3.5 sm:py-1.5 sm:text-xs ${
                status.isOpen
                  ? 'border-emerald-200 bg-emerald-50/90 text-emerald-800'
                  : 'border-amber-200 bg-amber-50/90 text-amber-900'
              }`}
            >
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                {status.isOpen && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                )}
                <span
                  className={`relative inline-flex h-2 w-2 rounded-full ${
                    status.isOpen ? 'bg-emerald-500' : 'bg-amber-500'
                  }`}
                />
              </span>
              <span className="sm:hidden">{status.shortLabel}</span>
              <span className="hidden sm:inline">{status.heroLabel}</span>
            </span>

            <span className="hidden items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#475569] sm:inline-flex">
              <MapPin className="h-3.5 w-3.5 text-[#0052CC]" />
              <span>Atakum • Samsun</span>
            </span>
          </div>

          <h1 className="mt-4 font-display text-[30px] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0A0A0A] sm:mt-6 sm:text-5xl sm:leading-[1.08] lg:text-[56px]">
            Beyaz Eşya &amp; Soğutmada{' '}
            <span className="text-[#0052CC]">Aynı Gün Garantili</span> Teknik Servis
          </h1>

          <p className="mx-auto mt-3.5 max-w-2xl text-[14.5px] leading-relaxed text-[#475569] sm:mt-5 sm:text-lg">
            Samsun Atakum merkezli uzman ekibimizle tüm marka beyaz eşya, klima, ticari dolap ve
            küçük ev aletlerinde şeffaf fiyatlı ve 1 yıl garantili yerinde onarım.
          </p>

          {/* Clean Primary CTA Row (Full-Width App Buttons on Mobile, Centered Pills on Desktop) */}
          <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
            <a
              href="#servis-talebi"
              className="btn-sheen group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0052CC] px-7 text-sm font-bold text-white shadow-[0_12px_28px_-10px_rgba(0,82,204,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#003D99] sm:w-auto"
            >
              <span>Servis Talebi Oluştur</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <div className="grid grid-cols-2 gap-2.5 sm:contents">
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-3 text-[13px] font-bold text-[#0A0A0A] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0052CC] hover:text-[#0052CC] sm:h-12 sm:gap-2 sm:px-6 sm:text-sm"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#0052CC]" />
                <span className="whitespace-nowrap">{CONTACT_INFO.phoneDisplay}</span>
              </a>

              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-[13px] font-bold text-[#0A0A0A] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0052CC]/40 hover:bg-white hover:text-[#0052CC] sm:h-12 sm:gap-2 sm:px-5 sm:text-sm"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#0052CC]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Subtle Inline Trust Signals */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] font-semibold text-[#64748B] sm:mt-5 sm:gap-x-5 sm:gap-y-1.5 sm:text-xs">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0052CC]" />
              <span>1 Yıl Parça &amp; İşçilik Garantisi</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#0052CC]" />
              <span>Onayınız Alınmadan İşlem Yapılmaz</span>
            </span>
          </div>
        </motion.div>

        {/* Minimal Quick Device Picker Dock (Compact 3x2 App Grid on Mobile, Single-Row 6 on Desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 sm:mt-10 sm:p-5"
        >
          <div className="mb-3 flex flex-col items-stretch justify-between gap-2.5 sm:mb-3.5 sm:flex-row sm:items-center sm:gap-3">
            <div className="text-center sm:text-left">
              <p className="font-display text-sm font-extrabold text-[#0A0A0A]">
                Hızlı Arıza Kaydı — Cihazınızı Seçin
              </p>
              <p className="hidden text-xs text-[#64748B] sm:block">
                Cihazınıza tıklayın, aşağıdaki servis formu otomatik seçili gelsin.
              </p>
            </div>

            <div className="grid w-full grid-cols-2 gap-1 rounded-full border border-[#E2E8F0] bg-white p-1 sm:w-auto">
              {HERO_PICKER_GROUPS.map((group) => {
                const active = pickerGroup === group;
                return (
                  <button
                    key={group}
                    type="button"
                    onClick={() => setPickerGroup(group)}
                    className={`relative rounded-full px-3 py-1.5 text-xs font-bold transition-colors sm:px-3.5 ${
                      active ? 'text-white' : 'text-[#475569] hover:text-[#0052CC]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="heroPickerTab"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#0052CC]"
                      />
                    )}
                    <span className="relative z-10 whitespace-nowrap">
                      {group === 'Beyaz Eşya & Soğutma' ? 'Beyaz Eşya' : 'Küçük Ev Aletleri'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={pickerGroup}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.16 }}
              className="grid grid-cols-3 gap-2 lg:grid-cols-6"
            >
              {pickerServices.map((service) => {
                const Icon = APPLIANCE_ICON_MAP[service.iconName];
                return (
                  <a
                    key={service.id}
                    href="#servis-talebi"
                    onClick={() => onQuickSelectDevice(service.deviceOption)}
                    className="group flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-[#E2E8F0] bg-white px-2 py-3 text-center transition-all duration-150 active:scale-[0.97] hover:-translate-y-0.5 hover:border-[#0052CC] hover:bg-[#0052CC] hover:text-white hover:shadow-[0_10px_24px_-12px_rgba(0,82,204,0.5)] sm:gap-2 sm:px-3 sm:py-3.5"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0052CC] transition-colors group-hover:bg-white/20 group-hover:text-white sm:h-9 sm:w-9">
                      <Icon className="h-4.5 w-4.5 sm:h-5 sm:w-5" strokeWidth={1.8} />
                    </span>
                    <span className="text-[11px] font-bold leading-tight text-[#0A0A0A] group-hover:text-white sm:text-xs">
                      {service.shortLabel}
                    </span>
                  </a>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Quiet Minimal 4-Metric Strip (Clean 2x2 Cards on Mobile, Hairline Row on Desktop) */}
        <div className="mt-6 grid grid-cols-2 gap-2.5 text-center sm:mt-8 sm:grid-cols-4 sm:gap-0 sm:gap-y-4 sm:divide-x sm:divide-[#E2E8F0] sm:border-t sm:border-[#E2E8F0] sm:pt-6">
          {HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-3 sm:rounded-none sm:border-0 sm:bg-transparent sm:py-0"
            >
              <p className="font-display text-lg font-extrabold tracking-tight text-[#0A0A0A] sm:text-xl">
                {stat.value}
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-[#64748B] sm:text-xs">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

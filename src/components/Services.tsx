import React, { useState } from 'react';
import { ArrowUpRight, Phone, CheckCircle2, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CONTACT_INFO, SERVICES, type ServiceGroup } from '../data/siteData';
import { APPLIANCE_ICON_MAP } from './ApplianceIcons';
import { ApplianceBackdrop } from './ApplianceBackdrop';
import { Reveal } from './Reveal';

interface ServicesProps {
  onSelectDevice: (deviceOption: string) => void;
}

const SERVICE_TABS: ServiceGroup[] = ['Beyaz Eşya & Soğutma', 'Küçük Ev Aletleri'];

export const Services: React.FC<ServicesProps> = ({ onSelectDevice }) => {
  const [activeGroup, setActiveGroup] = useState<ServiceGroup>('Beyaz Eşya & Soğutma');
  const [activeId, setActiveId] = useState<string>(SERVICES[0].id);

  const groupServices = SERVICES.filter((s) => s.group === activeGroup);
  const activeService =
    groupServices.find((s) => s.id === activeId) ?? groupServices[0] ?? SERVICES[0];
  const ActiveIcon = APPLIANCE_ICON_MAP[activeService.iconName];

  const handleGroupChange = (nextGroup: ServiceGroup) => {
    setActiveGroup(nextGroup);
    const firstInGroup = SERVICES.find((s) => s.group === nextGroup);
    if (firstInGroup) setActiveId(firstInGroup.id);
  };

  return (
    <section
      id="hizmetlerimiz"
      className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] py-11 sm:py-16 lg:py-20"
    >
      {/* Industry-Specific Appliance & Cooling Blueprint Backdrop */}
      <ApplianceBackdrop variant="services" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-6 flex flex-col justify-between gap-4 sm:mb-10 sm:gap-5 lg:flex-row lg:items-end">
            <div className="text-center lg:text-left">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#0052CC] sm:text-xs">
                Hizmetlerimiz
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#0A0A0A] sm:mt-2 sm:text-4xl">
                Cihazınızı Seçin, Çözümü Görün
              </h2>
            </div>

            {/* Clean 2-Tab Switcher (Full-Width on Mobile, Auto-Fit on Desktop) */}
            <div className="grid w-full grid-cols-2 items-center gap-1 rounded-full border border-[#E2E8F0] bg-white p-1 sm:inline-flex sm:w-fit sm:bg-[#F8FAFC]">
              {SERVICE_TABS.map((tab) => {
                const isSelected = activeGroup === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => handleGroupChange(tab)}
                    className={`relative rounded-full px-3 py-2 text-[11.5px] font-bold transition-colors sm:px-5 sm:text-[13px] ${
                      isSelected ? 'text-white' : 'text-[#475569] hover:text-[#0052CC]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="serviceFilterPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#0052CC]"
                      />
                    )}
                    <span className="relative z-10 whitespace-nowrap">{tab}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Mobile: Compact 3x2 Icon Grid Above Detail Card | Desktop: Exact 5/7 Split Glass Explorer */}
        <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left List (Compact 3x2 Grid on <lg, Vertical Glass List on lg+) */}
          <div className="lg:col-span-5">
            <div className="glass-sheet grid h-full grid-cols-3 gap-1.5 rounded-3xl p-2 sm:p-2.5 lg:flex lg:flex-col lg:gap-1.5">
              {groupServices.map((service) => {
                const Icon = APPLIANCE_ICON_MAP[service.iconName];
                const isActive = service.id === activeService.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setActiveId(service.id)}
                    className={`relative flex w-full flex-col items-center justify-center gap-1.5 rounded-2xl px-2 py-2.5 text-center transition-colors lg:flex-row lg:justify-between lg:gap-3 lg:px-4 lg:py-3 lg:text-left ${
                      isActive ? 'text-white' : 'text-[#0A0A0A] hover:bg-white/70'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeServiceBg"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-2xl bg-[#0052CC]"
                      />
                    )}

                    <div className="relative z-10 flex flex-col items-center gap-1.5 lg:flex-row lg:gap-3">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl lg:h-9 lg:w-9 ${
                          isActive ? 'bg-white/20 text-white' : 'bg-white text-[#0052CC]'
                        }`}
                      >
                        <Icon className="h-4.5 w-4.5 lg:h-5 lg:w-5" strokeWidth={1.8} />
                      </span>
                      <span className="font-display text-[11px] font-bold leading-tight lg:hidden">
                        {service.shortLabel}
                      </span>
                      <span className="hidden font-display text-sm font-bold lg:inline">
                        {service.title}
                      </span>
                    </div>

                    <ChevronRight
                      className={`relative z-10 hidden h-4 w-4 shrink-0 lg:block ${
                        isActive ? 'text-white' : 'text-[#94A3B8]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Clean Detail Card */}
          <div className="lg:col-span-7">
            <div className="glass-sheet flex h-full flex-col justify-between rounded-3xl p-5 sm:p-9">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3.5 sm:block">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0052CC] text-white sm:h-12 sm:w-12">
                        <ActiveIcon className="h-5.5 w-5.5 sm:h-6 sm:w-6" strokeWidth={1.8} />
                      </div>
                      <h3 className="font-display text-xl font-extrabold leading-tight text-[#0A0A0A] sm:mt-5 sm:text-2xl">
                        {activeService.title}
                      </h3>
                    </div>

                    <p className="mt-3 text-[13.5px] leading-relaxed text-[#334155] sm:mt-2.5 sm:text-base">
                      {activeService.description}
                    </p>

                    <div className="mt-4 grid grid-cols-1 gap-2 sm:mt-6 sm:grid-cols-2 sm:gap-2.5">
                      {activeService.faults.map((fault) => (
                        <div
                          key={fault}
                          className="flex items-center gap-2 rounded-2xl bg-white/85 px-3.5 py-2.5 text-[13px] font-semibold text-[#0A0A0A] sm:gap-2.5 sm:px-4 sm:py-3 sm:text-sm"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0052CC]" strokeWidth={2} />
                          <span>{fault}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-col gap-2.5 border-t border-white/60 pt-4 sm:mt-7 sm:flex-row sm:gap-3 sm:pt-5">
                    <a
                      href="#servis-talebi"
                      onClick={() => onSelectDevice(activeService.deviceOption)}
                      className="btn-sheen group inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#0052CC] px-6 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#003D99]"
                    >
                      <span>Bu Cihaz İçin Servis Çağır</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white/85 px-6 text-sm font-semibold text-[#0A0A0A] transition-all hover:-translate-y-0.5 hover:bg-white"
                    >
                      <Phone className="h-4 w-4 text-[#0052CC]" />
                      <span>Hemen Ara</span>
                    </a>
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

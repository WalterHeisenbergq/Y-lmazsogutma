import React from 'react';
import type { ServiceItem } from '../data/siteData';

interface ApplianceIconProps {
  className?: string;
  strokeWidth?: number;
}

/** 1. Buzdolabı & Derin Dondurucu */
export const RefrigeratorIcon: React.FC<ApplianceIconProps> = ({
  className = 'h-5 w-5',
  strokeWidth = 1.75,
}) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="5" y="2.5" width="14" height="19" rx="2.5" />
    <line x1="5" y1="9.5" x2="19" y2="9.5" />
    <line x1="8.5" y1="5.5" x2="8.5" y2="7.2" />
    <line x1="8.5" y1="12.2" x2="8.5" y2="16.2" />
    <line x1="7.5" y1="21.5" x2="7.5" y2="22.5" />
    <line x1="16.5" y1="21.5" x2="16.5" y2="22.5" />
  </svg>
);

/** 2. Çamaşır & Kurutma Makinesi */
export const WashingMachineIcon: React.FC<ApplianceIconProps> = ({
  className = 'h-5 w-5',
  strokeWidth = 1.75,
}) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="3.5" y="2.5" width="17" height="19" rx="2.5" />
    <line x1="3.5" y1="7.2" x2="20.5" y2="7.2" />
    <line x1="6.5" y1="5" x2="9.5" y2="5" />
    <circle cx="15" cy="5" r="0.7" fill="currentColor" stroke="none" />
    <circle cx="17.5" cy="5" r="0.7" fill="currentColor" stroke="none" />
    <circle cx="12" cy="14.2" r="4.5" />
    <path d="M9 14.5c1-1 2-1 3 0s2 1 3 0" />
  </svg>
);

/** 3. Bulaşık Makinesi */
export const DishwasherIcon: React.FC<ApplianceIconProps> = ({
  className = 'h-5 w-5',
  strokeWidth = 1.75,
}) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="3.5" y="2.5" width="17" height="19" rx="2.5" />
    <line x1="3.5" y1="7.5" x2="20.5" y2="7.5" />
    <line x1="6.5" y1="5" x2="11" y2="5" />
    <circle cx="15" cy="5" r="0.7" fill="currentColor" stroke="none" />
    <circle cx="17.5" cy="5" r="0.7" fill="currentColor" stroke="none" />
    <line x1="6.5" y1="17.5" x2="17.5" y2="17.5" />
    <path d="M8.5 17.5a3.5 3.5 0 0 1 7 0" />
    <path d="M10.5 17.5a1.5 1.5 0 0 1 3 0" />
    <path d="M12 10.5v1.5M9.5 11.5l.8 1M14.5 11.5l-.8 1" />
  </svg>
);

/** 4. Klima */
export const AirConditionerIcon: React.FC<ApplianceIconProps> = ({
  className = 'h-5 w-5',
  strokeWidth = 1.75,
}) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="2.5" y="4" width="19" height="8.5" rx="2.2" />
    <line x1="6" y1="9.5" x2="18" y2="9.5" />
    <circle cx="17.5" cy="6.7" r="0.8" fill="currentColor" stroke="none" />
    <path d="M7.5 15.5c0 1.4-1.2 2.2-1.2 3.5" />
    <path d="M12 15.5c0 1.4-1.2 2.2-1.2 3.5" />
    <path d="M16.5 15.5c0 1.4-1.2 2.2-1.2 3.5" />
  </svg>
);

/** 5. Fırın, Ocak & Ankastre */
export const OvenIcon: React.FC<ApplianceIconProps> = ({
  className = 'h-5 w-5',
  strokeWidth = 1.75,
}) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="3.5" y="3" width="17" height="18" rx="2.5" />
    <line x1="3.5" y1="8" x2="20.5" y2="8" />
    <circle cx="7.5" cy="5.5" r="0.8" fill="currentColor" stroke="none" />
    <circle cx="10.5" cy="5.5" r="0.8" fill="currentColor" stroke="none" />
    <circle cx="13.5" cy="5.5" r="0.8" fill="currentColor" stroke="none" />
    <circle cx="16.5" cy="5.5" r="0.8" fill="currentColor" stroke="none" />
    <line x1="8" y1="10.5" x2="16" y2="10.5" />
    <rect x="6.5" y="12.5" width="11" height="6" rx="1.2" />
  </svg>
);

/** 6. Ticari Soğutma & Cam Kapaklı Dolap */
export const CommercialChillerIcon: React.FC<ApplianceIconProps> = ({
  className = 'h-5 w-5',
  strokeWidth = 1.75,
}) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="4" y="2.5" width="16" height="19" rx="2" />
    <line x1="4" y1="6.2" x2="20" y2="6.2" />
    <line x1="4" y1="18" x2="20" y2="18" />
    <rect x="6.5" y="8.2" width="11" height="7.8" rx="1" />
    <line x1="6.5" y1="12.1" x2="17.5" y2="12.1" />
    <line x1="8" y1="19.8" x2="16" y2="19.8" />
  </svg>
);

/** 7. Elektrikli & Robot Süpürge */
export const VacuumIcon: React.FC<ApplianceIconProps> = ({
  className = 'h-5 w-5',
  strokeWidth = 1.75,
}) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    {/* Cordless upright vacuum cleaner */}
    <path d="M14.5 3.5l2.5 2.5-3.2 3.2-2.5-2.5 3.2-3.2Z" />
    <line x1="12.5" y1="8" x2="7.5" y2="17.5" />
    <path d="M4.5 18.5h7a1.5 1.5 0 0 1 1.5 1.5v1H3v-1a1.5 1.5 0 0 1 1.5-1.5Z" />
    <circle cx="16.5" cy="17.5" r="3" />
    <circle cx="16.5" cy="17.5" r="0.8" fill="currentColor" stroke="none" />
  </svg>
);

/** 8. Kahve & Espresso Makinesi */
export const CoffeeMakerIcon: React.FC<ApplianceIconProps> = ({
  className = 'h-5 w-5',
  strokeWidth = 1.75,
}) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M5 4.5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3.2a1.3 1.3 0 0 1-1.3 1.3H10V18h9v1.5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4.5Z" />
    <line x1="13.5" y1="9" x2="13.5" y2="11.2" />
    <path d="M11 13h5v3a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3Z" />
    <path d="M16 14h1.3a1.2 1.2 0 0 1 0 2.4H16" />
    <circle cx="8" cy="5.8" r="0.8" fill="currentColor" stroke="none" />
  </svg>
);

/** 9. Ütü & Buhar Kazanlı Ütü */
export const IronIcon: React.FC<ApplianceIconProps> = ({
  className = 'h-5 w-5',
  strokeWidth = 1.75,
}) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M9 7h8.5a2 2 0 0 1 2 2v8H3.5c0-4.2 3.2-6.8 7.5-6.8H19.5" />
    <line x1="3.5" y1="17" x2="20.5" y2="17" />
    <path d="M7 20.5v-1M11.5 20.5v-1M16 20.5v-1" />
    <line x1="13" y1="13.5" x2="16.5" y2="13.5" />
  </svg>
);

/** 10. Saç Kurutma & Şekillendirici */
export const HairDryerIcon: React.FC<ApplianceIconProps> = ({
  className = 'h-5 w-5',
  strokeWidth = 1.75,
}) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M4 6.5l10.5-2a4.5 4.5 0 0 1 0 9L4 11.5v-5Z" />
    <path d="M13 13.4l1.6 6.1a1.5 1.5 0 0 1-1.45 1.9h-.9a1.5 1.5 0 0 1-1.44-1.08L9.2 12.6" />
    <circle cx="14.2" cy="9" r="1.4" />
    <path d="M2 7.5h1M2 10.5h1" />
  </svg>
);

/** 11. Airfryer, Blender & Mutfak Robotu */
export const BlenderIcon: React.FC<ApplianceIconProps> = ({
  className = 'h-5 w-5',
  strokeWidth = 1.75,
}) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M7 3h10l-1.2 10.5H8.2L7 3Z" />
    <path d="M16.8 5.5h2a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-2.5" />
    <rect x="6.5" y="13.5" width="11" height="7" rx="2" />
    <circle cx="12" cy="17" r="1.2" />
    <line x1="9" y1="6.5" x2="11" y2="6.5" />
    <line x1="9.2" y1="9.5" x2="11.2" y2="9.5" />
  </svg>
);

/** 12. Mikrodalga & Su Isıtıcı */
export const MicrowaveIcon: React.FC<ApplianceIconProps> = ({
  className = 'h-5 w-5',
  strokeWidth = 1.75,
}) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="2.5" y="5" width="19" height="13.5" rx="2.2" />
    <rect x="5" y="7.5" width="10.5" height="8.5" rx="1.2" />
    <path d="M7.5 12c.8-1 1.6-1 2.4 0s1.6 1 2.4 0" />
    <circle cx="18.5" cy="9.5" r="0.8" fill="currentColor" stroke="none" />
    <circle cx="18.5" cy="12" r="0.8" fill="currentColor" stroke="none" />
    <line x1="17.8" y1="15" x2="19.2" y2="15" />
    <line x1="6" y1="18.5" x2="6" y2="20" />
    <line x1="18" y1="18.5" x2="18" y2="20" />
  </svg>
);

export const APPLIANCE_ICON_MAP: Record<
  ServiceItem['iconName'],
  React.FC<ApplianceIconProps>
> = {
  refrigerator: RefrigeratorIcon,
  washing: WashingMachineIcon,
  dishwasher: DishwasherIcon,
  ac: AirConditionerIcon,
  oven: OvenIcon,
  commercial: CommercialChillerIcon,
  vacuum: VacuumIcon,
  coffee: CoffeeMakerIcon,
  iron: IronIcon,
  hairDryer: HairDryerIcon,
  blender: BlenderIcon,
  microwave: MicrowaveIcon,
};

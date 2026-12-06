export interface BusinessStatus {
  isOpen: boolean;
  shortLabel: string;
  heroLabel: string;
}

/**
 * Computes real-time open/closed status for Yılmaz Soğutma (Samsun / Turkey UTC+3).
 * Mon–Sat: 08:30 – 21:00
 * Sunday : 10:00 – 18:00 (Acil Arıza Hattı)
 */
export function getBusinessStatus(now: Date = new Date()): BusinessStatus {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Europe/Istanbul',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '12');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const minutesOfDay = hour * 60 + minute;

  const isSunday = weekday === 'Sun';

  if (isSunday) {
    const open = minutesOfDay >= 10 * 60 && minutesOfDay < 18 * 60;
    if (open) {
      return {
        isOpen: true,
        shortLabel: 'Pazar Acil Hattı Açık (10:00 – 18:00)',
        heroLabel: 'Şu An Açığız (Pazar 10:00 – 18:00) • Samsun Acil Servis',
      };
    }
    return {
      isOpen: false,
      shortLabel: 'Mesai Dışı • Online Kayıt 7/24 Aktif',
      heroLabel: 'Mesai Dışı • Online Kayıt Bırakın, Yarın 08:30’da Arayalım',
    };
  }

  // Monday – Saturday: 08:30 – 21:00
  const open = minutesOfDay >= 8 * 60 + 30 && minutesOfDay < 21 * 60;
  if (open) {
    return {
      isOpen: true,
      shortLabel: 'Şu An Açığız (08:30 – 21:00)',
      heroLabel: 'Şu An Açığız (08:30 – 21:00) • Atakum & Samsun Aynı Gün Servis',
    };
  }

  const nextOpenText = weekday === 'Sat' && minutesOfDay >= 21 * 60 ? 'Yarın 10:00’da' : '08:30’da';
  return {
    isOpen: false,
    shortLabel: 'Mesai Dışı • Online Kayıt 7/24 Aktif',
    heroLabel: `Mesai Dışı • Online Kayıt Bırakın, ${nextOpenText} Sizi Arayalım`,
  };
}

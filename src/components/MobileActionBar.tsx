import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';

export const MobileActionBar: React.FC = () => {
  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 px-3 pb-3 pt-1 md:hidden"
      role="region"
      aria-label="Hızlı İletişim Çubuğu"
    >
      <div className="pointer-events-auto mx-auto grid max-w-md grid-cols-2 gap-2 rounded-full border border-[#E2E8F0]/90 bg-white/92 p-1.5 shadow-[0_14px_34px_-10px_rgba(15,23,42,0.22)] backdrop-blur-xl">
        <a
          href={CONTACT_INFO.phoneHref}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#0052CC] text-[13px] font-bold text-white shadow-[0_8px_18px_-6px_rgba(0,82,204,0.5)] transition-transform active:scale-[0.97]"
        >
          <Phone className="h-4 w-4" strokeWidth={2.2} />
          <span>Hemen Ara</span>
        </a>
        <a
          href={CONTACT_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] text-[13px] font-bold text-[#0A0A0A] transition-transform active:scale-[0.97]"
        >
          <MessageCircle className="h-4 w-4 text-[#0052CC]" strokeWidth={2.2} />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
};

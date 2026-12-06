import React from 'react';
import { ArrowUpRight, BookOpen, Calculator, Stethoscope, Wrench } from 'lucide-react';
import type { BlogHubTab } from './BlogPage';
import { Reveal } from './Reveal';

interface KnowledgeHubBannerProps {
  onOpenBlogTab: (tab: BlogHubTab) => void;
}

const HUB_SHORTCUTS: {
  tab: BlogHubTab;
  title: string;
  desc: string;
  badge: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  {
    tab: 'on-tespit',
    title: 'Hızlı Arıza Ön Tespit',
    desc: 'Cihaz ve belirtiyi seçin; olası nedeni ve şüpheli parçayı anında görün.',
    badge: '32 Senaryo',
    icon: Stethoscope,
  },
  {
    tab: 'hata-kodlari',
    title: 'Hata Kodları & İşaretler',
    desc: '30+ marka için 205 hata kodu ve 16 panel uyarı sembolü anlamı.',
    badge: '221 Kayıt',
    icon: Wrench,
  },
  {
    tab: 'hesaplayicilar',
    title: 'Akıllı Hesaplayıcılar',
    desc: 'Klima BTU, elektrik tasarrufu, kapasite seçici ve tamir/yeni kararı.',
    badge: '4 Araç',
    icon: Calculator,
  },
  {
    tab: 'yazilar',
    title: 'Ustadan Rehber & Sözlük',
    desc: '48 detaylı bakım yazısı ve 28 gerçek fotoğraflı teknik parça sözlüğü.',
    badge: '48 Yazı',
    icon: BookOpen,
  },
];

export const KnowledgeHubBanner: React.FC<KnowledgeHubBannerProps> = ({ onOpenBlogTab }) => {
  return (
    <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-11 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-6 flex flex-col justify-between gap-3 sm:mb-7 sm:flex-row sm:items-end sm:gap-4">
            <div className="max-w-2xl text-center sm:text-left">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#0052CC] sm:text-xs">
                Ücretsiz Bilgi &amp; Arıza Merkezi
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-3xl">
                Servis Çağırmadan Önce Kendiniz Kontrol Edin
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onOpenBlogTab('yazilar')}
              className="mx-auto inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-5 py-2 text-xs font-bold text-[#0A0A0A] transition-colors hover:border-[#0052CC] hover:text-[#0052CC] sm:mx-0 sm:py-2.5"
            >
              <span>Tüm Bilgi Merkezini Aç</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 lg:grid-cols-4">
          {HUB_SHORTCUTS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.tab}
                type="button"
                onClick={() => onOpenBlogTab(item.tab)}
                className="group flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-3.5 text-left transition-all duration-150 active:scale-[0.98] hover:-translate-y-0.5 hover:border-[#0052CC]/45 hover:shadow-[0_14px_30px_-18px_rgba(0,82,204,0.28)] sm:p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0052CC] transition-colors group-hover:bg-[#0052CC] group-hover:text-white sm:h-10 sm:w-10">
                      <Icon className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
                    </span>
                    <span className="rounded-full bg-[#F8FAFC] px-2 py-0.5 text-[10px] font-bold text-[#64748B] sm:px-2.5 sm:text-[11px]">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-[13px] font-extrabold leading-snug text-[#0A0A0A] transition-colors group-hover:text-[#0052CC] sm:mt-4 sm:text-sm">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-3 text-[11.5px] leading-relaxed text-[#475569] sm:mt-1.5 sm:line-clamp-none sm:text-xs">
                    {item.desc}
                  </p>
                </div>

                <span className="mt-3 inline-flex items-center gap-1 text-[11.5px] font-bold text-[#0052CC] sm:mt-4 sm:text-xs">
                  <span>İncele</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

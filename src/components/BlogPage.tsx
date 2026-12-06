import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  BookText,
  Calculator,
  CalendarDays,
  CheckCircle2,
  CheckSquare,
  Clock,
  Home,
  Info,
  Phone,
  Scale,
  Search,
  Square,
  Stethoscope,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  APPLIANCE_GLOSSARY,
  BLOG_ARTICLES,
  MAINTENANCE_SCHEDULE,
  PRE_SERVICE_CHECKLIST_BY_DEVICE,
  type BlogArticle,
  type BlogArticleCategory,
  type GlossaryCategory,
  type GlossaryTerm,
} from '../data/blogData';
import { ERROR_CODES, FAULT_SIGNS } from '../data/errorCodesData';
import { CONTACT_INFO } from '../data/siteData';
import { APPLIANCE_ICON_MAP } from './ApplianceIcons';
import { ApplianceCapacityCalculator } from './ApplianceCapacityCalculator';
import { BtuCalculator } from './BtuCalculator';
import { EnergySavingsCalculator } from './EnergySavingsCalculator';
import { ErrorCodeLookup } from './ErrorCodeLookup';
import { QuickDiagnosis, type FormPrefill } from './QuickDiagnosis';
import { RepairVsReplaceCalculator } from './RepairVsReplaceCalculator';

export type BlogHubTab =
  | 'yazilar'
  | 'hata-kodlari'
  | 'hesaplayicilar'
  | 'on-tespit'
  | 'parca-sozlugu';

interface BlogPageProps {
  initialTab?: BlogHubTab;
  onTabChange?: (tab: BlogHubTab) => void;
  onBackHome: () => void;
  onRequestService: (prefill: FormPrefill) => void;
}

type BlogCategory = 'Tümü' | BlogArticleCategory;
const CATEGORIES: BlogCategory[] = [
  'Tümü',
  'Soğutma',
  'Beyaz Eşya',
  'Klima',
  'Küçük Ev Aletleri',
  'Güvenlik & Enerji',
];

type GlossaryFilter = 'Tümü' | GlossaryCategory;
const GLOSSARY_CATEGORIES: GlossaryFilter[] = [
  'Tümü',
  'Soğutma & Klima',
  'Çamaşır & Bulaşık',
  'Fırın & Küçük Aletler',
];

type CalculatorSubTab = 'btu' | 'savings' | 'capacity' | 'repair-vs-replace';
type DiagnosticSubTab = 'diagnosis' | 'checklist' | 'calendar';

export const BlogPage: React.FC<BlogPageProps> = ({
  initialTab = 'yazilar',
  onTabChange,
  onBackHome,
  onRequestService,
}) => {
  const [activeHubTab, setActiveHubTab] = useState<BlogHubTab>(initialTab);
  const [calcTab, setCalcTab] = useState<CalculatorSubTab>('btu');
  const [diagTab, setDiagTab] = useState<DiagnosticSubTab>('diagnosis');

  // Articles state
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>('Tümü');
  const [articleQuery, setArticleQuery] = useState<string>('');
  const [articleLimit, setArticleLimit] = useState<number>(9);
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  // Pre-service checklist & maintenance schedule state
  const [checkDeviceId, setCheckDeviceId] = useState<string>(PRE_SERVICE_CHECKLIST_BY_DEVICE[0].id);
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [activeScheduleId, setActiveScheduleId] = useState<string>(MAINTENANCE_SCHEDULE[0].id);

  // Visual parts glossary state
  const [glossaryCategory, setGlossaryCategory] = useState<GlossaryFilter>('Tümü');
  const [glossaryQuery, setGlossaryQuery] = useState<string>('');
  const [showAllGlossary, setShowAllGlossary] = useState<boolean>(false);
  const [activePart, setActivePart] = useState<GlossaryTerm | null>(null);

  const hubContentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setActiveHubTab(initialTab);
  }, [initialTab]);

  const handleSelectHubTab = (tab: BlogHubTab, scrollToContent = true) => {
    setActiveHubTab(tab);
    onTabChange?.(tab);
    if (scrollToContent && hubContentRef.current) {
      const top = hubContentRef.current.getBoundingClientRect().top + window.scrollY - 92;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  };

  const activeCheckGroup =
    PRE_SERVICE_CHECKLIST_BY_DEVICE.find((g) => g.id === checkDeviceId) ??
    PRE_SERVICE_CHECKLIST_BY_DEVICE[0];
  const checkedInGroupCount = activeCheckGroup.checks.filter((c) =>
    checkedIds.includes(c.id),
  ).length;
  const activeSchedule =
    MAINTENANCE_SCHEDULE.find((s) => s.id === activeScheduleId) ?? MAINTENANCE_SCHEDULE[0];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activePart) setActivePart(null);
        else if (activeArticle) setActiveArticle(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArticle, activePart]);

  const visibleArticles = useMemo(() => {
    const q = articleQuery.trim().toLowerCase();
    return BLOG_ARTICLES.filter((a) => {
      const catOk = selectedCategory === 'Tümü' || a.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.highlights.some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, articleQuery]);

  const visibleGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    return APPLIANCE_GLOSSARY.filter((g) => {
      const catOk = glossaryCategory === 'Tümü' || g.category === glossaryCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        g.term.toLowerCase().includes(q) ||
        g.device.toLowerCase().includes(q) ||
        g.explanation.toLowerCase().includes(q) ||
        g.symptom.toLowerCase().includes(q)
      );
    });
  }, [glossaryCategory, glossaryQuery]);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const HUB_TABS: {
    id: BlogHubTab;
    label: string;
    count?: string;
    icon: React.FC<{ className?: string }>;
  }[] = [
    { id: 'yazilar', label: 'Rehber Yazıları', count: String(BLOG_ARTICLES.length), icon: BookOpen },
    {
      id: 'hata-kodlari',
      label: 'Hata Kodları & İşaretler',
      count: String(ERROR_CODES.length + FAULT_SIGNS.length),
      icon: Wrench,
    },
    { id: 'hesaplayicilar', label: 'Hesaplayıcılar', count: '4', icon: Calculator },
    { id: 'on-tespit', label: 'Ön Tespit & Bakım', count: '3 Araç', icon: Stethoscope },
    {
      id: 'parca-sozlugu',
      label: 'Görsel Parça Sözlüğü',
      count: String(APPLIANCE_GLOSSARY.length),
      icon: BookText,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* 1. Clean Knowledge Center Hero */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] pb-6 pt-6 sm:pb-10 sm:pt-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-bold text-[#0A0A0A] transition-colors hover:border-[#0052CC] hover:text-[#0052CC]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Ana Sayfaya Dön</span>
          </button>

          <div className="mt-4 max-w-3xl sm:mt-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#0052CC] sm:px-3.5 sm:text-[11px]">
              <BookOpen className="h-3.5 w-3.5" />
              Yılmaz Soğutma Bilgi &amp; Araç Merkezi
            </span>
            <h1 className="mt-2.5 font-display text-[26px] font-extrabold leading-tight tracking-tight text-[#0A0A0A] sm:mt-3 sm:text-5xl">
              Rehber, Hata Kodları &amp; Akıllı Hesaplayıcılar
            </h1>
            <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#475569] sm:mt-3.5 sm:text-base">
              Aradığınız bilgiye karmaşa olmadan tek tıkla ulaşın: {BLOG_ARTICLES.length} usta
              rehberi, {ERROR_CODES.length + FAULT_SIGNS.length} hata kodu &amp; panel işareti, 4
              akıllı beyaz eşya hesaplayıcısı, hızlı arıza ön tespit asistanı ve{' '}
              {APPLIANCE_GLOSSARY.length} görselli teknik parça sözlüğü.
            </p>
          </div>

          {/* 5 Working Primary Hub Tabs (Horizontal Swipeable Rail on Mobile, Wrapped Pills on Desktop) */}
          <div
            role="tablist"
            aria-label="Bilgi Merkezi Bölümleri"
            className="no-scrollbar -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-1 sm:mt-7 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0"
          >
            {HUB_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeHubTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectHubTab(tab.id, true)}
                  className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition-all sm:py-2.5 ${
                    isActive
                      ? 'bg-[#0052CC] text-white shadow-[0_8px_20px_-8px_rgba(0,82,204,0.6)]'
                      : 'border border-[#CBD5E1] bg-white text-[#0A0A0A] hover:border-[#0052CC] hover:text-[#0052CC]'
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-white' : 'text-[#0052CC]'}`} />
                  <span>{tab.label}</span>
                  {tab.count && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                        isActive ? 'bg-white/20 text-white' : 'bg-[#F1F5F9] text-[#64748B]'
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Hub Content Stage */}
      <div ref={hubContentRef} id="blog-hub-content">
        <AnimatePresence mode="wait">
          {/* =============================================================== */}
          {/* HUB TAB 1: 48 REHBER YAZISI                                     */}
          {/* =============================================================== */}
          {activeHubTab === 'yazilar' && (
            <motion.section
              key="tab-yazilar"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="border-b border-[#E2E8F0] bg-white py-14 lg:py-16"
            >
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#0052CC]">
                      Ustadan Pratik Rehber
                    </p>
                    <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#0A0A0A] sm:text-3xl">
                      Arıza, Bakım &amp; Tasarruf Yazıları ({visibleArticles.length})
                    </h2>
                  </div>

                  {/* Article Search Bar */}
                  <div className="relative flex w-full items-center rounded-full border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-1 focus-within:border-[#0052CC] focus-within:bg-white lg:w-80">
                    <Search className="h-4 w-4 shrink-0 text-[#0052CC]" />
                    <input
                      type="text"
                      value={articleQuery}
                      onChange={(e) => setArticleQuery(e.target.value)}
                      placeholder="Yazılarda ara (klima, buz, kireç...)"
                      aria-label="Blog yazılarında ara"
                      className="h-9 w-full bg-transparent px-2.5 text-xs font-medium text-[#0A0A0A] placeholder:text-[#64748B] focus:outline-none"
                    />
                    {articleQuery && (
                      <button
                        type="button"
                        onClick={() => setArticleQuery('')}
                        aria-label="Temizle"
                        className="text-[#64748B] hover:text-[#0A0A0A]"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Category Filter Pills (Swipeable on Mobile, Wrapped on Desktop) */}
                <div className="no-scrollbar -mx-4 mb-6 flex gap-1.5 overflow-x-auto px-4 pb-1 sm:mb-7 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0">
                  {CATEGORIES.map((cat) => {
                    const count =
                      cat === 'Tümü'
                        ? BLOG_ARTICLES.length
                        : BLOG_ARTICLES.filter((a) => a.category === cat).length;
                    const isActive = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          setSelectedCategory(cat);
                          setArticleLimit(9);
                        }}
                        className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                          isActive
                            ? 'bg-[#0052CC] text-white'
                            : 'bg-[#F8FAFC] text-[#475569] hover:bg-[#EFF6FF] hover:text-[#0052CC]'
                        }`}
                      >
                        <span>{cat}</span>
                        <span
                          className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                            isActive ? 'bg-white/20 text-white' : 'bg-white text-[#64748B]'
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {visibleArticles.length === 0 ? (
                  <div className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-8 text-center">
                    <p className="text-sm font-bold text-[#0A0A0A]">
                      Aradığınız konuda yazı bulunamadı.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setArticleQuery('');
                        setSelectedCategory('Tümü');
                        setArticleLimit(9);
                      }}
                      className="mt-3 text-xs font-bold text-[#0052CC] hover:underline"
                    >
                      Tüm yazıları göster
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                      {(articleQuery.trim()
                        ? visibleArticles
                        : visibleArticles.slice(0, articleLimit)
                      ).map((article) => {
                        const Icon = APPLIANCE_ICON_MAP[article.iconName];
                        return (
                          <article
                            key={article.id}
                            onClick={() => setActiveArticle(article)}
                            className="group flex cursor-pointer flex-col justify-between rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#CBD5E1] hover:bg-white hover:shadow-[0_14px_32px_-16px_rgba(15,23,42,0.12)]"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#0052CC]">
                                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                                </span>
                                <div className="flex items-center gap-2 text-[11px] font-semibold text-[#64748B]">
                                  <span className="rounded-full border border-[#E2E8F0] bg-white px-2.5 py-0.5 text-[#0052CC]">
                                    {article.category}
                                  </span>
                                  <span className="inline-flex items-center gap-1">
                                    <Clock className="h-3 w-3" />
                                    {article.readTime}
                                  </span>
                                </div>
                              </div>

                              <h3 className="mt-4 font-display text-base font-extrabold leading-snug text-[#0A0A0A] transition-colors group-hover:text-[#0052CC] sm:text-[17px]">
                                {article.title}
                              </h3>
                              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                                {article.excerpt}
                              </p>
                            </div>

                            <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-4">
                              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0052CC] group-hover:text-[#003D99]">
                                <span>Detaylı Oku</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </span>
                              <span className="text-[11px] text-[#94A3B8]">{article.date}</span>
                            </div>
                          </article>
                        );
                      })}
                    </div>

                    {!articleQuery.trim() && visibleArticles.length > 9 && (
                      <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
                        {articleLimit < visibleArticles.length && (
                          <>
                            <button
                              type="button"
                              onClick={() => setArticleLimit((prev) => prev + 12)}
                              className="inline-flex items-center gap-2 rounded-full bg-[#0052CC] px-6 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#003D99]"
                            >
                              <span>
                                Daha Fazla Yazı Göster (+
                                {Math.min(12, visibleArticles.length - articleLimit)})
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setArticleLimit(visibleArticles.length)}
                              className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 py-2.5 text-xs font-bold text-[#0A0A0A] transition-colors hover:border-[#0052CC] hover:text-[#0052CC]"
                            >
                              <span>Tümünü Göster ({visibleArticles.length})</span>
                            </button>
                          </>
                        )}
                        {articleLimit > 9 && (
                          <button
                            type="button"
                            onClick={() => setArticleLimit(9)}
                            className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 py-2.5 text-xs font-bold text-[#475569] transition-colors hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
                          >
                            <span>Listeyi Daralt</span>
                          </button>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>
            </motion.section>
          )}

          {/* =============================================================== */}
          {/* HUB TAB 2: HATA KODLARI & ARIZA İŞARETLERİ (221)                */}
          {/* =============================================================== */}
          {activeHubTab === 'hata-kodlari' && (
            <motion.div
              key="tab-hata-kodlari"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              <ErrorCodeLookup onPrefillForm={onRequestService} />
            </motion.div>
          )}

          {/* =============================================================== */}
          {/* HUB TAB 3: 4 AKILLI HESAPLAYICI                                 */}
          {/* =============================================================== */}
          {activeHubTab === 'hesaplayicilar' && (
            <motion.div
              key="tab-hesaplayicilar"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              {/* Clean Sub-Nav for the 4 Calculators */}
              <div className="border-b border-[#E2E8F0] bg-white py-5">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                    {(
                      [
                        {
                          id: 'btu',
                          title: 'Klima BTU Hesaplayıcı',
                          sub: '10–150+ m² kapasite & kW',
                          icon: Calculator,
                        },
                        {
                          id: 'savings',
                          title: 'Elektrik & Bakım Tasarrufu',
                          sub: 'Yıllık kWh ve TL avantajı',
                          icon: Zap,
                        },
                        {
                          id: 'capacity',
                          title: 'Beyaz Eşya Kapasite Seçici',
                          sub: 'Litre, kg ve kişilik önerisi',
                          icon: Home,
                        },
                        {
                          id: 'repair-vs-replace',
                          title: 'Tamir mi, Yeni Cihaz mı?',
                          sub: 'Maliyet & kalan ömür kararı',
                          icon: Scale,
                        },
                      ] as const
                    ).map((tool) => {
                      const ToolIcon = tool.icon;
                      const active = calcTab === tool.id;
                      return (
                        <button
                          key={tool.id}
                          type="button"
                          onClick={() => setCalcTab(tool.id)}
                          className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                            active
                              ? 'border-[#0052CC] bg-[#EFF6FF]/80 shadow-xs'
                              : 'border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#CBD5E1] hover:bg-white'
                          }`}
                        >
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                              active
                                ? 'bg-[#0052CC] text-white'
                                : 'bg-white text-[#0052CC] ring-1 ring-[#E2E8F0]'
                            }`}
                          >
                            <ToolIcon className="h-4.5 w-4.5" />
                          </span>
                          <div className="min-w-0">
                            <span
                              className={`block truncate font-display text-xs font-extrabold ${
                                active ? 'text-[#0052CC]' : 'text-[#0A0A0A]'
                              }`}
                            >
                              {tool.title}
                            </span>
                            <span className="mt-0.5 block truncate text-[11px] text-[#64748B]">
                              {tool.sub}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {calcTab === 'btu' && <BtuCalculator onRequestService={onRequestService} />}
              {calcTab === 'savings' && (
                <EnergySavingsCalculator onRequestService={onRequestService} />
              )}
              {calcTab === 'capacity' && (
                <ApplianceCapacityCalculator onRequestService={onRequestService} />
              )}
              {calcTab === 'repair-vs-replace' && (
                <RepairVsReplaceCalculator onRequestService={onRequestService} />
              )}
            </motion.div>
          )}

          {/* =============================================================== */}
          {/* HUB TAB 4: ÖN TESPİT, 60 SN KONTROL & BAKIM TAKVİMİ             */}
          {/* =============================================================== */}
          {activeHubTab === 'on-tespit' && (
            <motion.div
              key="tab-on-tespit"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              {/* Clean 3-Tool Sub-Nav */}
              <div className="border-b border-[#E2E8F0] bg-white py-5">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {(
                      [
                        {
                          id: 'diagnosis',
                          title: 'Hızlı Arıza Ön Tespit Asistanı',
                          sub: '7 cihaz • 32 senaryo & şüpheli parçalar',
                          icon: Stethoscope,
                        },
                        {
                          id: 'checklist',
                          title: '60 Saniyelik Servis Öncesi Kontrol',
                          sub: 'Boşuna servis ücreti ödemeden kontrol et',
                          icon: CheckSquare,
                        },
                        {
                          id: 'calendar',
                          title: 'Yıllık Periyodik Bakım Takvimi',
                          sub: 'Aylık, 3 aylık, 6 aylık & yıllık plan',
                          icon: CalendarDays,
                        },
                      ] as const
                    ).map((tool) => {
                      const ToolIcon = tool.icon;
                      const active = diagTab === tool.id;
                      return (
                        <button
                          key={tool.id}
                          type="button"
                          onClick={() => setDiagTab(tool.id)}
                          className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                            active
                              ? 'border-[#0052CC] bg-[#EFF6FF]/80 shadow-xs'
                              : 'border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#CBD5E1] hover:bg-white'
                          }`}
                        >
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                              active
                                ? 'bg-[#0052CC] text-white'
                                : 'bg-white text-[#0052CC] ring-1 ring-[#E2E8F0]'
                            }`}
                          >
                            <ToolIcon className="h-4.5 w-4.5" />
                          </span>
                          <div className="min-w-0">
                            <span
                              className={`block truncate font-display text-xs font-extrabold ${
                                active ? 'text-[#0052CC]' : 'text-[#0A0A0A]'
                              }`}
                            >
                              {tool.title}
                            </span>
                            <span className="mt-0.5 block truncate text-[11px] text-[#64748B]">
                              {tool.sub}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {diagTab === 'diagnosis' && <QuickDiagnosis onPrefillForm={onRequestService} />}

              {diagTab === 'checklist' && (
                <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-14 lg:py-16">
                  <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                      <div className="max-w-2xl">
                        <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#0052CC]">
                          Boşuna Servis Ücreti Ödemeyin
                        </p>
                        <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#0A0A0A] sm:text-3xl">
                          Servis Çağırmadan Önce 60 Saniyelik Kontrol
                        </h2>
                        <p className="mt-1.5 text-sm text-[#475569]">
                          Önce arızalı cihazınızı seçin, yalnızca o cihaza özel 4 hızlı kontrolü
                          işaretleyin.
                        </p>
                      </div>

                      <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-bold text-[#0A0A0A]">
                        <span className="text-[#0052CC]">
                          {checkedInGroupCount} / {activeCheckGroup.checks.length}
                        </span>
                        <span>{activeCheckGroup.label} Kontrolü</span>
                      </div>
                    </div>

                    <div className="rounded-3xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
                      <div className="mb-5 flex flex-wrap gap-1.5 border-b border-[#E2E8F0] pb-4">
                        {PRE_SERVICE_CHECKLIST_BY_DEVICE.map((group) => {
                          const isActive = group.id === activeCheckGroup.id;
                          const doneInTab = group.checks.filter((c) =>
                            checkedIds.includes(c.id),
                          ).length;
                          return (
                            <button
                              key={group.id}
                              type="button"
                              onClick={() => setCheckDeviceId(group.id)}
                              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition-colors ${
                                isActive
                                  ? 'bg-[#0052CC] text-white'
                                  : 'bg-[#F8FAFC] text-[#475569] hover:bg-[#EFF6FF] hover:text-[#0052CC]'
                              }`}
                            >
                              <span>{group.label}</span>
                              {doneInTab > 0 && (
                                <span
                                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                                    isActive
                                      ? 'bg-white/20 text-white'
                                      : 'bg-[#EFF6FF] text-[#0052CC]'
                                  }`}
                                >
                                  {doneInTab}/{group.checks.length}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {activeCheckGroup.checks.map((item) => {
                          const checked = checkedIds.includes(item.id);
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => toggleCheck(item.id)}
                              className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-all ${
                                checked
                                  ? 'border-[#0052CC]/40 bg-[#EFF6FF]/60'
                                  : 'border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#CBD5E1] hover:bg-white'
                              }`}
                            >
                              {checked ? (
                                <CheckSquare className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#0052CC]" />
                              ) : (
                                <Square className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#94A3B8]" />
                              )}
                              <div>
                                <span
                                  className={`block font-display text-sm font-bold ${
                                    checked ? 'text-[#0052CC] line-through' : 'text-[#0A0A0A]'
                                  }`}
                                >
                                  {item.title}
                                </span>
                                <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                                  {item.detail}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-5 flex flex-col items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4 sm:flex-row">
                        <p className="text-xs font-medium text-[#475569]">
                          <strong>{activeCheckGroup.label}</strong> kontrollerini yaptınız ama sorun
                          devam mı ediyor?
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            onRequestService({
                              deviceType: activeCheckGroup.deviceOption,
                              issue: `${activeCheckGroup.label} için temel kontrolleri yaptım, sorun devam ediyor.`,
                            })
                          }
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0052CC] px-5 py-2 text-xs font-bold text-white hover:bg-[#003D99]"
                        >
                          <span>{activeCheckGroup.label} İçin Servis Çağır</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {diagTab === 'calendar' && (
                <section className="border-b border-[#E2E8F0] bg-white py-14 lg:py-16">
                  <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                      <div className="max-w-2xl">
                        <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#0052CC]">
                          Periyodik Bakım Planı
                        </p>
                        <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#0A0A0A] sm:text-3xl">
                          Cihazlarınız İçin Yıllık Bakım Takvimi
                        </h2>
                        <p className="mt-2 text-sm text-[#475569]">
                          Periyot seçerek ilgili dönemdeki 6 temel bakım adımını sade ve düzenli
                          biçimde görüntüleyin.
                        </p>
                      </div>

                      <span
                        className={`inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold ${
                          activeSchedule.id === 'yearly'
                            ? 'border-[#0052CC]/25 bg-[#EFF6FF] text-[#0052CC]'
                            : 'border-emerald-200 bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        {activeSchedule.id === 'yearly' ? (
                          <Wrench className="h-3.5 w-3.5" />
                        ) : (
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        )}
                        <span>{activeSchedule.modeLabel}</span>
                      </span>
                    </div>

                    <div className="relative">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute left-10 right-10 top-1/2 hidden h-px -translate-y-1/2 bg-[#E2E8F0] lg:block"
                      />
                      <div
                        role="tablist"
                        aria-label="Bakım periyodu seçin"
                        className="relative grid grid-cols-2 gap-3 lg:grid-cols-4"
                      >
                        {MAINTENANCE_SCHEDULE.map((period, idx) => {
                          const isActive = period.id === activeSchedule.id;
                          const stepNum = String(idx + 1).padStart(2, '0');
                          return (
                            <button
                              key={period.id}
                              type="button"
                              role="tab"
                              aria-selected={isActive}
                              onClick={() => setActiveScheduleId(period.id)}
                              className={`group relative overflow-hidden rounded-2xl border p-4 text-left transition-all ${
                                isActive
                                  ? 'border-[#0052CC] bg-white shadow-[0_12px_28px_-16px_rgba(0,82,204,0.3)] ring-1 ring-[#0052CC]/15'
                                  : 'border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#CBD5E1] hover:bg-white'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  className={`inline-flex h-6 min-w-[28px] items-center justify-center rounded-md px-1.5 font-display text-[11px] font-extrabold transition-colors ${
                                    isActive
                                      ? 'bg-[#0052CC] text-white'
                                      : 'bg-white text-[#64748B] ring-1 ring-[#E2E8F0] group-hover:text-[#0A0A0A]'
                                  }`}
                                >
                                  {stepNum}
                                </span>
                                <span className="text-[11px] font-semibold text-[#64748B]">
                                  {period.tasks.length} cihaz
                                </span>
                              </div>

                              <div className="mt-3">
                                <span
                                  className={`block font-display text-base font-extrabold transition-colors ${
                                    isActive ? 'text-[#0052CC]' : 'text-[#0A0A0A]'
                                  }`}
                                >
                                  {period.frequency}
                                </span>
                                <span className="mt-0.5 block text-xs font-medium text-[#64748B]">
                                  {period.shortTag}
                                </span>
                              </div>

                              {isActive && (
                                <motion.div
                                  layoutId="maintenanceTimelineBar"
                                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                  className="absolute bottom-0 left-0 right-0 h-1 bg-[#0052CC]"
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-6 rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC]/80 p-5 sm:p-7">
                      <div className="mb-5 flex flex-col justify-between gap-3 border-b border-[#E2E8F0] pb-4 sm:flex-row sm:items-center">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0052CC]">
                            <CalendarDays className="h-4 w-4" />
                          </span>
                          <p className="text-sm font-medium text-[#334155]">
                            <strong className="font-display font-bold text-[#0A0A0A]">
                              {activeSchedule.frequency}:
                            </strong>{' '}
                            {activeSchedule.summary}
                          </p>
                        </div>
                        {activeSchedule.id !== 'yearly' && (
                          <button
                            type="button"
                            onClick={() => setActiveScheduleId('yearly')}
                            className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#0052CC] hover:underline"
                          >
                            <span>Yıllık Uzman Bakımını Gör</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>

                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeSchedule.id}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2 }}
                          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
                        >
                          {activeSchedule.tasks.map((task) => {
                            const Icon = APPLIANCE_ICON_MAP[task.iconName];
                            return (
                              <div
                                key={task.device}
                                className="flex items-start gap-3.5 rounded-2xl border border-[#E2E8F0] bg-white p-5 transition-all hover:border-[#0052CC]/35 hover:shadow-[0_12px_28px_-16px_rgba(0,82,204,0.2)]"
                              >
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0052CC]">
                                  <Icon className="h-6 w-6" />
                                </div>
                                <div className="min-w-0">
                                  <h3 className="font-display text-sm font-bold text-[#0A0A0A]">
                                    {task.device}
                                  </h3>
                                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#475569]">
                                    {task.action}
                                  </p>
                                </div>
                              </div>
                            );
                          })}
                        </motion.div>
                      </AnimatePresence>

                      {activeSchedule.id === 'yearly' && (
                        <div className="mt-6 flex flex-col items-center justify-between gap-3 rounded-2xl border border-[#0052CC]/20 bg-[#EFF6FF]/70 px-5 py-4 sm:flex-row">
                          <p className="text-xs font-semibold text-[#1E3A8A] sm:text-sm">
                            Samsun &amp; Atakum genelinde yıllık klima, soğutma ve beyaz eşya bakım
                            randevusu oluşturabilirsiniz.
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              onRequestService({
                                deviceType: 'Klima',
                                issue:
                                  'Yıllık periyodik profesyonel cihaz bakımı için randevu almak istiyorum.',
                              })
                            }
                            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0052CC] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#003D99]"
                          >
                            <span>Yıllık Bakım Randevusu Al</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </section>
              )}
            </motion.div>
          )}

          {/* =============================================================== */}
          {/* HUB TAB 5: GÖRSEL TEKNİK PARÇA SÖZLÜĞÜ (28)                     */}
          {/* =============================================================== */}
          {activeHubTab === 'parca-sozlugu' && (
            <motion.section
              key="tab-parca-sozlugu"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-14 lg:py-16"
            >
              <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="mb-7 max-w-2xl">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#0052CC]">
                    Görsel Teknik Parça Sözlüğü
                  </p>
                  <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#0A0A0A] sm:text-3xl">
                    Ustaların Kullandığı Teknik Parçalar Ne İşe Yarar?
                  </h2>
                  <p className="mt-2 text-sm text-[#475569]">
                    Her parçanın gerçek görünümünü, görevini ve arızalandığında verdiği belirtiyi
                    tek bakışta inceleyin. Büyük görsel ve detay için parçaya tıklayın.
                  </p>
                </div>

                <div className="mb-6 flex flex-col justify-between gap-3.5 lg:flex-row lg:items-center">
                  <div className="flex flex-wrap gap-2">
                    {GLOSSARY_CATEGORIES.map((cat) => {
                      const isActive = glossaryCategory === cat;
                      const count =
                        cat === 'Tümü'
                          ? APPLIANCE_GLOSSARY.length
                          : APPLIANCE_GLOSSARY.filter((g) => g.category === cat).length;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => {
                            setGlossaryCategory(cat);
                            setShowAllGlossary(false);
                          }}
                          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                            isActive
                              ? 'bg-[#0052CC] text-white shadow-sm'
                              : 'border border-[#E2E8F0] bg-white text-[#334155] hover:border-[#CBD5E1] hover:text-[#0A0A0A]'
                          }`}
                        >
                          <span>{cat}</span>
                          <span
                            className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                              isActive ? 'bg-white/20 text-white' : 'bg-[#F1F5F9] text-[#64748B]'
                            }`}
                          >
                            {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="relative flex w-full items-center rounded-full border border-[#CBD5E1] bg-white px-4 py-1 focus-within:border-[#0052CC] lg:w-80">
                    <Search className="h-4 w-4 shrink-0 text-[#0052CC]" />
                    <input
                      type="text"
                      value={glossaryQuery}
                      onChange={(e) => setGlossaryQuery(e.target.value)}
                      placeholder="Parça veya belirti ara (pompa, NTC...)"
                      aria-label="Teknik sözlükte ara"
                      className="h-9 w-full bg-transparent px-2.5 text-xs font-medium text-[#0A0A0A] placeholder:text-[#64748B] focus:outline-none"
                    />
                    {glossaryQuery && (
                      <button
                        type="button"
                        onClick={() => setGlossaryQuery('')}
                        className="text-[#64748B] hover:text-[#0A0A0A]"
                        aria-label="Aramayı temizle"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {visibleGlossary.length === 0 ? (
                  <div className="rounded-2xl border border-[#E2E8F0] bg-white p-8 text-center">
                    <p className="text-sm font-semibold text-[#0A0A0A]">
                      “{glossaryQuery}” ile eşleşen teknik parça bulunamadı.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setGlossaryQuery('');
                        setGlossaryCategory('Tümü');
                      }}
                      className="mt-3 rounded-full bg-[#EFF6FF] px-4 py-1.5 text-xs font-bold text-[#0052CC] hover:bg-[#DBEAFE]"
                    >
                      Tüm Parçaları Göster
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {(showAllGlossary || glossaryQuery.trim()
                      ? visibleGlossary
                      : visibleGlossary.slice(0, 8)
                    ).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActivePart(item)}
                        className="group flex items-start gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-4 text-left transition-all hover:border-[#0052CC]/40 hover:shadow-[0_14px_32px_-18px_rgba(0,82,204,0.22)] sm:p-5"
                      >
                        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-2 sm:h-28 sm:w-28">
                          <img
                            src={item.image}
                            alt={item.term}
                            loading="lazy"
                            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[10px] font-bold text-[#0052CC]">
                              {item.device}
                            </span>
                            <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#64748B] transition-colors group-hover:text-[#0052CC]">
                              <span>İncele</span>
                              <ArrowUpRight className="h-3 w-3" />
                            </span>
                          </div>

                          <h3 className="mt-1.5 font-display text-base font-extrabold text-[#0A0A0A] transition-colors group-hover:text-[#0052CC]">
                            {item.term}
                          </h3>

                          <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                            {item.explanation}
                          </p>

                          <div className="mt-2.5 rounded-xl bg-[#F8FAFC] px-3 py-1.5 text-[11px] leading-snug text-[#334155]">
                            <span className="font-bold text-[#0A0A0A]">Arıza belirtisi: </span>
                            {item.symptom}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {!glossaryQuery.trim() && visibleGlossary.length > 8 && (
                  <div className="mt-7 text-center">
                    <button
                      type="button"
                      onClick={() => setShowAllGlossary((prev) => !prev)}
                      className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-6 py-2.5 text-xs font-bold text-[#0A0A0A] transition-colors hover:border-[#0052CC] hover:text-[#0052CC]"
                    >
                      <span>
                        {showAllGlossary
                          ? 'Daha Az Parça Göster'
                          : `Tüm Teknik Parçaları Göster (+${visibleGlossary.length - 8} Parça Daha)`}
                      </span>
                    </button>
                  </div>
                )}
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>

      {/* Full Blog Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <div
            className="fixed inset-0 z-[75] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="blog-reader-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveArticle(null)}
              className="absolute inset-0 bg-[#0A0A0A]/45 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-[#E2E8F0] bg-white p-6 shadow-2xl sm:p-9"
            >
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Kapat"
                className="sticky float-right top-0 flex h-9 w-9 items-center justify-center rounded-full bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0] hover:text-[#0A0A0A]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#64748B]">
                <span className="rounded-full bg-[#EFF6FF] px-3 py-1 font-bold text-[#0052CC]">
                  {activeArticle.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {activeArticle.readTime}
                </span>
                <span>•</span>
                <span>{activeArticle.date}</span>
              </div>

              <h2
                id="blog-reader-title"
                className="mt-4 font-display text-2xl font-extrabold leading-tight text-[#0A0A0A] sm:text-3xl"
              >
                {activeArticle.title}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                {activeArticle.excerpt}
              </p>

              <div className="mt-6 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5">
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#0052CC]">
                  Öne Çıkan Bilgiler
                </p>
                <ul className="mt-3 space-y-2">
                  {activeArticle.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#1E293B] sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0052CC]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 space-y-5">
                {activeArticle.sections.map((sec) => (
                  <div key={sec.heading}>
                    <h3 className="font-display text-lg font-bold text-[#0A0A0A]">{sec.heading}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">{sec.body}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-[#0052CC]/20 bg-[#EFF6FF] p-4 text-xs leading-relaxed text-[#1E3A8A]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0052CC]" />
                <p>
                  <strong className="font-bold text-[#0052CC]">Yılmaz Soğutma Usta Notu: </strong>
                  {activeArticle.proTip}
                </p>
              </div>

              <div className="mt-7 flex flex-col gap-2.5 border-t border-[#E2E8F0] pt-5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    const deviceOpt = activeArticle.deviceOption;
                    const title = activeArticle.title;
                    setActiveArticle(null);
                    onRequestService({
                      deviceType: deviceOpt,
                      issue: `Blog rehberi (${title}) sonrası teknik destek istiyorum.`,
                    });
                  }}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#0052CC] px-5 text-xs font-bold text-white hover:bg-[#003D99] sm:text-sm"
                >
                  <span>Bu Cihaz İçin Servis Talep Et</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 text-xs font-bold text-[#0A0A0A] hover:border-[#0052CC] hover:text-[#0052CC] sm:text-sm"
                >
                  <Phone className="h-4 w-4 text-[#0052CC]" />
                  <span>{CONTACT_INFO.phoneDisplay}</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Spare Part Visual Detail Modal */}
      <AnimatePresence>
        {activePart && (
          <div
            className="fixed inset-0 z-[76] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="part-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivePart(null)}
              className="absolute inset-0 bg-[#0A0A0A]/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-2xl"
            >
              <div className="relative flex items-center justify-center border-b border-[#E2E8F0] bg-white px-8 py-6">
                <img
                  src={activePart.image}
                  alt={activePart.term}
                  className="h-48 w-48 object-contain sm:h-56 sm:w-56"
                />
                <button
                  type="button"
                  onClick={() => setActivePart(null)}
                  aria-label="Kapat"
                  className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#475569] transition-colors hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
                >
                  <X className="h-4 w-4" />
                </button>
                <span className="absolute left-5 top-5 rounded-full bg-[#EFF6FF] px-3 py-1 text-[11px] font-bold text-[#0052CC]">
                  {activePart.device}
                </span>
              </div>

              <div className="p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#64748B]">
                  {activePart.category}
                </p>
                <h3
                  id="part-modal-title"
                  className="mt-1 font-display text-xl font-extrabold text-[#0A0A0A]"
                >
                  {activePart.term}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                  {activePart.explanation}
                </p>

                <div className="mt-4 rounded-2xl border border-[#0052CC]/20 bg-[#EFF6FF]/70 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0052CC]">
                    Arızalandığında Ne Olur?
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#1E3A8A] sm:text-sm">
                    {activePart.symptom}
                  </p>
                </div>

                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      const deviceOpt = activePart.deviceOption;
                      const termName = activePart.term;
                      setActivePart(null);
                      onRequestService({
                        deviceType: deviceOpt,
                        issue: `${termName} arızası / kontrolü hakkında bilgi ve servis talep ediyorum.`,
                      });
                    }}
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#0052CC] px-5 text-xs font-bold text-white transition-colors hover:bg-[#003D99]"
                  >
                    <span>Bu Parça İçin Servis / Fiyat Sor</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 text-xs font-bold text-[#0A0A0A] hover:border-[#0052CC] hover:text-[#0052CC]"
                  >
                    <Phone className="h-4 w-4 text-[#0052CC]" />
                    <span>Hemen Ara</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

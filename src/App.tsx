import React, { Suspense, lazy, useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { BrandsMarquee } from './components/BrandsMarquee';
import { Services } from './components/Services';
import { KnowledgeHubBanner } from './components/KnowledgeHubBanner';
import { ReviewsSection } from './components/ReviewsSection';
import { ServiceRequestSection } from './components/ServiceRequestSection';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';
import { CallbackModal } from './components/CallbackModal';
import type { BlogHubTab } from './components/BlogPage';
import type { FormPrefill } from './components/QuickDiagnosis';
import { CONTACT_INFO } from './data/siteData';

const BlogPage = lazy(() =>
  import('./components/BlogPage').then((mod) => ({ default: mod.BlogPage })),
);

type PageView = 'home' | 'blog';

const VALID_BLOG_TABS: BlogHubTab[] = [
  'yazilar',
  'hata-kodlari',
  'hesaplayicilar',
  'on-tespit',
  'parca-sozlugu',
];

const parseRouteFromHash = (): { page: PageView; tab: BlogHubTab } => {
  const hash = window.location.hash;
  if (hash.startsWith('#blog')) {
    const rawSub = hash.replace(/^#blog\/?/, '') as BlogHubTab;
    const tab = VALID_BLOG_TABS.includes(rawSub) ? rawSub : 'yazilar';
    return { page: 'blog', tab };
  }
  return { page: 'home', tab: 'yazilar' };
};

export const App: React.FC = () => {
  const initialRoute = parseRouteFromHash();
  const [currentPage, setCurrentPage] = useState<PageView>(initialRoute.page);
  const [blogTab, setBlogTab] = useState<BlogHubTab>(initialRoute.tab);
  const [prefill, setPrefill] = useState<(FormPrefill & { id: number }) | null>(null);
  const [callbackOpen, setCallbackOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onHashChange = () => {
      const next = parseRouteFromHash();
      setCurrentPage(next.page);
      if (next.page === 'blog') {
        setBlogTab(next.tab);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const scrollToTarget = (selector: string) => {
    if (selector === '#top' || selector === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigateHomeSection = (href: string) => {
    if (currentPage !== 'home') {
      setCurrentPage('home');
      window.history.pushState(null, '', href === '#top' ? '#' : href);
      window.setTimeout(() => scrollToTarget(href), 60);
    } else {
      scrollToTarget(href);
    }
  };

  const handleOpenBlog = (tab: BlogHubTab = 'yazilar') => {
    setBlogTab(tab);
    setCurrentPage('blog');
    window.history.pushState(null, '', tab === 'yazilar' ? '#blog' : `#blog/${tab}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBlogTabChange = (tab: BlogHubTab) => {
    setBlogTab(tab);
    window.history.replaceState(null, '', tab === 'yazilar' ? '#blog' : `#blog/${tab}`);
  };

  const handlePrefill = (data: FormPrefill) => {
    setPrefill({ ...data, id: Date.now() });
    if (currentPage !== 'home') {
      setCurrentPage('home');
      window.history.pushState(null, '', '#servis-talebi');
      window.setTimeout(() => scrollToTarget('#servis-talebi'), 80);
    } else {
      scrollToTarget('#servis-talebi');
    }
  };

  const handleSelectDevice = (deviceOption: string) => {
    setPrefill({ deviceType: deviceOption, id: Date.now() });
  };

  return (
    <div id="top" className="min-h-screen bg-white text-[#111827]">
      {/* Smooth Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-[#0052CC]"
        aria-hidden="true"
      />

      <Header
        currentPage={currentPage}
        onNavigateHomeSection={handleNavigateHomeSection}
        onOpenBlog={() => handleOpenBlog('yazilar')}
        onOpenCallback={() => setCallbackOpen(true)}
      />

      <main>
        {currentPage === 'blog' ? (
          <Suspense
            fallback={
              <div className="flex min-h-[60vh] items-center justify-center bg-white px-4 py-20">
                <div className="flex flex-col items-center gap-3 text-center">
                  <span className="h-8 w-8 animate-spin rounded-full border-2 border-[#E2E8F0] border-t-[#0052CC]" />
                  <p className="text-xs font-semibold text-[#64748B]">
                    Bilgi Merkezi yükleniyor...
                  </p>
                </div>
              </div>
            }
          >
            <BlogPage
              initialTab={blogTab}
              onTabChange={handleBlogTabChange}
              onBackHome={() => handleNavigateHomeSection('#top')}
              onRequestService={handlePrefill}
            />
          </Suspense>
        ) : (
          <>
            <Hero onQuickSelectDevice={handleSelectDevice} />
            <BrandsMarquee />
            <Services onSelectDevice={handleSelectDevice} />
            <KnowledgeHubBanner onOpenBlogTab={handleOpenBlog} />
            <ReviewsSection />
            <ServiceRequestSection prefill={prefill} />
          </>
        )}
      </main>

      <Footer
        onNavigateHomeSection={handleNavigateHomeSection}
        onOpenBlog={handleOpenBlog}
      />

      <MobileActionBar />
      <CallbackModal open={callbackOpen} onClose={() => setCallbackOpen(false)} />

      {/* Desktop Floating Frosted-Glass WhatsApp Quick Support Pill */}
      <motion.a
        href={CONTACT_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Hızlı Destek"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.45 }}
        whileHover={{ y: -3, scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="glass-pill fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 rounded-full py-2.5 pl-3.5 pr-5 text-xs font-bold text-[#0A0A0A] transition-colors hover:border-[#0052CC]/40 hover:text-[#0052CC] md:inline-flex"
      >
        <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#0052CC] text-white shadow-[0_6px_16px_-4px_rgba(0,82,204,0.55)]">
          <MessageCircle className="h-4 w-4" strokeWidth={2} />
          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#22C55E]" />
        </span>
        <span>WhatsApp Destek</span>
      </motion.a>
    </div>
  );
};

export default App;

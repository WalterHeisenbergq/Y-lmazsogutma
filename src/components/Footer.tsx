import React, { useEffect, useState } from 'react';
import {
  Phone,
  MessageCircle,
  MapPin,
  HelpCircle,
  X,
  ArrowUpRight,
  ShieldCheck,
  FileText,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CONTACT_INFO, FAQ_ITEMS } from '../data/siteData';
import type { BlogHubTab } from './BlogPage';
import { Logo } from './Logo';

interface FooterProps {
  onNavigateHomeSection: (href: string) => void;
  onOpenBlog: (tab?: BlogHubTab) => void;
}

type LegalModalType = 'kvkk' | 'warranty' | null;

export const Footer: React.FC<FooterProps> = ({ onNavigateHomeSection, onOpenBlog }) => {
  const [selectedFaqIndex, setSelectedFaqIndex] = useState<number | null>(null);
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);
  const selectedFaq = selectedFaqIndex !== null ? FAQ_ITEMS[selectedFaqIndex] : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedFaqIndex(null);
        setLegalModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <footer className="border-t border-[#E2E8F0] bg-[#F8FAFC] pb-24 text-[#0A0A0A] md:pb-12">
        <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 border-b border-[#E2E8F0] pb-10 lg:grid-cols-12">
            {/* Brand & Contact */}
            <div className="lg:col-span-4">
              <Logo variant="dark" />
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#475569]">
                Samsun Atakum merkezli olarak tüm marka beyaz eşya, klima, ticari soğutma ve küçük
                ev aletlerinde 1 yıl garantili özel teknik servis hizmeti.
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-[#334155]">
                <li>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="inline-flex items-center gap-2 font-semibold hover:text-[#0052CC]"
                  >
                    <Phone className="h-4 w-4 text-[#0052CC]" />
                    <span>{CONTACT_INFO.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-semibold hover:text-[#0052CC]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#0052CC]" />
                    <span>WhatsApp: {CONTACT_INFO.whatsappDisplay}</span>
                  </a>
                </li>
                <li className="flex items-start gap-2 text-xs text-[#475569]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0052CC]" />
                  <span>{CONTACT_INFO.address}</span>
                </li>
              </ul>
            </div>

            {/* Quick Navigation */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#64748B]">
                Hızlı Menü
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateHomeSection('#hizmetlerimiz')}
                    className="text-[#334155] transition-colors hover:text-[#0052CC]"
                  >
                    Hizmetlerimiz
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenBlog('on-tespit')}
                    className="text-[#334155] transition-colors hover:text-[#0052CC]"
                  >
                    Hızlı Arıza Ön Tespit
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenBlog('hesaplayicilar')}
                    className="text-[#334155] transition-colors hover:text-[#0052CC]"
                  >
                    Klima BTU &amp; Tasarruf Hesaplayıcıları
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateHomeSection('#yorumlar')}
                    className="text-[#334155] transition-colors hover:text-[#0052CC]"
                  >
                    Müşteri Yorumları
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenBlog('hata-kodlari')}
                    className="font-semibold text-[#0052CC] transition-colors hover:text-[#003D99]"
                  >
                    Hata Kodları &amp; Blog Rehberi
                  </button>
                </li>
              </ul>
            </div>

            {/* Sıkça Sorulan Sorular (Clickable Pop-up Triggers in Footer) */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-[#0052CC]" />
                <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#64748B]">
                  Sıkça Sorulan Sorular (Yanıtı Görmek İçin Tıklayın)
                </h3>
              </div>
              <ul className="mt-3.5 space-y-2">
                {FAQ_ITEMS.map((item, idx) => (
                  <li key={item.question}>
                    <button
                      type="button"
                      onClick={() => setSelectedFaqIndex(idx)}
                      className="group flex w-full items-center justify-between gap-2 rounded-xl border border-transparent px-2.5 py-2 text-left text-xs font-semibold text-[#1E293B] transition-all hover:border-[#E2E8F0] hover:bg-white hover:text-[#0052CC] sm:text-[13px]"
                    >
                      <span>{item.question}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#94A3B8] transition-colors group-hover:text-[#0052CC]" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-6 text-xs text-[#64748B]">
            <p className="leading-relaxed">
              Yılmaz Soğutma özel teknik servis hizmeti sunmaktadır. Sitede yer alan marka ve
              logolar ilgili firmaların tescilli markalarıdır; yetkili servis değildir.
            </p>
            <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <p>© {new Date().getFullYear()} Yılmaz Soğutma Teknik Servis. Tüm hakları saklıdır.</p>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setLegalModal('kvkk')}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#475569] transition-colors hover:text-[#0052CC]"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>KVKK Aydınlatma Metni</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLegalModal('warranty')}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#475569] transition-colors hover:text-[#0052CC]"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>1 Yıl Garanti Koşulları</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* FAQ Answer Pop-up Modal */}
      <AnimatePresence>
        {selectedFaq && (
          <div
            className="fixed inset-0 z-[75] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="faq-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedFaqIndex(null)}
              className="absolute inset-0 bg-[#0A0A0A]/35 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="glass-sheet relative z-10 w-full max-w-lg rounded-[28px] bg-white/95 p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedFaqIndex(null)}
                aria-label="Kapat"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0] hover:text-[#0A0A0A]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-[11px] font-bold text-[#0052CC]">
                <HelpCircle className="h-3.5 w-3.5" />
                Sıkça Sorulan Soru
              </span>

              <h3
                id="faq-modal-title"
                className="mt-4 pr-6 font-display text-xl font-extrabold text-[#0A0A0A]"
              >
                {selectedFaq.question}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-base">
                {selectedFaq.answer}
              </p>

              {/* Quick Switch to Other Questions */}
              <div className="mt-6 border-t border-[#E2E8F0] pt-4">
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#64748B]">
                  Diğer Sorular
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {FAQ_ITEMS.map((q, i) => (
                    <button
                      key={q.question}
                      type="button"
                      onClick={() => setSelectedFaqIndex(i)}
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                        i === selectedFaqIndex
                          ? 'bg-[#0052CC] text-white'
                          : 'bg-[#F8FAFC] text-[#475569] hover:bg-[#EFF6FF] hover:text-[#0052CC]'
                      }`}
                    >
                      Soru {i + 1}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFaqIndex(null);
                    onNavigateHomeSection('#servis-talebi');
                  }}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#0052CC] px-5 text-xs font-bold text-white hover:bg-[#003D99] sm:text-sm"
                >
                  <span>Servis Talebi Oluştur</span>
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

      {/* KVKK & 1 Yıl Garanti Koşulları Pop-up Modal */}
      <AnimatePresence>
        {legalModal && (
          <div
            className="fixed inset-0 z-[75] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLegalModal(null)}
              className="absolute inset-0 bg-[#0A0A0A]/35 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="glass-sheet relative z-10 max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-[28px] bg-white/95 p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Kapat"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0] hover:text-[#0A0A0A]"
              >
                <X className="h-4 w-4" />
              </button>

              {legalModal === 'kvkk' ? (
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-[11px] font-bold text-[#0052CC]">
                    <FileText className="h-3.5 w-3.5" />
                    6698 Sayılı KVKK
                  </span>
                  <h3
                    id="legal-modal-title"
                    className="mt-4 font-display text-xl font-extrabold text-[#0A0A0A]"
                  >
                    KVKK Aydınlatma Metni
                  </h3>
                  <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#334155]">
                    <p>
                      <strong>Yılmaz Soğutma Teknik Servis</strong> olarak web sitemizdeki servis
                      talep ve geri arama formları aracılığıyla paylaştığınız Ad Soyad, telefon
                      numarası, cihaz ve ilçe/adres bilgileriniz yalnızca talep ettiğiniz teknik
                      servis randevusunu oluşturmak ve sizinle iletişime geçmek amacıyla işlenir.
                    </p>
                    <p>
                      Kişisel verileriniz hiçbir şekilde üçüncü şahıslarla, reklam şirketleriyle
                      veya izinsiz pazarlama listeleriyle paylaşılmaz; yasal saklama yükümlülükleri
                      dışında talebiniz üzerine derhal silinir.
                    </p>
                    <p className="text-xs text-[#64748B]">
                      Veri sorumlusu iletişim: {CONTACT_INFO.address} • {CONTACT_INFO.phoneDisplay}
                    </p>
                  </div>
                </div>
              ) : (
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-[11px] font-bold text-[#0052CC]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Resmi Servis Güvencesi
                  </span>
                  <h3
                    id="legal-modal-title"
                    className="mt-4 font-display text-xl font-extrabold text-[#0A0A0A]"
                  >
                    1 Yıl Parça & İşçilik Garanti Koşulları
                  </h3>
                  <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#334155]">
                    <p>
                      Yılmaz Soğutma tarafından değiştirilen tüm orijinal yedek parçalar ve yapılan
                      teknik onarım işçiliği, işlem tarihinden itibaren <strong>12 ay (1 yıl)</strong>{' '}
                      servis garantisi altındadır.
                    </p>
                    <ul className="list-disc space-y-1.5 pl-5 text-xs sm:text-sm">
                      <li>Aynı arızanın garanti süresi içinde tekrarlaması halinde ücretsiz yeniden müdahale sağlanır.</li>
                      <li>İşlem sonunda parça ve tarih bilgilerini içeren servis garanti fişi teslim edilir.</li>
                      <li>Yüksek voltaj darbesi, sıvı teması veya kullanıcı kaynaklı fiziksel kırılmalar garanti kapsamı dışındadır.</li>
                    </ul>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="mt-6 inline-flex h-10 w-full items-center justify-center rounded-full bg-[#0052CC] text-xs font-bold text-white hover:bg-[#003D99]"
              >
                Anladım, Kapat
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

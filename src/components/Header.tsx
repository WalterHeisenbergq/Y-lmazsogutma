import React, { useState } from 'react';
import { Phone, PhoneCall, Menu, X, MessageCircle, BookOpen } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CONTACT_INFO, NAV_LINKS } from '../data/siteData';
import { Logo } from './Logo';

interface HeaderProps {
  currentPage: 'home' | 'blog';
  onNavigateHomeSection: (href: string) => void;
  onOpenBlog: () => void;
  onOpenCallback: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigateHomeSection,
  onOpenBlog,
  onOpenCallback,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="sticky top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <header className="glass-pill mx-auto flex h-15 max-w-6xl items-center justify-between gap-2 rounded-full px-3 text-[#0A0A0A] sm:h-16 sm:px-5">
        {/* Brand Logo -> Always returns to Home */}
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onNavigateHomeSection('#top');
          }}
          aria-label="Yılmaz Soğutma Ana Sayfa"
          className="rounded-full text-left transition-opacity duration-150 hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]"
        >
          <Logo variant="dark" />
        </button>

        {/* Desktop Navigation */}
        <nav aria-label="Ana Menü" className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => onNavigateHomeSection(link.href)}
              className="rounded-full px-3.5 py-2 text-sm font-semibold text-[#1E293B] transition-colors duration-150 hover:bg-white/60 hover:text-[#0052CC]"
            >
              {link.label}
            </button>
          ))}

          {/* Dedicated Blog & Knowledge Center Page Link */}
          <button
            type="button"
            onClick={onOpenBlog}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-bold transition-colors duration-150 ${
              currentPage === 'blog'
                ? 'bg-[#EFF6FF] text-[#0052CC]'
                : 'text-[#0052CC] hover:bg-[#EFF6FF]'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Blog & Rehber</span>
          </button>
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={onOpenCallback}
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white/80 px-4 text-xs font-bold text-[#0A0A0A] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#0052CC] hover:bg-white hover:text-[#0052CC]"
          >
            <PhoneCall className="h-3.5 w-3.5 text-[#0052CC]" strokeWidth={2} />
            <span>Beni Arayın</span>
          </button>

          <a
            href={CONTACT_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp ile İletişime Geç"
            title="WhatsApp Destek Hattı"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#CBD5E1] bg-white/80 text-[#0A0A0A] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#0052CC] hover:bg-white hover:text-[#0052CC]"
          >
            <MessageCircle className="h-4.5 w-4.5" strokeWidth={1.8} />
          </a>

          <a
            href={CONTACT_INFO.phoneHref}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#0052CC] px-5 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(0,82,204,0.5)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#003D99] active:translate-y-0"
          >
            <Phone className="h-3.5 w-3.5" strokeWidth={2.2} />
            <span>Hemen Ara</span>
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex shrink-0 items-center gap-1.5 md:hidden">
          <button
            type="button"
            onClick={onOpenCallback}
            className="inline-flex h-9 shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-[#CBD5E1] bg-white/85 px-3 text-[11px] font-bold text-[#0A0A0A]"
          >
            <PhoneCall className="h-3.5 w-3.5 shrink-0 text-[#0052CC]" />
            <span>Beni Arayın</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Menüyü Kapat' : 'Menüyü Aç'}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#CBD5E1] bg-white/80 text-[#0A0A0A]"
          >
            {mobileMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </header>

      {/* Mobile Frosted Glass Dropdown Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="glass-sheet mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl p-4 text-[#0A0A0A] md:hidden"
          >
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateHomeSection(link.href);
                  }}
                  className="rounded-2xl px-4 py-3 text-left text-sm font-semibold text-[#0A0A0A] transition-colors hover:bg-white/60 hover:text-[#0052CC]"
                >
                  {link.label}
                </button>
              ))}

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBlog();
                }}
                className="flex items-center gap-2 rounded-2xl bg-[#EFF6FF] px-4 py-3 text-left text-sm font-bold text-[#0052CC]"
              >
                <BookOpen className="h-4 w-4" />
                <span>Blog & Hata Kodları Rehberi</span>
              </button>

              <div className="mt-3 grid grid-cols-1 gap-2 border-t border-white/60 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateHomeSection('#servis-talebi');
                  }}
                  className="inline-flex h-11 items-center justify-center rounded-2xl bg-[#0052CC] px-4 text-sm font-semibold text-white"
                >
                  Servis Talebi Oluştur
                </button>
                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-[#CBD5E1] bg-white/85 px-4 text-sm font-semibold text-[#0A0A0A]"
                >
                  <MessageCircle className="h-4 w-4 text-[#0052CC]" strokeWidth={1.8} />
                  <span>WhatsApp ({CONTACT_INFO.whatsappDisplay})</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

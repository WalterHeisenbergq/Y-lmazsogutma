import React, { useEffect, useState } from 'react';
import { PhoneCall, X, CheckCircle2, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CONTACT_INFO } from '../data/siteData';

interface CallbackModalProps {
  open: boolean;
  onClose: () => void;
}

const DISTRICTS = [
  'Atakum',
  'İlkadım',
  'Canik',
  'Tekkeköy',
  'Bafra',
  'Çarşamba',
  'Diğer Samsun İlçesi',
] as const;

export const CallbackModal: React.FC<CallbackModalProps> = ({ open, onClose }) => {
  const [phone, setPhone] = useState('');
  const [district, setDistrict] = useState<string>(DISTRICTS[0]);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim() || phone.replace(/\D/g, '').length < 10) {
      setError('Lütfen geçerli bir telefon numarası girin (Örn: 05XX XXX XX XX).');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setSubmitted(false);
      setError('');
      setPhone('');
    }, 250);
  };

  const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Merhaba Yılmaz Soğutma, acil geri arama talep ediyorum.\nİlçe: ${district}\nTelefon: ${phone}`,
  )}`;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="callback-modal-title"
        >
          {/* Dimmed Blurred Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-[#0A0A0A]/35 backdrop-blur-sm"
          />

          {/* Frosted Glass Mini Callback Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="glass-sheet relative z-10 w-full max-w-md overflow-hidden rounded-[28px] bg-white/90 p-6 sm:p-7"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Kapat"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-[#475569] transition-colors hover:bg-white hover:text-[#0A0A0A]"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-2 text-center">
                <div className="mx-auto flex h-13 w-13 items-center justify-center rounded-2xl bg-[#0052CC] text-white">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3
                  id="callback-modal-title"
                  className="mt-4 font-display text-xl font-extrabold text-[#0A0A0A]"
                >
                  Numaranız Alındı
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  <strong>{district}</strong> ekibimiz ortalama <strong>10 dakika içinde</strong>{' '}
                  <strong>{phone}</strong> numarasından sizi arayacaktır.
                </p>

                <div className="mt-6 flex flex-col gap-2.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0052CC] px-5 text-sm font-semibold text-white hover:bg-[#003D99]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp’tan Hemen İlet</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="inline-flex h-10 w-full items-center justify-center rounded-full text-xs font-bold text-[#475569] hover:text-[#0A0A0A]"
                  >
                    Kapat
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0052CC] text-white">
                  <PhoneCall className="h-5 w-5" />
                </div>

                <h3
                  id="callback-modal-title"
                  className="mt-4 font-display text-xl font-extrabold text-[#0A0A0A]"
                >
                  10 Dakikada Sizi Arayalım
                </h3>
                <p className="mt-1.5 text-sm text-[#475569]">
                  Form doldurmakla uğraşmayın — telefon numaranızı ve ilçenizi bırakın, ustamız
                  sizi hemen arasın.
                </p>

                <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                  {error && (
                    <p
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700"
                    >
                      {error}
                    </p>
                  )}

                  <div>
                    <label
                      htmlFor="callback-phone"
                      className="mb-1.5 block text-xs font-bold text-[#0A0A0A]"
                    >
                      Telefon Numaranız *
                    </label>
                    <input
                      id="callback-phone"
                      type="tel"
                      required
                      autoFocus
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="05XX XXX XX XX"
                      className="h-11 w-full rounded-xl border border-[#CBD5E1] bg-white px-4 text-sm text-[#0A0A0A] placeholder:text-[#94A3B8] focus:border-[#0052CC] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#0A0A0A]">
                      Bulunduğunuz İlçe
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {DISTRICTS.map((d) => {
                        const active = district === d;
                        return (
                          <button
                            key={d}
                            type="button"
                            onClick={() => setDistrict(d)}
                            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                              active
                                ? 'bg-[#0052CC] text-white'
                                : 'border border-[#E2E8F0] bg-white text-[#334155] hover:border-[#0052CC]/40'
                            }`}
                          >
                            {d}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn-sheen inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0052CC] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#003D99]"
                  >
                    <PhoneCall className="h-4 w-4" />
                    <span>Beni Hemen Arayın</span>
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { DentHouseLogo } from './DentHouseLogo';
import { MessageCircle, Menu, X, ArrowUpRight, Globe, Coins, ChevronDown, Check } from 'lucide-react';
import { getWhatsAppUrl } from '../data/dentHouseData';
import { useCurrency, CURRENCIES, CurrencyCode } from '../contexts/CurrencyContext';
import { useLanguage, LANGUAGES, LanguageCode } from '../contexts/LanguageContext';

interface NavbarProps {
  onOpenConsultation?: () => void;
  activeSection?: string;
}

interface DropdownOption {
  value: string;
  shortLabel: string;
  badge: string;
  label: string;
}

interface LuxuryDropdownProps {
  ariaLabel: string;
  title: string;
  icon: React.ReactNode;
  value: string;
  displayLabel: string;
  options: DropdownOption[];
  isOpen: boolean;
  onToggle: () => void;
  onSelect: (value: string) => void;
}

const LuxuryDropdown: React.FC<LuxuryDropdownProps> = ({
  ariaLabel,
  title,
  icon,
  value,
  displayLabel,
  options,
  isOpen,
  onToggle,
  onSelect,
}) => (
  <div className="relative">
    <button
      type="button"
      aria-label={ariaLabel}
      aria-expanded={isOpen}
      onClick={onToggle}
      className={`inline-flex items-center gap-1 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-full border text-[11px] sm:text-xs font-semibold transition-all cursor-pointer select-none ${
        isOpen
          ? 'border-[#0284C7] bg-sky-50/70 text-slate-900 ring-2 ring-[#0284C7]/15 shadow-xs'
          : 'border-slate-200/90 bg-white hover:border-sky-300 hover:bg-slate-50/90 text-slate-700 shadow-2xs'
      }`}
    >
      <span className="hidden 2xl:inline-flex text-[#0284C7] shrink-0">{icon}</span>
      <span className="font-bold tracking-wide text-slate-800 whitespace-nowrap">{displayLabel}</span>
      <ChevronDown
        className={`w-3 h-3 text-slate-400 transition-transform duration-200 shrink-0 ${
          isOpen ? 'rotate-180 text-[#0284C7]' : ''
        }`}
      />
    </button>

    {isOpen && (
      <div
        role="listbox"
        aria-label={ariaLabel}
        className="absolute left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-0 mt-2 w-44 sm:w-48 rounded-2xl bg-white border border-slate-200/90 shadow-xl ring-1 ring-slate-900/5 p-1.5 z-50 animate-in fade-in zoom-in-95 duration-150 origin-top sm:origin-top-right"
      >
        <div className="px-2.5 pt-1 pb-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-400">
          {title}
        </div>
        <div className="space-y-0.5">
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => onSelect(opt.value)}
                className={`w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-xl text-left text-xs transition-all cursor-pointer ${
                  active
                    ? 'bg-sky-50 text-[#0284C7] font-bold'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900 font-medium'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span
                    className={`w-6 h-6 rounded-lg text-[10px] font-bold flex items-center justify-center shrink-0 ${
                      active
                        ? 'bg-[#0284C7] text-white shadow-2xs'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {opt.badge}
                  </span>
                  <span className="truncate">{opt.label}</span>
                </span>
                {active && <Check className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>
    )}
  </div>
);

export const Navbar: React.FC<NavbarProps> = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'currency' | 'lang' | null>(null);
  const dropdownGroupRef = useRef<HTMLDivElement | null>(null);
  const { currency, setCurrency } = useCurrency();
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownGroupRef.current && !dropdownGroupRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const currentCurrencyMeta = CURRENCIES.find((c) => c.code === currency) || CURRENCIES[0];
  const currentLangMeta = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  const currencyOptions: DropdownOption[] = CURRENCIES.map((c) => ({
    value: c.code,
    shortLabel: c.shortLabel,
    badge: c.symbol,
    label: c.label,
  }));

  const languageOptions: DropdownOption[] = LANGUAGES.map((l) => ({
    value: l.code,
    shortLabel: l.shortLabel,
    badge: l.shortLabel,
    label: l.label,
  }));

  const navLinks = [
    { label: t('nav.home'), path: '/' },
    { label: t('nav.treatments'), path: '/treatments' },
    { label: t('nav.packages'), path: '/packages' },
    { label: t('nav.calculator'), path: '/calculator' },
    { label: t('nav.stories'), path: '/stories' },
    { label: t('nav.aftercare'), path: '/aftercare' },
    { label: t('nav.journey'), path: '/journey' },
    { label: t('nav.consultation'), path: '/consultation' },
    { label: t('nav.faqs'), path: '/faqs' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-2xs transition-all">
      <div className="max-w-[1460px] mx-auto px-3 sm:px-5 lg:px-6 2xl:px-8">
        <div className="flex items-center justify-between gap-2 lg:gap-4 h-[72px] sm:h-20 min-w-0">
          {/* Zone 1: Brand mark */}
          <Link to="/" className="flex items-center shrink-0 group py-1">
            <DentHouseLogo size="sm" />
          </Link>

          {/* Zone 2: Navigation links (guaranteed non-overlapping across EN/PL/FR/ES at 1280px+) */}
          <nav className="hidden xl:flex shrink-0 items-center gap-2.5 min-[1440px]:gap-4 2xl:gap-5 text-[12px] min-[1440px]:text-[13px] 2xl:text-[13.5px] font-medium">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `whitespace-nowrap transition-colors py-1.5 relative group ${
                    isActive
                      ? 'text-[#0284C7] font-semibold'
                      : 'text-slate-600 hover:text-[#0284C7]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    <span
                      className={`absolute bottom-0 left-0 h-0.5 bg-[#0284C7] rounded-full transition-all ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Currency + Language Switchers + Primary CTA */}
          <div ref={dropdownGroupRef} className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Sleek Custom Currency Dropdown */}
            <LuxuryDropdown
              ariaLabel="Select currency"
              title="Currency"
              icon={<Coins className="w-3.5 h-3.5" />}
              value={currency}
              displayLabel={currentCurrencyMeta.shortLabel}
              options={currencyOptions}
              isOpen={openMenu === 'currency'}
              onToggle={() => setOpenMenu((prev) => (prev === 'currency' ? null : 'currency'))}
              onSelect={(val) => {
                setCurrency(val as CurrencyCode);
                setOpenMenu(null);
              }}
            />

            {/* Sleek Custom Language Dropdown */}
            <LuxuryDropdown
              ariaLabel="Select language"
              title="Language"
              icon={<Globe className="w-3.5 h-3.5" />}
              value={lang}
              displayLabel={currentLangMeta.shortLabel}
              options={languageOptions}
              isOpen={openMenu === 'lang'}
              onToggle={() => setOpenMenu((prev) => (prev === 'lang' ? null : 'lang'))}
              onSelect={(val) => {
                setLang(val as LanguageCode);
                setOpenMenu(null);
              }}
            />

            <a
              href={getWhatsAppUrl("Hello, I would like to request a free consultation at Dent House Marrakech.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 p-2 sm:px-3 min-[1480px]:px-4 sm:py-2 text-xs min-[1480px]:text-[13px] font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] active:scale-[0.98] rounded-xl shadow-sm hover:shadow transition-all whitespace-nowrap cursor-pointer"
              aria-label={t('nav.freeConsultation')}
            >
              <MessageCircle className="w-4 h-4 text-white shrink-0 fill-white/20" />
              <span className="hidden min-[1480px]:inline">{t('nav.freeConsultation')}</span>
              <span className="hidden sm:inline min-[1480px]:hidden">WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-80 shrink-0 hidden 2xl:inline" />
            </a>

            {/* Mobile & Tablet menu trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 hover:text-slate-900 xl:hidden rounded-lg hover:bg-slate-100"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-slate-100 bg-white px-4 sm:px-5 pt-4 pb-6 shadow-xl max-h-[calc(100vh-4.5rem)] overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200">
          {/* Quick Language & Currency Pills */}
          <div className="pb-4 mb-3 border-b border-slate-100 space-y-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                Currency
              </span>
              <div className="grid grid-cols-4 gap-1.5">
                {CURRENCIES.map((c) => (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => setCurrency(c.code)}
                    className={`py-1.5 px-2 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                      currency === c.code
                        ? 'bg-[#0284C7] text-white border-[#0284C7]'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {c.shortLabel}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                Language
              </span>
              <div className="grid grid-cols-4 gap-1.5">
                {LANGUAGES.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => setLang(l.code)}
                    className={`py-1.5 px-2 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                      lang === l.code
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {l.shortLabel}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <nav className="flex flex-col space-y-1.5">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? 'text-[#0284C7] bg-sky-50 font-bold'
                      : 'text-slate-700 hover:text-[#0284C7] hover:bg-sky-50/60'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              <a
                href={getWhatsAppUrl("Hello, I would like to request a free consultation at Dent House Marrakech.")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-xl shadow-sm cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t('nav.chatWhatsapp')}</span>
              </a>
              <p className="text-center text-xs text-slate-500 pt-1">
                {t('nav.mobileNote')}
              </p>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

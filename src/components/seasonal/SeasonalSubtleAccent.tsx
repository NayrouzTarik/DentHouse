import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

/**
 * Tiny evergreen pine tree icon used in subtle champagne seasonal pills.
 */
export const PineIcon: React.FC<{ className?: string }> = ({ className = 'w-3 h-3 text-[#2b5b3b]' }) => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className={className} fill="currentColor">
    <path d="M8 1.2L4.2 6h2.1L3.2 10.2h2.4L2.8 13.5h4.4V15h1.6v-1.5h4.4l-2.8-3.3h2.4L9.7 6h2.1L8 1.2z" />
  </svg>
);

/**
 * Subtle seasonal eyebrow strip placed cleanly above or beside a page's H1 eyebrow.
 */
export const SeasonalEditionPill: React.FC<{ label?: string }> = ({ label }) => {
  const { tr } = useLanguage();
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#f8ecc4] to-[#ecd494] border border-[#d6b970]/80 text-[#4a3208] text-[10px] font-extrabold uppercase tracking-wider shadow-2xs">
      <PineIcon className="w-2.5 h-2.5 shrink-0 text-[#2b5b3b]" />
      <span>
        {label ||
          tr(
            'Christmas Edition · 23 Dec – 31 Jan',
            'Edycja Świąteczna · 23 Gru – 31 Sty',
            'Édition Noël · 23 Déc. – 31 Janv.',
            'Edición Navidad · 23 Dic – 31 Ene'
          )}
      </span>
    </span>
  );
};

interface SeasonalEditorialCalloutProps {
  title: string;
  description: string;
  ctaLabel?: string;
  ctaTo?: string;
  showGift?: boolean;
  compact?: boolean;
}

/**
 * Tasteful champagne-gold & winter-ivory callout card for supporting subpages.
 */
export const SeasonalEditorialCallout: React.FC<SeasonalEditorialCalloutProps> = ({
  title,
  description,
  ctaLabel,
  ctaTo = '/packages',
  showGift = false,
  compact = false,
}) => {
  return (
    <div
      className={`rounded-2xl border border-[#d8c498] bg-gradient-to-r from-[#f5eedc]/90 via-[#fbf8f1] to-[#f5eedc]/90 shadow-2xs ${
        compact ? 'px-4 py-3' : 'px-5 sm:px-6 py-4 sm:py-5'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          {showGift && (
            <img
              src="/images/christmas/gift_watercolored.png"
              alt="Christmas gift"
              className="pointer-events-none select-none w-10 sm:w-12 h-auto object-contain shrink-0 drop-shadow-[0_3px_6px_rgba(120,85,20,0.18)]"
            />
          )}
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <SeasonalEditionPill />
              <span className="text-xs sm:text-sm font-serif font-bold text-slate-900">
                {title}
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">{description}</p>
          </div>
        </div>

        {ctaLabel && (
          <Link
            to={ctaTo}
            className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#0a1c36] hover:bg-[#132f54] text-white text-xs font-bold shadow-xs transition-colors whitespace-nowrap"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>
    </div>
  );
};

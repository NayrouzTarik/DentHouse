import React from 'react';
import { Link } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { SEOHead } from '../components/SEOHead';
import { ProtectedImage } from '../components/ProtectedImage';
import { Check, ArrowRight, MessageCircle, Star, Sparkles } from 'lucide-react';
import { getWhatsAppUrl } from '../data/dentHouseData';

interface HomePageProps {
  onOpenConsultation: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenConsultation }) => {
  const whyChooseUs = [
    {
      title: 'Qualified Dental Professionals',
      desc: 'Expert care from highly trained and experienced dentists, focused on your smile.',
    },
    {
      title: 'Save up to 70% on EU/UK prices',
      desc: 'Premium smile transformations at a fraction of comparable EU & UK prices.',
    },
    {
      title: 'Premium-Grade Materials',
      desc: 'Carefully selected materials for beautiful, natural-looking smiles that last.',
    },
    {
      title: 'Seamless International Patient Experience',
      desc: 'Personalised support from your first enquiry to your visit in Marrakech.',
    },
  ];

  const realPatientPhotos = [
    {
      src: '/images/results/after1.webp',
      width: 560,
      height: 315,
      label: 'Composite Bonding Sculpt',
      detail: '2 Night Luxury Stay · Zero Drilling · Natural Aesthetics',
      alt: '20-tooth direct composite bonding before and after smile makeover at Dent House Marrakech',
    },
    {
      src: '/images/results/after3.webp',
      width: 656,
      height: 391,
      label: 'E.max Porcelain Veneers',
      detail: '4 Night Luxury Stay · Handcrafted BL2 Porcelain',
      alt: 'Handcrafted E.max porcelain veneers smile makeover in Marrakech Morocco',
    },
    {
      src: '/images/results/client1.webp',
      width: 883,
      height: 450,
      label: 'Charlotte D. (London, UK)',
      detail: 'Composite Bonding Patient · London, UK',
      alt: 'Charlotte D. from London UK after composite bonding treatment at Dent House Marrakech',
    },
    {
      src: '/images/results/client2.webp',
      width: 625,
      height: 312,
      label: 'Marcus S. (Manchester, UK)',
      detail: 'E.max Veneers Patient · Manchester, UK',
      alt: 'Marcus S. from Manchester UK after E.max porcelain veneers at Dent House Marrakech',
    },
  ];

  return (
    <div>
      <SEOHead routePath="/" />

      {/* 1. Hero Section */}
      <Hero
        onOpenConsultation={onOpenConsultation}
        onExplorePackages={() => { }}
      />

      {/* 2. Why Choose Us For Your Smile? (Exact user specification) */}
      <section className="py-10 sm:py-14 bg-slate-50 border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
            <span className="text-xs font-bold tracking-widest text-[#0284C7] uppercase font-sans">
              PEACE OF MIND
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mt-1.5">
              Why choose us for your smile?
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
              Whether you choose zero-drill{' '}
              <Link to="/treatments#composite-bonding" className="text-[#0284C7] font-semibold hover:underline">
                direct composite bonding
              </Link>{' '}
              or handcrafted{' '}
              <Link to="/treatments#emax-veneers" className="text-[#0284C7] font-semibold hover:underline">
                handcrafted E.max porcelain veneers
              </Link>
              , our{' '}
              <Link to="/packages" className="text-[#0284C7] font-semibold hover:underline">
                all-inclusive Marrakech dental packages
              </Link>{' '}
              and{' '}
              <Link to="/journey" className="text-[#0284C7] font-semibold hover:underline">
                seamless UK &amp; Ireland dental journey
              </Link>{' '}
              give you complete confidence from first flight to final reveal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {whyChooseUs.map((item, idx) => (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-start gap-3.5"
              >
                <div className="w-7 h-7 rounded-full bg-sky-100 text-[#0284C7] flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-4 h-4 stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2B. Starting Guide Packages & Zero-Risk Quote Funnel */}
      <section className="py-12 sm:py-16 bg-white border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <span className="text-xs font-bold tracking-widest text-[#0284C7] uppercase font-sans">
              TRANSPARENT STARTING GUIDES · UK &amp; IRELAND
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mt-1.5">
              Smile Makeovers Starting From £1,299
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
              Every smile is unique—our prices are starting guides, never rigid flat fees. Send 2 photos or submit a 60-second request to receive your exact tailored quote in GBP (£) or EUR (€) within 2 hours.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {/* Home Card 1: Composite Bonding */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 sm:p-7 flex flex-col justify-between hover:border-[#0284C7]/50 transition-all">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0284C7] bg-sky-50 px-2.5 py-1 rounded-md border border-sky-100">
                    Zero Drilling · 1 Visit
                  </span>
                  <span className="text-xs font-semibold text-slate-500">1-Year Warranty</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 mt-3">
                  Direct Composite Bonding
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Up to 20 teeth sculpted chairside in one visit · Optional 2-night stay &amp; VIP transfers
                </p>

                <div className="mt-4 pt-4 border-t border-slate-200/80 flex items-baseline justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
                      Starting from
                    </span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-3xl font-extrabold text-slate-900 font-sans">£1,299</span>
                      <span className="text-xs text-slate-500">(~€1,520)</span>
                    </div>
                    <span className="text-[11px] font-semibold text-emerald-700 block mt-0.5">
                      Full Stay Package from £1,499
                    </span>
                  </div>
                  <div className="text-right text-xs">
                    <span className="text-slate-400 line-through block">UK £5,500–£7,500</span>
                    <span className="text-[#0284C7] font-bold">Save up to 75%</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
                <a
                  href={getWhatsAppUrl("Hello, I would like my exact tailored quote for Composite Bonding (starting from £1,299) at Dent House Marrakech.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 px-4 rounded-xl text-xs font-bold bg-[#0284C7] hover:bg-[#0369A1] text-white flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-white/20" />
                  <span>Get Exact Quote (WhatsApp)</span>
                </a>
                <Link
                  to="/consultation?treatment=Composite%20Bonding%20(Up%20to%2020%20Teeth)"
                  className="py-2.5 px-4 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:text-[#0284C7] hover:border-[#0284C7]/40 flex items-center justify-center gap-1 transition-all"
                >
                  <span>Online Form</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Home Card 2: E.max Veneers */}
            <div className="rounded-2xl border-2 border-[#0284C7] bg-gradient-to-b from-sky-50/50 to-white p-6 sm:p-7 flex flex-col justify-between shadow-sm relative">
              <div className="absolute -top-3 right-5 bg-[#0284C7] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-0.5 rounded-full flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                <span>Most Popular</span>
              </div>
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0284C7] bg-white px-2.5 py-1 rounded-md border border-sky-100">
                    4-Night Stay Included
                  </span>
                  <span className="text-xs font-semibold text-emerald-700">5-Year Warranty</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 mt-3">
                  E.max Porcelain Veneers
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Handcrafted ceramic veneers (up to 20 teeth) · 4-night stay &amp; VIP chauffeur transfers
                </p>

                <div className="mt-4 pt-4 border-t border-sky-100 flex items-baseline justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
                      Starting from
                    </span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-3xl font-extrabold text-[#0284C7] font-sans">£3,450</span>
                      <span className="text-xs text-slate-500">(~€4,040)</span>
                    </div>
                    <span className="text-[11px] font-semibold text-emerald-700 block mt-0.5">
                      Duo (-15%) &amp; Trio (-20%) rates available
                    </span>
                  </div>
                  <div className="text-right text-xs">
                    <span className="text-slate-400 line-through block">UK £11,000–£14,500</span>
                    <span className="text-[#0284C7] font-bold">Save up to 70%</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
                <a
                  href={getWhatsAppUrl("Hello, I would like my exact tailored quote for E.max Porcelain Veneers (starting from £3,450) at Dent House Marrakech.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 px-4 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-white/20" />
                  <span>Get Exact Quote (WhatsApp)</span>
                </a>
                <Link
                  to="/consultation?treatment=E.max%20Porcelain%20Veneers%20(Set%20of%2020%20Teeth)"
                  className="py-2.5 px-4 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:text-[#0284C7] hover:border-[#0284C7]/40 flex items-center justify-center gap-1 transition-all"
                >
                  <span>Online Form</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Risk-Reversal Value Strip */}
          <div className="mt-6 max-w-5xl mx-auto rounded-2xl bg-slate-900 text-white px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-2">
              <span className="font-semibold text-sky-300">Zero-Risk Quote Promise:</span>
              <span>✓ £0 upfront deposit to assess your case</span>
              <span>✓ Pay only for the teeth you need</span>
              <span>✓ 30-day quote lock before booking flights</span>
            </div>
            <Link
              to="/calculator"
              className="shrink-0 font-bold text-sky-300 hover:text-white flex items-center gap-1 transition-colors whitespace-nowrap"
            >
              <span>Customize Estimate</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Real Patient Smiles (2 to 4 Real Pictures) */}
      <section className="py-10 sm:py-14 bg-white border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <span className="text-xs font-bold tracking-widest text-[#0284C7] uppercase font-sans">
                REAL PATIENTS
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mt-1">
                Real Patient Results
              </h2>
            </div>
            <Link
              to="/stories"
              className="text-xs sm:text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] flex items-center gap-1.5"
            >
              <span>See all reviews & before/after in Smile Stories</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {realPatientPhotos.map((photo, i) => (
              <Link
                key={i}
                to="/stories"
                className="group rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 shadow-xs hover:shadow-md transition-all flex flex-col"
              >
                <div className="aspect-4/3 w-full overflow-hidden bg-slate-200">
                  <ProtectedImage
                    src={photo.src}
                    alt={photo.alt || photo.label}
                    width={photo.width}
                    height={photo.height}
                    className="group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                    decoding="async"
                    blurOnFocusLoss={true}
                  />
                </div>
                <div className="p-3.5 flex-1 flex flex-col justify-between">
                  <div className="text-sm font-bold text-slate-900 group-hover:text-[#0284C7] transition-colors">
                    {photo.label}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">{photo.detail}</div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-6 text-center">
            <Link
              to="/stories"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-semibold transition-colors"
            >
              <span>View Smile Stories & Patient Reviews</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Minimal Bottom Conversion Banner */}
      <section className="py-10 sm:py-12 bg-slate-900 text-white border-t border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <h2 className="text-xl sm:text-3xl font-serif font-bold">
            Start with a free WhatsApp smile assessment.
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            Send close-up photos of your smile—or complete our 60-second online form—to receive a direct clinical evaluation, recommended options, and your exact tailored quote before booking your trip.
          </p>
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={getWhatsAppUrl("Hello, I would like to request a free smile assessment and tailored quote at Dent House Marrakech.")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-white bg-[#0284C7] hover:bg-[#0369A1] transition-all cursor-pointer shadow-md text-xs sm:text-sm"
            >
              <MessageCircle className="w-4 h-4 fill-white/20" />
              <span>Get Free WhatsApp Quote</span>
            </a>
            <Link
              to="/consultation"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-white/10 hover:bg-white/20 transition-all text-xs sm:text-sm border border-white/20"
            >
              <span>Request Quote Online</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/packages"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-slate-200 hover:text-white bg-slate-800 hover:bg-slate-700 transition-all text-xs sm:text-sm border border-slate-700"
            >
              <span>Packages From £1,299</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

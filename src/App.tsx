/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ScrollToTop } from './components/ScrollToTop';
import { Navbar } from './components/Navbar';
import { SeasonalTopBanner } from './components/seasonal/SeasonalTopBanner';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { EnquiryTrackingProvider } from './components/EnquiryTrackingProvider';
import { ImageProtectionProvider } from './components/ImageProtectionProvider';
import { CurrencyProvider } from './contexts/CurrencyContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { useSeasonalTheme } from './config/seasonalTheme';
import { trackBookingClick, initClarity, syncEnhancedConversionUserData } from './utils/analytics';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from './data/dentHouseData';

// Pages
import { HomePage } from './pages/HomePage';
import { TreatmentsPage } from './pages/TreatmentsPage';
import { PackagesPage } from './pages/PackagesPage';
import { CalculatorPage } from './pages/CalculatorPage';
import { StoriesPage } from './pages/StoriesPage';
import { AftercarePage } from './pages/AftercarePage';
import { JourneyPage } from './pages/JourneyPage';
import { FaqPage } from './pages/FaqPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { ThankYouPage } from './pages/ThankYouPage';
import { ConsultationPage } from './pages/ConsultationPage';
import { ShareReviewPage } from './pages/ShareReviewPage';
import { ClinicInboxPage } from './pages/ClinicInboxPage';

export function AppContent() {
  const location = useLocation();
  const seasonal = useSeasonalTheme();
  const isChristmas = seasonal.id === 'christmas';
  const isInternalStandalone =
    location.pathname === '/share-review' ||
    location.pathname === '/share-review/' ||
    location.pathname === '/clinic-inbox' ||
    location.pathname === '/clinic-inbox/';
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);
  const [selectedPlanDetails, setSelectedPlanDetails] = useState<any>(null);
  const [activeTreatmentForCalculator, setActiveTreatmentForCalculator] = useState<string>('veneers');

  useEffect(() => {
    initClarity();
    syncEnhancedConversionUserData();
  }, []);

  const handleOpenConsultation = () => {
    trackBookingClick({
      bookingType: 'open_consultation_modal',
      placement: 'cta_trigger',
    });
    setSelectedPlanDetails(null);
    setConsultationModalOpen(true);
  };

  const handleOpenConsultationWithPlan = (plan: any) => {
    trackBookingClick({
      bookingType: 'open_consultation_modal_with_plan',
      placement: 'plan_calculator',
      treatmentType: plan?.treatment || undefined,
    });
    setSelectedPlanDetails(plan);
    setConsultationModalOpen(true);
  };

  const handleSelectTreatmentForCalculator = (treatmentId: string) => {
    setActiveTreatmentForCalculator(treatmentId);
  };

  return (
    <LanguageProvider>
      <CurrencyProvider>
        <ImageProtectionProvider>
          <ScrollToTop />
          <EnquiryTrackingProvider>
        <div className="min-h-screen overflow-x-clip bg-white text-slate-800 flex flex-col font-sans selection:bg-sky-100 selection:text-sky-900">
          {/* Seasonal Top Banner + Navigation Bar (hidden on private standalone internal pages) */}
          {!isInternalStandalone && <SeasonalTopBanner />}
          {!isInternalStandalone && <Navbar onOpenConsultation={handleOpenConsultation} />}

        {/* Dynamic Route Pages */}
        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={<HomePage onOpenConsultation={handleOpenConsultation} />}
            />
            <Route
              path="/treatments"
              element={
                <TreatmentsPage
                  onOpenConsultation={handleOpenConsultation}
                  onSelectTreatmentForCalculator={handleSelectTreatmentForCalculator}
                />
              }
            />
            <Route
              path="/packages"
              element={<PackagesPage onOpenConsultation={handleOpenConsultation} />}
            />
            <Route
              path="/calculator"
              element={
                <CalculatorPage
                  onOpenConsultationWithPlan={handleOpenConsultationWithPlan}
                  activeTreatmentId={activeTreatmentForCalculator}
                />
              }
            />
            <Route path="/plan" element={<Navigate to="/calculator" replace />} />
            <Route
              path="/stories"
              element={<StoriesPage onOpenConsultation={handleOpenConsultation} />}
            />
            <Route
              path="/aftercare"
              element={<AftercarePage onOpenConsultation={handleOpenConsultation} />}
            />
            <Route
              path="/journey"
              element={<JourneyPage onOpenConsultation={handleOpenConsultation} />}
            />
            <Route
              path="/faqs"
              element={<FaqPage onOpenConsultation={handleOpenConsultation} />}
            />
            <Route
              path="/privacy"
              element={<PrivacyPolicyPage onOpenConsultation={handleOpenConsultation} />}
            />
            <Route path="/privacy-policy" element={<Navigate to="/privacy" replace />} />
            {/* Consultation Lead Form Page */}
            <Route
              path="/consultation"
              element={<ConsultationPage onOpenConsultation={handleOpenConsultation} />}
            />
            <Route path="/book" element={<Navigate to="/consultation" replace />} />
            <Route path="/contact" element={<Navigate to="/consultation" replace />} />
            {/* Conversion / Thank You Confirmation Pages (Google Ads Conversion Tracking) */}
            <Route
              path="/thank-you"
              element={<ThankYouPage onOpenConsultation={handleOpenConsultation} />}
            />
            <Route
              path="/conversion"
              element={<ThankYouPage onOpenConsultation={handleOpenConsultation} />}
            />
            <Route
              path="/whatsapp-conversion"
              element={<ThankYouPage onOpenConsultation={handleOpenConsultation} />}
            />
            <Route
              path="/confirmation"
              element={<ThankYouPage onOpenConsultation={handleOpenConsultation} />}
            />
            {/* Private Internal Review Share & Copy Inbox (Unlisted, noindex) */}
            <Route path="/share-review" element={<ShareReviewPage />} />
            <Route path="/clinic-inbox" element={<ClinicInboxPage />} />
            {/* Fallback to Home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Global Footer */}
        {!isInternalStandalone && <Footer onOpenConsultation={handleOpenConsultation} />}

        {/* Consultation & Smile Review Modal */}
        <ConsultationModal
          isOpen={consultationModalOpen}
          onClose={() => setConsultationModalOpen(false)}
          prefilledPlan={selectedPlanDetails}
        />

        {/* Cookie Consent Banner (Google Consent Mode v2) */}
        {!isInternalStandalone && <CookieConsentBanner />}

        {/* Floating Quick WhatsApp Action */}
        {!isInternalStandalone && (
          <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40">
            <div className="relative inline-flex items-center">
              {isChristmas && (
                <img
                  src="/images/christmas/elf-whatsapp.webp"
                  alt="Dent House Marrakech Christmas elf WhatsApp concierge accent"
                  className="pointer-events-none select-none absolute bottom-[calc(100%-8px)] right-0 sm:bottom-[calc(100%-10px)] sm:right-3 w-[62px] sm:w-[86px] h-auto object-contain z-10"
                />
              )}
              <a
                href={getWhatsAppUrl("Hello, I would like to request a free consultation at Dent House Marrakech.")}
                target="_blank"
                rel="noopener noreferrer"
                className="relative flex items-center gap-2 p-3.5 sm:px-4 sm:py-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold rounded-full shadow-xl hover:shadow-2xl transition-all cursor-pointer active:scale-95 group"
                aria-label="Chat with Concierge on WhatsApp"
              >
                <MessageCircle className="w-5 h-5 fill-white/20 shrink-0" />
                <span className="hidden sm:inline text-xs sm:text-sm font-bold pr-1">
                  {`Chat on WhatsApp`}
                </span>
              </a>
            </div>
          </div>
        )}
      </div>
      </EnquiryTrackingProvider>
        </ImageProtectionProvider>
      </CurrencyProvider>
    </LanguageProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  FileText,
  Lock,
  ShieldAlert,
  ShieldCheck,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

import cbPage1 from '../assets/dossiers/composite-bonding-p1.webp';
import cbPage2 from '../assets/dossiers/composite-bonding-p2.webp';
import cbPage3 from '../assets/dossiers/composite-bonding-p3.webp';
import emaxPage1 from '../assets/dossiers/emax-veneers-p1.webp';
import emaxPage2 from '../assets/dossiers/emax-veneers-p2.webp';
import emaxPage3 from '../assets/dossiers/emax-veneers-p3.webp';

export type DossierId = 'composite' | 'emax';

interface PdfPageDef {
  src: string;
  theme: 'dark' | 'light';
}

interface PdfDocConfig {
  id: DossierId;
  shortLabel: string;
  titleEn: string;
  titlePl: string;
  titleFr: string;
  titleEs: string;
  pages: PdfPageDef[];
}

const PDF_DOCS: Record<DossierId, PdfDocConfig> = {
  composite: {
    id: 'composite',
    shortLabel: 'IPS Empress® Direct',
    titleEn: 'Clinical Material Dossier · Composite Bonding (IPS Empress® Direct)',
    titlePl: 'Dokumentacja Materiałowa · Composite Bonding (IPS Empress® Direct)',
    titleFr: 'Dossier Matériaux · Composite Bonding (IPS Empress® Direct)',
    titleEs: 'Dossier de Materiales · Composite Bonding (IPS Empress® Direct)',
    pages: [
      { src: cbPage1, theme: 'dark' },
      { src: cbPage2, theme: 'light' },
      { src: cbPage3, theme: 'light' },
    ],
  },
  emax: {
    id: 'emax',
    shortLabel: 'IPS e.max®',
    titleEn: 'Clinical Material Dossier · E.max Veneers (IPS e.max® Ceramic)',
    titlePl: 'Dokumentacja Materiałowa · Licówki E.max (Ceramika IPS e.max®)',
    titleFr: 'Dossier Matériaux · Facettes E.max (Céramique IPS e.max®)',
    titleEs: 'Dossier de Materiales · Carillas E.max (Cerámica IPS e.max®)',
    pages: [
      { src: emaxPage1, theme: 'dark' },
      { src: emaxPage2, theme: 'light' },
      { src: emaxPage3, theme: 'light' },
    ],
  },
};

const WATERMARK_LOGO_SRC = '/images/logo-transparent.webp';
const WATERMARK_LOGO_FALLBACK = '/images/logo-transparent.png';

interface ProtectedPdfPageCanvasProps {
  src: string;
  theme: 'dark' | 'light';
  pageNumber: number;
  totalPages: number;
  zoomPercent: number;
  isShielded: boolean;
}

const ProtectedPdfPageCanvas: React.FC<ProtectedPdfPageCanvasProps> = ({
  src,
  theme,
  pageNumber,
  totalPages,
  zoomPercent,
  isShielded,
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const loadedPageRef = useRef<HTMLImageElement | null>(null);
  const loadedLogoRef = useRef<HTMLImageElement | null>(null);
  const [ready, setReady] = useState(false);

  const paintPage = useCallback(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    const img = loadedPageRef.current;
    if (!wrapper || !canvas || !img || !img.naturalWidth || !img.naturalHeight) return;

    const width = Math.max(260, Math.round(wrapper.clientWidth));
    const height = Math.round(width * (img.naturalHeight / img.naturalWidth));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0, width, height);

    // Subtle non-obstructive Dent House Marrakech watermark baked into pixels
    const logo = loadedLogoRef.current;
    if (logo && logo.naturalWidth && logo.naturalHeight) {
      const logoAspect = logo.naturalWidth / logo.naturalHeight;
      const wmWidth = Math.min(width * 0.44, 320);
      const wmHeight = wmWidth / logoAspect;

      const offscreen = document.createElement('canvas');
      offscreen.width = Math.max(1, Math.round(wmWidth * dpr));
      offscreen.height = Math.max(1, Math.round(wmHeight * dpr));
      const octx = offscreen.getContext('2d');
      if (octx) {
        octx.scale(dpr, dpr);
        octx.drawImage(logo, 0, 0, wmWidth, wmHeight);
        octx.globalCompositeOperation = 'source-in';
        octx.fillStyle = theme === 'dark' ? '#ffffff' : '#0f172a';
        octx.fillRect(0, 0, wmWidth, wmHeight);

        ctx.save();
        ctx.globalAlpha = theme === 'dark' ? 0.13 : 0.065;
        ctx.drawImage(offscreen, (width - wmWidth) / 2, (height - wmHeight) / 2, wmWidth, wmHeight);
        ctx.restore();
      }
    }

    ctx.restore();
  }, [theme]);

  useEffect(() => {
    setReady(false);
    let cancelled = false;

    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (cancelled) return;
      loadedPageRef.current = img;
      paintPage();
      setReady(true);
    };
    img.src = src;

    if (!loadedLogoRef.current) {
      const logo = new Image();
      logo.decoding = 'async';
      logo.onload = () => {
        if (cancelled) return;
        loadedLogoRef.current = logo;
        if (loadedPageRef.current) paintPage();
      };
      logo.onerror = () => {
        if (!logo.src.endsWith(WATERMARK_LOGO_FALLBACK)) {
          logo.src = WATERMARK_LOGO_FALLBACK;
        }
      };
      logo.src = WATERMARK_LOGO_SRC;
    }

    const wrapper = wrapperRef.current;
    let observer: ResizeObserver | undefined;
    if (wrapper && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        if (loadedPageRef.current) paintPage();
      });
      observer.observe(wrapper);
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, [src, paintPage, zoomPercent]);

  const maxWidthPx = Math.round((820 * zoomPercent) / 100);

  return (
    <div
      ref={wrapperRef}
      style={{ maxWidth: `${maxWidthPx}px` }}
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      onCopy={(e) => e.preventDefault()}
      role="img"
      aria-label={`Page ${pageNumber} of ${totalPages}`}
      className="protected-media relative w-full mx-auto rounded-lg sm:rounded-xl overflow-hidden shadow-lg border border-slate-300/80 bg-white select-none"
    >
      {!ready && (
        <div className="w-full aspect-[1547/2189] bg-slate-200 animate-pulse" />
      )}

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`block w-full pointer-events-none select-none transition-all duration-150 ${
          isShielded ? 'blur-2xl opacity-10' : 'opacity-100'
        }`}
      />

      {/* Transparent anti-save / anti-drag shield */}
      <div
        aria-hidden="true"
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
        className="absolute inset-0 z-10 bg-transparent select-none"
      />

      {isShielded && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-950/85 backdrop-blur-md p-6 text-center select-none">
          <ShieldAlert className="w-8 h-8 text-sky-400 mb-2" />
          <p className="text-sm font-serif font-bold text-white">
            Protected Document · Dent House Marrakech
          </p>
          <p className="text-xs text-slate-300 mt-1 max-w-xs">
            Content masked while window loses focus or capture shortcut is active.
          </p>
        </div>
      )}
    </div>
  );
};

interface ProtectedPdfModalProps {
  isOpen: boolean;
  initialDossier: DossierId;
  onClose: () => void;
}

export const ProtectedPdfModal: React.FC<ProtectedPdfModalProps> = ({
  isOpen,
  initialDossier,
  onClose,
}) => {
  const { tr } = useLanguage();
  const [activeId, setActiveId] = useState<DossierId>(initialDossier);
  const [zoomPercent, setZoomPercent] = useState<number>(100);
  const [isShielded, setIsShielded] = useState<boolean>(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setActiveId(initialDossier);
      setZoomPercent(100);
      setIsShielded(false);
      scrollContainerRef.current?.scrollTo({ top: 0 });
    }
  }, [isOpen, initialDossier]);

  // Strict copy / save / print / DevTools / focus-loss deterrence while viewer is open
  useEffect(() => {
    if (!isOpen || typeof window === 'undefined') return;

    let timer: number | undefined;
    const shieldTemporarily = (ms = 2000) => {
      setIsShielded(true);
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (document.hasFocus() && !document.hidden) setIsShielded(false);
      }, ms);
    };

    const handleBlur = () => setIsShielded(true);
    const handleFocus = () => {
      if (!document.hidden) setIsShielded(false);
    };
    const handleVisibility = () => {
      setIsShielded(document.hidden || !document.hasFocus());
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      const mod = e.ctrlKey || e.metaKey;

      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (
        mod &&
        (k === 's' ||
          k === 'p' ||
          k === 'c' ||
          k === 'u' ||
          k === 'a' ||
          (e.shiftKey &&
            (k === 's' || k === 'i' || k === 'j' || k === 'c' || k === '3' || k === '4' || k === '5')))
      ) {
        e.preventDefault();
        e.stopPropagation();
        shieldTemporarily(2000);
      }

      if (e.key === 'F12' || e.key === 'PrintScreen' || e.code === 'PrintScreen') {
        e.preventDefault();
        e.stopPropagation();
        shieldTemporarily(2400);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'PrintScreen' || e.code === 'PrintScreen') {
        shieldTemporarily(2400);
        try {
          if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            navigator.clipboard.writeText('').catch(() => {});
          }
        } catch {
          // Ignore clipboard write restriction
        }
      }
    };

    window.addEventListener('blur', handleBlur);
    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('keydown', handleKeyDown, { capture: true });
    window.addEventListener('keyup', handleKeyUp, { capture: true });

    return () => {
      if (timer) window.clearTimeout(timer);
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('keydown', handleKeyDown, { capture: true });
      window.removeEventListener('keyup', handleKeyUp, { capture: true });
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const doc = PDF_DOCS[activeId];
  const docTitle = tr(doc.titleEn, doc.titlePl, doc.titleFr, doc.titleEs);

  return (
    <div
      onContextMenu={(e) => e.preventDefault()}
      onCopy={(e) => e.preventDefault()}
      onCut={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex flex-col select-none print:hidden"
      role="dialog"
      aria-modal="true"
      aria-label={docTitle}
    >
      {/* Clean Light Toolbar — No Download / Print Icons */}
      <div className="bg-white border-b border-slate-200 px-3 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2.5 shadow-xs">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-sky-50 border border-sky-200 text-[#0284C7] flex items-center justify-center shrink-0">
            <FileText className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900 truncate">{docTitle}</h3>
            <div className="flex items-center gap-2 text-[11px] text-slate-500">
              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                <Lock className="w-3 h-3" />
                {tr('Protected Read-Only PDF', 'PDF Chroniony (Tylko Podgląd)', 'PDF Protégé (Lecture Seule)', 'PDF Protegido (Solo Lectura)')}
              </span>
              <span>•</span>
              <span>{doc.pages.length} {tr('pages', 'strony', 'pages', 'páginas')}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 ml-auto flex-wrap">
          {/* Switch between the 2 PDFs */}
          <div className="hidden sm:inline-flex rounded-lg bg-slate-100 p-0.5 border border-slate-200 text-[11px] font-semibold">
            <button
              type="button"
              onClick={() => {
                setActiveId('composite');
                scrollContainerRef.current?.scrollTo({ top: 0 });
              }}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                activeId === 'composite'
                  ? 'bg-white text-[#0284C7] shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              IPS Empress® Direct
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveId('emax');
                scrollContainerRef.current?.scrollTo({ top: 0 });
              }}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                activeId === 'emax'
                  ? 'bg-white text-[#0284C7] shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              IPS e.max®
            </button>
          </div>

          {/* Comfortable Zoom Controls */}
          <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700">
            <button
              type="button"
              onClick={() => setZoomPercent((z) => Math.max(75, z - 15))}
              disabled={zoomPercent <= 75}
              aria-label="Zoom out"
              className="p-1.5 hover:bg-slate-200/70 disabled:opacity-35 rounded-l-lg cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-2 text-[11px] font-bold min-w-[44px] text-center">
              {zoomPercent}%
            </span>
            <button
              type="button"
              onClick={() => setZoomPercent((z) => Math.min(145, z + 15))}
              disabled={zoomPercent >= 145}
              aria-label="Zoom in"
              className="p-1.5 hover:bg-slate-200/70 disabled:opacity-35 rounded-r-lg cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={tr('Close PDF viewer', 'Zamknij PDF', 'Fermer le PDF', 'Cerrar PDF')}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            <span>{tr('Close', 'Zamknij', 'Fermer', 'Cerrar')}</span>
          </button>
        </div>
      </div>

      {/* Natural Vertically Stacked PDF Pages (Light Smooth Scroll) */}
      <div
        ref={scrollContainerRef}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        className="flex-1 overflow-y-auto bg-slate-100/95 px-3 sm:px-6 py-6 sm:py-8 space-y-6"
      >
        {doc.pages.map((page, idx) => (
          <ProtectedPdfPageCanvas
            key={`${doc.id}-${idx}`}
            src={page.src}
            theme={page.theme}
            pageNumber={idx + 1}
            totalPages={doc.pages.length}
            zoomPercent={zoomPercent}
            isShielded={isShielded}
          />
        ))}

        <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 pt-1 pb-3">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>
            {tr(
              'Dent House Marrakech · Saving, copying, and printing are disabled on this document.',
              'Dent House Marrakech · Zapisywanie, kopiowanie i drukowanie dokumentu są zablokowane.',
              'Dent House Marrakech · L’enregistrement, la copie et l’impression sont désactivés.',
              'Dent House Marrakech · Guardar, copiar e imprimir están deshabilitados en este documento.'
            )}
          </span>
        </div>
      </div>
    </div>
  );
};

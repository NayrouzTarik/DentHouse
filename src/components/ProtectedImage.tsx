import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useImageProtection } from './ImageProtectionProvider';

interface ProtectedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
  /** Horizontal/vertical focal point (0 to 1, default 0.5 center) for canvas object-cover crop */
  focalPoint?: { x?: number; y?: number };
  /** Show subtle corner clinic attribution + diagonal watermark baked into canvas pixels */
  watermarkText?: string;
  /** Blur photo when browser loses focus (e.g. Snipping Tool / PrintScreen) */
  blurOnFocusLoss?: boolean;
}

/**
 * Multi-layer protected media renderer:
 * 1. Renders SEO-accessible <img> during SSR and initial mount (zero hydration mismatch).
 * 2. Hydrates into an HTML5 <canvas> with baked-in translucent diagonal + corner watermarks,
 *    and unmounts the raw downloadable <img> URL from the live DOM.
 * 3. Adds a transparent anti-drag / anti-context-menu / anti-iOS-touch-callout shield.
 * 4. Optionally blurs on focus loss / PrintScreen to deter Snipping Tool capture.
 */
export const ProtectedImage: React.FC<ProtectedImageProps> = ({
  src,
  alt,
  width,
  height,
  className = '',
  loading = 'lazy',
  decoding = 'async',
  focalPoint,
  watermarkText = 'DENT HOUSE MARRAKECH',
  blurOnFocusLoss = true,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const loadedImgRef = useRef<HTMLImageElement | null>(null);
  const [canvasReady, setCanvasReady] = useState(false);
  const { isWindowShielded, clearShield } = useImageProtection();

  const xRatio = focalPoint?.x ?? 0.5;
  const yRatio = focalPoint?.y ?? 0.5;

  const drawWatermarkedCanvas = () => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const img = loadedImgRef.current;
    if (!container || !canvas || !img || !img.naturalWidth || !img.naturalHeight) return;

    const rect = container.getBoundingClientRect();
    const boxWidth = Math.max(1, Math.round(rect.width));
    const boxHeight = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = boxWidth * dpr;
    canvas.height = boxHeight * dpr;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, boxWidth, boxHeight);

    // Draw image using CSS object-cover math
    const imgAspect = img.naturalWidth / img.naturalHeight;
    const boxAspect = boxWidth / boxHeight;

    let drawWidth: number;
    let drawHeight: number;
    let offsetX = 0;
    let offsetY = 0;

    if (imgAspect > boxAspect) {
      drawHeight = boxHeight;
      drawWidth = boxHeight * imgAspect;
      offsetX = (boxWidth - drawWidth) * xRatio;
    } else {
      drawWidth = boxWidth;
      drawHeight = boxWidth / imgAspect;
      offsetY = (boxHeight - drawHeight) * yRatio;
    }

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);

    // Bake subtle diagonal tiled watermark into the canvas pixels (travels with screenshots)
    if (watermarkText) {
      ctx.save();
      ctx.translate(boxWidth / 2, boxHeight / 2);
      ctx.rotate(-Math.PI / 7);

      const fontSize = Math.max(11, Math.min(16, Math.round(boxWidth * 0.032)));
      ctx.font = `600 ${fontSize}px "Plus Jakarta Sans", Arial, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const stepX = Math.max(170, Math.round(boxWidth * 0.45));
      const stepY = Math.max(85, Math.round(boxHeight * 0.36));

      for (let y = -boxHeight; y <= boxHeight; y += stepY) {
        for (let x = -boxWidth; x <= boxWidth; x += stepX) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
          ctx.fillText(watermarkText, x, y);
          ctx.strokeStyle = 'rgba(15, 23, 42, 0.14)';
          ctx.lineWidth = 0.6;
          ctx.strokeText(watermarkText, x, y);
        }
      }
      ctx.restore();

      // Subtle corner brand stamp
      ctx.save();
      const cornerFontSize = Math.max(9, Math.min(11, Math.round(boxWidth * 0.022)));
      ctx.font = `700 ${cornerFontSize}px "Plus Jakarta Sans", Arial, sans-serif`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'top';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.shadowColor = 'rgba(15, 23, 42, 0.65)';
      ctx.shadowBlur = 4;
      ctx.fillText('© denthousemarrakech.com', boxWidth - 10, 10);
      ctx.restore();
    }

    ctx.restore();
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let isCancelled = false;

    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (isCancelled) return;
      loadedImgRef.current = img;
      drawWatermarkedCanvas();
      setCanvasReady(true);
    };
    img.src = src;

    const container = containerRef.current;
    let observer: ResizeObserver | undefined;
    if (container && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        if (loadedImgRef.current) {
          drawWatermarkedCanvas();
        }
      });
      observer.observe(container);
    }

    return () => {
      isCancelled = true;
      observer?.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, xRatio, yRatio, watermarkText]);

  const showShieldBlur = blurOnFocusLoss && isWindowShielded;

  return (
    <div
      ref={containerRef}
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      onClick={() => {
        if (showShieldBlur) clearShield();
      }}
      className={`protected-media relative w-full h-full overflow-hidden select-none ${
        className
      }`}
      role="img"
      aria-label={alt}
    >
      {/* Initial SSR / Pre-Canvas Accessible Image (unmounted once canvas pixels are painted) */}
      {!canvasReady && (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          decoding={decoding}
          draggable={false}
          style={{
            objectPosition: `${Math.round(xRatio * 100)}% ${Math.round(yRatio * 100)}%`,
          }}
          className={`w-full h-full object-cover pointer-events-none select-none transition-all duration-200 ${
            showShieldBlur ? 'blur-xl scale-105' : ''
          }`}
        />
      )}

      {/* Protected Watermarked Canvas Layer */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`w-full h-full block pointer-events-none select-none transition-all duration-200 ${
          canvasReady ? 'opacity-100' : 'opacity-0 absolute inset-0'
        } ${showShieldBlur ? 'blur-xl scale-105' : ''}`}
      />

      {/* Transparent Anti-Save / Anti-Touch-Callout Glass Shield */}
      <div
        aria-hidden="true"
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
        className="absolute inset-0 z-[5] bg-transparent select-none"
      />

      {/* Protective Focus-Loss Overlay (appears when window loses focus / Snipping Tool opens) */}
      {showShieldBlur && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-slate-950/55 backdrop-blur-md flex items-center justify-center p-3 text-center"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 border border-white/20 text-white text-[11px] font-semibold shadow-lg">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <span>Protected Clinic Media · Click to view</span>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useEffect, useRef, useState } from 'react';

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
  /** Show subtle single centered Dent House Marrakech logo watermark */
  showWatermark?: boolean;
  /** Optional legacy prop kept for compatibility */
  blurOnFocusLoss?: boolean;
}

const WATERMARK_LOGO_SRC = '/images/logo-transparent.webp';
const WATERMARK_LOGO_FALLBACK = '/images/logo-transparent.png';

/**
 * Multi-layer protected image component:
 * 1. Renders SEO-accessible <img> during SSR and initial mount (zero hydration mismatch).
 * 2. Hydrates into an HTML5 <canvas> with a single subtle, centered translucent white
 *    Dent House Marrakech logo watermark baked into the canvas pixels, and removes the raw <img>.
 * 3. Wraps with a transparent anti-save / anti-copy / anti-drag / anti-iOS-touch-callout shield.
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
  showWatermark = true,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const loadedImgRef = useRef<HTMLImageElement | null>(null);
  const loadedLogoRef = useRef<HTMLImageElement | null>(null);
  const [canvasReady, setCanvasReady] = useState(false);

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

    // Draw single subtle white Dent House logo in the exact middle of the image
    const logo = loadedLogoRef.current;
    if (showWatermark && logo && logo.naturalWidth && logo.naturalHeight) {
      const logoAspect = logo.naturalWidth / logo.naturalHeight;
      const maxWmWidth = boxWidth * 0.52;
      const maxWmHeight = boxHeight * 0.34;
      let wmWidth = Math.max(110, maxWmWidth);
      let wmHeight = wmWidth / logoAspect;

      if (wmHeight > maxWmHeight) {
        wmHeight = maxWmHeight;
        wmWidth = wmHeight * logoAspect;
      }

      // Render monochrome white version of the logo onto an offscreen canvas
      const offscreen = document.createElement('canvas');
      offscreen.width = Math.max(1, Math.round(wmWidth * dpr));
      offscreen.height = Math.max(1, Math.round(wmHeight * dpr));
      const octx = offscreen.getContext('2d');

      if (octx) {
        octx.scale(dpr, dpr);
        octx.drawImage(logo, 0, 0, wmWidth, wmHeight);
        octx.globalCompositeOperation = 'source-in';
        octx.fillStyle = '#ffffff';
        octx.fillRect(0, 0, wmWidth, wmHeight);

        ctx.save();
        ctx.globalAlpha = 0.28;
        ctx.shadowColor = 'rgba(15, 23, 42, 0.32)';
        ctx.shadowBlur = 6;
        ctx.drawImage(
          offscreen,
          (boxWidth - wmWidth) / 2,
          (boxHeight - wmHeight) / 2,
          wmWidth,
          wmHeight
        );
        ctx.restore();
      }
    }

    ctx.restore();
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let isCancelled = false;

    const tryRender = () => {
      if (isCancelled || !loadedImgRef.current) return;
      drawWatermarkedCanvas();
      setCanvasReady(true);
    };

    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (isCancelled) return;
      loadedImgRef.current = img;
      tryRender();
    };
    img.src = src;

    if (showWatermark) {
      const logo = new Image();
      logo.decoding = 'async';
      logo.onload = () => {
        if (isCancelled) return;
        loadedLogoRef.current = logo;
        if (loadedImgRef.current) {
          drawWatermarkedCanvas();
        }
      };
      logo.onerror = () => {
        if (!logo.src.endsWith(WATERMARK_LOGO_FALLBACK)) {
          logo.src = WATERMARK_LOGO_FALLBACK;
        }
      };
      logo.src = WATERMARK_LOGO_SRC;
    }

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
  }, [src, xRatio, yRatio, showWatermark]);

  return (
    <div
      ref={containerRef}
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      className={`protected-media relative w-full h-full overflow-hidden select-none ${className}`}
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
          className="w-full h-full object-cover pointer-events-none select-none"
        />
      )}

      {/* Protected Watermarked Canvas Layer */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`w-full h-full block pointer-events-none select-none ${
          canvasReady ? 'opacity-100' : 'opacity-0 absolute inset-0'
        }`}
      />

      {/* Transparent Anti-Save / Anti-Copy / Anti-Touch-Callout Glass Shield */}
      <div
        aria-hidden="true"
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
        className="absolute inset-0 z-[5] bg-transparent select-none"
      />
    </div>
  );
};

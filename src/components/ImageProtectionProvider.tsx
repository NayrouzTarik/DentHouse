import React, { createContext, useContext, useEffect, useState } from 'react';

interface ImageProtectionContextValue {
  /** True while browser window loses focus or PrintScreen was triggered (used to shield sensitive photos) */
  isWindowShielded: boolean;
  /** Manually clear shield when user interacts back with the page */
  clearShield: () => void;
}

const ImageProtectionContext = createContext<ImageProtectionContextValue>({
  isWindowShielded: false,
  clearShield: () => {},
});

export const useImageProtection = () => useContext(ImageProtectionContext);

/**
 * Multi-layer browser image deterrence provider:
 * - Blocks right-click context menu & drag-to-save on protected images & canvases
 * - Blocks Save Page (Ctrl/Cmd+S), Print/Save-to-PDF (Ctrl/Cmd+P), and View Source (Ctrl/Cmd+U) shortcuts
 * - Triggers temporary protective blur on sensitive patient media when window loses focus (e.g. Snipping Tool)
 *   or PrintScreen is pressed, and attempts to clear clipboard on PrintScreen
 */
export const ImageProtectionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isWindowShielded, setIsWindowShielded] = useState(false);

  const clearShield = () => setIsWindowShielded(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let releaseTimer: number | undefined;

    const triggerTemporaryShield = (autoClearMs?: number) => {
      setIsWindowShielded(true);
      if (releaseTimer) {
        window.clearTimeout(releaseTimer);
      }
      if (autoClearMs) {
        releaseTimer = window.setTimeout(() => {
          if (document.hasFocus()) {
            setIsWindowShielded(false);
          }
        }, autoClearMs);
      }
    };

    const isProtectedMediaTarget = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false;
      return Boolean(
        target.closest('.protected-media') ||
          target.tagName === 'IMG' ||
          target.tagName === 'CANVAS'
      );
    };

    const handleContextMenu = (e: MouseEvent) => {
      if (isProtectedMediaTarget(e.target)) {
        e.preventDefault();
      }
    };

    const handleDragStart = (e: DragEvent) => {
      if (isProtectedMediaTarget(e.target)) {
        e.preventDefault();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const ctrlOrMeta = e.ctrlKey || e.metaKey;

      // Block Save (Ctrl/Cmd+S), Print/PDF export (Ctrl/Cmd+P), View Source (Ctrl/Cmd+U)
      if (ctrlOrMeta && (key === 's' || key === 'p' || key === 'u')) {
        e.preventDefault();
        return;
      }

      // Deter macOS screenshot shortcuts (Cmd+Shift+3 / Cmd+Shift+4 / Cmd+Shift+5)
      if (e.metaKey && e.shiftKey && (key === '3' || key === '4' || key === '5')) {
        triggerTemporaryShield(2500);
        return;
      }

      // Deter Windows Snipping Tool (Win+Shift+S / Ctrl+Shift+S)
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && key === 's') {
        e.preventDefault();
        triggerTemporaryShield(2500);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'PrintScreen' || e.code === 'PrintScreen') {
        triggerTemporaryShield(2500);
        try {
          if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            navigator.clipboard.writeText('').catch(() => {});
          }
        } catch {
          // Clipboard API may be denied if permission not granted
        }
      }
    };

    const handleWindowBlur = () => {
      setIsWindowShielded(true);
    };

    const handleWindowFocus = () => {
      setIsWindowShielded(false);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        setIsWindowShielded(true);
      } else if (document.hasFocus()) {
        setIsWindowShielded(false);
      }
    };

    const handlePointerDown = () => {
      if (document.hasFocus()) {
        setIsWindowShielded(false);
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('dragstart', handleDragStart);
    window.addEventListener('keydown', handleKeyDown, { capture: true });
    window.addEventListener('keyup', handleKeyUp, { capture: true });
    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('focus', handleWindowFocus);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });

    return () => {
      if (releaseTimer) window.clearTimeout(releaseTimer);
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('dragstart', handleDragStart);
      window.removeEventListener('keydown', handleKeyDown, { capture: true });
      window.removeEventListener('keyup', handleKeyUp, { capture: true });
      window.removeEventListener('blur', handleWindowBlur);
      window.removeEventListener('focus', handleWindowFocus);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, []);

  return (
    <ImageProtectionContext.Provider value={{ isWindowShielded, clearShield }}>
      {children}
    </ImageProtectionContext.Provider>
  );
};

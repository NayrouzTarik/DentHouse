import React, { useEffect } from 'react';

/**
 * Browser-level image save & copy deterrence provider:
 * - Blocks right-click context menu ("Save Image As" / "Copy Image") on protected media & images
 * - Blocks drag-to-desktop / drag-to-tab on protected media & images
 * - Blocks copy (Ctrl/Cmd+C / Copy) on protected media containers
 * - Blocks Save Page (Ctrl/Cmd+S), Print / Save-to-PDF (Ctrl/Cmd+P), and View Source (Ctrl/Cmd+U)
 * - Attempts to clear clipboard on PrintScreen key press
 */
export const ImageProtectionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    if (typeof window === 'undefined') return;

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

    const handleCopy = (e: ClipboardEvent) => {
      const selection = window.getSelection();
      const anchorEl =
        selection?.anchorNode instanceof Element
          ? selection.anchorNode
          : selection?.anchorNode?.parentElement;

      if (isProtectedMediaTarget(e.target) || (anchorEl && isProtectedMediaTarget(anchorEl))) {
        e.preventDefault();
        try {
          e.clipboardData?.setData('text/plain', '');
        } catch {
          // Ignore clipboard write restrictions
        }
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const ctrlOrMeta = e.ctrlKey || e.metaKey;

      // Block Save (Ctrl/Cmd+S), Print/PDF export (Ctrl/Cmd+P), View Source (Ctrl/Cmd+U)
      if (ctrlOrMeta && (key === 's' || key === 'p' || key === 'u')) {
        e.preventDefault();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'PrintScreen' || e.code === 'PrintScreen') {
        try {
          if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            navigator.clipboard.writeText('').catch(() => {});
          }
        } catch {
          // Clipboard API may be denied if permission not granted
        }
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('dragstart', handleDragStart);
    document.addEventListener('copy', handleCopy);
    window.addEventListener('keydown', handleKeyDown, { capture: true });
    window.addEventListener('keyup', handleKeyUp, { capture: true });

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('dragstart', handleDragStart);
      document.removeEventListener('copy', handleCopy);
      window.removeEventListener('keydown', handleKeyDown, { capture: true });
      window.removeEventListener('keyup', handleKeyUp, { capture: true });
    };
  }, []);

  return <>{children}</>;
};

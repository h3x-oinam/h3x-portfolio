'use client';

import { type ReactNode, useEffect, useRef } from 'react';

interface ModalDialogProps {
  open: boolean;
  onClose: () => void;
  ariaLabelledBy?: string;
  ariaLabel?: string;
  className?: string;
  children: ReactNode;
}

export function ModalDialog({
  open,
  onClose,
  ariaLabelledBy,
  ariaLabel,
  className = '',
  children,
}: ModalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    if (!dialog) return;

    const hasNativeModal = typeof dialog.showModal === 'function';
    const previousFocus =
      !hasNativeModal && document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const closeSafely = (notifyOnFallback: boolean) => {
      const isOpen = dialog.open || dialog.hasAttribute('open');
      if (!isOpen) return;
      if (typeof dialog.close === 'function') {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
        dialog.removeAttribute('aria-modal');
        if (notifyOnFallback) {
          onCloseRef.current();
        }
      }
    };

    if (!dialog.open && !dialog.hasAttribute('open')) {
      if (hasNativeModal) {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
        dialog.setAttribute('aria-modal', 'true');
      }
    }

    // Without native showModal(), trap Tab navigation, handle Escape, and restore focus
    let removeFallbackKeyboard: (() => void) | undefined;
    if (!hasNativeModal) {
      const getFocusables = () =>
        Array.from(
          dialog.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.getClientRects().length > 0);

      if (!dialog.contains(document.activeElement)) {
        const first = getFocusables()[0];
        if (first) {
          first.focus();
        } else {
          dialog.tabIndex = -1;
          dialog.focus();
        }
      }

      const onFallbackKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          closeSafely(true);
          return;
        }
        if (e.key !== 'Tab') return;
        const focusables = getFocusables();
        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const current = document.activeElement;
        if (e.shiftKey && (current === first || !dialog.contains(current))) {
          e.preventDefault();
          last.focus();
        } else if (
          !e.shiftKey &&
          (current === last || !dialog.contains(current))
        ) {
          e.preventDefault();
          first.focus();
        }
      };

      document.addEventListener('keydown', onFallbackKeyDown);
      removeFallbackKeyboard = () => {
        document.removeEventListener('keydown', onFallbackKeyDown);
        if (previousFocus && document.contains(previousFocus)) {
          previousFocus.focus();
        }
      };
    }

    const handleClose = () => {
      dialog.returnValue = '';
      onCloseRef.current();
    };

    dialog.addEventListener('close', handleClose);

    // Fallback for browsers without native <dialog closedby="any">
    let removeLightDismiss: (() => void) | undefined;
    if (
      typeof HTMLDialogElement !== 'undefined' &&
      !('closedBy' in HTMLDialogElement.prototype)
    ) {
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };

      let pressedOutside = false;
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) {
          closeSafely(true);
        }
        pressedOutside = false;
      };

      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      removeLightDismiss = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      removeLightDismiss?.();
      removeFallbackKeyboard?.();
      closeSafely(false);
    };
  }, [open]);

  if (!open) {
    return null;
  }

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby={ariaLabelledBy}
      aria-label={ariaLabel}
      className={`terminal-dialog m-auto max-h-[90dvh] w-[calc(100%-1rem)] overflow-hidden border border-border-strong/80 bg-surface p-0 text-fg-primary shadow-[0_24px_80px_rgba(0,0,0,0.75)] sm:w-[calc(100%-2rem)] ${className}`}
    >
      {children}
    </dialog>
  );
}

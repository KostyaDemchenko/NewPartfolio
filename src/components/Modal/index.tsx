import React, { useEffect, useRef, useState } from "react";
import ModalPortal from "@/src/components/PortalWrapper";

import "./style.scss";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  label?: string;
  /** Element that gets focus back when the modal closes (the button that opened it). */
  returnFocusTo?: React.RefObject<HTMLElement | null>;
  children: React.ReactNode;
}

const ANIMATION_DURATION = 300;
const OPEN_DELAY = 20;

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, label, returnFocusTo, children }) => {
  const [renderState, setRenderState] = useState(isOpen);
  const [visibleState, setVisibleState] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setRenderState(true);
      const openTimer = setTimeout(() => setVisibleState(true), OPEN_DELAY);
      return () => clearTimeout(openTimer);
    }
    setVisibleState(false);
    const closeTimer = setTimeout(() => setRenderState(false), ANIMATION_DURATION);
    return () => clearTimeout(closeTimer);
  }, [isOpen]);

  // Close on Escape, keep the page behind the modal from scrolling,
  // move focus into the dialog and give it back to the opener on close.
  useEffect(() => {
    if (!isOpen) return;
    const opener = returnFocusTo?.current ?? (document.activeElement as HTMLElement | null);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    const focusTimer = setTimeout(() => dialogRef.current?.focus({ preventScroll: true }), OPEN_DELAY);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      opener?.focus({ preventScroll: true });
    };
  }, [isOpen, onClose, returnFocusTo]);

  if (!renderState) return null;

  return (
    <ModalPortal>
      <div
        className={`ModalOverlay ${visibleState ? "open" : ""} ${isOpen ? "" : "closing"}`}
        onClick={onClose}
      >
        <div
          ref={dialogRef}
          className='ModalContent'
          role='dialog'
          aria-modal='true'
          aria-label={label}
          tabIndex={-1}
          onClick={(e) => e.stopPropagation()}
        >
          {children}
        </div>
      </div>
    </ModalPortal>
  );
};

export default Modal;

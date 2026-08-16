import {
    useEffect,
    useRef,
    type ReactNode,
  } from "react";
  
  interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: ReactNode;
  }
  
  export default function Modal({
    isOpen,
    onClose,
    title,
    children,
  }: ModalProps) {
    const modalRef = useRef<HTMLDivElement>(null);
    const previousFocusRef = useRef<HTMLElement | null>(null);
  
    useEffect(() => {
      if (!isOpen) {
        return;
      }
  
      // Remember the element that opened the modal
      previousFocusRef.current = document.activeElement as HTMLElement;
  
      // Move focus into the modal
      const focusTimer = window.setTimeout(() => {
        const firstFocusableElement =
          modalRef.current?.querySelector<HTMLElement>(
            'button, input, textarea, select, a[href], [tabindex]:not([tabindex="-1"])'
          );
  
        firstFocusableElement?.focus();
      }, 0);
  
      const handleKeyDown = (event: KeyboardEvent) => {
        if (!modalRef.current) {
          return;
        }
  
        // Escape closes the modal
        if (event.key === "Escape") {
          event.preventDefault();
          onClose();
          return;
        }
  
        // Trap focus inside the modal
        if (event.key === "Tab") {
          const focusableElements =
            modalRef.current.querySelectorAll<HTMLElement>(
              'button, input, textarea, select, a[href], [tabindex]:not([tabindex="-1"])'
            );
  
          if (focusableElements.length === 0) {
            event.preventDefault();
            return;
          }
  
          const firstElement = focusableElements[0];
          const lastElement =
            focusableElements[focusableElements.length - 1];
  
          if (event.shiftKey && document.activeElement === firstElement) {
            event.preventDefault();
            lastElement.focus();
          } else if (
            !event.shiftKey &&
            document.activeElement === lastElement
          ) {
            event.preventDefault();
            firstElement.focus();
          }
        }
      };
  
      document.addEventListener("keydown", handleKeyDown);
  
      return () => {
        window.clearTimeout(focusTimer);
        document.removeEventListener("keydown", handleKeyDown);
      };
    }, [isOpen, onClose]);
  
    // Return focus to the element that opened the modal
    useEffect(() => {
      if (!isOpen && previousFocusRef.current) {
        previousFocusRef.current.focus();
        previousFocusRef.current = null;
      }
    }, [isOpen]);
  
    if (!isOpen) {
      return null;
    }
  
    const handleOverlayClick = (
      event: React.MouseEvent<HTMLDivElement>
    ) => {
      if (event.target === event.currentTarget) {
        onClose();
      }
    };
  
    return (
      <div
        className="modal-overlay"
        onClick={handleOverlayClick}
      >
        <div
          ref={modalRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          className="modal"
        >
          <div className="modal-header">
            <h2 id="modal-title">{title}</h2>
  
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
            >
              ×
            </button>
          </div>
  
          <div className="modal-content">
            {children}
          </div>
  
          <div className="modal-footer">
            <button type="button" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }
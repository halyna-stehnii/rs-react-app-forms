import { createPortal } from 'react-dom';
import { useEffect } from 'react';
import './Modal.css';

interface ModalProps {
  children: React.ReactNode;
  isOpen: boolean;
  onClose: () => void;
}

function Modal({ children, isOpen, onClose }: ModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscapeKey);
    return () => {
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleOverlayClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  const portalElement = document.getElementById('portal');
  if (!portalElement) {
    console.error('Portal element not found');
    return null;
  }

  return createPortal(
    <>
      <div className="overlay" onClick={handleOverlayClick} />
      <div className="modal">
        {children}
        <button onClick={onClose}>Close</button>
      </div>
    </>,
    portalElement
  );
}

export default Modal;

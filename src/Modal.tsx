import { createPortal } from 'react-dom';
import './Modal.css';

interface ModalProps {
  children: React.ReactNode;
  isOpen: boolean;
  onClose: () => void;
}

function Modal({ children, isOpen, onClose }: ModalProps) {
  if (!isOpen) return null;

  const portalElement = document.getElementById('portal');
  if (!portalElement) {
    console.error('Portal element not found');
    return null;
  }

  return createPortal(
    <>
      <div className="overlay" />
      <div className="modal">
        {children}
        <button onClick={onClose}>Close</button>
      </div>
    </>,
    portalElement
  );
}

export default Modal;

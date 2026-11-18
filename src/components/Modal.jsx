import { useEffect, useRef } from 'react';

export default function Modal({ children, className = '', labelId, onClose }) {
  const closeButton = useRef(null);

  useEffect(() => {
    document.body.classList.add('modal-open');
    closeButton.current?.focus();
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.classList.remove('modal-open');
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className={`modal ${className}`}>
      <div className="modal-backdrop" onClick={onClose} />
      <div className={`modal-card${className.includes('inquiry-modal') ? ' inquiry-modal-card' : ''}`} role="dialog" aria-modal="true" aria-labelledby={labelId}>
        <button ref={closeButton} className="modal-close" type="button" onClick={onClose} aria-label="Close">×</button>
        {children}
      </div>
    </div>
  );
}

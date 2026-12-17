import { useEffect, useRef } from 'react';

// Обёртка над нативным <dialog>: open управляет showModal()/close().
export default function Modal({ open, onClose, className, children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      className={className}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      {...rest}
    >
      {children}
    </dialog>
  );
}

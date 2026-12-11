import React, { useEffect, useRef } from 'react';

export default function ConfirmDialog({ title, message, onConfirm, onCancel }) {
  const ref = useRef(null);

  useEffect(() => {
    ref.current?.focus();

    const key = e => {
      if (e.key === 'Escape') onCancel();
    };

    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [onCancel]);

  return (
    <div className="fixed inset-0 z-40 grid place-items-center bg-black/60 p-4" role="presentation">
      <section
        className="panel w-full max-w-md p-5"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        aria-describedby="confirm-message"
      >
        <h2 id="confirm-title" className="text-lg font-bold">{title}</h2>
        <p id="confirm-message" className="muted my-3">{message}</p>

        <div className="flex justify-end gap-2">
          <button ref={ref} className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button className="btn btn-danger" onClick={onConfirm}>
            Confirm
          </button>
        </div>
      </section>
    </div>
  );
}

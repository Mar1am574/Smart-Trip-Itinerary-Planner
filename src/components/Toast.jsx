import React from 'react';

export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 rounded-lg border border-amber-500 bg-slate-900 px-4 py-3 text-sm text-white shadow-xl"
    >
      {message}
    </div>
  );
}

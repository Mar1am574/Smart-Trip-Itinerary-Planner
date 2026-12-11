
import React from 'react';

export default function ConflictModal({ conflict, onResolve, onClose }) {
  if (!conflict) return null;

  const { mutation, server } = conflict;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4">
      <section className="panel w-full max-w-xl p-5" role="dialog" aria-modal="true" aria-labelledby="conflict-title">
        <h2 id="conflict-title" className="text-xl font-bold">Sync conflict detected</h2>
        <p className="my-2 text-sm muted">
          The server has a different version. Compare the information and choose which copy to keep.
        </p>

        <div className="my-4 grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-slate-900 p-3">
            <h3 className="font-semibold">Your local draft</h3>
            <p className="mt-2 text-sm">{mutation.title || mutation.type || 'Updated itinerary'}</p>
            <p className="text-xs muted">Version {mutation.version || 1}</p>
          </div>

          <div className="rounded-lg bg-slate-900 p-3">
            <h3 className="font-semibold">Server version</h3>
            <p className="mt-2 text-sm">{server.title || 'Latest server copy'}</p>
            <p className="text-xs muted">Version {server.version || 'unknown'}</p>
          </div>
        </div>

        <div className="flex flex-wrap justify-end gap-2">
          <button className="btn btn-secondary" onClick={() => {
            onResolve('server');
            onClose();
          }}>
            Use Server Version
          </button>

          <button className="btn btn-primary" onClick={() => {
            onResolve('local');
            onClose();
          }}>
            Keep My Version
          </button>
        </div>
      </section>
    </div>
  );
}

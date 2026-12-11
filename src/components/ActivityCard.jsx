
import React, { memo } from 'react';
import { formatMoney, formatMinutes } from '../utils/helpers.js';
import { useTrip } from '../context/TripProvider.jsx';

function ActivityCard({ activity, onEdit, onDelete, onView }) {
  const { state } = useTrip();

  return (
    <article
      draggable
      onDragStart={e => {
        e.dataTransfer.setData('text/plain', activity.id);
        e.dataTransfer.effectAllowed = 'move';
      }}
      className="rounded-xl border border-slate-700 bg-slate-900/70 p-3 shadow-sm"
      aria-label={`${activity.title} activity`}
    >
      <div className="flex items-start justify-between gap-2">
        <button className="text-left font-semibold hover:text-blue-300" onClick={onView}>
          {activity.title}
        </button>
        <span className="chip shrink-0">{activity.category}</span>
      </div>

      {activity.notes && (
        <p className="mt-2 line-clamp-2 text-sm muted">{activity.notes}</p>
      )}

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs muted">
        <span>{formatMinutes(Number(activity.duration))}</span>
        <span>{formatMoney(Number(activity.cost), state.currency)}</span>
      </div>

      <div className="mt-3 flex gap-2">
        <button className="btn btn-secondary text-xs" onClick={onEdit}>Edit</button>
        <button className="btn btn-secondary text-xs" onClick={onDelete}>Delete</button>
      </div>
    </article>
  );
}

export default memo(ActivityCard);

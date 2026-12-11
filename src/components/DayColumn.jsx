
import React, { useMemo, useState } from 'react';
import ActivityCard from './ActivityCard.jsx';
import InlineEditor from './InlineEditor.jsx';
import { rollup, formatMinutes, formatMoney } from '../utils/helpers.js';
import { useTrip } from '../context/TripProvider.jsx';

export default function DayColumn({ day, activities, onAdd, onEdit, onView, onDelete, onArchive, onMove }) {
  const { state, mutate } = useTrip();
  const [editing, setEditing] = useState(false);
  const [over, setOver] = useState(false);

  const totals = useMemo(() => rollup(activities), [activities]);

  const receive = e => {
    e.preventDefault();
    setOver(false);
    const id = e.dataTransfer.getData('text/plain');
    if (id) onMove(id, day.id);
  };

  return (
    <section
      className={`panel min-w-[280px] flex-1 p-3 ${over ? 'drop-active' : ''}`}
      onDragOver={e => { e.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={receive}
      aria-label={`${day.title} column`}
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        {editing ? (
          <InlineEditor
            value={day.title}
            onSave={title => {
              mutate({ type: 'UPDATE_DAY', id: day.id, title });
              setEditing(false);
            }}
            onCancel={() => setEditing(false)}
          />
        ) : (
          <div>
            <h2 className="font-bold">{day.title}</h2>
            <p className="mt-1 text-xs muted">
              {formatMinutes(totals.duration)} · {formatMoney(totals.cost, state.currency)}
            </p>
            {totals.duration > 720 && (
              <p role="status" aria-live="polite" className="mt-1 text-xs font-semibold text-amber-400">
                 Overpacked Day
              </p>
            )}
          </div>
        )}

        <div className="flex gap-1">
          <button className="btn btn-secondary px-2 text-xs" onClick={() => setEditing(true)} aria-label={`Rename ${day.title}`}>
            Rename
          </button>
          <button className="btn btn-secondary px-2 text-xs" onClick={onArchive} aria-label={`Archive ${day.title}`}>
            Archive
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {activities.length ? (
          activities.map(activity => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              onEdit={() => onEdit(activity)}
              onView={() => onView(activity)}
              onDelete={() => onDelete(activity)}
            />
          ))
        ) : (
          <div className="rounded-lg border border-dashed border-slate-600 p-5 text-center text-sm muted">
            Drop an activity here or add a new one.
          </div>
        )}
      </div>

      <button className="btn btn-secondary mt-3 w-full" onClick={onAdd}>
        Add activity
      </button>
    </section>
  );
}

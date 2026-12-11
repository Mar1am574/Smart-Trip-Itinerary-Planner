import React, { useEffect, useMemo, useState } from 'react';
import DayColumn from './DayColumn.jsx';
import ActivityDetailModal from './ActivityDetailModal.jsx';
import ConfirmDialog from './ConfirmDialog.jsx';
import { useTrip } from '../context/TripProvider.jsx';

export default function ItineraryBoard({ query, selectedTags }) {
  const { state, mutate, dispatch, setToast, syncOne } = useTrip();
  const [modal, setModal] = useState(null);
  const [confirm, setConfirm] = useState(null);

  const visibleDays = state.days.filter(day => !day.archived);

  useEffect(() => {
    const openQuickAdd = () => setModal({ dayId: visibleDays[0]?.id });
    window.addEventListener('quick-add-activity', openQuickAdd);
    return () => window.removeEventListener('quick-add-activity', openQuickAdd);
  }, [visibleDays]);

  const filtered = useMemo(() => state.activities.filter(activity =>
    (!query || `${activity.title} ${activity.notes}`.toLowerCase().includes(query.toLowerCase())) &&
    (!selectedTags.length || selectedTags.includes(activity.category))
  ), [state.activities, query, selectedTags]);

  const save = activity => {
    mutate({
      type: modal?.activity ? 'UPDATE_ACTIVITY' : 'ADD_ACTIVITY',
      activity
    });

    const mutation = {
      id: crypto.randomUUID(),
      type: 'activity-update',
      title: activity.title,
      version: activity.version || 1,
      payload: activity
    };

    dispatch({ type: 'QUEUE', mutation });
    syncOne(mutation);
    setModal(null);
  };

  const move = (id, dayId) => {
    mutate({ type: 'MOVE_ACTIVITY', id, dayId });
    const item = state.activities.find(a => a.id === id);

    const mutation = {
      id: crypto.randomUUID(),
      type: 'move-activity',
      title: item?.title,
      version: item?.version || 1,
      dayId
    };

    dispatch({ type: 'QUEUE', mutation });
    syncOne(mutation);
  };

  const remove = () => {
    mutate({ type: 'DELETE_ACTIVITY', id: confirm.activity.id });
    setConfirm(null);
    setToast('Activity deleted.');
    window.setTimeout(() => setToast(''), 2500);
  };

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold">Your itinerary</h2>
          <p className="text-sm muted">Drag cards between days to change your schedule.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setModal({ dayId: visibleDays[0]?.id })}>
          + Quick add
        </button>
      </div>

      <div className="mt-4 flex flex-col gap-4 xl:flex-row xl:items-start">
        {visibleDays.map(day => (
          <DayColumn
            key={day.id}
            day={day}
            activities={filtered.filter(a => a.dayId === day.id)}
            onAdd={() => setModal({ dayId: day.id })}
            onEdit={activity => setModal({ activity })}
            onView={activity => setModal({ activity })}
            onDelete={activity => setConfirm({ activity })}
            onArchive={() => setConfirm({ day })}
            onMove={move}
          />
        ))}
      </div>

      {filtered.some(a => !a.dayId) && (
        <section className="panel mt-4 p-4">
          <h3 className="font-semibold">Unassigned activities</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.filter(a => !a.dayId).map(a => (
              <div key={a.id} className="rounded-lg border border-slate-700 p-3">
                <p className="font-semibold">{a.title}</p>
                <button className="btn btn-secondary mt-2 text-xs" onClick={() => setModal({ activity: a })}>
                  Edit
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {modal && (
        <ActivityDetailModal
          activity={modal.activity}
          dayId={modal.dayId}
          onSave={save}
          onClose={() => setModal(null)}
        />
      )}

      {confirm && (
        <ConfirmDialog
          title={confirm.day ? 'Archive this day?' : 'Delete this activity?'}
          message={confirm.day
            ? 'Activities in this day will be moved to Unscheduled Ideas.'
            : `Delete “${confirm.activity.title}”? This cannot be undone.`}
          onCancel={() => setConfirm(null)}
          onConfirm={() => {
            if (confirm.day) {
              mutate({ type: 'ARCHIVE_DAY', id: confirm.day.id });
              setConfirm(null);
            } else {
              remove();
            }
          }}
        />
      )}
    </>
  );
}

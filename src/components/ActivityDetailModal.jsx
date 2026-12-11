import React, { useEffect, useRef, useState } from 'react';
import { validateActivity } from '../utils/validators.js';

const blank = {
  title: '',
  notes: '',
  duration: 60,
  cost: 0,
  category: 'Sightseeing'
};

export default function ActivityDetailModal({ activity, dayId, onSave, onClose }) {
  const [form, setForm] = useState(activity || { ...blank, dayId });
  const [errors, setErrors] = useState({});
  const first = useRef(null);

  useEffect(() => {
    first.current?.focus();

    const key = e => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [onClose]);

  const update = e => {
    setForm(old => ({ ...old, [e.target.name]: e.target.value }));
  };

  const submit = e => {
    e.preventDefault();
    const next = validateActivity(form);
    setErrors(next);

    if (!Object.keys(next).length) {
      onSave({
        ...form,
        duration: Number(form.duration),
        cost: Number(form.cost),
        dayId: form.dayId ?? dayId
      });
    }
  };

  return (
    <div className="fixed inset-0 z-40 grid place-items-center bg-black/70 p-4" role="presentation">
      <form
        className="panel max-h-[90vh] w-full max-w-lg overflow-y-auto p-5"
        role="dialog"
        aria-modal="true"
        aria-labelledby="activity-title"
        onSubmit={submit}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 id="activity-title" className="text-xl font-bold">
            {activity ? 'Edit activity' : 'Add activity'}
          </h2>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>

        <label className="mb-1 block text-sm" htmlFor="title">Title</label>
        <input
          ref={first}
          id="title"
          name="title"
          className="field mb-1"
          value={form.title}
          onChange={update}
        />
        {errors.title && <p className="mb-2 text-xs text-red-400">{errors.title}</p>}

        <label className="mb-1 mt-3 block text-sm" htmlFor="notes">
          Notes / Description
        </label>
        <textarea
          id="notes"
          name="notes"
          className="field"
          rows="3"
          value={form.notes}
          onChange={update}
        />

        <div className="mt-3 grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="duration" className="mb-1 block text-sm">Duration (minutes)</label>
            <input
              id="duration"
              name="duration"
              type="number"
              min="0"
              className="field"
              value={form.duration}
              onChange={update}
            />
            {errors.duration && <p className="text-xs text-red-400">{errors.duration}</p>}
          </div>

          <div>
            <label htmlFor="cost" className="mb-1 block text-sm">Estimated cost</label>
            <input
              id="cost"
              name="cost"
              type="number"
              min="0"
              step="0.01"
              className="field"
              value={form.cost}
              onChange={update}
            />
            {errors.cost && <p className="text-xs text-red-400">{errors.cost}</p>}
          </div>
        </div>

        <label htmlFor="category" className="mb-1 mt-3 block text-sm">Category tag</label>
        <select
          id="category"
          name="category"
          className="field"
          value={form.category}
          onChange={update}
        >
          {['Transit', 'Food', 'Sightseeing', 'Hotel', 'Activity'].map(x => (
            <option key={x}>{x}</option>
          ))}
        </select>

        <div className="mt-5 flex justify-end gap-2">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" type="submit">
            Save activity
          </button>
        </div>
      </form>
    </div>
  );
}

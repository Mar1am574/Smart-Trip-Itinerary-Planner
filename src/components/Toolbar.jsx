import React from 'react';
import { formatMoney } from '../utils/helpers.js';
import { useTrip } from '../context/TripProvider.jsx';

const tags = ['Transit', 'Food', 'Sightseeing', 'Hotel', 'Activity'];

export default function Toolbar({ query, setQuery, selectedTags, setSelectedTags }) {
  const { state, mutate } = useTrip();

  const spend = state.activities.reduce((s, a) => s + Number(a.cost || 0), 0);

  const toggle = tag => {
    setSelectedTags(old =>
      old.includes(tag) ? old.filter(t => t !== tag) : [...old, tag]
    );
  };

  return (
    <section className="panel mb-5 grid gap-4 p-4 lg:grid-cols-[1fr_auto]">
      <div className="flex flex-wrap items-center gap-4">
        <div>
          <p className="text-xs muted">TRIP SPEND</p>
          <p className="text-xl font-bold">
            {formatMoney(spend, state.currency)}
            <span className="text-sm font-normal muted">
              {' '}/ {formatMoney(state.budget, state.currency)}
            </span>
          </p>
        </div>

        <div className="min-w-40">
          <label htmlFor="budget" className="text-xs muted">Trip budget</label>
          <input
            id="budget"
            className="field mt-1"
            type="number"
            min="0"
            value={state.budget}
            onChange={e => mutate({ type: 'SET_BUDGET', value: e.target.value })}
          />
        </div>

        <div>
          <p className="text-xs muted">ACTIVITIES</p>
          <p className="text-xl font-bold">{state.activities.length}</p>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <input
          className="field"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search activities..."
          aria-label="Search activities"
        />

        <div className="flex flex-wrap gap-2">
          {tags.map(tag => (
            <button
              key={tag}
              className={`chip ${selectedTags.includes(tag) ? 'border-blue-400 bg-blue-500/20 text-blue-300' : ''}`}
              aria-pressed={selectedTags.includes(tag)}
              onClick={() => toggle(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

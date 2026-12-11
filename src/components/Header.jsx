import React from 'react';
import { useTrip } from '../context/TripProvider.jsx';

export default function Header() {
  const { state, mutate, dispatch } = useTrip();

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-700/60 px-5 py-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[.22em] text-blue-400">
          Smart travel workspace
        </p>
        <input
          aria-label="Trip name"
          className="mt-1 w-full max-w-xl bg-transparent text-2xl font-bold outline-none"
          value={state.tripName}
          onChange={e => mutate({ type: 'SET_TRIP_NAME', value: e.target.value })}
        />
      </div>

      <div className="flex items-center gap-2">
        <label className="text-xs muted" htmlFor="currency">Currency</label>
        <select
          id="currency"
          className="field w-auto"
          value={state.currency}
          onChange={e => mutate({ type: 'SET_CURRENCY', value: e.target.value })}
        >
          <option>L.E.</option>
          <option>USD</option>
          <option>EUR</option>
        </select>

        <button
          className="btn btn-secondary"
          onClick={() => mutate({
            type: 'SET_THEME',
            value: state.theme === 'dark' ? 'light' : 'dark'
          })}
          aria-label="Toggle theme"
        >
          {state.theme === 'dark' ? 'Light' : 'Dark'}
        </button>

        <button
          className="btn btn-secondary"
          onClick={() => dispatch({ type: 'UNDO' })}
          disabled={!state.history.length}
          title="Ctrl/Cmd + Z"
        >
          Undo
        </button>

        <button
          className="btn btn-secondary"
          onClick={() => dispatch({ type: 'REDO' })}
          disabled={!state.future.length}
          title="Ctrl/Cmd + Y"
        >
          Redo
        </button>
      </div>
    </header>
  );
}

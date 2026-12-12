import { makeId } from '../utils/helpers.js';

export const initialState = {
  tripName: 'Cairo Weekend Escape',
  budget: 12000,
  currency: 'L.E.',
  theme: 'dark',
  days: [
    { id: makeId(), title: 'Unscheduled Ideas', archived: false, version: 1, lastModifiedAt: new Date().toISOString() },
    { id: makeId(), title: 'Day 1: Arrival', archived: false, version: 1, lastModifiedAt: new Date().toISOString() },
    { id: makeId(), title: 'Day 2: Explore', archived: false, version: 1, lastModifiedAt: new Date().toISOString() }
  ],
  activities: [
    { id: makeId(), dayId: null, title: 'Check in at hotel', notes: 'Leave bags and take a short break.', duration: 60, cost: 0, category: 'Hotel', version: 1, lastModifiedAt: new Date().toISOString() },
    { id: makeId(), title: 'Visit the Egyptian Museum', notes: 'Allow time for the main galleries.', duration: 150, cost: 300, category: 'Sightseeing', version: 1, lastModifiedAt: new Date().toISOString() }
  ],
  history: [],
  future: [],
  pending: [],
  hydrated: false
};

initialState.activities[0].dayId = initialState.days[1].id;
initialState.activities[1].dayId = initialState.days[2].id;

const stamp = item => ({
  ...item,
  version: (item.version || 0) + 1,
  lastModifiedAt: new Date().toISOString()
});

export function tripReducer(state, action) {
  switch (action.type) {
    case 'HYDRATE':
      return { ...action.payload, hydrated: true };

    case 'SET_HYDRATED':
      return { ...state, hydrated: true };

    case 'ADD_DAY':
      return {
        ...state,
        days: [...state.days, {
          id: makeId(),
          title: action.title || `Day ${state.days.length}`,
          archived: false,
          version: 1,
          lastModifiedAt: new Date().toISOString()
        }]
      };

    case 'UPDATE_DAY':
      return {
        ...state,
        days: state.days.map(d =>
          d.id === action.id ? stamp({ ...d, title: action.title }) : d
        )
      };

    case 'ARCHIVE_DAY':
      return {
        ...state,
        days: state.days.map(d =>
          d.id === action.id ? stamp({ ...d, archived: true }) : d
        ),
        activities: state.activities.map(a =>
          a.dayId === action.id ? stamp({ ...a, dayId: null }) : a
        )
      };

    case 'ADD_ACTIVITY':
      return {
        ...state,
        activities: [
          ...state.activities,
          stamp({ ...action.activity, id: makeId(), version: 0 })
        ]
      };

    case 'UPDATE_ACTIVITY':
      return {
        ...state,
        activities: state.activities.map(a =>
          a.id === action.activity.id ? stamp({ ...a, ...action.activity }) : a
        )
      };

    case 'DELETE_ACTIVITY':
      return {
        ...state,
        activities: state.activities.filter(a => a.id !== action.id)
      };

    case 'MOVE_ACTIVITY': {
      const item = state.activities.find(a => a.id === action.id);
      if (!item) return state;

      const rest = state.activities.filter(a => a.id !== action.id);
      const target = rest.filter(a => a.dayId === action.dayId);
      const index = Math.max(0, Math.min(action.index ?? target.length, target.length));

      target.splice(index, 0, stamp({ ...item, dayId: action.dayId }));

      const other = rest.filter(a => a.dayId !== action.dayId);
      return { ...state, activities: [...other, ...target] };
    }

    case 'SET_BUDGET':
      return { ...state, budget: Math.max(0, Number(action.value) || 0) };

    case 'SET_CURRENCY':
      return { ...state, currency: action.value };

    case 'SET_THEME':
      return { ...state, theme: action.value };

    case 'SET_TRIP_NAME':
      return { ...state, tripName: action.value };

    case 'QUEUE':
      return { ...state, pending: [...state.pending, action.mutation] };

    case 'REMOVE_PENDING':
      return {
        ...state,
        pending: state.pending.filter(p => p.id !== action.id)
      };

    case 'RESTORE':
      return { ...action.snapshot, hydrated: true };

    case 'UNDO': {
      if (!state.history.length) return state;
      const previous = state.history[state.history.length - 1];

      return {
        ...previous,
        history: state.history.slice(0, -1),
        future: [snapshot(state), ...state.future],
        hydrated: true
      };
    }

    case 'REDO': {
      if (!state.future.length) return state;
      const next = state.future[0];

      return {
        ...next,
        history: [...state.history, snapshot(state)],
        future: state.future.slice(1),
        hydrated: true
      };
    }

    case 'RECORD_HISTORY':
      return {
        ...state,
        history: [...state.history.slice(-19), action.snapshot],
        future: []
      };

    default:
      return state;
  }
}

export const snapshot = state => ({
  tripName: state.tripName,
  budget: state.budget,
  currency: state.currency,
  theme: state.theme,
  days: state.days,
  activities: state.activities,
  pending: state.pending,
  hydrated: true,
  history: [],
  future: []
});

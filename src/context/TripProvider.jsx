import React, { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { initialState, tripReducer, snapshot } from './tripReducer.js';
import { loadTrip, saveTrip } from '../services/storage.js';
import { saveMutation } from '../services/api.js';

const TripContext = createContext(null);

export function TripProvider({ children }) {
  const [state, dispatch] = useReducer(tripReducer, initialState);
  const [toast, setToast] = useState('');
  const [conflict, setConflict] = useState(null);
  const stateRef = useRef(state);

  stateRef.current = state;

  useEffect(() => {
    let active = true;

    loadTrip().then(saved => {
      if (active) {
        dispatch(saved
          ? { type: 'HYDRATE', payload: { ...initialState, ...saved, hydrated: true, history: [], future: [] } }
          : { type: 'SET_HYDRATED' }
        );
      }
    });

    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (state.hydrated) saveTrip(state);
  }, [state]);

  useEffect(() => {
    document.documentElement.classList.toggle('light', state.theme === 'light');
    return () => document.documentElement.classList.remove('light');
  }, [state.theme]);

  const mutate = useCallback(action => {
    dispatch({ type: 'RECORD_HISTORY', snapshot: snapshot(stateRef.current) });
    dispatch(action);
  }, []);

  const syncOne = useCallback(async mutation => {
    try {
      await saveMutation({ ...mutation, version: mutation.version || 1 });
      dispatch({ type: 'REMOVE_PENDING', id: mutation.id });
    } catch (error) {
      if (error.status === 409) {
        setConflict({ mutation, server: error.serverVersion || {} });
      } else {
        setToast('Sync failed. Your local changes are saved.');
        setTimeout(() => setToast(''), 3500);
      }
    }
  }, []);

  const syncPending = useCallback(async () => {
    const pending = [...stateRef.current.pending];
    for (const item of pending) await syncOne(item);
  }, [syncOne]);

  useEffect(() => {
    const online = () => syncPending();
    window.addEventListener('online', online);

    const timer = window.setInterval(syncPending, 45000);

    return () => {
      window.removeEventListener('online', online);
      window.clearInterval(timer);
    };
  }, [syncPending]);

  const value = useMemo(() => ({
    state, dispatch, mutate, toast, setToast,
    conflict, setConflict, syncOne, syncPending
  }), [state, mutate, toast, conflict, syncOne, syncPending]);

  return (
    <TripContext.Provider value={value}>
      {children}
    </TripContext.Provider>
  );
}

export function useTrip() {
  const context = useContext(TripContext);

  if (!context) {
    throw new Error('useTrip must be used inside TripProvider');
  }

  return context;
}

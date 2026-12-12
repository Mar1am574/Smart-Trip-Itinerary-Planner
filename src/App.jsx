import React, { lazy, Suspense, useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Toolbar from './components/Toolbar.jsx';
import ItineraryBoard from './components/ItineraryBoard.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import Toast from './components/Toast.jsx';
import { useTrip } from './context/TripProvider.jsx';

const ConflictModal = lazy(() => import('./components/ConflictModal.jsx'));

export default function App() {
  const { state, toast, conflict, setConflict, dispatch } = useTrip();

  const [query, setQuery] = useState(() => new URLSearchParams(location.search).get('q') || '');
  const [selectedTags, setSelectedTags] = useState(() => new URLSearchParams(location.search).getAll('tag'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (state.hydrated) setLoading(false);
  }, [state.hydrated]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    selectedTags.forEach(tag => params.append('tag', tag));
    history.replaceState(null, '', params.toString() ? `?${params}` : location.pathname);
  }, [query, selectedTags]);

  useEffect(() => {
    const onPop = () => {
      const params = new URLSearchParams(location.search);
      setQuery(params.get('q') || '');
      setSelectedTags(params.getAll('tag'));
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const onKey = e => {
      if (!(e.ctrlKey || e.metaKey)) return;
      if (['input', 'textarea', 'select'].includes(e.target?.tagName?.toLowerCase()) || e.target?.isContentEditable) return;

      if (e.key.toLowerCase() === 'z') {
        e.preventDefault();
        dispatch({ type: 'UNDO' });
      }
      if (e.key.toLowerCase() === 'y') {
        e.preventDefault();
        dispatch({ type: 'REDO' });
      }
      if (e.key.toLowerCase() === 'n') {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent('quick-add-activity'));
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [dispatch]);

  return (
    <ErrorBoundary>
      <div className="min-h-screen">
        <Header />
        <main className="mx-auto max-w-[1600px] p-5">
          <Toolbar query={query} setQuery={setQuery} selectedTags={selectedTags} setSelectedTags={setSelectedTags} />

          {loading ? (
            <div className="grid gap-4 md:grid-cols-3" aria-label="Loading itinerary">
              <div className="panel h-64 animate-pulse" />
              <div className="panel h-64 animate-pulse" />
              <div className="panel h-64 animate-pulse" />
            </div>
          ) : (
            <ItineraryBoard query={query} selectedTags={selectedTags} />
          )}

          <footer className="mt-8 border-t border-slate-700/60 pt-4 text-xs muted">
            Offline-first planner · Local changes are saved in this browser · Filters are shareable in the URL
          </footer>
        </main>

        <Toast message={toast} />
        <Suspense fallback={<div className="fixed inset-0 z-40 grid place-items-center bg-black/50">Loading conflict details…</div>}>
          <ConflictModal
            conflict={conflict}
            onClose={() => setConflict(null)}
            onResolve={choice => choice === 'server' && setConflict(null)}
          />
        </Suspense>
      </div>
    </ErrorBoundary>
  );
}

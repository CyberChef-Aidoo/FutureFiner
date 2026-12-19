'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { Bookmark, Check, X } from 'lucide-react';

const SAVED_STORAGE_KEY = 'future-finder:saved-opportunities';
type SavedContextType = { saved: string[]; loading: boolean; toggle: (slug: string) => void; notify: (message: string) => void };
const SavedContext = createContext<SavedContextType | null>(null);

function parseSaved(value: string | null): string[] {
  if (!value) return [];
  try {
    const parsed: unknown = JSON.parse(value);
    if (!Array.isArray(parsed)) return [];
    return [...new Set(parsed.filter((item): item is string => typeof item === 'string' && item.length > 0 && item.length <= 250))];
  } catch { return []; }
}

export function AppProviders({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState('');
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const notify = useCallback((message: string) => {
    if (timeout.current) clearTimeout(timeout.current);
    setToast(message);
    timeout.current = setTimeout(() => setToast(''), 4500);
  }, []);

  useEffect(() => {
    try { setSaved(parseSaved(window.localStorage.getItem(SAVED_STORAGE_KEY))); }
    catch { /* Browsing still works when browser storage is unavailable. */ }
    setLoading(false);
    function syncSaved(event: StorageEvent) {
      if (event.key === SAVED_STORAGE_KEY || event.key === null) {
        setSaved(parseSaved(event.key === null ? null : event.newValue));
      }
    }
    window.addEventListener('storage', syncSaved);
    return () => {
      window.removeEventListener('storage', syncSaved);
      if (timeout.current) clearTimeout(timeout.current);
    };
  }, []);

  function toggle(slug: string) {
    if (loading) return;
    try {
      const previous = parseSaved(window.localStorage.getItem(SAVED_STORAGE_KEY));
      const adding = !previous.includes(slug);
      const next = adding ? [...previous, slug] : previous.filter(item => item !== slug);
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(next));
      setSaved(next);
      notify(adding ? 'Saved on this browser for later' : 'Removed from your saved opportunities');
    } catch {
      notify('Couldn’t save this opportunity. Allow browser storage and try again.');
    }
  }

  return <SavedContext.Provider value={{ saved, loading, toggle, notify }}>
    {children}
    {toast && <div className="toast" role="status"><span className="toast-icon"><Check size={16} /></span><span>{toast}</span><button onClick={() => setToast('')} aria-label="Dismiss notification"><X size={16} /></button></div>}
  </SavedContext.Provider>;
}

export function useSaved() {
  const context = useContext(SavedContext);
  if (!context) throw new Error('useSaved must be used within AppProviders');
  return context;
}

export function SaveButton({ slug, full = false }: { slug: string; full?: boolean }) {
  const { saved, toggle, loading } = useSaved();
  const active = saved.includes(slug);
  return <button type="button" className={`${full ? 'button button-outline save-full' : 'save-button'}${active ? ' is-saved' : ''}`} onClick={() => toggle(slug)} disabled={loading} aria-label={active ? 'Remove saved opportunity' : 'Save opportunity'} aria-pressed={active} title={active ? 'Saved opportunity' : 'Save for later'}>
    <Bookmark size={full ? 18 : 17} fill={active ? 'currentColor' : 'none'} strokeWidth={1.7} />
    {full && <span>{active ? 'Opportunity saved' : 'Save for later'}</span>}
  </button>;
}

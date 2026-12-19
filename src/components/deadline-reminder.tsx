'use client';

import { useEffect, useRef, useState } from 'react';
import { CalendarDays, LoaderCircle } from 'lucide-react';
import { useSaved } from './providers';

export function DeadlineReminder({ slug }: { slug: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const request = useRef<AbortController | null>(null);
  const { notify } = useSaved();
  useEffect(() => () => request.current?.abort(), [slug]);

  async function download() {
    if (busy) return;
    const controller = new AbortController();
    request.current = controller;
    setBusy(true); setError('');
    try {
      const response = await fetch(`/api/opportunities/${encodeURIComponent(slug)}/calendar`, { signal: controller.signal, cache: 'no-store', headers: { Accept: 'text/calendar' } });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || 'The reminder could not be prepared. Please try again.');
      }
      if (!response.headers.get('content-type')?.includes('text/calendar')) throw new Error('The calendar file is unavailable. Please try again.');
      const file = await response.blob();
      if (controller.signal.aborted) return;
      const url = URL.createObjectURL(file);
      const link = document.createElement('a');
      link.href = url;
      link.download = `future-finder-${slug.replace(/[^a-zA-Z0-9-]/g, '-').slice(0, 180)}.ics`;
      document.body.appendChild(link); link.click(); link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);
      notify('Calendar file ready. Import it into your calendar and check its reminder settings.');
    } catch (error) {
      if (!controller.signal.aborted) setError(error instanceof Error ? error.message : 'Please try again in a moment.');
    } finally { if (!controller.signal.aborted) setBusy(false); }
  }

  return <div className="deadline-reminder"><button type="button" className="button button-outline deadline-reminder-button" onClick={download} disabled={busy} aria-busy={busy}>{busy ? <LoaderCircle size={16} className="spin" /> : <CalendarDays size={16} />}{busy ? 'Preparing calendar file…' : 'Add a calendar reminder'}</button><p>All-day reminder only. Confirm the provider’s closing time; calendar entries don’t auto-update.</p>{error && <p className="form-error" role="alert">{error}</p>}</div>;
}

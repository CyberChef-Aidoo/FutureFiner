'use client';

import { Share2 } from 'lucide-react';
import { useSaved } from './providers';

export function ShareButton({ title }: { title: string }) {
  const { notify } = useSaved();
  async function share() {
    try {
      if (navigator.share) await navigator.share({ title, url: window.location.href });
      else { await navigator.clipboard.writeText(window.location.href); notify('Link copied. Share a little possibility!'); }
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return;
      try { await navigator.clipboard.writeText(window.location.href); notify('Opportunity link copied to clipboard'); }
      catch { notify('Copy the address from your browser to share this opportunity.'); }
    }
  }
  return <button className="share-button" onClick={share}><Share2 size={15} />Share this opportunity</button>;
}

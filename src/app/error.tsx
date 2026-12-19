'use client';

import { RefreshCw } from 'lucide-react';

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <section className="error-page"><span>Oops.</span><h1>A little pause. Not the end of the path.</h1><p>We couldn’t load this page right now. Please give it another try.</p><button className="button button-red" onClick={reset}>Try again <RefreshCw size={16} /></button></section>;
}

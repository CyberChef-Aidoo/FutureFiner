'use client';

import Link from 'next/link';
import { useCallback, useSyncExternalStore } from 'react';
import { ArrowUpRight, Check, ListChecks, RotateCcw } from 'lucide-react';
import { applicationPlanKey, applicationSteps, parseApplicationPlan, planChangedEvent, type ApplicationStepId } from '@/lib/application-plan';
import { useSaved } from './providers';

const serverSnapshot = () => null;

function useApplicationPlan(slug: string) {
  const key = applicationPlanKey(slug);
  const snapshot = useCallback(() => {
    try { return window.localStorage.getItem(key) || '[]'; }
    catch { return '[]'; }
  }, [key]);
  const subscribe = useCallback((notify: () => void) => {
    const onStorage = (event: StorageEvent) => { if (event.key === key || event.key === null) notify(); };
    const onChange = (event: Event) => { if (event instanceof CustomEvent && event.detail?.key === key) notify(); };
    window.addEventListener('storage', onStorage);
    window.addEventListener(planChangedEvent, onChange);
    return () => { window.removeEventListener('storage', onStorage); window.removeEventListener(planChangedEvent, onChange); };
  }, [key]);
  const raw = useSyncExternalStore<string | null>(subscribe, snapshot, serverSnapshot);
  const completed = parseApplicationPlan(raw);
  function toggle(id: ApplicationStepId) {
    const current = parseApplicationPlan(window.localStorage.getItem(key));
    const next = current.includes(id) ? current.filter(step => step !== id) : [...current, id];
    window.localStorage.setItem(key, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(planChangedEvent, { detail: { key } }));
  }
  function reset() {
    window.localStorage.removeItem(key);
    window.dispatchEvent(new CustomEvent(planChangedEvent, { detail: { key } }));
  }
  return { completed, ready: raw !== null, toggle, reset };
}

export function ApplicationPlan({ slug, closed = false }: { slug: string; closed?: boolean }) {
  const { completed, ready, toggle, reset } = useApplicationPlan(slug);
  const { saved, notify } = useSaved();
  const count = completed.length;
  function change(id: ApplicationStepId) {
    try { toggle(id); }
    catch { notify('Your checklist could not be saved. Allow browser storage and try again.'); }
  }
  function clear() {
    try { reset(); notify('Checklist cleared for this opportunity.'); }
    catch { notify('Your checklist could not be reset. Please check your browser storage settings.'); }
  }
  return <section className="application-plan" aria-labelledby="application-plan-heading">
    <div className="application-plan-heading"><span><ListChecks size={21} /></span><div><small>YOUR PRIVATE CHECKLIST</small><h3 id="application-plan-heading">Make a little progress.</h3></div>{count > 0 && <button type="button" className="icon-button" onClick={clear} aria-label="Reset application checklist" title="Reset checklist"><RotateCcw size={15} /></button>}</div>
    <div className="plan-progress-label" role="status" aria-live="polite">{ready ? `${count} of ${applicationSteps.length} steps checked` : 'Loading your checklist…'}</div><progress className="plan-progress" value={count} max={applicationSteps.length} aria-label="Application preparation progress" />
    {closed && <p className="plan-closed-note">This listing is closed. You can keep a personal record here, but check the provider for future rounds.</p>}
    <ul className="application-plan-steps">{applicationSteps.map(step => <li key={step.id} className={completed.includes(step.id) ? 'is-checked' : ''}><label><input type="checkbox" checked={completed.includes(step.id)} disabled={!ready} onChange={() => change(step.id)} /><span><strong>{step.label}</strong><small>{step.description}</small></span></label></li>)}</ul>
    {count === applicationSteps.length && <p className="plan-complete"><Check size={15} />All steps checked. Keep a copy of what you sent.</p>}
    <p className="plan-privacy-note">Stored only in this browser. These are your own checkmarks, not a submission or confirmation from the provider.</p>
    {saved.includes(slug) ? <Link href="/saved" className="plan-shortlist-link">Return to your shortlist <ArrowUpRight size={14} /></Link> : <p className="plan-save-hint">Bookmark this listing above to find your plan easily next time.</p>}
  </section>;
}

export function ApplicationProgressBadge({ slug }: { slug: string }) {
  const { completed, ready } = useApplicationPlan(slug);
  const submitted = completed.includes('submitted');
  return <span className={`application-plan-badge${submitted ? ' is-submitted' : ''}`}><ListChecks size={14} />{!ready ? 'Personal application checklist' : submitted ? 'Submitted · your own record' : completed.length ? `${completed.length} of ${applicationSteps.length} preparation steps checked` : 'Your application checklist is ready'}</span>;
}

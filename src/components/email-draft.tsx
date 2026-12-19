'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Copy, Mail } from 'lucide-react';
import { contactEmail, createMailto, emailDraftText, type EmailDraft } from '@/lib/contact';
import { useSaved } from './providers';

export function EmailDraftPanel({ draft, onEdit, title = 'Your application is ready to send.' }: { draft: EmailDraft; onEdit: () => void; title?: string }) {
  const { notify } = useSaved();
  const [error, setError] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);
  const id = useId();
  useEffect(() => { heading.current?.focus({ preventScroll: true }); }, []);
  async function copy() {
    try { await navigator.clipboard.writeText(emailDraftText(draft)); setError(''); notify('Application copied. Paste it into your email app and send when you’re ready.'); }
    catch { setError('Clipboard access is unavailable. You can select and copy the prepared email below.'); }
  }
  return <section className="form-card application-draft" aria-labelledby={`${id}-heading`}>
    <span className="draft-icon"><Mail size={26} /></span><span className="eyebrow">ONE MORE STEP · SEND BY EMAIL</span><h2 id={`${id}-heading`} ref={heading} tabIndex={-1}>{title}</h2><p>Nothing has been sent or stored by this website. Review your application, then open your email app and send it to the Future Finder team.</p>
    <p className="email-draft-meta">To: <a href={`mailto:${contactEmail}`}>{contactEmail}</a></p><label className="email-draft-label" htmlFor={`${id}-preview`}>Your prepared application</label><textarea className="email-draft-text" id={`${id}-preview`} value={emailDraftText(draft)} readOnly rows={11} />
    <div className="email-draft-actions"><a href={createMailto(draft)} className="button button-red">Open email app <ArrowUpRight size={16} /></a><button type="button" className="button button-outline" onClick={copy}><Copy size={15} />Copy application</button></div><p className="form-privacy">If your email app doesn’t open, copy the draft into a new message. Preparing this draft does not submit an application or guarantee a role.</p><button className="draft-edit-button" type="button" onClick={onEdit}><ArrowLeft size={14} />Edit application</button>{error && <p className="form-error" role="alert">{error}</p>}
  </section>;
}

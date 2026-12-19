'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, Copy, Mail, Send } from 'lucide-react';
import { categories, getCategory } from '@/lib/categories';
import { contactEmail, createMailto, emailDraftText, type EmailDraft } from '@/lib/contact';
import { useSaved } from './providers';

export function PublicForm({ kind, initialSubject = '' }: { kind: 'submit' | 'contact'; initialSubject?: string }) {
  const [error, setError] = useState('');
  const [draft, setDraft] = useState<EmailDraft | null>(null);
  const fields = useRef<Record<string, string>>({ subject: initialSubject });
  const draftHeading = useRef<HTMLHeadingElement>(null);
  const { notify } = useSaved();
  const isSubmission = kind === 'submit';

  useEffect(() => { if (draft) draftHeading.current?.focus(); }, [draft]);

  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setError('');
    const values: Record<string, string> = {};
    new FormData(event.currentTarget).forEach((value, key) => { if (typeof value === 'string') values[key] = value.trim(); });
    fields.current = values;
    if ((values.name || '').length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email || '')) {
      setError('Please enter your name and a valid reply email address.');
      return;
    }
    if (isSubmission) {
      let validUrl = false;
      try { validUrl = ['http:', 'https:'].includes(new URL(values.url).protocol); } catch { /* Show validation feedback below. */ }
      const category = getCategory(values.category);
      if ((values.title || '').length < 5 || !category || !validUrl || (values.description || '').length < 20) {
        setError('Include a title, category, http(s) application link, and at least 20 characters of opportunity details.');
        return;
      }
      setDraft({
        subject: `Opportunity submission: ${values.title}`,
        body: `Hello Future Finder,\n\nI would like to share this opportunity for review.\n\nTitle: ${values.title}\nCategory: ${category.label}\nOfficial application link: ${values.url}\n\nOpportunity details:\n${values.description}\n\nSubmitted by: ${values.name}\nReply email: ${values.email}\n\nThank you!`,
      });
    } else {
      if ((values.subject || '').length < 3 || (values.message || '').length < 10) {
        setError('Please add a subject and a message of at least 10 characters.');
        return;
      }
      setDraft({ subject: values.subject, body: `Hello Future Finder,\n\n${values.message}\n\nName: ${values.name}\nReply email: ${values.email}` });
    }
  }

  async function copyEmail() {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(emailDraftText(draft));
      notify('Email draft copied. Paste it into your email app and send when ready.');
      setError('');
    } catch { setError('Clipboard access is unavailable. Select and copy the prepared email below.'); }
  }

  if (draft) return <section className="form-success email-draft-ready" aria-labelledby="email-draft-heading">
    <span className="form-success-icon"><Mail size={27} /></span>
    <h2 id="email-draft-heading" ref={draftHeading} tabIndex={-1}>Your email draft is ready.</h2>
    <p>Nothing has been sent or stored by this website. Open your email app, review the details, and send your {isSubmission ? 'opportunity for review' : 'message'} to our team.</p>
    <p className="email-draft-meta">To: <a className="email-draft-recipient" href={`mailto:${contactEmail}`}>{contactEmail}</a></p>
    <label className="email-draft-label" htmlFor="email-draft-preview">Review or copy your prepared email</label>
    <textarea id="email-draft-preview" className="email-draft-text" value={emailDraftText(draft)} readOnly rows={9} />
    <div className="email-draft-actions"><a className="button button-red" href={createMailto(draft)}><Mail size={16} />Open email app</a><button className="button button-outline" type="button" onClick={copyEmail}><Copy size={15} />Copy email</button></div>
    <p>If your email app doesn’t open, copy the draft above and paste it into a new email. Preparing a draft does not submit it.</p>
    <button className="draft-edit-button" type="button" onClick={() => { setDraft(null); setError(''); }}><ArrowLeft size={14} />Edit details</button>
    {error && <p className="form-error" role="alert">{error}</p>}
  </section>;

  return <form className="form-card" onSubmit={prepareEmail}>
    <h2>{isSubmission ? 'Share an opportunity' : 'Let’s start a conversation'}</h2>
    <p>{isSubmission ? 'Add the details below to prepare an email for our team.' : 'Write your message below, then send it using your own email app.'}</p>
    <div className="form-fields">
      <div className="form-field"><label htmlFor={`${kind}-name`}>Your name <span>*</span></label><input id={`${kind}-name`} name="name" defaultValue={fields.current.name || ''} placeholder="First and last name" autoComplete="name" required minLength={2} maxLength={100} /></div>
      <div className="form-field"><label htmlFor={`${kind}-email`}>Reply email address <span>*</span></label><input id={`${kind}-email`} name="email" type="email" defaultValue={fields.current.email || ''} placeholder="you@example.com" autoComplete="email" required maxLength={254} /></div>
      {isSubmission ? <>
        <div className="form-field full"><label htmlFor="submit-title">Opportunity title <span>*</span></label><input id="submit-title" name="title" defaultValue={fields.current.title || ''} placeholder="e.g. Graduate internship at your organisation" required minLength={5} maxLength={250} /></div>
        <div className="form-field full"><label htmlFor="submit-category">Category <span>*</span></label><select id="submit-category" name="category" required defaultValue={fields.current.category || ''}><option value="" disabled>Choose the best fit</option>{categories.map(category => <option value={category.slug} key={category.slug}>{category.label}</option>)}</select></div>
        <div className="form-field full"><label htmlFor="submit-url">Official application link <span>*</span></label><input id="submit-url" name="url" type="url" defaultValue={fields.current.url || ''} placeholder="https://your-organisation.com/opportunity" required maxLength={2000} /></div>
        <div className="form-field full"><label htmlFor="submit-description">Opportunity details <span>*</span></label><textarea id="submit-description" name="description" defaultValue={fields.current.description || ''} placeholder="Who can apply? What are the benefits, location, and deadline? Include anything that helps someone take the next step." required minLength={20} maxLength={8000} rows={5} /></div>
      </> : <>
        <div className="form-field full"><label htmlFor="contact-subject">What’s on your mind? <span>*</span></label><input id="contact-subject" name="subject" placeholder="A question, partnership, or listing correction…" defaultValue={fields.current.subject || ''} required minLength={3} maxLength={250} /></div>
        <div className="form-field full"><label htmlFor="contact-message">Your message <span>*</span></label><textarea id="contact-message" name="message" defaultValue={fields.current.message || ''} placeholder="Tell us a little more…" required minLength={10} maxLength={8000} rows={6} /></div>
      </>}
    </div>
    <p className="form-privacy">Your details stay in this page until you choose to send the prepared email. This website does not submit or store this form. <Link href="/privacy">Privacy policy</Link>.</p>
    <button className="button button-red form-submit" type="submit">Prepare email <Send size={16} /></button>
    {error && <p className="form-error" role="alert">{error}</p>}
  </form>;
}

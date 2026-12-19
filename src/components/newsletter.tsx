'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, Copy, Mail, MessageCircle } from 'lucide-react';
import { communityChannelUrl, contactEmail, createMailto, emailDraftText, type EmailDraft } from '@/lib/contact';
import { useSaved } from './providers';

export function Newsletter({ standalone = false }: { standalone?: boolean }) {
  const [email, setEmail] = useState('');
  const [draft, setDraft] = useState<EmailDraft | null>(null);
  const [error, setError] = useState('');
  const { notify } = useSaved();

  function prepareRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nextEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setDraft({ subject: 'Newsletter signup request', body: `Hello Future Finder,\n\nI’d like to receive your opportunity updates. Please let me know how to join the newsletter.\n\nMy email address: ${nextEmail}\n\nThank you!` });
  }

  async function copyRequest() {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(emailDraftText(draft));
      setError('');
      notify('Request copied. Paste it into your email app to send it.');
    } catch { setError(`Clipboard access is unavailable. Email ${contactEmail} to request newsletter updates.`); }
  }

  return <section id="newsletter" className={`newsletter-section${standalone ? ' standalone-newsletter' : ''}`}>
    <div className="container"><div className="newsletter-band">
      <div className="newsletter-copy"><span className="eyebrow"><Mail size={14} /> A LITTLE INSPIRATION. A LOT OF POSSIBILITY.</span><h2>Your next opportunity.<br /><span>Straight to your inbox.</span></h2><p>The opportunities you need. The encouragement to go for them.</p></div>
      <div className="newsletter-form-wrap">
        {draft ? <div className="newsletter-success" role="status"><span><Mail size={25} /></span><div><h3>Finish in your email app.</h3><p>Your request is ready, not sent. Send it to our team to ask about email updates. Preparing a request does not subscribe you.</p><div className="newsletter-email-actions"><a href={createMailto(draft)} className="button button-red">Open email app <ArrowRight size={14} /></a><button type="button" onClick={copyRequest}><Copy size={13} />Copy request</button></div><button type="button" onClick={() => { setDraft(null); setError(''); }}>Change email <ArrowRight size={13} /></button></div></div> : <form onSubmit={prepareRequest}>
          <label htmlFor="newsletter-email" className="newsletter-label">Ask the team about free email updates.</label>
          <div className="newsletter-input"><Mail size={18} /><input id="newsletter-email" aria-label="Your email address" type="email" value={email} maxLength={254} onChange={event => { setEmail(event.target.value); setError(''); }} placeholder="Your email address" autoComplete="email" required /><button className="button button-red" type="submit">Request updates <ArrowRight size={16} /></button></div>
          <div className="newsletter-fineprint"><span><Check size={13} /> Always free</span><span><Check size={13} /> Via your email app</span><Link href="/privacy">Privacy policy</Link></div>
        </form>}
        {!draft && <><p className="newsletter-delivery-note">Prepares an email for you to review and send. This is not an automatic subscription.</p><a className="newsletter-community-cta" href={communityChannelUrl} target="_blank" rel="noreferrer"><MessageCircle size={16} /><span>Follow the community on WhatsApp</span><ArrowUpRight size={14} /></a></>}
        {error && <p className="form-error" role="alert">{error}</p>}
      </div>
      <div className="newsletter-decoration" aria-hidden="true"><span /><span /><span /></div>
    </div></div>
  </section>;
}

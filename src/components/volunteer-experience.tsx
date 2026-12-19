'use client';

import Link from 'next/link';
import { useRef, useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Check, HeartHandshake, Mail, MessageCircle, Monitor, PenTool, Search, Sparkles, Users } from 'lucide-react';
import { getVolunteerRole, volunteerRoles } from '@/lib/community';
import { contactEmail, type EmailDraft } from '@/lib/contact';
import { EmailDraftPanel } from './email-draft';

const icons = { messages: MessageCircle, design: PenTool, research: Search, writing: BookOpen, code: Monitor, community: Users };
const availabilityOptions = ['1–3 hours a week', '4–6 hours a week', '7–10 hours a week', 'More than 10 hours a week', 'Let’s discuss what works'];

export function VolunteerExperience({ initialRole = '' }: { initialRole?: string }) {
  const [fields, setFields] = useState({ name: '', email: '', country: '', role: initialRole, availability: '', portfolio: '', experience: '', motivation: '', consent: false });
  const [draft, setDraft] = useState<EmailDraft | null>(null);
  const [error, setError] = useState('');
  const roleField = useRef<HTMLSelectElement>(null);
  function update(key: keyof typeof fields, value: string | boolean) { setFields(current => ({ ...current, [key]: value })); setError(''); }
  function selectRole(id: string) {
    update('role', id); setDraft(null);
    requestAnimationFrame(() => {
      document.getElementById('volunteer-application')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      roleField.current?.focus({ preventScroll: true });
    });
  }
  function prepareApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    const role = getVolunteerRole(fields.role);
    if (fields.name.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim()) || fields.country.trim().length < 2 || !role || !availabilityOptions.includes(fields.availability) || fields.experience.trim().length < 20 || fields.motivation.trim().length < 30 || !fields.consent) {
      setError('Please complete the required fields, including your experience, motivation, and consent.'); return;
    }
    if (fields.portfolio.trim()) {
      let valid = false;
      try { valid = ['https:', 'http:'].includes(new URL(fields.portfolio.trim()).protocol); } catch { /* Present a useful validation message. */ }
      if (!valid) { setError('Please use a complete http(s) link for your portfolio, or leave it blank.'); return; }
    }
    setError('');
    setDraft({ subject: `Volunteer application — ${role.title} — ${fields.name.trim()}`, body: `Hello Future Finder,\n\nI would like to express my interest in volunteering with your team.\n\nName: ${fields.name.trim()}\nReply email: ${fields.email.trim()}\nCountry / location: ${fields.country.trim()}\nPreferred role: ${role.title}\nAvailability: ${fields.availability}\nPortfolio or relevant link: ${fields.portfolio.trim() || 'Not provided'}\n\nRelevant experience and interests:\n${fields.experience.trim()}\n\nWhy I would like to volunteer:\n${fields.motivation.trim()}\n\nI understand this is a volunteer enquiry and that responsibilities and availability should be agreed with the team. I agree to share these details with Future Finder by email.\n\nThank you for considering my interest,\n${fields.name.trim()}` });
    requestAnimationFrame(() => document.getElementById('volunteer-application')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }

  return <>
    <section className="volunteer-roles-section section-space" id="volunteer-roles" aria-labelledby="volunteer-roles-heading"><div className="container"><div className="section-heading"><div><span className="eyebrow">SIX WAYS TO MAKE A DIFFERENCE</span><h2 id="volunteer-roles-heading">Bring what makes <em>you, you.</em></h2><p>Writers, researchers, creatives, builders, and people people—there’s a way to contribute.</p></div><span className="roles-side-note"><Sparkles size={15} /> Find your kind of meaningful.</span></div><div className="role-grid">{volunteerRoles.map((role, index) => { const Icon = icons[role.icon]; const selected = fields.role === role.id; return <article className={`role-card${selected ? ' selected' : ''}`} key={role.id}><div className="role-card-top"><span className={`role-icon ${role.color}`}><Icon size={25} strokeWidth={1.5} /></span><span className="role-number">0{index + 1}</span></div><h3>{role.title}</h3><p>{role.description}</p><span className="role-skills">{role.skills}</span><button type="button" onClick={() => selectRole(role.id)} aria-label={`Choose ${role.title}`} aria-pressed={selected}>{selected ? <>Your selected role <Check size={16} /></> : <>This sounds like me <ArrowUpRight size={17} /></>}</button></article>; })}</div></div></section>
    <section className="volunteer-benefits"><div className="container values-grid"><div><BookOpen size={27} strokeWidth={1.5} /><span><strong>Put your skills into practice</strong><small>Learn through meaningful, hands-on work.</small></span></div><div><Users size={27} strokeWidth={1.5} /><span><strong>Find your kind of people</strong><small>Collaborate with a purpose-driven team.</small></span></div><div><HeartHandshake size={27} strokeWidth={1.5} /><span><strong>Be part of someone’s next step</strong><small>Make useful opportunities easier to find.</small></span></div></div></section>
    <section className="volunteer-application section-space" id="volunteer-application" aria-labelledby="application-heading"><div className="container volunteer-application-grid"><div className="application-intro"><span className="eyebrow">YOUR NEXT CHAPTER CAN HELP SOMEONE ELSE’S</span><h2 id="application-heading">Let’s make<br /><em>good things happen.</em></h2><p>Tell us a little about yourself, the role you’re interested in, and what you’d like to contribute. Personal projects, student activities, and community experience all help tell your story.</p><ol className="application-steps"><li><span>01</span><div><strong>Choose your contribution</strong><p>Pick the role that feels most like you.</p></div></li><li><span>02</span><div><strong>Make a little introduction</strong><p>Share your interests, experience, and availability.</p></div></li><li><span>03</span><div><strong>Review and send</strong><p>We’ll prepare an email. You review it and send it from your own email app.</p></div></li></ol><div className="volunteer-note"><HeartHandshake size={22} /><p>These are volunteer roles, not paid vacancies. Agree responsibilities, time commitment, and any location or expense arrangements directly with the team.</p></div><a className="text-link" href={`mailto:${contactEmail}`}><Mail size={16} />Questions before you begin?</a></div>
      {draft ? <EmailDraftPanel draft={draft} onEdit={() => setDraft(null)} /> : <form className="form-card volunteer-form" onSubmit={prepareApplication}><div className="form-heading"><span className="eyebrow">A LITTLE INTRODUCTION</span><h3>Your volunteer application</h3><p>Fields marked <span>*</span> are required. No account needed.</p></div><div className="form-fields">
        <div className="form-field"><label htmlFor="volunteer-name">Full name <span>*</span></label><input id="volunteer-name" name="name" value={fields.name} onChange={event => update('name', event.target.value)} autoComplete="name" placeholder="Your first and last name" required minLength={2} maxLength={100} /></div>
        <div className="form-field"><label htmlFor="volunteer-email">Email address <span>*</span></label><input id="volunteer-email" name="email" type="email" value={fields.email} onChange={event => update('email', event.target.value)} autoComplete="email" placeholder="you@example.com" required maxLength={254} /></div>
        <div className="form-field"><label htmlFor="volunteer-country">Country / location <span>*</span></label><input id="volunteer-country" name="country" value={fields.country} onChange={event => update('country', event.target.value)} autoComplete="country-name" placeholder="Where are you based?" required minLength={2} maxLength={100} /></div>
        <div className="form-field"><label htmlFor="volunteer-role">I’d like to help with <span>*</span></label><select ref={roleField} id="volunteer-role" name="role" value={fields.role} onChange={event => update('role', event.target.value)} required><option value="" disabled>Choose your role</option>{volunteerRoles.map(role => <option key={role.id} value={role.id}>{role.title}</option>)}</select></div>
        <div className="form-field"><label htmlFor="volunteer-availability">Your availability <span>*</span></label><select id="volunteer-availability" name="availability" value={fields.availability} onChange={event => update('availability', event.target.value)} required><option value="" disabled>What works for you?</option>{availabilityOptions.map(value => <option key={value} value={value}>{value}</option>)}</select></div>
        <div className="form-field"><label htmlFor="volunteer-portfolio">Portfolio or profile <span className="optional-label">(optional)</span></label><input id="volunteer-portfolio" name="portfolio" type="url" value={fields.portfolio} onChange={event => update('portfolio', event.target.value)} placeholder="https://your-work.com" maxLength={2000} /></div>
        <div className="form-field full"><label htmlFor="volunteer-experience">A little about your experience <span>*</span></label><textarea id="volunteer-experience" name="experience" value={fields.experience} onChange={event => update('experience', event.target.value)} placeholder="Skills, interests, personal projects, or things you’ve helped with…" required minLength={20} maxLength={4000} rows={4} /></div>
        <div className="form-field full"><label htmlFor="volunteer-motivation">Why would you like to volunteer? <span>*</span></label><textarea id="volunteer-motivation" name="motivation" value={fields.motivation} onChange={event => update('motivation', event.target.value)} placeholder="What connects you to our mission? What would you like to contribute?" required minLength={30} maxLength={4000} rows={4} /></div>
      </div><label className="volunteer-consent"><input type="checkbox" checked={fields.consent} onChange={event => update('consent', event.target.checked)} required /><span>I agree to share these details with the Future Finder team by email. <Link href="/privacy">Privacy policy</Link>.</span></label><button className="button button-red form-submit" type="submit">Prepare my application <ArrowRight size={17} /></button><p className="form-privacy">Your details stay in this page. Preparing a draft does not send it or store it on our server—you choose when to send the email.</p>{error && <p className="form-error" role="alert">{error}</p>}</form>}
    </div></section>
  </>;
}

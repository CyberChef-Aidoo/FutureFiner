export const contactEmail = 'office.futurefinder@gmail.com';
export const communityChannelUrl = 'https://whatsapp.com/channel/0029Vaz4lUtFMqrXJsFTCR3I';

export type EmailDraft = { subject: string; body: string };

export function createMailto({ subject, body }: EmailDraft): string {
  const safeSubject = subject.replace(/[\r\n]+/g, ' ').trim().slice(0, 250);
  return `mailto:${contactEmail}?subject=${encodeURIComponent(safeSubject)}&body=${encodeURIComponent(body)}`;
}

export function emailDraftText(draft: EmailDraft): string {
  return `To: ${contactEmail}\nSubject: ${draft.subject}\n\n${draft.body}`;
}

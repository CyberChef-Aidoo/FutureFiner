import type { Opportunity } from './types';
import { isClosed, parseCalendarDate } from './categories';

type CalendarOpportunity = Pick<Opportunity, 'slug' | 'title' | 'deadline' | 'expired' | 'location' | 'applyUrl'>;

function escapeText(value: string) {
  return value.replace(/\\/g, '\\\\').replace(/\r\n|\r|\n/g, '\\n').replace(/;/g, '\\;').replace(/,/g, '\\,');
}

// RFC 5545 folds content lines at 75 octets, without breaking a UTF-8 character.
export function foldCalendarLine(value: string) {
  const lines: string[] = [];
  let line = '';
  let bytes = 0;
  for (const character of value) {
    const length = Buffer.byteLength(character, 'utf8');
    if (bytes + length > 75) { lines.push(line); line = ` ${character}`; bytes = 1 + length; }
    else { line += character; bytes += length; }
  }
  lines.push(line);
  return lines.join('\r\n');
}

export function buildDeadlineCalendar(item: CalendarOpportunity, now = new Date()) {
  const date = parseCalendarDate(item.deadline);
  if (!date || isClosed(item, now)) throw new Error('A current, fixed deadline is required.');
  const start = date.toISOString().slice(0, 10).replace(/-/g, '');
  const end = new Date(date.getTime() + 86_400_000).toISOString().slice(0, 10).replace(/-/g, '');
  const stamp = now.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  const safeSlug = item.slug.replace(/[^a-zA-Z0-9-]/g, '-');
  const safeUrl = /^https?:\/\/[^\s\r\n]+$/.test(item.applyUrl) ? item.applyUrl : '';
  const description = `Published application deadline for ${item.title}.\nThis is an all-day planning reminder, not a verified closing time. Confirm the date, time zone, requirements, and current availability with the official provider.\nThis one-time calendar entry does not update automatically if the listing changes.${safeUrl ? `\nOfficial source: ${safeUrl}` : ''}`;
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Future Finder//Deadline Reminders//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VEVENT', `UID:${safeSlug}@future-finder.local`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${start}`, `DTEND;VALUE=DATE:${end}`,
    `SUMMARY:${escapeText(`Application deadline: ${item.title}`)}`, `DESCRIPTION:${escapeText(description)}`, `LOCATION:${escapeText(item.location)}`, 'TRANSP:TRANSPARENT',
    ...(safeUrl ? [`URL:${safeUrl}`] : []),
    'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', `DESCRIPTION:${escapeText(`Check the official deadline: ${item.title}`)}`, 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR',
  ];
  return lines.map(foldCalendarLine).join('\r\n') + '\r\n';
}

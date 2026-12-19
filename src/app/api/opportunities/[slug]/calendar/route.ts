import { getOpportunity } from '@/lib/content';
import { buildDeadlineCalendar } from '@/lib/calendar';
import { isClosed, parseCalendarDate } from '@/lib/categories';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const item = await getOpportunity(slug);
    if (!item) return Response.json({ error: 'Opportunity not found.' }, { status: 404 });
    if (isClosed(item)) return Response.json({ error: 'This listing is closed. Check the provider for future application rounds.' }, { status: 410 });
    if (!parseCalendarDate(item.deadline)) return Response.json({ error: 'This listing has no fixed deadline to add. Please check the official provider.' }, { status: 400 });
    const filename = `future-finder-${item.slug.replace(/[^a-zA-Z0-9-]/g, '-').slice(0, 180)}.ics`;
    return new Response(buildDeadlineCalendar(item), { headers: { 'Content-Type': 'text/calendar; charset=utf-8', 'Content-Disposition': `attachment; filename="${filename}"`, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
  } catch (error) {
    console.error('Calendar reminder generation failed:', error);
    return Response.json({ error: 'The calendar file could not be prepared. Please try again.' }, { status: 500 });
  }
}

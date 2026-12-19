import { buildEventCalendar, getEventById } from '@/lib/events';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const event = getEventById(id);
    if (!event) return Response.json({ error: 'Event not found.' }, { status: 404 });
    if (event.isPast) return Response.json({ error: 'This event has already taken place and is available as a replay.' }, { status: 410 });
    const filename = `future-finder-${event.id}.ics`;
    return new Response(buildEventCalendar(event), {
      headers: {
        'Content-Type': 'text/calendar; charset=utf-8',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return Response.json({ error: 'Could not prepare event calendar file.' }, { status: 500 });
  }
}

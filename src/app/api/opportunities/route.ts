import { NextRequest, NextResponse } from 'next/server';
import { getOpportunities } from '@/lib/content';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const query = (request.nextUrl.searchParams.get('q') || '').slice(0, 200).toLowerCase().trim();
    const category = request.nextUrl.searchParams.get('category') || undefined;
    const items = await getOpportunities(category);
    const matches = items.filter(item => !query || `${item.title} ${item.organization} ${item.location} ${item.tags.join(' ')}`.toLowerCase().includes(query));
    return NextResponse.json({ total: matches.length, items: matches.slice(0, 12).map(({ content: _content, ...item }) => item) });
  } catch (error) {
    console.error('Opportunity search failed:', error);
    return NextResponse.json({ error: 'Search is temporarily unavailable. Please try again.' }, { status: 500 });
  }
}

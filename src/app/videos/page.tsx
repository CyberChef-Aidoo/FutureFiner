import type { Metadata } from 'next';
import { Play } from 'lucide-react';
import { PageHeading } from '@/components/page-heading';
import { VideoLibrary } from '@/components/video-library';
import { ShareOpportunityBanner } from '@/components/action-banners';
import { getVideoGuide } from '@/lib/videos';

export const dynamic = 'force-dynamic';
type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams;
  const requested = Array.isArray(params.watch) ? params.watch[0] : params.watch;
  const video = getVideoGuide(requested);
  return { title: video ? `${video.shortTitle} — Watch & learn` : 'Watch & learn — Short guides for your next chapter', description: video?.description || 'Short, caption-led video guides for finding opportunities, preparing scholarship applications, and getting involved as a volunteer. Watch, read, and take your next step.' };
}

export default async function VideosPage({ searchParams }: Props) {
  const params = await searchParams;
  const requested = Array.isArray(params.watch) ? params.watch[0] : params.watch;
  const video = getVideoGuide(requested);
  return <>
    <PageHeading title="Small screens. Bigger possibilities" label="Watch & learn" eyebrow="THE NEXT CHAPTER SERIES" description="A little clarity for the things you’re figuring out. Short, silent guides with practical next steps, captions, and full transcripts. No account needed." icon={<Play />} color="green" />
    <VideoLibrary initialVideoId={video?.id} unavailable={Boolean(requested && !video)} />
    <ShareOpportunityBanner />
  </>;
}

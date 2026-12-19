import videoData from '@/data/video-guides.json';

export type VideoGuide = (typeof videoData)[number];
export const videoGuides = videoData;
export const videoCategories = ['All videos', ...new Set(videoGuides.map(video => video.category))];

export function getVideoGuide(id: string | null | undefined) {
  return videoGuides.find(video => video.id === id);
}

export function formatVideoTime(seconds: number) {
  const safe = Math.max(0, Math.floor(seconds));
  return `${Math.floor(safe / 60)}:${String(safe % 60).padStart(2, '0')}`;
}

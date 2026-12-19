'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Captions, Play, Search, VolumeX, X } from 'lucide-react';
import { formatVideoTime, videoCategories, videoGuides } from '@/lib/videos';
import { useVideo, VideoTrigger } from './video-player';

export function VideoLibrary({ initialVideoId, unavailable = false }: { initialVideoId?: string; unavailable?: boolean }) {
  const { openVideo, closeVideo } = useVideo();
  const [category, setCategory] = useState('All videos');
  const [query, setQuery] = useState('');
  const opened = useRef<string | null>(null);
  useEffect(() => {
    if (!initialVideoId) {
      if (opened.current) closeVideo();
      opened.current = null;
      return;
    }
    if (opened.current !== initialVideoId) {
      const frame = requestAnimationFrame(() => { opened.current = initialVideoId; openVideo(initialVideoId); });
      return () => cancelAnimationFrame(frame);
    }
  }, [initialVideoId, openVideo, closeVideo]);
  const matching = videoGuides.filter(video => (category === 'All videos' || video.category === category) && `${video.title} ${video.shortTitle} ${video.category} ${video.description} ${video.cues.map(cue => `${cue.heading} ${cue.text}`).join(' ')}`.toLowerCase().includes(query.trim().toLowerCase()));
  function reset() { setCategory('All videos'); setQuery(''); }

  return <section className="video-library-section section-space"><div className="container">
    {unavailable && <div className="archived-notice"><Play size={17} /><p>That guide isn’t available. Explore the collection below, or <Link href="/videos">view all videos</Link>.</p></div>}
    <div className="video-library-tools"><div className="category-filter-pills" aria-label="Filter videos by topic">{videoCategories.map(item => <button type="button" key={item} onClick={() => setCategory(item)} aria-pressed={category === item} className={category === item ? 'active' : ''}>{item}</button>)}</div><div className="video-library-search"><Search size={17} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search a topic or a tip…" aria-label="Search videos" />{query && <button type="button" aria-label="Clear video search" onClick={() => setQuery('')}><X size={15} /></button>}</div></div>
    <div className="video-library-meta"><p><strong>{matching.length}</strong> {matching.length === 1 ? 'short guide' : 'short guides'} for your next chapter</p><span><VolumeX size={14} />No sound needed <i /> <Captions size={15} />Captions & transcripts</span></div>
    {matching.length ? <div className="video-library-grid">{matching.map(video => <article className="video-library-card" key={video.id}><VideoTrigger videoId={video.id} className="video-library-poster"><img src={video.poster} alt="" loading="lazy" /><span className="media-play-circle"><Play size={23} fill="currentColor" /></span><span className="video-card-duration">{formatVideoTime(video.durationSeconds)}</span></VideoTrigger><div className="video-library-card-body"><span className="eyebrow">{video.category}</span><h2>{video.shortTitle}</h2><p>{video.description}</p><div><span><Captions size={14} />Caption-led guide</span><VideoTrigger videoId={video.id} className="video-library-watch" label={`Watch guide: ${video.shortTitle}`}>Watch guide <ArrowRight size={14} /></VideoTrigger></div></div></article>)}</div> : <div className="empty-state browser-empty"><span className="empty-icon"><Search size={29} /></span><h2>Let’s try a different direction.</h2><p>No guides match these filters. Try another topic or clear your search.</p><button type="button" className="button button-red" onClick={reset}>Show all videos <ArrowRight size={16} /></button></div>}
    <div className="video-library-note"><span><Captions size={23} /></span><div><h3>A little learning, on your terms.</h3><p>Every guide includes on-screen text, optional English captions, and a full transcript. Pause, replay, or jump to a step whenever you like. These original guides use illustrative stock footage—not recordings of our team or programme participants.</p></div></div>
  </div></section>;
}

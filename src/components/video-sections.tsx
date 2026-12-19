import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Captions, Clock, Play, VolumeX } from 'lucide-react';
import { formatVideoTime, getVideoGuide, videoGuides } from '@/lib/videos';
import { VideoTrigger } from './video-player';

export function VideoSection() {
  const [featured, ...otherGuides] = videoGuides;
  return <section className="watch-section section-space" id="watch-and-learn" aria-labelledby="watch-section-heading"><div className="container"><div className="section-heading"><div><span className="eyebrow"><span className="media-new-label">NEW</span> WATCH & LEARN</span><h2 id="watch-section-heading">Press play on <em>possibility.</em></h2><p>A few seconds of clarity. A practical next step. Something to carry with you.</p></div><Link href="/videos" className="button button-outline section-link">Explore the video library <ArrowUpRight size={16} /></Link></div>
    <div className="watch-feature-grid"><article className="watch-featured"><img src={featured.poster} alt="" loading="lazy" /><div className="watch-feature-shade" /><span className="watch-feature-label"><Play size={11} fill="currentColor" />THE NEXT CHAPTER SERIES</span><span className="watch-feature-duration"><Clock size={12} />{formatVideoTime(featured.durationSeconds)}</span><div className="watch-feature-copy"><span>{featured.eyebrow}</span><h3>{featured.title}</h3><p>One small step can make your next one clearer.</p></div><VideoTrigger videoId={featured.id} className="watch-feature-play"><span className="media-play-circle"><Play size={25} fill="currentColor" /></span></VideoTrigger></article>
      <div className="watch-next"><div className="watch-next-heading"><span className="eyebrow">A LITTLE MORE DIRECTION</span><h3>There’s more than one<br />way <em>forward.</em></h3></div>{otherGuides.map(video => <VideoTrigger key={video.id} videoId={video.id} className="watch-next-card"><span className="watch-next-poster"><img src={video.poster} alt="" loading="lazy" /><span><Play size={13} fill="currentColor" /></span><small>{formatVideoTime(video.durationSeconds)}</small></span><span className="watch-next-copy"><small>{video.category}</small><strong>{video.shortTitle}</strong><span>Watch the guide <ArrowUpRight size={13} /></span></span></VideoTrigger>)}<div className="watch-format-note"><VolumeX size={16} /><span>Silent guides. Real next steps.</span><Captions size={17} /></div></div>
    </div><p className="watch-section-note">Original on-screen guides with illustrative stock footage. Optional English captions and full transcripts included.</p>
  </div></section>;
}

export function VideoCallout({ videoId, title, description }: { videoId: string; title: string; description: string }) {
  const video = getVideoGuide(videoId);
  if (!video) return null;
  return <section className="video-callout-section" aria-label={title}><div className="container"><div className="video-callout"><div className="video-callout-poster"><img src={video.poster} alt="" loading="lazy" /><VideoTrigger videoId={video.id} className="video-callout-play"><span className="media-play-circle"><Play size={20} fill="currentColor" /></span></VideoTrigger><span className="video-callout-duration">{formatVideoTime(video.durationSeconds)}</span></div><div className="video-callout-copy"><span className="eyebrow"><Play size={10} fill="currentColor" /> WATCH & LEARN</span><h2>{title}</h2><p>{description}</p><small><VolumeX size={12} />Silent, on-screen guide · Illustrative footage</small></div><VideoTrigger videoId={video.id} className="button button-outline video-callout-button" label={`Watch guide: ${video.shortTitle}`}>Watch the guide <ArrowRight size={16} /></VideoTrigger></div></div></section>;
}

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Captions, Check, ChevronDown, Clock, Copy, Play, RotateCcw, VolumeX, X } from 'lucide-react';
import { formatVideoTime, getVideoGuide, videoGuides } from '@/lib/videos';
import { useSaved } from './providers';

type VideoContextValue = { openVideo: (id: string) => void; closeVideo: () => void };
const VideoContext = createContext<VideoContextValue | null>(null);

export function VideoProvider({ children }: { children: ReactNode }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [cueIndex, setCueIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  const { notify } = useSaved();
  const active = getVideoGuide(activeId);
  const currentCue = active?.cues[cueIndex] || active?.cues[0];
  const next = videoGuides[(videoGuides.findIndex(video => video.id === activeId) + 1) % videoGuides.length];

  const openVideo = useCallback((id: string) => {
    if (!getVideoGuide(id)) return;
    if (!dialog.current?.open) lastFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setError(false); setLoaded(false); setCompleted(false); setCueIndex(0); setActiveId(id);
  }, []);

  const closeVideo = useCallback(() => {
    player.current?.pause();
    if (dialog.current?.open) dialog.current.close();
    setActiveId(null);
    setError(false); setLoaded(false); setCompleted(false); setCueIndex(0);
    requestAnimationFrame(() => { if (lastFocus.current?.isConnected) lastFocus.current.focus({ preventScroll: true }); });
  }, []);

  useEffect(() => {
    if (previousPath.current !== pathname) { previousPath.current = pathname; closeVideo(); }
  }, [pathname, closeVideo]);

  useEffect(() => {
    if (!activeId) return;
    const element = player.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (dialog.current) {
      if (!dialog.current.open) dialog.current.showModal();
      dialog.current.scrollTop = 0;
    }
    element?.play().catch(() => { /* Native controls remain available if a browser requires another tap. */ });
    return () => { element?.pause(); document.body.style.overflow = previousOverflow; };
  }, [activeId]);

  async function copyLink() {
    if (!active) return;
    try { await navigator.clipboard.writeText(`${window.location.origin}/videos?watch=${encodeURIComponent(active.id)}`); notify('Video link copied. Share a little possibility.'); }
    catch { notify('Clipboard access is unavailable. Open this guide from the video library to share its page address.'); }
  }

  function retry() {
    setError(false); setLoaded(false);
    player.current?.load();
    player.current?.play().catch(() => {});
  }

  return <VideoContext.Provider value={{ openVideo, closeVideo }}>
    {children}
    <dialog ref={dialog} className="video-dialog" aria-labelledby="video-player-title" aria-describedby="video-player-description" onClose={closeVideo} onCancel={() => player.current?.pause()} onClick={event => { if (event.target === event.currentTarget) closeVideo(); }}>
      {active && <div className="video-dialog-content">
        <div className="video-dialog-heading"><div><span className="eyebrow">FUTURE FINDER · WATCH & LEARN</span><h2 id="video-player-title">{active.shortTitle}</h2></div><button type="button" className="icon-button video-close" onClick={closeVideo} aria-label="Close video"><X size={23} /></button></div>
        <div className="video-dialog-stage">
          <video key={active.id} ref={player} controls playsInline muted preload="metadata" poster={active.poster} aria-label={active.shortTitle} onLoadedMetadata={() => { setLoaded(true); setError(false); setCueIndex(0); }} onTimeUpdate={event => { const time = event.currentTarget.currentTime; const index = active.cues.findIndex(cue => time >= cue.start && time < cue.end); setCueIndex(index < 0 ? active.cues.length - 1 : index); }} onError={() => setError(true)} onEnded={() => setCompleted(true)} onPlay={() => setCompleted(false)}>
            <source src={active.src} type="video/mp4" />
            <track src={active.captions} kind="captions" srcLang="en" label="English guide captions" />
            Your browser does not support this video. You can open the video file or read the transcript below.
          </video>
          {error && <div className="video-load-error" role="alert"><Play size={29} /><h3>This guide couldn’t load.</h3><p>Try again, or open the video file directly. The full transcript is still available below.</p><div><button type="button" className="button button-cream" onClick={retry}><RotateCcw size={15} />Try again</button><a href={active.src} target="_blank" rel="noreferrer" className="video-file-link">Open video file <ArrowUpRight size={14} /></a></div></div>}
        </div>
        <div className="video-dialog-body">
          <div className="video-format-row"><span><Clock size={14} />{formatVideoTime(active.durationSeconds)}</span><span><VolumeX size={15} />Silent, on-screen guide</span><span><Captions size={15} />English captions available</span></div>
          <p id="video-player-description" className="video-player-description sr-only">{active.description}</p>
          {currentCue && <div className="video-current-step" aria-live="off"><div><span>ON-SCREEN NOW</span><span>STEP {String(cueIndex + 1).padStart(2, '0')} / {String(active.cues.length).padStart(2, '0')}</span></div><h3>{currentCue.heading}</h3><p>{currentCue.text}</p></div>}
          {completed && <p className="video-completed" role="status"><Check size={15} />A little inspiration, ready to put into action.</p>}
          <div className="video-dialog-actions"><Link href={active.actionHref} className="button button-red" onClick={closeVideo}>{active.actionLabel}<ArrowUpRight size={16} /></Link><div><button type="button" className="video-text-button" onClick={copyLink}><Copy size={15} />Copy link</button><button type="button" className="video-text-button" onClick={() => openVideo(next.id)}>Next guide <ArrowRight size={16} /></button></div></div>
          <details className="video-transcript"><summary><BookOpen size={16} /><span>Read the full transcript</span><ChevronDown size={16} /></summary><ol>{active.cues.map(cue => <li key={cue.start}><button type="button" disabled={!loaded} onClick={() => { if (player.current) player.current.currentTime = cue.start; }} aria-label={`Jump to ${formatVideoTime(cue.start)}: ${cue.heading}`}>{formatVideoTime(cue.start)}</button><div><strong>{cue.heading}</strong><p>{cue.text}</p></div></li>)}</ol></details>
          <p className="video-credits">Original Future Finder guidance with illustrative stock footage by <a href={active.footagePage} target="_blank" rel="noreferrer">{active.footageCreator} / Pexels</a>. This is not a recording of the Future Finder team. No sound is needed; optional captions are available in the player.</p>
        </div>
      </div>}
    </dialog>
  </VideoContext.Provider>;
}

export function useVideo() {
  const context = useContext(VideoContext);
  if (!context) throw new Error('Video controls must be used inside VideoProvider');
  return context;
}

export function VideoTrigger({ videoId, className = '', children, label }: { videoId: string; className?: string; children?: ReactNode; label?: string }) {
  const { openVideo } = useVideo();
  const guide = getVideoGuide(videoId);
  if (!guide) return null;
  return <button type="button" className={`video-trigger ${className}`} onClick={() => openVideo(videoId)} aria-label={label || `Play ${guide.shortTitle}`}>{children || <><Play size={16} fill="currentColor" />Watch the guide</>}</button>;
}

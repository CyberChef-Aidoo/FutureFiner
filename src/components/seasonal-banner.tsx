'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Download, Eye, Share2, Sparkles, X } from 'lucide-react';
import { getActiveSeason, SEASONAL_CAMPAIGNS, type SeasonalCampaign } from '@/lib/seasons';
import { useSaved } from './providers';

function dismissStorageKey(seasonId: string) {
  return `future-finder:dismissed-season:${seasonId}`;
}

export function SeasonalTopRibbon() {
  const active = getActiveSeason();
  const [dismissed, setDismissed] = useState(false);
  const [flyerOpen, setFlyerOpen] = useState(false);

  useEffect(() => {
    if (!active) return;
    try {
      setDismissed(window.localStorage.getItem(dismissStorageKey(active.id)) === '1');
    } catch {
      setDismissed(false);
    }
  }, [active]);

  if (!active) {
    return (
      <div className="announcement">
        <div className="container announcement-inner">
          <span><span className="announcement-dot" /> Verified jobs, scholarships, summits & World Cup ’26 guides — 100% free.</span>
          <div className="announcement-links">
            <Link href="/events">Events & Courses <ArrowUpRight size={12} /></Link>
            <Link href="/volunteer"><strong>Volunteer with us</strong> <ArrowUpRight size={12} /></Link>
          </div>
        </div>
      </div>
    );
  }

  if (dismissed) {
    return null;
  }

  function handleDismiss() {
    if (!active) return;
    setDismissed(true);
    try {
      window.localStorage.setItem(dismissStorageKey(active.id), '1');
    } catch {
      /* Ignore storage restrictions */
    }
  }

  return (
    <>
      <div className={`seasonal-ribbon seasonal-ribbon-${active.theme}`} role="region" aria-label={`${active.badge} announcement`}>
        <div className="container seasonal-ribbon-inner">
          <div className="seasonal-ribbon-msg">
            <span className="seasonal-ribbon-pill">
              <Sparkles size={12} /> {active.badge}
            </span>
            <span className="seasonal-ribbon-text">{active.ribbonText}</span>
          </div>

          <div className="seasonal-ribbon-actions">
            <button type="button" className="seasonal-flyer-trigger" onClick={() => setFlyerOpen(true)}>
              <Eye size={13} /> View flyer
            </button>
            <Link href={active.ctaHref} className="seasonal-ribbon-cta">
              {active.ctaLabel} <ArrowUpRight size={12} />
            </Link>
            <button
              type="button"
              className="seasonal-ribbon-dismiss"
              onClick={handleDismiss}
              aria-label="Dismiss seasonal banner"
              title="Dismiss banner"
            >
              <X size={15} />
            </button>
          </div>
        </div>
      </div>

      <SeasonalFlyerModal open={flyerOpen} onClose={() => setFlyerOpen(false)} initialSeason={active} />
    </>
  );
}

export function FestiveFlyerSection() {
  const active = getActiveSeason();
  const [flyerOpen, setFlyerOpen] = useState(false);
  const { notify } = useSaved();

  if (!active) return null;

  async function shareSeason() {
    const shareUrl = window.location.origin;
    const text = `${active!.shareMessage} ${shareUrl}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: `${active!.badge} — Future Finder`, text: active!.shareMessage, url: shareUrl });
      } else {
        await navigator.clipboard.writeText(text);
        notify('Seasonal greeting & link copied—ready to share on WhatsApp or social media!');
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return;
      try {
        await navigator.clipboard.writeText(text);
        notify('Seasonal greeting copied to clipboard!');
      } catch {
        notify('Open the flyer preview to save and share the greeting image.');
      }
    }
  }

  return (
    <section className="festive-spotlight-section" aria-labelledby="festive-spotlight-heading">
      <div className="container">
        <div className={`festive-card festive-${active.theme}`}>
          <div className="festive-flyer-frame">
            <button
              type="button"
              className="festive-flyer-preview-btn"
              onClick={() => setFlyerOpen(true)}
              aria-label={`Open full-size ${active.badge.toLowerCase()} flyer`}
            >
              <img
                src={active.flyer}
                alt={active.flyerAlt}
                loading="lazy"
                decoding="async"
                width={1200}
                height={675}
              />
              <span className="festive-zoom-pill">
                <Eye size={14} /> Tap to enlarge & download flyer
              </span>
            </button>
          </div>

          <div className="festive-copy-col">
            <div className="festive-badge-row">
              <span className="festive-season-chip">
                <Sparkles size={13} /> {active.badge}
              </span>
              <span className="festive-window-note">{active.dateWindowLabel}</span>
            </div>

            <h2 id="festive-spotlight-heading">
              {active.headline} <span>{active.highlight}</span>
            </h2>
            <p>{active.message}</p>

            <div className="festive-cta-row">
              <Link href={active.ctaHref} className="button button-red">
                {active.ctaLabel} <ArrowRight size={16} />
              </Link>
              <Link href={active.secondaryHref} className="button festive-secondary-btn">
                {active.secondaryLabel} <ArrowUpRight size={15} />
              </Link>
            </div>

            <div className="festive-utility-row">
              <a href={active.flyer} download={`future-finder-${active.id}-flyer.jpg`} className="festive-util-link">
                <Download size={14} /> Download flyer (.jpg)
              </a>
              <button type="button" onClick={shareSeason} className="festive-util-link">
                <Share2 size={14} /> Share greeting
              </button>
              <button type="button" onClick={() => setFlyerOpen(true)} className="festive-util-link">
                <Sparkles size={14} /> Preview all seasons
              </button>
            </div>
          </div>
        </div>
      </div>

      <SeasonalFlyerModal open={flyerOpen} onClose={() => setFlyerOpen(false)} initialSeason={active} />
    </section>
  );
}

function SeasonalFlyerModal({
  open,
  onClose,
  initialSeason,
}: {
  open: boolean;
  onClose: () => void;
  initialSeason: SeasonalCampaign;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<SeasonalCampaign>(initialSeason);
  const { notify } = useSaved();

  useEffect(() => {
    setSelected(initialSeason);
  }, [initialSeason]);

  useEffect(() => {
    if (open && !dialogRef.current?.open) {
      dialogRef.current?.showModal();
    } else if (!open && dialogRef.current?.open) {
      dialogRef.current?.close();
    }
  }, [open]);

  async function copyShareText() {
    try {
      await navigator.clipboard.writeText(`${selected.shareMessage} ${window.location.origin}`);
      notify('Seasonal message & link copied to clipboard!');
    } catch {
      notify('Use the Download Flyer button to save and share this flyer.');
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="seasonal-modal"
      aria-labelledby="seasonal-modal-title"
      onClose={onClose}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      {open && (
        <div className="seasonal-modal-content">
          <div className="seasonal-modal-header">
            <div>
              <span className="eyebrow">{selected.badge} · OFFICIAL COMMUNITY FLYER</span>
              <h2 id="seasonal-modal-title">{selected.headline} {selected.highlight}</h2>
            </div>
            <button type="button" className="icon-button" onClick={onClose} aria-label="Close flyer preview">
              <X size={21} />
            </button>
          </div>

          <div className="seasonal-modal-switcher" role="group" aria-label="Preview seasonal flyers">
            {SEASONAL_CAMPAIGNS.map(item => (
              <button
                key={item.id}
                type="button"
                className={selected.id === item.id ? 'active' : ''}
                aria-pressed={selected.id === item.id}
                onClick={() => setSelected(item)}
              >
                {item.badge}
              </button>
            ))}
          </div>

          <div className="seasonal-modal-stage">
            <img src={selected.flyer} alt={selected.flyerAlt} width={1200} height={675} />
          </div>

          <div className="seasonal-modal-footer">
            <p>{selected.message}</p>
            <div className="seasonal-modal-actions">
              <a
                href={selected.flyer}
                download={`future-finder-${selected.id}-flyer.jpg`}
                className="button button-red"
              >
                <Download size={16} /> Download flyer (.jpg)
              </a>
              <button type="button" className="button button-outline" onClick={copyShareText}>
                <Share2 size={15} /> Copy WhatsApp caption
              </button>
              <Link href={selected.ctaHref} className="button button-dark" onClick={onClose}>
                {selected.ctaLabel} <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { AppProviders } from '@/components/providers';
import { VideoProvider } from '@/components/video-player';
import { Header, Footer } from '@/components/site-chrome';
import './globals.css';
import './media.css';
import './engagement.css';
import './redesign.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://futurefinder.blog'),
  title: {
    default: 'Future Finder — Verified Jobs, Scholarships, Events & World Cup ’26 Guides',
    template: '%s | Future Finder',
  },
  description:
    'Discover verified jobs, fully funded scholarships, upcoming youth summits, and World Cup 2026 opportunity guides for African and Ghanaian youth. Fast, accessible, and 100% free.',
  icons: { icon: '/favicon.ico' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Future Finder',
    title: 'Future Finder — Verified Opportunities for African Youth',
    description: 'Curated jobs, scholarships, upcoming events, and World Cup 2026 opportunity guides—100% free.',
    images: [{ url: '/images/matches/world-cup-2026-ghana-vs-croatia-june27.jpg', width: 1200, height: 675, alt: 'Future Finder Opportunities & World Cup 2026 Guides' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Future Finder — Verified Opportunities for African Youth',
    description: 'Curated jobs, scholarships, upcoming events, and World Cup 2026 opportunity guides—100% free.',
    images: ['/images/matches/world-cup-2026-ghana-vs-croatia-june27.jpg'],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/inter-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/plus-jakarta-sans-latin-700-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <AppProviders>
          <VideoProvider>
            <a href="#main-content" className="skip-link">Skip to content</a>
            <Header />
            <main id="main-content">{children}</main>
            <Footer />
          </VideoProvider>
        </AppProviders>
      </body>
    </html>
  );
}

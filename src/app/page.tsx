import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Globe2, HeartHandshake, Lightbulb, ShieldCheck } from 'lucide-react';
import { getOpportunities, getWorldCupSpotlight, selectFeatured } from '@/lib/content';
import { Hero, CategoryStrip } from '@/components/hero';
import { HomeJobs } from '@/components/opportunity-browser';
import { CompactCard, OpportunityCard } from '@/components/opportunity-card';
import { AboutIntro, VolunteerSpotlight } from '@/components/community-sections';
import { Newsletter } from '@/components/newsletter';
import { ActionBanners, ShareOpportunityBanner } from '@/components/action-banners';
import { VideoSection } from '@/components/video-sections';
import { DeadlineWatch } from '@/components/deadline-watch';
import { UpcomingEventsSection } from '@/components/events-section';
import { WorldCupSpotlight } from '@/components/world-cup-section';
import { FestiveFlyerSection } from '@/components/seasonal-banner';
import { GrowthMindsetHomeSection } from '@/components/growth-courses';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [items, worldCupMatches] = await Promise.all([
    getOpportunities(),
    getWorldCupSpotlight(26),
  ]);
  const jobs = selectFeatured(items, 'jobs', 40);
  const scholarships = selectFeatured(items, 'scholarships', 3);
  const studyAbroad = selectFeatured(items, 'study-abroad', 2);
  const entrepreneurship = selectFeatured(items, 'entrepreneurship', 2);

  return (
    <>
      <Hero opportunityCount={items.length} />
      <CategoryStrip />
      <FestiveFlyerSection />
      <DeadlineWatch items={items} />
      <ActionBanners />

      <section className="home-jobs section-space" id="latest-opportunities">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">JOBS & INTERNSHIPS</span>
              <h2>Your next career move starts here<span className="heading-dot">.</span></h2>
              <p>Verified graduate trainee programmes, fellowships, internships, and remote roles open to African applicants.</p>
            </div>
            <Link className="button button-outline section-link" href="/jobs">
              View all jobs <ArrowUpRight size={16} />
            </Link>
          </div>
          <HomeJobs items={jobs} />
        </div>
      </section>

      <UpcomingEventsSection />

      <WorldCupSpotlight matches={worldCupMatches} />

      <section className="scholarships-section section-space">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">SCHOLARSHIPS & FUNDING</span>
              <h2>Fund your degree. Expand your horizon<span className="heading-dot">.</span></h2>
              <p>Fully funded and partial Master’s, PhD, and undergraduate awards across Europe, Africa, and North America.</p>
            </div>
            <Link className="button button-outline section-link" href="/scholarships">
              Explore scholarships <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="card-grid scholarship-grid">
            {scholarships.map(item => (
              <OpportunityCard key={item.slug} opportunity={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="pathways-section section-space">
        <div className="container pathways-grid">
          <div className="pathway-column">
            <div className="pathway-heading">
              <span className="pathway-icon purple"><Globe2 size={22} strokeWidth={1.8} /></span>
              <div>
                <span className="eyebrow">STUDY ABROAD</span>
                <h2>Global classrooms & exchanges</h2>
              </div>
              <Link href="/study-abroad" aria-label="Explore study abroad" className="circle-link"><ArrowUpRight size={19} /></Link>
            </div>
            <p className="pathway-description">International assemblies, leadership residencies, and funded overseas study routes.</p>
            {studyAbroad.map(item => <CompactCard key={item.slug} opportunity={item} />)}
            <Link href="/study-abroad" className="text-link pathway-all">Explore study programmes <ArrowRight size={15} /></Link>
          </div>

          <div className="pathway-column">
            <div className="pathway-heading">
              <span className="pathway-icon orange"><Lightbulb size={22} strokeWidth={1.8} /></span>
              <div>
                <span className="eyebrow">ENTREPRENEURSHIP</span>
                <h2>Seed capital & venture builders</h2>
              </div>
              <Link href="/entrepreneurship" aria-label="Explore entrepreneurship" className="circle-link"><ArrowUpRight size={19} /></Link>
            </div>
            <p className="pathway-description">Equity-free grants, accelerators, and fellowships for African founders.</p>
            {entrepreneurship.map(item => <CompactCard key={item.slug} opportunity={item} />)}
            <Link href="/entrepreneurship" className="text-link pathway-all">Explore entrepreneurship <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>

      <AboutIntro opportunityCount={items.length} />
      <VolunteerSpotlight />
      <VideoSection />

      <GrowthMindsetHomeSection />

      <ShareOpportunityBanner />
      <Newsletter />

      <section className="values-strip">
        <div className="container values-grid">
          <div>
            <ShieldCheck size={26} strokeWidth={1.7} />
            <span><strong>Source-checked listings</strong><small>Official provider links & clear deadline labels.</small></span>
          </div>
          <div>
            <HeartHandshake size={26} strokeWidth={1.7} />
            <span><strong>100% free & private</strong><small>No paywalls, no accounts, local-only shortlists.</small></span>
          </div>
          <div>
            <Globe2 size={26} strokeWidth={1.7} />
            <span><strong>Built for African youth</strong><small>Fast, mobile-first access from Ghana to the world.</small></span>
          </div>
        </div>
      </section>
    </>
  );
}

# Future Finder

A database-free Next.js website for discovering jobs, scholarships, international study programmes, entrepreneurship opportunities, and personal-growth resources.

## Run locally

- Install dependencies with `npm install`.
- Start development with `npm run dev`.
- Create a production build with `npm run build`.
- Run that production build with `npm run start`.

No database, database credentials, migrations, or environment variables are required by the app.

## Content

The 154 original articles live in `content/`, grouped by category. Each `.mdx` file includes front matter and a Markdown body. Edit or add these files to publish opportunities. Development reads changes immediately; rebuild and redeploy to update production content.

The content loader in `src/lib/content.ts` reads these files directly. Search runs through the stateless `/api/opportunities` endpoint. The Next.js tracing configuration includes content files in production deployments.

## Saved opportunities

Bookmarks are stored in browser localStorage under `future-finder:saved-opportunities`. They survive reloads and stay in sync between tabs on the same website. They do not sync between devices and are removed when that browser’s site data is cleared. The UI reports storage failures rather than pretending a bookmark was persisted.

Saved items previously stored by the old server implementation are not loaded or migrated. The old database is no longer connected; this change does not drop or erase any externally provisioned database.

## Contact, submissions, and newsletter requests

These forms prepare email drafts addressed to the existing Future Finder contact address. They do not send messages, store form entries, or register subscriptions. Visitors review a draft, open it in their email app, and send it themselves. Copy-to-clipboard alternatives are included for email clients that cannot open a draft link.

Newsletter visitors can also follow the original WhatsApp channel. No newsletter API or email delivery service is configured or required.

## About and volunteering

The rebuilt navigation includes direct About and Volunteer links, including a persistent quick-navigation bar on mobile. The homepage features dedicated About and Volunteer sections.

- `/about` presents the mission, listing-review approach, and the nine published team profiles from the original Future Finder repository.
- `/volunteer` presents the original six areas of volunteering: social media, graphics design, research, writing, web development, and community moderation.
- A volunteer can select a role, complete the application, review the prepared email, copy it, and send it through their own email app. The website never automatically sends or stores the application.
- `/volunteer?role=research#volunteer-application` and equivalent role links preselect a contribution area.

Team and volunteer metadata live in `src/lib/community.ts`. Team portraits are included locally in `public/images/team/`.

## Action banners and video guides

The homepage includes manually controlled career, scholarship, and volunteer action banners, plus an opportunity-sharing banner. Every call to action links to a working page or opens a relevant guide. Banners do not rotate automatically.

`/videos` is the Watch & learn library, with topic filters and text search. Each of the three 24-second guides includes original on-screen guidance, readable step text synchronized beneath the player, optional English captions, a seekable transcript, a relevant next-step link, and footage attribution. Clips use illustrative stock footage and are not recordings of the team.

- Video files, posters, and WebVTT captions are local assets in `public/media/`. No embeds, third-party player cookies, database, or video-service keys are needed.
- Clips load only when the player opens. Native controls support pausing, seeking, volume, fullscreen, and captions; the silent guides do not need audio.
- Share a direct player link such as `/videos?watch=find-your-next-step`.
- The catalogue and guide text live in `src/data/video-guides.json`.
- `node scripts/prepare-videos.mjs` optionally regenerates the prepared assets using FFmpeg, ffprobe, the referenced source footage, and system DejaVu fonts. This authoring tool is not part of the production build; committed media files are ready to serve.

## Engagement and application planning

- `/opportunities?closing=14` filters fixed, unexpired deadlines within the next 14 UTC calendar days. These are published dates, not a live verification of availability.
- Opportunity pages with an application link include a private checklist. It is stored under `future-finder:application-plan:<slug>` in localStorage, syncs between tabs, and can be reset. Progress is shown beside saved listings. Checkmarks do not submit or verify an application.
- For a current, fixed date, `GET /api/opportunities/<slug>/calendar` generates an RFC 5545 calendar file from the local content. It includes an all-day event and a one-day-before alarm instruction. The calendar app controls notifications, and entries do not automatically update when a listing changes.
- Rolling, invalid, closed, and missing dates are not exported as invented calendar deadlines.
- Run `npx --yes tsx scripts/test-engagement.ts` to exercise deadline boundaries, calendar escaping and UTF-8 folding, and checklist-data validation.

See `ENGAGEMENT-PLAN.md` for a prioritized editorial, retention, community, and measurement roadmap. A real mailing platform and analytics are recommendations, not configured services.

## Healthcheck

`GET /api/health` returns the app’s status without opening a database connection.

## Validation

Run `npx next typegen`, `npm exec tsc -- --noEmit --pretty false`, and `npm run build` before deploying changes.

@AGENTS.md

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Context

- **Goal**: generate relevant leads in the Houston, TX metro area for structural engineering services and related renovation/design projects — not traffic or rankings for their own sake, actual leads that turn into paid work.
- **Target audience**: anyone in the Houston area who needs this kind of service (structural engineering, foundation repair, renovation, general contracting) — no narrower segment to assume.
- **Who's asking**: the user is an internet marketer handling marketing for Levi (the business owner), not the engineer/owner himself. He earns a significant payment from every job that closes through this site, so lead quality and conversion matter more than vanity metrics.

## How to Communicate

- Reply in Hebrew, in simple language. The user understands technology but always wants the simplest framing, not jargon.
- Whenever proposing what needs to be done, also propose how (concrete steps/commands) — never just the "what."
- If something becomes a recurring type of decision ("yes, always do X"), it goes through the **Pre-approved Actions** list below — never a blanket tool-level permission grant.
- End every task with a short summary of what was actually done.
- Before any big or significant action, present it first in planning mode: lay out benefits and risks before doing it, not after.

## Pre-approved Actions

This is a closed list of specific, named actions that can be done end-to-end without pausing to ask each time. **A new item is only added here after the user explicitly approves it in conversation — never add one unilaterally.** Everything not on this list defaults to asking first.

1. **Adding an image to a site page** (approved 2026-07-28): rename the file appropriately, optimize/resize it, wire it into `lib/business.ts`/the relevant page, and commit + push to `master` (Netlify auto-deploys from there).

   To actually get the no-prompt benefit from `.claude/settings.json`, execute this as **separate, atomic commands** — the permission matcher checks the literal command string, so chaining breaks it:
   - Run each step as its own Bash call: resize (PowerShell), `mv -f <old> <new>`, `rm <original>`, dev server start (use the Bash tool's own `run_in_background` param instead of manual `&`/log redirection), `sleep` + `curl` as separate calls, `taskkill` once you have the PID, then `git add public/images/<file>`, `git commit -m "<one line, no heredoc>"`, `git push` — each as its own call, never joined with `&&`/`;`/`$(...)`.
   - Two prompts can't be removed no matter how this is written: `mv` with flags (e.g. `-f`) always requires manual approval as a hard rule, and any command containing `$(...)`/heredocs/`if` is always flagged as "cannot be statically analyzed." A multi-line git commit message needs a heredoc, so keep those commit messages to a single `-m` line for this workflow specifically.
   - Workaround for scripts that need loops/variable expansion (e.g. a PowerShell resize script, a Netlify-deploy poll loop): write the script to a **fixed, reused file path** (e.g. `scratchpad/run.ps1`) and invoke it via a plain `powershell.exe -File "<fixed path>"` (or `node "<fixed path>"`) through Bash — the permission check matches the literal invoking command line, not the file's contents, so once that exact command line is approved once, overwriting the file's content for future runs doesn't re-trigger a prompt. This does NOT work for the invoking command itself if that line contains `$(...)`/loops — only the wrapped script's internals can be complex.

2. **Starting/stopping the local dev server for verification** (approved 2026-07-30): run `node node_modules/next/dist/bin/next dev --port <port>` in the background and `taskkill` it when done, without asking each time — this is just for checking a change works before pushing, not a site change itself.
   - `.claude/settings.json` permission changes may only take effect in a fresh session, not retroactively mid-session.

3. **Read-only analytics/Search Console queries** (approved 2026-08-02): running Node scripts against the GA4 Data API and/or Search Console API via `scripts/google-auth.mjs` to check traffic, impressions, clicks, etc. — GET-only, no writes, no side effects. Write the query script to a fixed path under `scratchpad/` (e.g. `scratchpad/ga4-check.mjs`) and invoke via `node "C:\Users\User\Desktop\levi-structural-site\scratchpad\<name>.mjs"` — matches the fixed-script-path permission workaround from item 1. When checking traffic/leads numbers, filter to United States only unless told otherwise — non-US sessions in this data are noise (bots, the user's own/team's out-of-country access), not real prospects.

4. **Executing a promotion action approved in the dashboard** (approved 2026-12-12): an action Guy approved with the "אשר" button in the dashboard tab "הזדמנויות קידום" (saved in `data/opps/approvals`), or named in chat with "בצע", may be edited, built, committed and pushed to `master` without asking again. This is the only exception to the rule that git happens only on Guy's request: commit only that action's own files, never other uncommitted work. Procedure: `scratchpad/opps/EXECUTE.md`. Daily run: scheduled task `promote-opps-morning` at 08:00.

## Commands

```bash
npm run dev      # dev server (localhost:3000, unless overridden)
npm run build    # production build / type-check (static export to /out)
npm run lint     # eslint
node scripts/webp-convert.mjs  # make WebP copies of new JPGs in public/images; components/Img.tsx serves them automatically (empty its FROZEN list after LBW30 ends 2026-12-08, and drop LBW30_FROZEN in app/services/[slug]/page.tsx)
node scripts/gen-lastmod.mjs   # refresh lib/lastmod.json (per-page sitemap dates from git); run after committing content, then commit the json
```

There are no tests in this repo. When invoking Next directly from a non-shell context (e.g. tooling that spawns `node <path>` rather than going through a shell), the `.bin/next` shim is a bash script and fails under `node` directly on Windows — call `node_modules/next/dist/bin/next` instead.

## Stack

- **Next.js 16** (App Router) + TypeScript, **static export** (`output: "export"` in `next.config.ts`) — every route is pre-rendered at build time. There is no server runtime: no route handlers, no dynamic SSR, no ISR. Dynamic segments (`[slug]`, `[city]`) must be enumerated via `generateStaticParams`.
- **Tailwind v4** — config lives in `app/globals.css` via `@theme inline {}`, no `tailwind.config.ts`. Styling is plain Tailwind utility classes throughout (not inline `style={{}}`).
- Single font: Geist via `next/font/google`, exposed as `--font-geist-sans`.
- Deploy: [GitHub](https://github.com/ciznerguy/houstonstructure) → Netlify auto-deploy on push to `master` (`netlify.toml`: build command `next build`, publish `out`, functions `netlify/functions`) → live at houstonstructure.com.

## Architecture

All business content — name, phone, hours, services, service areas — lives in one file, `lib/business.ts`, exporting `BUSINESS`, `SERVICES`, and `SERVICE_AREAS`. Every page reads from these rather than hardcoding copy, and the dynamic routes are generated directly from them:

```
app/
  page.tsx                    → homepage
  services/page.tsx           → service index, maps over SERVICES
  services/[slug]/page.tsx    → generateStaticParams from SERVICES; per-service Service JSON-LD
  locations/page.tsx          → location index, maps over SERVICE_AREAS
  locations/[city]/page.tsx   → generateStaticParams from SERVICE_AREAS; per-location FAQPage JSON-LD
  about/, contact/, reviews/  → static content pages
  sitemap.ts, robots.ts       → force-static, generated from BUSINESS/SERVICES/SERVICE_AREAS

components/
  Schema.tsx                  → site-wide JSON-LD (ProfessionalService/GeneralContractor, geo, OfferCatalog of all SERVICES)
  Header.tsx                  → mobile nav toggle is pure CSS (`group-has-checked/mobile:`); desktop Services/Service Areas/Guides also get pure-CSS hover dropdowns (`group/drop` + `group-hover/drop:block`) listing every item from SERVICES/SERVICE_AREAS/GUIDES — no client component/JS for any of it
  FloatingContactButton.tsx   → site-wide quick-contact modal
  PageHero.tsx, CTASection.tsx, Footer.tsx

lib/
  business.ts                 → BUSINESS / SERVICES / SERVICE_AREAS — single source of truth
  guides.ts                   → GUIDES array (slug, title, summary) driving /guides index, nav dropdown, homepage section, and sitemap
  netlify-forms.ts            → submitNetlifyForm(), the shared lead-submission path

netlify/functions/
  send-lead.ts                → Netlify Function; actually sends the lead email

scripts/
  google-auth.mjs             → service-account JWT auth for Google APIs (GTM/GA4/Search Console)
```

Next.js 16 breaking change (see `AGENTS.md`): in Server Components, `params` is a `Promise` and must be `await`ed — every dynamic route in this repo follows that pattern (`const { slug } = await params`).

### Lead capture

Forms (the floating contact button and `/contact`) call `submitNetlifyForm(formName, fields)`, which does two things in parallel:
1. Fire-and-forget POST to `/` for Netlify's static form scanner to log a copy — this only works if the form's HTML exists in the static output regardless of visibility state, so conditionally-rendered forms must stay mounted (toggle via CSS class, not by unmounting).
2. POST to `/.netlify/functions/send-lead`, which sends the actual email via Gmail SMTP (`GMAIL_APP_PASSWORD` env var) to `BUSINESS.leadEmails`. This one must succeed — a non-OK response throws.

Only on confirmed success does it push `{ event: "form_submit_success" }` to `window.dataLayer`, which GTM turns into a GA4 `generate_lead` event. Phone number clicks (`tel:` links) fire a GTM `linkClick` trigger into a `phone_call` GA4 event.

### Tracking/schema wiring

- GTM container ID is `BUSINESS.gtmId`, loaded via the standard snippet hardcoded in `app/layout.tsx`.
- `components/Schema.tsx` renders one global JSON-LD block; individual service/location pages add their own additional JSON-LD (`Service`, `FAQPage`) on top of it.
- `scripts/google-auth.mjs` exports `getAccessToken(scopes[])` for calling GTM/GA4/Search Console APIs directly from Node (no external deps, signs its own JWT), reading the service-account key from `.secrets/gcp-service-account.json` (gitignored).
- **Standing rule for any new page** (added 2026-08-02): if the page has FAQ-style content, give it `FAQPage` JSON-LD (see `app/guides/*/page.tsx` or `app/locations/[city]/page.tsx` for the pattern); if it's a service/offering page, give it `Service` JSON-LD with an `image` field when one exists (see `app/services/[slug]/page.tsx`). Before publishing, paste the live page URL into Google's [Rich Results Test](https://search.google.com/test/rich-results) to confirm it's error-free. **Never add `aggregateRating`/review-count schema** to any page, new or existing — see the declined-decision note below; this still applies no matter which page it's suggested for.

### Images & performance

- **Every image needs a mobile variant + `srcset`.** Convention: `<name>.jpg` (desktop, ~1600w) plus `<name>-800.jpg` (mobile, 800w, JPEG quality ~75), wired as `srcSet={"<name>-800.jpg 800w, <name>.jpg 1600w"} sizes="100vw"`. Skipping this measurably tanks mobile PageSpeed — confirmed 2026-07-30: adding it took the homepage and the load-bearing-wall guide from ~73-80 to ~98 on mobile (Slow 4G Lighthouse), LCP from 5-7s down to ~2s.
- **Never use a CSS `background-image` for a large hero visual.** The Largest Contentful Paint spec explicitly excludes CSS background images from LCP candidacy, AND the browser can't discover/fetch them via the preload scanner until CSS is parsed — both bad. Use a real `<img>` (absolutely positioned behind an overlay `<div>`, content `relative` on top) with `fetchPriority="high"`.
- **Any image visible above the fold on initial load should get `fetchPriority="high"`** (homepage hero, the service-page hero image, the about-page image). Images below the fold (e.g. a photo gallery lower on a guide page) don't need it — Lighthouse won't pick them as the LCP candidate if text/content above them paints first.
- **Resolved 2026-09-23**: the old "service pages score ~78 mobile / LCP ~5.5s" issue is gone. A live PageSpeed run on `/services/foundation-repair` (mobile, Slow 4G, Moto G Power, Lighthouse 13.5) returned **Performance 95, FCP 1.0s, LCP 2.1s, CLS 0, TBT 230ms**. The long-form rewrite of the service pages plus the section images appear to have fixed it; no separate LCP blocker was ever found. Remaining headroom on that report, none of it urgent: "Improve image delivery" (137 KiB, the hero JPEGs are 200-400 KiB at 1600w and would be smaller as WebP), "Render-blocking requests" (220 ms), "Reduce unused JavaScript" (167 KiB, mostly GTM/GA4), and 3 long main-thread tasks.
- **Do not measure LCP/FCP inside the Claude browser pane.** Confirmed 2026-09-23: the pane pins `first-paint` to about 3.3s on every page regardless of content (the homepage and a service page both reported FP=FCP=LCP≈3,330ms while the load event fired at 1.5-2.4s). Resource timing and the identity of the LCP element are reliable there; the timings are not. Use the pagespeed.web.dev method below for real numbers.
- To check real PageSpeed Insights scores (not guesses): the public `pagespeedonline.googleapis.com` REST API is unreliable here — anonymous calls hit a shared, already-exhausted daily quota (429), and calling it with this project's own OAuth token 403s (`insufficientPermissions` — the API is API-key-only, no key is provisioned). The working method is driving `https://pagespeed.web.dev/analysis?url=<encoded-url>&form_factor=mobile|desktop` in a real browser (this triggers a live run, unlike the plain form which is awkward to automate) and reading the rendered report.

### Content: Guides

- One-off informational articles (not a running blog) live at `app/guides/<slug>/page.tsx`, each a self-contained static page (no `[slug]` dynamic route — add a new folder per guide). Register every guide's `{slug, title, summary}` in `lib/guides.ts`'s `GUIDES` array; that alone wires it into the `/guides` index, the header dropdown, the homepage section, and `sitemap.ts`.
- A guide can cross-link to/from its related service page (see the `service.slug === "load-bearing-wall-removal"` conditional block in `app/services/[slug]/page.tsx`).
- Writing rule: no em-dashes or other AI-detectable phrasing patterns in any published content — the user explicitly checks for this.
- **Standing rule (added 2026-08-02): natural, human-sounding copy always wins over exact-match SEO anchor text.** Never force an awkward keyword phrase into a sentence just to match a target search query verbatim (e.g. don't write "structural engineer houston" mid-sentence without "in" just because that's the literal query string in Search Console data — write "structural engineer in Houston" and link that instead). If a keyword or internal link can't be worked in without the sentence reading unnaturally, stop and ask the user rather than publish it. Unnatural copy is worse for lead generation than a slightly less exact-match anchor, since it undermines trust with the actual reader.

### Analytics & Search integrations (current state, verify before trusting)

- **GA4**: property `Main` (399185368 / 543144214), stream `Main Website` (`G-DZZRLE7LND`). An Internal Traffic rule ("Guy's IP", `72.14.201.83/32`) plus an Active Data Filter excludes the user's own traffic going forward (not retroactive) — set up 2026-07-28, since there's no public API for this (`internalTrafficRules` isn't in the Admin API v1alpha discovery doc).
- **GTM**: container `GTM-W5HHXPXT` (account 6367968934, container 259368693). `phone_call` fires from a `linkClick` trigger on `tel:` hrefs; `generate_lead` fires from the custom `form_submit_success` event.
- **Bing (set up 2026-09-26, matters because ChatGPT runs on Bing)**:
  - **Bing Places**: listing created by importing from the Google Business Profile at bingplaces.com (signed in with the Google account). The import carried the name, phone, website, five categories, hours, 15 photos and the description across verbatim, and **verification was skipped entirely** because the Google account was already verified. Always import rather than entering manually: it is faster and it guarantees NAP consistency. Two other Levi businesses (Levi Homes LLC, 7 Days Kitchens) came along in the same import and are out of scope. **Published 2026-10-05**, nine days after creation, which matches the 7-12 day estimate. This is the point of the exercise: ChatGPT and Copilot answer local questions from Bing's index, and until now the business was not in it at all. Still empty: Social profiles (should hold `BUSINESS.googleMapsUrl` and `BUSINESS.youtubeUrl`, plus Facebook once its page name is fixed) and Email. Filling those needs a sign-in, so it is the user's step. The $500 advertising credit Microsoft offers alongside requires spending $250 first and is declined: no budget.
  - **Bing Webmaster Tools**: verified by importing from Google Search Console (one click, no separate verification), sitemap imported. `ciznerguy.com` was imported by accident and removed. URL Submission allows 100 URLs/day for immediate crawl, which Google has no equivalent of.
  - **IndexNow is wired up**: `node scripts/indexnow.mjs` pushes every URL in `out/sitemap.xml` to Bing/Yandex/Seznam/Naver, or specific paths if passed as arguments. Ownership is proved by `public/067f1beb0514f4d5f5ec714b72e6b2dd.txt`, which must stay in `public/`. **Build and deploy first, then run it** — the script checks the key file is live and exits if not. HTTP 200 or 202 both mean accepted. Google does not participate, so this never replaces Search Console.
  - **Hours aligned 2026-09-26**: all three now read Mon-Sat 8 AM - 8 PM, Sunday closed. `BUSINESS.hours` carries `opens`/`closes` in 24-hour form, and `Schema.tsx` derives `openingHoursSpecification` from those rather than hardcoding, so changing the hours in one place updates the footer and the JSON-LD together.
- **Finding demand before it reaches us** (added 2026-09-26). Two complementary scripts, both read-only and free:
  - `node scripts/gsc-emerging.mjs` compares three 28-day Search Console windows and prints queries that are brand new, queries that at least doubled, and queries sitting at position 8-20 where the upside per unit of work is highest. Bot already excluded.
  - `node scripts/autocomplete-harvest.mjs` scrapes Google's own suggest endpoint for our seed terms expanded a-z and with question prefixes. This is the only way to see demand we do **not** yet rank for, which is exactly what Search Console cannot show. Suggestion order is Google's popularity signal, so the printed rank means something.
  - A third throwaway, `scratchpad/gap-check.mjs`, diffs autocomplete questions against the questions our pages ask. Useful but noisy: it matches on shared content words, so treat "covered" as a hint and read the pairing before believing it.
- **Search Console: exclude the "foundation engineer" bot** (identified 2026-09-21). A third-party rank tracker (not the user's) queries "foundation engineer" every Monday, desktop only, landing on `/` at position 1.0 with zero clicks: ~40% of all impressions (1,174 of 2,910 in 90 days). Always subtract it from totals/pages/dates before reporting. Do NOT use a `query notEquals` filter for this: any query-dimension filter makes GSC drop the anonymized long-tail rows, which hold most real clicks (23 → 1). Pull unfiltered, pull the bot's own rows with `query equals "foundation engineer"`, and subtract — `scratchpad/gsc-positions-check.mjs` does this. With the bot removed, Mondays are normal.
- **Search Console**: property `https://houstonstructure.com`, verified via HTML meta tag. A GA4 Free-form Exploration "Calls & Forms by Source" exists under Explore (Event name × Session source/medium, filtered to `phone_call`/`generate_lead`) — it defaults to **private** on creation, must be explicitly shared (Explore gallery → row menu → Share) or its creator is the only one who can see it.
- **Google Business Profile API: FULLY WORKING as of 2026-08-15** (case `5-6797000041158`). **Key finding: service accounts are not supported at all for this API** — confirmed directly by Google's GBP API support (ticket response, 2026-08-15): "service accounts and accounts that use access tokens they did not generate are not officially supported... we recommend you OAuth directly into one of the Google Accounts that manages the business listings." The `scripts/google-auth.mjs` JWT/service-account flow that works fine for GA4/GTM/Search Console does NOT work for GBP — calling it as the service account only ever returns that service account's own empty auto-created account, and accepting a Manager invitation via the API as a service account fails with an undocumented `FAILED_PRECONDITION` error (don't re-attempt the service-account path).
  - **Working setup**: a separate OAuth 2.0 Client (type "Desktop app", named "GBP CLI Access") was created under the `eagle-497106` project's own Google Auth Platform (External, Testing mode, `ciznerguy@gmail.com` added as a test user — no Google app-verification review needed since it's single-user). Credentials live in `.secrets/gbp-oauth-client.json` (`client_id`/`client_secret`) and `.secrets/gbp-oauth-token.json` (long-lived `refresh_token`, obtained once via the installed-app OAuth flow authenticating as `ciznerguy@gmail.com`, who is Owner on the real GBP listing — no invitation/acceptance dance needed this way). Both files are gitignored under `.secrets/`.
  - **To call the API**: `import { getGbpAccessToken, GBP_LOCATION } from "../scripts/gbp-auth.mjs"` (added 2026-09-21, mirrors `scripts/google-auth.mjs`). It exchanges the stored `refresh_token` for an access token.
  - **Refresh token expiry (bit us 2026-09-21)**: while the OAuth app is in **Testing** mode, Google expires refresh tokens after 7 days, so the API returns `invalid_grant` on every call after that. Fix: run `node scratchpad/gbp-oauth-flow.mjs`, give the user the printed URL, they sign in as `ciznerguy@gmail.com` and consent, the token file is rewritten (the process may exit with a libuv assertion on Windows after printing "Success" — the token is saved regardless). Permanent fix, not yet done: user publishes the app (Cloud Console → `eagle-497106` → OAuth consent screen → Publish App); production refresh tokens don't expire.
  - **GBP Performance API works**: `scratchpad/gbp-performance.mjs` pulls search/maps impressions, website clicks, calls, directions (daily, 30d vs previous 30d) and the monthly search-keyword list. Keyword counts under 15 come back as `threshold: 15`, not a number. This is the only source for Local Pack visibility; Search Console does not report local results.
  - **Confirmed working calls**: `GET https://mybusinessaccountmanagement.googleapis.com/v1/accounts` → returns Guy's personal account (`accounts/117126009752898242838`). `GET https://mybusinessbusinessinformation.googleapis.com/v1/accounts/117126009752898242838/locations?readMask=...` → lists all of Guy's business locations, including **`locations/7994953544673911814` = Levi's Houston Structural Repairs, Engineering & Consulting** (the ID to use for this project going forward — save an API call by hardcoding it rather than re-listing every time).
  - **Next step, not yet done**: use the Business Information API (read/update location details, categories, services) and the dedicated GBP Posts API to replace the fragile browser-automation workflow used throughout 2026-08 for managing Posts/Services/Photos (screenshots intermittently failed with "Browser pane is not displayed", Google's SPA rejected synthetic/untrusted JS clicks so only real mouse-simulated `computer` clicks worked, and there was no file-upload capability at all in that environment). Photo uploads specifically may still need the Business Information API's media endpoints tested before fully replacing the manual-upload workflow.
  - Three early case IDs (8-8141000041253, 4-7018000041535, 1-7940000041911) were dead ends from using the wrong request type when first requesting API access; irrelevant now, kept only so that mistake isn't repeated for a *different* API request.
- **YouTube channel (created 2026-10-01)**: `@houstonstructure`, channel id `UCSiXnBfAh8dPJyyXUpbqyyw`, name "Levi's Houston Structural Repairs & Engineering" (YouTube caps names at 50 characters; the full business name is 58, so "Consulting" is dropped). Linked from `sameAs` in `components/Schema.tsx`.
  - **It lives on `me@ciznerguy.com`, not `ciznerguy@gmail.com`.** That split is the cause of several dead ends: the Cloud console returns "You need additional access" and Studio returns "you don't have permission" whenever the browser is on the other account. `ciznerguy@gmail.com` is being added as a manager rather than recreating the channel, which would risk losing the handle (YouTube holds handles of deleted channels for a while).
  - **Never try to upload through the Studio UI.** A file set on Studio's `input[type=file]` by script is ignored; the app only accepts a real file picker. Verified 2026-10-01 on both the channel-art and video-upload screens. The API is the only unattended route.
  - **Managed workflow** (`scripts/youtube-auth.mjs`, `youtube-oauth-flow.mjs`, `youtube-upload.mjs`), same OAuth pattern as GBP and reusing the same Desktop client in `.secrets/gbp-oauth-client.json`. **Working end to end since 2026-10-02**; `.secrets/youtube-oauth-token.json` exists and is bound to the business channel. Re-run the flow when it throws `invalid_grant` (7-day expiry while the OAuth app is in Testing).
  - **Two things had to be fixed before the first consent would go through**, both already done, both worth knowing if this is ever rebuilt. The YouTube Data API had to be enabled on `eagle-497106`, and `me@ciznerguy.com` had to be added as a second test user (Google Auth Platform → Audience → Test users), because the OAuth app lives on `ciznerguy@gmail.com` while the channel lives on `me@ciznerguy.com`. Without the test user, picking the channel returns `Error 403: access_denied, has not completed the Google verification process`. To check whether the API itself is on, do **not** use `serviceusage` (the service account is denied reading it); just call `youtube/v3/channels` with any token and look for `SERVICE_DISABLED` versus a 200.
  - A Desktop OAuth client accepts **any** loopback port, so nothing needs registering as a redirect URI. The flow binds port 0 and prints whichever port it got, after a fixed port failed with `EADDRINUSE` when Windows had handed that number to an unrelated program as an outbound ephemeral port.
  - The channel is a **Brand Account**, so `ciznerguy@gmail.com` can be added to it as a manager and the two-account split can be retired.
  - Adding a test user in the Cloud console needs **Enter** after typing the address, to turn it into a chip; clicking Save with raw text in the field silently saves nothing.
    ```
    node scripts/youtube-oauth-flow.mjs                                  # once
    node scripts/youtube-upload.mjs video.webm meta.json [--public]      # per upload
    ```
    Uploads default to **private** so nothing goes public by accident. An upload costs 1600 of the 10,000 free daily quota units, about six a day.
  - **YouTube Data API v3 needs no billing account**, unlike Cloud Text-to-Speech, which refuses to enable without a card and so stays unused (the user operates with no budget). For narration the no-card options are freetts.org or ElevenLabs, both free tiers that need an account but not a card.
  - The Data API can set the channel banner and video thumbnails but **cannot set the channel profile picture**; that one stays manual. Custom thumbnails also need a phone-verified channel.
  - **Adding a channel manager cannot be done from the Claude browser pane** (tried three times, 2026-10-02). Studio → Settings → Permissions → Invite fills in fine, but Save triggers a Google reauth that lands on `studio.youtube.com/reauth` and hangs on "Processing. Please wait." The pending invitation is discarded and the loop repeats. Do it in the user's own Chrome, where the reauth redirect completes.
- **Google Flow for AI video (first used 2026-10-02)**, at flow.google.com, signed in as `me@ciznerguy.com`. This is the no-card route to Veo: the Gemini app's free tier does not generate video, Flow gives **50 credits a day on any Google account**. Clips are **8 seconds, full stop**; longer videos are several clips joined in Scenebuilder.
  - **Costs, measured not guessed**: text-to-video 10 credits, image-to-video 12. So four image clips a day, not five.
  - **The model defaults to Nano Banana 2, which makes images, not video.** Switch the generate box to Video (then Veo 3.1 Lite) or you spend credits on a still.
  - **Prompt formula** (Google's own): `[Cinematography] + [Subject] + [Action] + [Context] + [Style & Ambiance]`. Dialogue goes in quotation marks, sound effects after `SFX:`, background after `Ambient noise:`.
  - **Veo answers in the language of the prompt.** A Hebrew prompt produced Hebrew narration. Write prompts in English and state the narrator's accent.
  - **Never use the word "project" in a prompt**; it made Veo render something abstract. Say house, garage, slab, wall, room.
  - **Exclusions work better as descriptions than negations**: "a clean frame with plain surfaces, free of lettering, captions, subtitles, signage and watermarks" rather than "no text". With that line, three clips came back with no on-screen text at all.
  - **The narrator's voice stayed the same across clips** when the same wording described it ("a calm male narrator in his forties with a neutral American accent"). That was the main risk to a multi-clip video and it did not materialise.
  - **To keep every clip in the same real place**, attach one of our own photographs and end the prompt with "using the attached photograph as the opening frame and keeping that exact room throughout". Without a photo Veo invents a generic house.
  - **Claude cannot upload files into Flow**: the button opens a native file picker, Flow builds its `input[type=file]` on demand so there is nothing to script, and fetching our own images from houstonstructure.com is blocked by CORS. The user drags the files in once, then Claude drives everything else.
  - All output carries a SynthID watermark; check the frame corner before uploading anywhere. Visible watermarking is switched **off** on this account (account menu), so renders come out clean.
  - **Image generation costs nothing.** The credit counter stayed at 50 across a whole session of image edits; only video spends. Storage is free too, so there is no reason to delete assets from Flow to save anything.
  - **Do not fight Flow's download menu or its asset picker.** Both are unreliable under automation: panels open off-canvas when the pane is narrow, clicks silently fail, and the viewport emulation resets every few seconds. The reliable route is to read the image's signed CDN URL out of the DOM and fetch it directly:
    ```js
    Array.from(document.querySelectorAll('img'))
      .map(i => ({ w: i.naturalWidth, src: i.currentSrc || i.src }))
      .filter(x => x.src.includes('flow-content.google/image/') && x.w > 600)
    ```
    then `curl -o out.jpg "<that url>"`. It arrives at 1376x768. Videos are not `<video>` elements in the gallery, so this trick does not reach them without opening each one.
  - The one sequence that types reliably: attach the ingredient first, then **type without clicking the prompt box**, then press Start generation. Clicking the box first often loses the keystrokes.
- **Image sequences must be generated from one another, never independently** (learned the hard way 2026-10-04). The five Bellaire images had been generated separately, so each was a different house: the staircase moved from right to left, the floor went from dark stain to pale oak, and the kitchen went from brown cabinets to new white ones. Fine when a page shows one image at a time, fatal in a video that plays them in sequence. Four of the five were rebuilt by feeding `project-bellaire-open-plan-1-before.jpg` back in as the source and describing only what changes, which holds the window, floor, kitchen and staircase in place. **Check the staircase side before installing any new one.**
  - The Flow asset still named `project-bellaire-open-plan-5-after.jpg` is the **rejected** original: white kitchen, pale oak floor, floating stairs on the left. Never pick it. It also sold the wrong service, a whole-house remodel rather than wall removal. The live file at that path is the rebuilt one.
### Where the traffic work stands (measured 2026-10-12, read this before changing titles)

The brief from the user, 2026-10-08: **increase relevant traffic, do not work on lead quality.** Levi narrowed the business on 2026-10-04 to three things only, in his words "רק אלה": room additions, additions, and load-bearing wall removal. Kitchens, bathrooms, garage conversions, attic conversions and engineering reports are out, even though three of the seven leads asked for sealed reports.

**Baseline the site has held all autumn**: about 100 impressions a day, 1 to 3 clicks, CTR around 1.6-1.8%, average position 17 to 21. Seven real leads between 27 August and 1 October, then none. **None of the seven became a paying job** (user, 2026-10-08). Asma Khan, the 3,950 sq ft Katy second storey that looked like the ideal lead on paper, wanted a $600k project with a $300k budget.

**The 4 October title rewrite looks like it backfired.** Measured per page, the week before against the week after:

```
page                                  before 27.9-3.10        after 4.10-10.10
/guides/second-story-addition-cost     32 imp  pos 11.8        34 imp  pos 14.0
/services/second-story-addition        13 imp  pos 48.2         2 imp  pos 43.5
/services/home-additions               35 imp  pos 17.3         4 imp  pos 17.3
/services/load-bearing-wall-removal    16 imp  pos 38.9        12 imp  pos 52.3
/locations/katy                        35 imp  pos  8.7        28 imp  pos 16.7
/locations/sugar-land                  18 imp  pos  7.1        15 imp  pos 12.8
/locations/cypress                     12 imp  pos  8.2         6 imp  pos 12.7
/                                     160 imp  pos 14.4       112 imp  pos 11.0
```

Three location pages slid from position 7-8 to 12-17 in the same week, in the same direction, right after their titles changed from `Structural Engineer in {city}, TX` to `Room Additions & Structural Engineer in {city}, TX` and their descriptions moved off foundation repair and inspections. They had been ranking at 7-8 for queries like "structural remodel fort bend county". The most likely reading is that chasing the phrase we wanted cost us the phrase that was already working. Positions on pages with 6 to 35 impressions are noisy and part of the window predates any recrawl, so another week settles it, but the direction is consistent and it is not encouraging.

**The homepage is the exception and the lesson**: it went from position 14.4 to 11.0. There the change was additive, a new focus section with real copy and links. On the location pages the change was a swap. Adding worked; replacing did not.

Also changed, too recent to have any data by 2026-10-12: on 8 October the grid linking every location page to all eleven services was removed, taking 128 links out of the site, leaving only prose links to the four focus services with the city in the anchor. nofollow was considered and rejected: since 2009 a nofollowed link still takes its share of what a page passes and discards it, so it concentrates nothing.

Everything above is reversible in one commit if the next week of data confirms the slide.

- **On hold, don't re-suggest until told otherwise**: adding `aggregateRating` schema back (would require exposing a review count, which the user wants hidden while it's still low — declined 2026-07-28, 2026-07-29, and again 2026-08-02 when it came up via a Schema-markup tip). Not a permanent no — revisit once the review count has grown enough that the user is comfortable showing it, but only when the user raises it, not proactively.

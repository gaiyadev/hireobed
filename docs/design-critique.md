# Design critique: gaiyaobed.com.ng

## Overall verdict
The site is well above a generic AI portfolio. It has a type system, a ledger-style experience table and a real technical figure (the payment-flow diagram), and someone clearly made choices. But it is a 2025–26 *editorial-AI* template: cream paper, rust accent, Newsreader serif with an italic last word, a mono uppercase eyebrow over every section, a graph-paper hero and fade-up reveals. That look is now as recognisable as the gradient-and-glass look it replaced. The copy has the same problem: it is technically literate, but its rhythm is machine-regular, and one idea (a retry must not charge twice) is repeated about eight times. Source comments confirm that parts of the copy were not written by the engineer: `about.ts` says "connecting sentences…should be read and adjusted by him", and `caseStudies.ts` says "Trade-offs are engineering commentary…not additional claims".

**AI-generic score: 5/10.** It is not a template, but a design-literate reviewer will place its genre quickly.

## Scores
| # | Category | Score | Why |
|---|---|---|---|
|1|Visual originality|5|The paper, ink and rust system is coherent but is the default "tasteful AI" palette. The graph-paper hero and rounded cards undercut it.|
|2|Typography|7|A well-tuned clamp scale, italic serif labels and mono kept for data are real decisions. Newsreader plus an italic-last-word headline is a common pairing.|
|3|Layout & composition|5|Every section is built by `Section.tsx` with the same eyebrow, H2, lead and grid, at the same padding, with alternating tinted bands. The case-study page with sticky margin labels is better.|
|4|Professional credibility|6|Strong domain (ledgers, idempotency, outbox, open-source SDKs). Weakened by unverifiable metrics, and by HR and project-management post-nominals shown three times.|
|5|Content authenticity|4|Uniform sentence rhythm, "X, not Y" titles, a colon-list habit, and a philosophy section of universal truisms. The case-study trade-offs read as generated.|
|6|Visual hierarchy|6|The hero is clear. Below it every section has the same weight, so nothing signals "this is the important bit": the work.|
|7|Project presentation|5|Eight case studies share one identical seven-heading template. Outcomes restate the approach. There are no diagrams, numbers or artefacts in the case studies, and screenshots are greyscale.|
|8|Interaction quality|7|Restrained. The flow-diagram tracing is purposeful. Reveals and staggered delays on every block are decoration, and hover-to-colour fails on touch.|
|9|Mobile experience (inferred)|6|Responsive and sensible. But the flow diagram, the best asset, is hidden below `md`, case-study screenshots stay grey (no hover), and the hero stacks four layers of text before the first CTA.|
|10|Overall design maturity|6|Consistent tokens and accessibility care (sr-only, reduced motion, focus). Let down by contradictions: "square corners on purpose" next to pill nav and rounded cards, and dead CSS (`.running-head`, `.ledger-close`, `hero.facts` unused).|

## Specific problems
| Priority | Where | What reads generic | Why it hurts | What a designer would do |
|---|---|---|---|---|
|**Critical**|Live HTML (SPA)|Not visual, but verified: crawlers, link unfurlers that don't run JS, and some ATS/recruiter tools see only the title.|A CTO's tools and search engines get an empty page.|Prerender `/` and `/work/*` at build time (e.g. vite-react-ssg or a prerender script). The routes are static data already.|
|**Critical**|WorkNation figures, hero proof point|"100K+ requests per second at 99.9% uptime" for a Moodle/AdonisJS learning platform. "60% more efficient hiring", "30% fewer defects".|A CTO will doubt 100K RPS without context, and 99.9% is a low bar for a site about reliability. Unexplained percentages are the #1 sign of a CV run through AI.|Give it a source or reframe: peak vs sustained, which endpoint, how it was measured, the infrastructure. Or cut it. One defended number beats five bare ones.|
|**High**|Philosophy (`Philosophy.tsx`, `philosophy.ts`)|Six numbered principles ("Treat failure as a normal state", "Make trade-offs on purpose", "Build what the next engineer can change") plus a pull quote that repeats the lead.|Every senior engineer could sign these, so they show nothing about this one. This is the most AI-sounding section.|Cut it, or replace it with 2–3 specific positions tied to incidents ("At DigiSpray we got duplicate webhooks during a wedding; here's what the ledger did").|
|**High**|Case-study pages (`CaseStudy.tsx`, `caseStudies.ts`)|The same seven headings in the same order for all eight. Decision titles in one formula ("Track the transfer, not the message", "Entries, not a balance column", "Negotiate by section, not by document"). Outcomes that restate the responsibilities. "Slow work off the request path" appears twice.|Reads as one form filled in eight times. Senior judgement shows in what you choose to emphasise, and a fixed template removes that.|Make 2–3 deep studies with a diagram, a schema or ledger excerpt, a failure story and real numbers. Turn the other five into a short "also built" list.|
|**High**|Hero background `.bg-grid`|Graph-paper grid with a radial mask fade.|The most common SaaS/AI-landing hero texture. It also clashes with the paper-ledger idea, since graph paper isn't a ledger.|Remove it. Let the type and paper carry the hero.|
|**High**|Hero proof points|Lucide `Check` icons in accent, with "Fintech: / Scale: / Leadership:" labels.|A landing-page feature-bullet pattern that conflicts with the editorial voice.|Remove the icons. Set it as a plain sentence, or as a small 3-column fact strip like the case-study `<dl>`.|
|**High**|Section scaffold (`Section.tsx`)|The comment says it outright: "Every homepage section opens the same way." Mono uppercase accent eyebrow, H2, lead, grid, ×6, with alternating `bg-paper-2/50` bands.|Uniform rhythm is the strongest template signal. Nothing is allowed to be bigger or different.|Vary it on purpose: let Work run full-bleed and larger, make Expertise compact, and drop eyebrows where the H2 already says it. Remove the alternating tints.|
|**Medium**|Repetition of the core idea|"A retried request can move money twice" in the hero, the philosophy lead, principles 2 and 4, the flow diagram, the Zuka/DigiSpray cases and the contact headline ("Have a system that has to be right?").|Turns positioning into a tic. It reads as a prompt theme.|Say it once in the hero, show it once in the diagram, then trust the reader.|
|**Medium**|Navbar|"OG" monogram in a rounded square, pill nav with an active background, round theme toggle, "Hire me" button.|The standard Next.js template nav. The pills contradict the square buttons.|Use the wordmark "Obed Gaiya." alone, plain text links with an underline for the active one, and a square or text CTA. Consider dropping "Hire me" (four CTAs already exist).|
|**Medium**|Post-nominals (hero caption, about signature, footer)|"BSC, ACIPM, CPMP, Dip.FM", shown three times.|Personnel-management and facility credentials pull an engineering profile toward HR. "BSC" should be "BSc".|Show them once in Education, not next to the name.|
|**Medium**|Expertise|"Six disciplines" including frontend, mobile and DevOps, about 30 tools and 10 backend languages, placed second on the page.|Breadth weakens the "senior backend / fintech" claim. A skills block straight after the hero is the template order.|Move it below Work. Lead with 2 deep disciplines and fold the rest into one line.|
|**Medium**|Reveal on every block (`Reveal.tsx`) with staggered delays|Fade-up on scroll everywhere.|Ubiquitous AI-site motion. It adds nothing on a reading page.|Keep it for the hero only, or drop it.|
|**Medium**|Greyscale/desaturated screenshots|`grayscale hover:grayscale-0` on the case page, `saturate-[0.35]` on cards.|There is no hover on touch, so mobile users never see colour. It's also a well-worn trick.|Show them in full colour with a border, or replace them with your own diagrams.|
|**Low**|Contact|Channel list, "Email me", "Copy email" and a form, side by side.|Redundant choices.|Email plus LinkedIn/GitHub, and one form *or* the list.|
|**Low**|Writing parts as 4-col rounded cards|A card grid.|The only rounded-card cluster left in the reading flow.|Show them as a numbered contents list, matching "The record".|
|**Low**|Dead code|`.running-head`, `.ledger-close`, `hero.facts`|No visual cost, but shows the system was described more than it was used.|Remove them.|

Subjective, not a defect: the cream and rust palette, and Newsreader itself. Both are fine choices. The problem is the full bundle of genre markers, not any single one.

## Professional positioning
- **Shows:** production fintech experience (ledgers, idempotency, webhook verification, reconciliation, outbox), published SDKs, a real writing series, a lead role.
- **Weak:** architectural thinking is *claimed* in prose but never *shown*. No case study has a diagram, a data model, a sequence, or a postmortem. Engineering leadership is one line ("team of seven to eight"). Individuality is low because the voice is uniform.
- **Reads as:** an experienced engineer's site that was AI-polished. It is not a generic developer portfolio. A CTO will trust the domain vocabulary and doubt the metrics and the philosophy section.

## Final verdict
**Five most generic elements:** 1) graph-paper hero grid; 2) check-icon proof bullets; 3) the identical eyebrow, H2 and lead scaffold with alternating bands; 4) the six-principle philosophy section; 5) the one-template case studies with "X, not Y" decision titles.

**Five decisions worth keeping:** 1) Fig. 1, the interactive payment-flow diagram (the best thing on the site; also show it on mobile); 2) "The record", the ledger-style experience table; 3) the type system: serif voice, mono for data, italic labels; 4) case-study sticky margin labels and the facts `<dl>`; 5) restrained square solid/line buttons and the single accent colour.

**Biggest-impact changes, in order:**
1. Prerender the HTML.
2. Defend or cut the metrics.
3. Rewrite 2–3 case studies in your own voice, each with a diagram or data model and a real failure story; demote the rest.
4. Cut or replace the Philosophy section.
5. Remove the hero grid and check icons; break the uniform section scaffold; put Work first.
6. Simplify the nav and remove reveal-everywhere.

**Ready for CTOs, engineering managers and recruiters?** Recruiters: yes. Engineering managers: mostly. CTOs: not yet. The metrics and generic philosophy invite scepticism, and the case studies don't yet *show* the architecture they describe. Fixes 1–4 are what change that, not visual polish.


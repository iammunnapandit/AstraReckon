# AstraReckon SEO audit and implementation

Audit date: 10 November 2026  
Scope: the checked-in Vite/React site and public `https://www.astrareckon.com/` response.  

## Summary

The project is a React 19/Vite 8 multi-page app with five real HTML entry points: `/`, `/about/`, `/services/`, `/solutions/`, and `/how-we-work/`. Their page titles and descriptions were already unique, and each page has a single visible H1 in its page component. The site is English-language. Its copy lists six real service areas: custom business software, Dynamics 365FO, system integration, business automation, web and mobile applications, and AI/WhatsApp automation.

No verified target country, office address, legal company name, named team, credentials, or client outcomes were present in the checked-in site. The implementation therefore does not add local-business claims, service areas, certifications, reviews, client names, or performance results.

No P0 issue was found. The main changes made in code are page-level canonical and sharing metadata, accurate structured data, a robots file, and an XML sitemap. These changes need to be deployed before the live origin stops returning 404 for `robots.txt` and `sitemap.xml`.

## Prioritized audit

| Priority | URL / scope | Finding and evidence | Impact and action |
|---|---|---|---|
| P1 | `/robots.txt` | Returned HTTP 404 on the live site during this audit. No file existed in `public/`. | Added a permissive `robots.txt` with the sitemap location. Deploy, then check the live response. |
| P1 | `/sitemap.xml` | Returned HTTP 404 live. No sitemap existed in the repository. | Added a sitemap listing the five real canonical pages. Anchor fragments and non-existent blog, contact, industry, and service-detail routes are intentionally excluded. |
| P1 | All five pages | No canonical tags were present. `https://www.astrareckon.com/about` and `/about/` both returned 200; apex redirects to `www`. | Added absolute `www` canonicals using the site's existing trailing-slash URLs. The duplicate path still needs a permanent redirect at the hosting layer; no production routing config was changed. |
| P1 | All five pages | Open Graph URL/image and Twitter card metadata were absent. | Added per-page Open Graph and Twitter metadata plus a 1200x630 brand preview image. |
| P1 | All five pages | No JSON-LD existed. | Added Organization, WebSite, page, and visible breadcrumb markup; the services page also describes the six visible services. No LocalBusiness, review, FAQ, or person data was invented. |
| P2 | All five pages | HTML response contains a React root shell; page copy is rendered by client JavaScript. Per-route title and description are already in the separate HTML entries. | Google documents that it renders JavaScript, so this is not proof of an indexing failure. Verify rendered HTML in Search Console URL Inspection. Consider static prerendering if non-JS crawlers, render delays, or indexing data show a problem. |
| P2 | `/solutions/` | The three showcase cards are solution concepts, not independently documented customer case studies; one card links to an external B12 demo. | Keep the concepts clearly labelled. Add approved client case studies with challenge, scope, approach, and verifiable outcomes when available. Do not present the concepts as client results. |
| P2 | `/about/`, `/` | No public office location, named leadership/team, legal entity detail, credentials, or named testimonials appear in the reviewed source. | Add genuine identity and expertise proof if the business can verify it. Do not fabricate trust badges or outcome statistics. |
| P2 | Contact journey | Contact opens a modal; there is no standalone `/contact/` page or visible privacy-policy route. The form collects name, business email, phone, company, and requirement details and submits through Web3Forms. | Consider a crawlable contact page and a reviewed privacy notice that identifies the data controller, purpose, and handling. Requires verified business/legal details. |
| P2 | `/services/` | Six services are sections on one page, linked by fragments such as `#dynamics-365fo`; they do not have independent titles, canonicals, or search-result snippets. Current copy contains summaries and capability lists, but no verified case proof or confirmed technology stack. | Keep the consolidated page for now. Develop dedicated service pages only after AstraReckon confirms scope, delivery evidence, technology details, regions served, and useful FAQs; prioritize Dynamics 365FO and custom software. |
| P2 | Core Web Vitals | The PageSpeed Insights API request returned HTTP 429. No PSI or Search Console field measurements could be collected. | No performance score or LCP/INP/CLS claim is made. Run PSI and review CrUX data after access/rate limits permit, then optimize measured bottlenecks. |
| P3 | Content and authority | No blog/resource routes or backlink/ranking data were available in the repository or connected accounts. | Use the 90-day plan below; measure rankings and links through Search Console and a licensed SEO dataset before selecting volume targets. |

### Page-by-page on-page plan

| Canonical URL | Visible H1 | Primary topic | Metadata now set |
|---|---|---|---|
| `/` | Simplify Your Business. Automate What Slows You Down. | Business software solutions; brand-level overview | **AstraReckon \| Custom Software, Dynamics 365FO & Automation** |
| `/about/` | About AstraReckon | AstraReckon company and business-first technology approach | **About AstraReckon \| Business-First Technology Solutions** |
| `/services/` | Custom Software, ERP & Automation Services. | Business software and automation services; all six verified service areas | **Software, ERP & Automation Services \| AstraReckon** |
| `/solutions/` | Business Solution Concepts. | Business solution concepts for workflow, CRM, and AI support | **Business Software Solution Concepts \| AstraReckon** |
| `/how-we-work/` | From Business Problem to Business Solution. | Software delivery and project process | **Our Software Delivery Process \| AstraReckon** |

Each route has a distinct description written to match visible content. `/solutions/` is deliberately described as concepts so search snippets do not imply these are completed client case studies.

## Keyword clusters and page mapping

The clusters below are intent-based hypotheses from the visible services and public search-result review. Search volume and keyword difficulty are not included because no Search Console, Keyword Planner, Ahrefs, or Semrush data was available; numeric estimates would be fabricated. The target country is also unconfirmed by the site, so no India-specific modifier was added to metadata.

| Target page | Primary query theme | Supporting themes | Intent / next action |
|---|---|---|---|
| `/` | Business software solutions | Custom business software, ERP and automation solutions, connected business systems | Commercial discovery. Keep homepage broad and link to the service catalogue. |
| `/services/` | Business software and automation services | Custom software development, system/API integration, workflow automation, web and mobile apps, AI/WhatsApp automation | Commercial comparison. Use each visible service section as an internal destination. |
| `/services/#custom-business-software` | Custom business software development | Business applications, ERP/CRM development, internal tools | Commercial. Currently an on-page section, not a unique SEO landing page. |
| `/services/#dynamics-365fo` | Dynamics 365 Finance & Operations services | Finance and supply chain processes, configuration/support, data migration and integrations | High commercial intent. Validate exact offering, project proof, and Microsoft credentials before building a dedicated URL. |
| `/services/#system-integration` | API and system integration services | ERP/CRM integration, application integration, data synchronization | Commercial. Explain integration discovery, ownership, error handling, and monitoring from real delivery experience. |
| `/services/#business-automation` | Business process and workflow automation | Approval automation, notifications, data-entry and document workflows | Commercial/informational. Add practical workflow-selection guidance and verified examples. |
| `/services/#web-mobile-applications` | Web and mobile application development | Business portals, Android/iOS applications, customer and employee apps | Commercial. Confirm supported platforms and development stack before naming them. |
| `/services/#ai-whatsapp-automation` | AI and WhatsApp business automation | Support assistants, lead capture, conversational workflows | Commercial/informational. Explain consent, human escalation, data use, and platform constraints accurately. |
| `/solutions/` | Business process automation solutions | CRM/lead management concepts, AI support workflows | Commercial research. Distinguish solution concepts from proven deployments. |
| `/how-we-work/` | Software development process | Discovery, planning, design, testing, launch, support | Evaluation/transactional support. Link to Services and the enquiry form. |

Avoid making each fragment a second page target. If approved, create unique service URLs only when each can carry substantial original detail and evidence. Re-check query-to-page overlap in Search Console after the pages have accumulated impressions.

## Competitor snapshot

These are public-page comparison candidates, not a verified list of AstraReckon's organic competitors. Search positions, traffic, backlink strength, and claimed credentials were not independently measured.

- [Techno Exponent's Dynamics 365 consulting page](https://www.technoexponent.com/dynamics-365-consulting) covers advisory, fit-gap, implementation, migration, integration, extensions, Power Platform, AI, support, industries, FAQs, and proof elements. AstraReckon can compete through clear verified scope, integration thinking, and practical project guidance; it should not copy unsupported claims.
- [Clovex Solutions' Dynamics 365 F&O page](https://www.clovexit.com/dynamics-365) states an India/Bengaluru focus and describes Finance, Supply Chain, migration, configuration, and support. Its detailed module and localization coverage is a useful content benchmark, not a reason to claim the same credentials or geography.
- [Doomple](https://www.doomple.com/) presents separate custom software, mobile, ERP, AI chatbot, and WhatsApp automation offers with explicit India positioning. Geography on AstraReckon's site remains unverified.
- [BringOn's custom software page](https://bringon.in/custom-software-development/) explains specific deliverables and engagement choices. AstraReckon should add only the delivery model and ownership/security statements it can substantiate.

## 90-day content plan

All content should be authored from actual project knowledge, reviewed by a subject-matter expert, and linked to one service destination. Do not publish invented results or generic AI-written volume pages.

| Timing | Content asset | Search intent and internal links |
|---|---|---|
| Days 1-14 | Set Search Console/GA4 baseline; collect approved project examples, team expertise, supported technology, markets, and service scope. | Establish which queries and geographies are real before choosing volume targets. |
| Days 15-28 | Buy/build decision guide for custom business software, including requirements, integrations, data ownership, and lifecycle questions. | Link to `/services/#custom-business-software` and `/how-we-work/`. |
| Days 29-42 | Dynamics 365 Finance & Operations fit-gap and integration planning guide, reviewed by a qualified practitioner. | Link to `/services/#dynamics-365fo` and `/services/#system-integration`. Do not claim Microsoft partner status unless verified. |
| Days 43-56 | API/system integration project checklist: systems of record, data mapping, errors, security, and monitoring. | Link to `/services/#system-integration` and relevant confirmed service pages. |
| Days 57-70 | Workflow automation assessment: how to identify repetitive work, approvals, exceptions, and human review points. | Link to `/services/#business-automation`; use a real, approved example if possible. |
| Days 71-84 | Web/mobile app planning guide for customer, employee, and operations workflows, based on supported platforms. | Link to `/services/#web-mobile-applications` and the delivery process. |
| Days 85-90 | Publish an approved case study if a client permits attribution; otherwise publish an implementation guide for responsible AI/WhatsApp workflows. | Add outcome data only when measured and approved. Link to the relevant service and contact journey. |

## Trust, internal linking, and off-page priorities

- Add verified business identity, leadership, team expertise, contact details, privacy information, and credentials. Keep each claim supported by current evidence.
- Convert the solution concepts into case studies only with client approval and documented challenge, scope, approach, and results. Otherwise retain the concept label.
- Keep crawlable links as regular `<a href>` elements. Current nav/footer service links point to real service anchors; link each future article back to the best matching page and link related services contextually.
- Create partner, directory, publication, and PR links only where there is a real relationship or editorial value. Avoid paid link schemes, link farms, and automated exchanges.
- Publish original implementation checklists and technical explainers, then offer them to relevant software/ERP communities and partners for legitimate editorial coverage.
- Do not add city or country landing pages until AstraReckon confirms service geography and can provide location-specific evidence.

## Structured data implemented

- `Organization`, `WebSite`, and page-level `WebPage`/`AboutPage`/`CollectionPage` entities.
- `BreadcrumbList` on inner pages, matching the visible breadcrumb.
- Six `Service` entities on `/services/`, matching the visible service names and summaries.
- Organization email and logo are sourced from the existing public site assets. No `sameAs`, street address, phone, aggregate rating, person, or local business properties were guessed.
- JSON-LD is syntactically checked during build validation. Google's Rich Results Test and Schema Markup Validator should be rerun against the deployed URL; Service/Organization markup does not guarantee a rich result.

## Monitoring baseline and access needed

| Metric / system | Baseline in this workspace | Follow-up |
|---|---|---|
| Search Console clicks, impressions, CTR, positions, index coverage | Not connected / unavailable | Verify the property, submit `/sitemap.xml`, inspect each canonical URL, export 3-month page/query data. |
| GA4 qualified leads and organic conversion | No tracking ID or analytics integration found in the repository | Confirm the analytics property and consent requirements before adding measurement. Define a qualified enquiry event with the sales owner. |
| Search volumes and keyword difficulty | Not available | Use Keyword Planner or a licensed SEO tool for the confirmed market and language. |
| PageSpeed / CrUX Core Web Vitals | PSI API returned HTTP 429; no scores collected | Run PSI for homepage and services on mobile/desktop; collect field data when CrUX volume permits. Track p75 LCP, INP, and CLS. |
| Backlinks / authority | Not measured | Use Search Console Links plus an approved backlink provider. |
| Live HTTP crawl | Homepage and five route variants returned 200; apex redirected to `www`; `/about` and `/about/` both returned 200; live `robots.txt` and `sitemap.xml` returned 404 | After deployment, re-check all routes/assets, redirects, canonicals, robots, and sitemap. |

Google describes JavaScript crawling as crawl, render, and index stages, and says Google can execute page JavaScript. This supports testing rendered results rather than assuming the React app is unindexable. See [JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), [sitemap discovery](https://developers.google.com/search/docs/fundamentals/how-search-works), and [Organization structured data](https://developers.google.com/search/docs/appearance/structured-data/organization).

## Roadmap

1. **P1, deploy and validate:** deploy the metadata, logo/social image, `robots.txt`, and sitemap changes; test every URL; submit the sitemap and inspect rendered pages in Search Console.
2. **P1, normalize URLs:** add a permanent slash-normalization redirect at the hosting layer after confirming the preferred path behavior. The current canonical tags use trailing slashes; the production redirect setting was left unchanged.
3. **P1/P2, establish trust:** obtain approved business identity, privacy wording, team/capability details, and any genuine customer proof.
4. **P2, deepen core pages:** use the evidence gathered to decide whether Dynamics 365FO and custom software merit dedicated pages. Expand each only with unique process detail, accurate technical scope, useful FAQs, and real examples.
5. **P2, publish the content plan:** publish the most useful guides above and track queries, qualified enquiries, and organic conversion.
6. **P3, grow authority:** earn relevant editorial mentions through original resources, real partnerships, and approved case studies.

## Files changed

- `index.html`, `about/index.html`, `services/index.html`, `solutions/index.html`, `how-we-work/index.html`: unique title/description, canonical, Open Graph/Twitter metadata, and static JSON-LD.
- `public/robots.txt`, `public/sitemap.xml`: crawler guidance and canonical page inventory.
- `public/astrareckon-logo.png`, `public/og-cover.png`: stable public logo URL for schema and a custom 1200x630 social preview.
- `SEO-IMPLEMENTATION-REPORT.md`: audit, keyword map, competitor snapshot, content calendar, and remaining work.

## Validation status

The report separates repository/source checks from live-origin checks. `npm run build` and `npm run lint` pass. Built HTML checks confirm one canonical per entry, matching canonical/Open Graph URLs, unique metadata, parseable JSON-LD, and descriptions under 160 characters. The sitemap parses as XML and lists five URLs; the generated social image is 1200x630. Local preview HTTP checks returned 200 for all five pages and the four SEO assets. A React render smoke check confirmed one expected H1 on each route and all six services on `/services/`. The Chrome automation connector did not attach for a screenshot pass, so visual layout was not screenshot-verified in this run.

Live deployment, Search Console indexing, Google Rich Results Test, PSI, keyword-volume data, analytics baselines, and backlink metrics remain external checks because this workspace has no production deployment or account access. The live-origin check was performed before these local changes; `robots.txt` and `sitemap.xml` will continue returning 404 on the public site until the code is deployed.

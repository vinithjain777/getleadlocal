# GetLeadLocal growth assessment

Local preview on the feature/grow-assessment branch

- Run npm ci if dependencies are missing. Use npm run dev -- --hostname 127.0.0.1 --port 3198 for development, or npm run build then npm start -- --hostname 127.0.0.1 --port 3198 for a production preview.
- Open http://127.0.0.1:3198/grow?utm_source=instagram&utm_medium=reel&utm_campaign=plumbing
- Run node tests/grow.cjs for offline scoring and webhook tests. Run npm run lint and npx tsc --noEmit.
- No lead is saved locally. With no webhook configured, the browser submits the validated assessment to the same Web3Forms inbox as the homepage. Delivery requires HTTP success and an explicit success flag. On failure the visitor can retry or view results without resending. Reloading clears the assessment.

## Before going live

1. Use docs/grow.env.example as a reference. Only to switch from Web3Forms to CRM delivery, set GROW_LEAD_WEBHOOK_URL privately in .env.local for testing or in the existing Hostinger Node.js app's environment settings. Never use a NEXT_PUBLIC_ prefix for it. Keep test workflows separate from live contacts and outbound campaigns.
2. For optional CRM delivery, configure an HTTPS POST receiver in n8n or GoHighLevel that returns 2xx only when the lead is accepted. Enforce unique submissionId in durable storage before forwarding. The Idempotency-Key header repeats this ID. Persist the outcome so retries return the same success. Avoid logging request bodies and endpoint URLs. Map the flat fields from payload() in lib/grow.ts, including recommendations and tags arrays. The CRM must check marketingConsent separately before any marketing. No outbound messaging is configured here.
3. The API validates and scores again, rejects the hidden spam field and limits requests per minute in each Node process. Verify the host overwrites incoming client IP headers. Use an edge limiter or a shared store across workers for production abuse prevention. For Web3Forms the UI locks during submission. An ambiguous timeout may result in a duplicate on manual retry, so compare submissionId. For CRM delivery, in-memory duplicate protection lasts one hour per process and cannot cover server restarts or ambiguous network timeouts.
4. Review the inline assessment notice and set NEXT_PUBLIC_GROW_PRIVACY_URL to the published privacy policy. Check collection purposes, service providers, retention and contact details before launch. No policy URL was found in the project.
5. Optional resource variables must point to real approved resources. Rebuild after changing public variables. Missing items stay hidden. The website checklist currently opens the site's local SEO launch checklist.
6. The existing Clarity project also covers /grow. Filter recordings by path /grow and use the custom events grow_page_view, assessment_started, assessment_step_1_completed through assessment_step_7_completed, assessment_completed, lead_form_viewed, generate_lead, assessment_results_viewed and booking_button_clicked. Compare successive steps to estimate drop-off. Form, answer options, preview and personalised results have data-clarity-mask. Never place customer data in query strings. The local grow:analytics event still carries the original event name and optional step. Global Privacy Control and Do Not Track suppress both the recorder bootstrap and these hooks. No consent manager was found. Review project consent settings before relying on full recordings. resource_downloaded represents a download link activation. The direct Calendly link cannot report completion back to the site. Only a scheduled event from the active Calendly frame triggers appointment_booked. For authoritative booking records use Calendly's server-side integration.
7. Test using a private staging receiver, verify delivery and consent fields, then confirm failure and retry behavior. Check Calendly inside the Instagram browser on real iOS and Android devices.

## Deployment after owner approval only

The public domain previously returned Hostinger headers. Dashboard access, the exact build configuration and auto-deploy status were unavailable. Check the existing getleadlocal.com app in hPanel under Websites and Deployments. Verify the GitHub repository vinithjain777/getleadlocal, the production branch, the Node version, environment variables and last working deployment. Record the previous commit. Keep the Next.js Node runtime and npm run build. The API needs a running server. Static uploads cannot handle the POST route.

After approval merge the reviewed feature into the verified deployment branch. If auto-deployment is disabled, redeploy that revision in the existing app. Check /, /grow, /services and /sitemap.xml, plus a controlled lead test with messaging disabled. No new domain or DNS changes are needed. See [Hostinger Node.js deployment](https://www.hostinger.com/support/how-to-migrate-a-node-js-application-to-hostinger/).

## Rollback

Restore the previous successful deployment in hPanel if available, or revert the feature merge through GitHub and redeploy the reverted revision. Restore only the environment settings changed for this feature. Verify the homepage, services and lead forms. The local base revision was 95fed84. No database migration is needed.

## Review files and tests

- app/grow/page.tsx, assessment.tsx, extras.tsx, owner.tsx and grow.css contain the route, assessment, calendar, resources and artwork.
- app/api/grow/route.ts and lib/grow.ts contain lead validation, scoring, recommendations and CRM delivery.
- components/site-chrome.tsx and app/layout.tsx hide standard navigation, the footer, the mobile bar and the recorder on the assessment. app/sitemap.ts adds the route.
- docs/grow.env.example, this guide and the grow-desktop.png, grow-mobile.png, grow-quiz.png and grow-results.png previews accompany the feature.
- tests/grow.cjs runs using the existing TypeScript and Zod packages. tests/grow-browser.cjs requires optional Playwright and Microsoft Edge, with the local preview running on 127.0.0.1:3198. In this workspace, set $env:NODE_PATH = (Resolve-Path .seo-audit/browser/node_modules).Path in PowerShell and run node tests/grow-browser.cjs. It uses the local validation API and mocks third-party requests including Web3Forms and regenerates the preview screenshots only when GROW_SCREENSHOTS=1.

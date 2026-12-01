# JobsLagbe visual design guide

## Purpose and boundaries

This guide defines the visual direction for JobsLagbe, a bilingual Bangladesh candidate directory with candidate CVs and company-published circulars. Use the supplied JobsLagbe images, logo, and brand colors as the identity source. Use Toptal's public site only as high-level visual-pattern inspiration: confident editorial messaging, clear navigation, generous whitespace, prominent actions, structured proof, and browseable talent/category sections.

This is not a redesign of the approved product plan. Keep its feature scope and behavior unchanged: Node.js product plan; employee/candidate, company, and admin accounts; globally unique mobile number; CV upload as the highlighted sitewide action; company circular content without application handling or generic attachments; two one-month circular plans (Standard Live ৳100 and Top/Featured ৳500); homepage metrics and corporate-client logos; Quick Filters limited to salary range, experience level, and location; newest-first results.

Use Toptal for design patterns only. Do not copy its wording, logo, illustrations, photography, profile content, exact page composition, or proprietary visual assets. All JobsLagbe content and imagery must be original, supplied by the project, or properly authorized.

## Visual character

JobsLagbe should feel confident, useful, and trustworthy for both job seekers and companies. Let users discover real people and circulars quickly. Keep pages editorial and spacious at the top, then information-dense enough for search results and profile comparison. Use meaningful typographic hierarchy and section rhythm rather than decorating every surface as a card.

## Brand color system

Purple is the primary brand color and owns the most important navigation, headings, links, selected states, and primary actions. Orange is a sparing accent for attention, featured placement, and secondary emphasis. Preserve both supplied brand values exactly.

| Token | Value | Use |
|---|---|---|
| Brand purple | `#4B2568` | Primary buttons, key links, selected navigation, important headings, focus accents |
| Brand orange | `#F7941D` | Featured circular indicator, limited highlights, small accent marks; not the primary button color |
| Ink | `#171321` | Main text on light surfaces |
| Muted ink | `#625B6B` | Supporting text, metadata, helper labels |
| Canvas | `#FFFFFF` | Main page background |
| Soft surface | `#F7F5F9` | Alternating content sections, quiet panels, input backgrounds |
| Border | `#E3DFE8` | Dividers, field outlines, restrained card borders |
| Success | `#19764A` | Verified/active/success feedback, paired with text or icon |
| Error | `#B42318` | Validation and system errors, paired with clear explanation |

Use white and subtle purple-tinted neutrals as the dominant surfaces. Do not introduce gradients as a default treatment. Maintain readable contrast; never use color alone to communicate verification, circular status, featured placement, or errors.

## Type and language

Use a clear, modern sans-serif with robust Bangla glyph coverage. Prefer a bundled/licensed Bangla-capable font where available; otherwise use an explicit system fallback stack that renders both Bangla and Latin consistently. Choose fonts only after checking actual Bangla shaping, punctuation, numerals, and weight rendering in the browser.

Use a compact type scale with obvious separation between page heading, section heading, item title, body, and metadata. Headlines should be confident and concise. Candidate names, profession, expected salary, experience, and location should scan quickly. Keep body line lengths comfortable and avoid overly light weights. Use sentence case for interface copy.

Support Bangla and English in all public and account flows. Switching languages must preserve the current page and search state. Use locale-appropriate number/date formatting and Bengali numerals only if the product localization rules explicitly require them. Use logical CSS properties so layout can support language direction appropriately.

## Shared page frame and navigation

- Use a clean top navigation with the JobsLagbe logo, candidate browsing, circular browsing, and account entry points.
- Keep the header visually quiet; active navigation uses a clear purple indicator rather than heavy decoration.
- Desktop navigation may expose employer/company actions in the header; mobile navigation must keep the same destinations discoverable.
- Keep the persistent floating action bar on every page: Login, Register Employee, Register Company, CV Upload, and Add Circular. CV Upload is the most visually prominent action. Use JobsLagbe purple for the emphasized action, with sufficient contrast and a clear upload affordance.
- On small screens, make the action bar compact and thumb-reachable. It must not obscure page content, form controls, browser safe areas, or focused elements. Provide bottom page padding equal to the bar's occupied height.
- Use shared spacing, button, input, status, and heading styles across pages; avoid introducing one-off visual treatments without a clear product reason.

## Homepage composition

Use an editorial discovery sequence inspired by Toptal's clarity and confidence, translated to the JobsLagbe candidate/circular marketplace:

1. **Header and first-view pitch** — JobsLagbe logo, concise Bangla/English value statement, and clear entry actions. The first viewport should make it obvious that the site helps companies discover candidates and helps candidates publish their CV.
2. **Discovery controls** — A prominent search field for profession/skill with salary, experience, and location selection. Keep these three Quick Filters exclusive to candidate results; category browsing remains a separate discovery path.
3. **Trust metrics** — A compact, legible metric band for total account creations, total active profiles, total profile views, and total company count. Label each metric plainly; do not imply real-time accuracy unless the data is actually live. Use readable values rather than decorative charts.
4. **Corporate client proof** — Show approved corporate-client logos in a calm horizontal strip or responsive grid. Preserve each logo's proportions and provide alt text. Do not fabricate partner relationships or display unapproved marks.
5. **Category exploration** — Present candidate professions as browseable categories with simple, consistent JobsLagbe-specific icons/illustrations and clear labels. Do not reuse Toptal category names or imagery.
6. **Featured candidates** — Show a small sample of profile summaries with name, profession, experience, location, expected salary, availability/verification where applicable, and a direct profile action. Use consistent content hierarchy to support quick scanning.
7. **Circular discovery and company action** — Feature current company circulars and make the two one-month placement options understandable at the point of company submission: Standard Live ৳100 and Top/Featured ৳500. Clearly identify duration and featured placement without pressure tactics.
8. **Closing action and footer** — Reinforce CV upload and company registration. Include straightforward browse/account links, language access, and policy/support destinations as those pages are implemented.

Do not turn every section into a repeated grid of identical bordered cards. Use open editorial sections, dividers, logo bands, and varied but consistent layouts. Cards are appropriate for individual candidate summaries and circular summaries because they are discrete, comparable records.

## Candidate browse and search results

- Use a compare-and-explore composition: a clear result heading/count, search controls, concise active-filter display, result list/grid, and pagination.
- Quick Filter controls are only salary range, experience level, and location. Do not add category, availability, verification, or status controls to this Quick Filter set.
- Sort candidates by creation date descending (newest first/LIFO). Make the order implicit or label it clearly; do not offer another default that contradicts this rule.
- Each result should surface name, profession, experience, salary expectation, location, and profile availability/verification information when available.
- Preserve search/filter state in the URL so results can be shared and browser navigation works.
- Provide explicit empty, loading, error, and no-match states. Empty states should explain how to broaden salary, experience, or location criteria.
- On mobile, filters may open in a clearly labeled sheet or disclosure panel, but all three filters and their selected values must remain available and operable by keyboard and touch.

## Candidate profile and CV

Treat the candidate profile as an editorial record, not a marketing landing page. Establish hierarchy with candidate name and profession, followed by experience/salary/location, short introduction, skills, and detailed CV sections. Use a clear profile image or initials fallback and provide a visible CV upload/edit action to the owning candidate.

Keep personal contact data private unless the access policy explicitly permits its display. Visually separate public profile details from private/account details. Use restrained separators and typography before adding nested cards. The downloadable CV should be print-ready, structured, and consistent with the supplied CV reference image; uploaded CV files are separate from the generated profile CV.

## Company registration and circulars

Company pages and forms should feel professional and direct. Use a guided, readable circular content editor with persistent labels, content preview, clear validation, and visible moderation/publication state. A circular is content only; do not design attachment upload, applications, applicant lists, or application-tracking states.

Present the two paid choices as clear, comparable options:

- **Standard Live** — ৳100, live for one month.
- **Top/Featured** — ৳500, live for one month with more prominent placement during that period.

State when a circular starts and expires, what approval status applies, and whether a payment is complete. Use purple for selected/primary states and orange only as a small featured marker. Keep the final price and duration visible before payment confirmation.

## Component styling

- **Buttons:** Primary actions use solid purple with high-contrast text. Secondary actions use a purple outline or text treatment. Use orange sparingly and never for destructive actions by default.
- **Inputs:** Persistent visible labels, comfortable field height, clear focus treatment, concise helper/error text, and sufficient touch targets.
- **Candidate/circular records:** White or soft-neutral surfaces, thin border/divider, readable typographic hierarchy. Use a restrained shadow only when needed to establish layer priority.
- **Badges:** Compact text-plus-shape labels for verified, available, pending, expired, or featured states. Never rely on color alone.
- **Metrics:** Large numerals with short labels and an accessible text equivalent. Avoid unsupported precision and chart decoration.
- **Client logos:** Use original approved assets on a neutral background, respecting aspect ratio and minimum clear space.
- **Floating actions:** One persistent bar with all required destinations; CV Upload gets primary visual priority. The bar remains dismissible only if a persistent way to access the same actions remains present elsewhere on that page.

## Responsive behavior

Design and check at 320, 375, 768, 1024, 1440, and 2560 CSS pixels. Reflow navigation, metric band, logos, candidate results, and circular pricing rather than simply shrinking desktop columns. Keep all core actions available on mobile. Avoid horizontal scrolling except for intentional, keyboard-accessible logo/metric strips. Ensure the floating action bar respects safe areas and does not cover focused fields. Form fields must use at least 16px text on narrow screens to avoid iOS input zoom.

## Accessibility and interaction

- Use semantic headings, landmarks, lists, buttons, and links; preserve a logical reading and keyboard order.
- Show a visible purple-compatible focus indicator with adequate contrast; do not remove browser focus without replacement.
- Use at least 44x44px touch targets where practical.
- Associate labels and validation messages with form controls. Announce asynchronous search, upload, and payment states accessibly.
- Provide loading, empty, error, success, disabled, and overflow states for major controls and content regions.
- Respect reduced-motion preferences; motion is optional enhancement and never required to understand status or complete a flow.
- Verify contrast, keyboard-only completion, zoom/reflow, and screen-reader names for language selection, floating actions, filters, CV upload, and package selection.

## Source pattern mapping

| Toptal pattern observed | JobsLagbe application |
|---|---|
| Strong editorial hero and explicit next action | A concise candidate-discovery message with search and a prominent CV-upload action |
| Brand/client proof through logo groupings | Approved JobsLagbe corporate-client logo strip |
| Trust expressed through metrics and evidence | Account, active profile, profile view, and company counts with accurate definitions |
| Browseable talent/category groupings | Candidate profession categories and searchable profiles |
| Profile summaries emphasizing expertise and credibility | Candidate cards and structured candidate CV/profile details |
| Repeated calls to action at meaningful page transitions | Global floating action bar plus contextual actions, with CV upload emphasized |
| Clear information sections and generous whitespace | Editorial homepage rhythm, restrained surfaces, scan-friendly directory results |

## Design acceptance checklist

- [ ] The product is visibly JobsLagbe and uses its supplied identity assets.
- [ ] Purple `#4B2568` is the primary color; orange `#F7941D` is the supporting accent.
- [ ] Design uses high-level Toptal-inspired patterns only, with no copied text, assets, or branded components.
- [ ] The homepage includes all four specified metrics and an approved corporate-client logo section.
- [ ] Every page includes the five-action floating bar, with CV Upload most prominent and no content obstruction.
- [ ] Candidate Quick Filters are only salary range, experience level, and location.
- [ ] Candidate results are newest first by creation date.
- [ ] Company circular pricing is shown as Standard Live ৳100 and Top/Featured ৳500, each for one month.
- [ ] Circular design contains no application workflow or generic attachments.
- [ ] Bangla and English, mobile/desktop layouts, keyboard use, focus, contrast, and empty/error states are covered.

## Reference

- Toptal homepage, inspected for visual-pattern inspiration: https://www.toptal.com/

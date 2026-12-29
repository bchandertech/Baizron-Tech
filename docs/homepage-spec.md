# Homepage Specification

## Design-source handling

Design exports are retained only as local development references. They are not
tracked in Git, shipped as public assets, or required to build the site.
Production pages must use semantic Next.js React components and approved assets
from `public/images/`; never serve exported HTML or reference prototype files
from application code.

Copy only approved images actually used by the site into the appropriate
`public/images/` subdirectory, use descriptive filenames, and keep the original
local design references unchanged.

## Visual direction

- Alternate deep navy sections (`#0B172A`), white surfaces, and warm ivory
  (`#FAF9F6`).
- Use champagne gold (`#D4AF37`) for primary calls to action and emphasis.
- Use royal blue (`#1E40AF`) for secondary links, labels, and icons.
- Use thin borders, restrained shadows, rounded cards, and a centered
  approximately 1240px content container.
- Use a clean sans-serif face, bold balanced headings, and tracked uppercase
  eyebrow labels.

## Page structure

1. **Sticky header:** brand, Home/About/Services/Industries/Our Work/Insights/
   Contact links, service dropdown, project CTA, and compact mobile navigation.
2. **Hero:** navy background, AI/automation eyebrow, `Build Smarter. Automate
with AI. Grow Beyond Limits.` headline, supporting copy, two calls to action,
   four capability labels, location note, and a project enquiry form.
3. **About:** warm ivory split section with copied AI systems artwork, company
   introduction, and link to services.
4. **Connected services:** unified-architecture diagram and four service cards
   for AI engineering, web/app development, SEO/digital marketing, and design.
5. **AI engineering:** six capability cards, scoped pilot opportunities, and an
   assessment CTA.
6. **Our approach:** six cards covering business-first strategy, custom
   solutions, responsible AI, scalable architecture, transparent scope, and
   support.
7. **AI search visibility:** navy split section with search optimization
   capabilities and search platform labels.
8. **Industries:** six cards for SaaS, travel, retail, B2B, education, and
   manufacturing.
9. **Featured work:** three clearly labeled concept demonstrations using the
   copied enquiry assistant, CRM automation, and search dashboard images.
10. **Process:** five steps from discovery through launch and optimization.
11. **Regional presence:** Delhi NCR copy and a lightweight connected-world map
    illustration.
12. **FAQ:** native keyboard-accessible disclosure items with one answer open
    initially.
13. **Final CTA and footer:** project/AI CTAs, company and service links,
    location, and copyright.
14. **WhatsApp widget:** use the existing widget and only activate its contact
    link when required business values are confirmed.

## Responsive behavior

- Desktop: two-column hero, about/search/location sections; multi-column cards;
  desktop navigation and full service menu.
- Tablet: collapse feature splits where needed and reduce card grids to two
  columns.
- Mobile: compact navigation, stacked sections and cards, full-width primary
  actions, and no horizontal overflow.
- Keep interactive controls at least 44px tall and preserve visible focus.

## Form and approved business data

- The hero enquiry form requires full name, email address, phone number, and
  privacy consent. Company name, service of interest, and project requirements
  are optional. The service dropdown starts unselected and includes the
  confirmed services and an `Other` option.
- The form submits through `/api/enquiry`; it reports success only when the
  configured backend accepts the enquiry and retains entered values on errors.
- Required business values remain governed by `src/config/site.ts` and the
  production guard.

## Accessibility and metadata

- Use semantic landmarks, a skip link, logical heading order, meaningful image
  alternatives, keyboard-operable navigation and FAQ, and visible focus.
- Respect reduced-motion preferences.
- Provide page title, description, and Open Graph title/description. Do not
  publish unconfirmed business details.

## Acceptance criteria

- The page follows the Stitch screenshot's content order and visual hierarchy.
- Homepage images are copied into `public/images/homepage/` and are never
  referenced directly from the Stitch source folder.
- Desktop, tablet, and mobile layouts remain readable without horizontal
  overflow.
- Pending business values are not fabricated, and the enquiry form does not
  claim success until its configured destination accepts the submission.
- The page builds with the Next.js/OpenNext Cloudflare Worker setup and remains
  keyboard accessible.

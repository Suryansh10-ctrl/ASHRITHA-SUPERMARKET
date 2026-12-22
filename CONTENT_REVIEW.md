# Content Review & Approval Log

This document separates **approved copy quoted directly from the brief** from **neutral placeholder-free editorial copy drafted for the build**, which requires client sign-off before launch.

No history, founding dates, leadership names, awards, statistics, testimonials, certifications, sourcing partnerships, addresses, phone numbers, email addresses, opening hours, coordinates, or directions were invented.

---

## Approved copy (verbatim from brief)

- Home hero headline: `Fresh everyday essentials, close to home.`
- Home hero supporting text: `Discover Ashritha Supermarket — welcoming neighbourhood stores, part of Ashritha Group.`
- Home hero buttons: `Find a Store` and `Explore Departments`
- Departments hero headline: `Everything for your everyday essentials.`
- Experience headline: `More than a place to shop. A neighbourhood experience.`
- Stores hero headline: `Find your neighbourhood Ashritha.`
- About headline: `Rooted in everyday essentials.`
- Department names: `Produce`, `Rice and Pulses`, `Dairy`, `Cooking Essentials`, `Snacks`, `Home Care`
- Editorial feature dish names: `Tomato Pappu`, `Lemon Rice`, `Vegetable Upma`
- Sample store entries: `Demo Market A` (`Sample Area 1`), `Demo Market B` (`Sample Area 2`), badged `SAMPLE / DEMO DATA`
- Privacy status badge: `Draft — pending approval`

---

## Draft copy pending client approval

All copy below is kept neutral and makes no factual claims about history, metrics, suppliers, or locations. All strings live in `src/data/content.ts`, `src/data/departments.ts`, and `src/data/stores.ts`.

### Home (`/`)
- Brand introduction heading and two neutral paragraphs describing everyday shopping calm.
- Departments showcase section heading, intro, and six short department labels/summaries.
- In-store experience heading, intro, and four pillar descriptions (*Store atmosphere*, *Welcoming environment*, *Customer-first approach*, *Quality and freshness*).
- Editorial feature heading, intro, and brief non-recipe descriptions for *Tomato Pappu*, *Lemon Rice*, and *Vegetable Upma*.
- Featured stores preview heading, intro, and store card demo summaries.
- Customer assistance heading, intro, and card descriptions linking to Stores, Contact, and About.

### Departments (`/departments/`)
- Hero introduction paragraph.
- Section descriptions and secondary notes for all six departments (`Produce`, `Rice and Pulses`, `Dairy`, `Cooking Essentials`, `Snacks`, `Home Care`).
- Closing CTA heading and supporting line.

### Experience (`/experience/`)
- Hero introduction paragraph.
- Storytelling headings and paragraphs for *Environment & atmosphere*, *Customer-first approach*, *Quality & freshness*, and *Everyday kitchen inspiration*.
- Closing CTA heading and supporting line.

### Stores (`/stores/`)
- Hero introduction paragraph and demo-data disclaimer banner.
- Store card demo summary text for `Demo Market A` and `Demo Market B`.
- Contact prompt heading and supporting line.

### About (`/about/`)
- Hero introduction paragraph.
- *About Ashritha Supermarket* paragraphs.
- *Part of Ashritha Group* paragraphs (explicitly notes further background will be added once approved by the client).
- *Brand purpose* four-pillar descriptions (*Freshness*, *Trust*, *Convenience*, *Warmth*).
- Closing CTA heading and supporting line.

### Contact (`/contact/`)
- Hero headline (`Assistance for your in-store visit.`) and introduction explaining the informational site has no form.
- Four help-topic cards (*Finding a store*, *Department guidance*, *In-store assistance*, *About this website*).
- Store directory CTA heading and supporting line.
- **Note:** The verified contact details block (`verifiedContactDetails` in `src/data/stores.ts`) is currently empty and hidden until verified details are provided.

### Privacy (`/privacy/`)
- Full draft text covering the four required disclosures (informational static site; no forms/accounts/shopping-list storage; no analytics/tracking/advertising cookies; no personal info collected, standard hosting server logs such as IP addresses may be retained).
- Marked visibly as **Draft — pending approval**. Please add approved governing jurisdiction, legal entity name, and privacy contact details before publishing.

### Footer & 404
- Footer tagline, informational disclaimer, and stock imagery note.
- Custom 404 heading, explanation, and links to Home and Stores.

---

## Items the client still needs to supply

1. Verified store list (real names, areas, addresses, phone numbers, opening hours, and map links) to replace `Demo Market A` and `Demo Market B`.
2. Verified general contact details (`email`, `phone`, `address`, `hours`) for `verifiedContactDetails` in `src/data/stores.ts`.
3. Approved background text on Ashritha Group (and optional history/founding story if desired on `/about/`).
4. Final legal review and approval of `/privacy/`, including any jurisdiction-specific requirements and a privacy contact.
5. Production domain URL (`NEXT_PUBLIC_SITE_URL`) for canonical URLs and Open Graph metadata.
6. Final approval (or replacement) of illustrative stock photography listed in `IMAGE_CREDITS.md`.

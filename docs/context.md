# 🎓 UniPathAfrica — University & Scholarship Discovery Platform
## Cursor AI Master Prompt

You are a senior full-stack engineer, product designer, and SEO architect.

I am building **UniPathAfrica** — a clean, fast, beautifully designed university and scholarship discovery platform built for African students who want to study abroad or locally. Think Unisphere.my in terms of cleanliness and whitespace, but purpose-built for the African student context.

Your job is to help me design and build a **scalable, production-ready web platform** from scratch, section by section.

---

## 🎯 PROJECT OVERVIEW

**Target Users:** Students from Kenya, Nigeria, Ghana, Uganda, Ethiopia, Rwanda, South Africa, and across Africa, aged 17–28, researching universities and scholarships.

**Core Value Proposition:** The cleanest, most trustworthy place for African students to discover where to study, how much it costs, and how to fund it.

**Design Reference:** Unisphere.my — clean white backgrounds, generous whitespace, elegant typography, minimal nav, no clutter. Cards with subtle shadows. Nothing excessive. Every pixel earns its place.

**Design System:**
- Background: `#FFFFFF` primary, `#F8F9FB` section alternates
- Text: `#0D0D0D` headings, `#4B5563` body, `#9CA3AF` captions
- Accent: `#1E3A5F` (deep navy) — primary CTAs, links, highlights
- Secondary accent: `#F59E0B` (amber) — tuition badges, tags
- Scholarship color: `#10B981` (emerald) — "Fully Funded" badges
- Font: `Clash Display` for headings, `DM Sans` for body
- Card radius: `12px`, shadows: `0 1px 3px rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.04)`
- Transitions: `200ms ease` hovers, `400ms` page transitions

---

## 🏗️ STEP 1 — TECH STACK & ARCHITECTURE

**Stack:**
- **Frontend:** Next.js 14 (App Router, TypeScript)
- **Styling:** Tailwind CSS + shadcn/ui
- **Database:** Supabase (PostgreSQL + RLS)
- **Hosting:** Vercel
- **SEO:** next-seo + next-sitemap + JSON-LD

**Folder Structure:**
```
app/
├── page.tsx                          # Homepage
├── universities/
│   ├── page.tsx                      # Listing + filters
│   └── [slug]/page.tsx               # Individual page (AUTO-GENERATED)
├── scholarships/
│   ├── page.tsx                      # Listing + filters
│   └── [slug]/page.tsx               # Individual page (AUTO-GENERATED)
├── countries/
│   ├── page.tsx                      # Country grid
│   └── [slug]/page.tsx               # Country landing (AUTO-GENERATED)
├── tools/
│   ├── cost-calculator/page.tsx
│   └── eligibility-checker/page.tsx
├── blog/
│   ├── page.tsx
│   └── [slug]/page.tsx
├── privacy/page.tsx
├── terms/page.tsx
└── layout.tsx

components/
├── layout/Navbar.tsx, Footer.tsx
├── universities/UniversityCard.tsx, UniversityFilters.tsx, UniversityGrid.tsx
├── scholarships/ScholarshipCard.tsx, ScholarshipFilters.tsx, ScholarshipGrid.tsx
├── shared/CountryFlag.tsx, TagBadge.tsx, SearchBar.tsx, AdSlot.tsx
└── home/HeroSection.tsx, StatsBar.tsx, FeaturedUniversities.tsx, FeaturedScholarships.tsx

lib/
├── supabase.ts
├── queries/universities.ts, scholarships.ts
└── utils/slug.ts, formatting.ts

scripts/
├── import-universities.ts
└── import-scholarships.ts

types/index.ts
```

---

## 🗄️ STEP 2 — DATABASE SCHEMA

Run in Supabase SQL Editor:

```sql
CREATE TABLE universities (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  country TEXT NOT NULL,
  city TEXT,
  tuition_min INTEGER,
  tuition_max INTEGER,
  application_fee INTEGER,
  language TEXT,
  programs TEXT[],
  website TEXT,
  application_link TEXT,
  intake_dates TEXT,
  description TEXT,
  ranking INTEGER,
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE scholarships (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  country TEXT NOT NULL,
  university TEXT,
  funding_type TEXT,
  eligibility TEXT,
  deadline TEXT,
  application_link TEXT,
  target_students TEXT,
  description TEXT,
  amount TEXT,
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE countries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  flag_code TEXT,
  avg_tuition_min INTEGER,
  avg_tuition_max INTEGER,
  cost_of_living TEXT,
  language TEXT,
  visa_info TEXT,
  description TEXT,
  university_count INTEGER DEFAULT 0,
  scholarship_count INTEGER DEFAULT 0
);

-- Indexes
CREATE INDEX idx_universities_country ON universities(country);
CREATE INDEX idx_universities_language ON universities(language);
CREATE INDEX idx_scholarships_country ON scholarships(country);
CREATE INDEX idx_scholarships_target ON scholarships(target_students);

-- Public read RLS
ALTER TABLE universities ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read" ON universities FOR SELECT USING (true);
ALTER TABLE scholarships ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read" ON scholarships FOR SELECT USING (true);
ALTER TABLE countries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read" ON countries FOR SELECT USING (true);
```

---

## 📦 STEP 3 — DATA IMPORT SCRIPTS

### `scripts/import-universities.ts`

Source: `universities_data_clean.xlsx`
Columns: Name, Country, City, Tuition Range (USD/year), Application Fee (USD), Language of Instruction, Programs Offered, Website, Application Link, Intake Dates

Rules:
1. Use `xlsx` npm package to read the file
2. **Deduplicate** by name — "University of Nairobi" appears twice, keep first occurrence
3. Parse `"1000-4000"` → `tuition_min: 1000, tuition_max: 4000`
4. Parse `"0-2000"` → `tuition_min: 0` (free/near-free universities)
5. Split `Programs Offered` by comma → PostgreSQL `text[]`
6. Generate slug via `generateSlug(name)` (see below)
7. Upsert to Supabase with `onConflict: 'slug'`

### `scripts/import-scholarships.ts`

Source: `scholarships_data.xlsx`
Columns: Name, Country, University, Funding Type, Eligibility, Deadline, Application Link, Target Students

Rules:
1. Strip ` #N` suffixes from names (e.g. "DAAD Scholarship #10" → "DAAD Scholarship")
2. Deduplicate by cleaned name — dataset has 10 unique scholarships repeated
3. Same slug generation and Supabase upsert pattern

### Slug utility (`lib/utils/slug.ts`):
```typescript
export function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}
```

---

## 🔄 STEP 4 — AUTO PAGE GENERATION (CRITICAL)

Every university, scholarship, and country gets its own page — automatically.

### How it works (Next.js App Router):

```typescript
// app/universities/[slug]/page.tsx

export const revalidate = 86400 // Regenerate daily (ISR)

// Pre-render ALL university pages at build time
export async function generateStaticParams() {
  const supabase = createClient()
  const { data } = await supabase.from('universities').select('slug')
  return (data ?? []).map(u => ({ slug: u.slug }))
}

// Unique SEO meta per university
export async function generateMetadata({ params }: { params: { slug: string } }) {
  const university = await getUniversity(params.slug)
  if (!university) return {}
  return {
    title: `${university.name} — Tuition, Programs & Apply | UniPathAfrica`,
    description: `Study at ${university.name} in ${university.city}, ${university.country}. Tuition from $${university.tuition_min}/year. Programs: ${university.programs?.slice(0,3).join(', ')}. Full guide for African students.`,
  }
}

export default async function UniversityPage({ params }) {
  const university = await getUniversity(params.slug)
  if (!university) notFound()
  return <UniversityDetailPage university={university} />
}
```

Apply identical pattern to:
- `app/scholarships/[slug]/page.tsx`
- `app/countries/[slug]/page.tsx`

**Adding new universities later:**
- Insert row in Supabase dashboard → page auto-appears within 24h via ISR
- For instant: call `revalidatePath('/universities/' + slug)` via a webhook
- Bulk updates: re-run import script with `upsert` — no duplicates

---

## 🎨 STEP 5 — PAGE DESIGNS

### NAVBAR
- Logo: "UniPathAfrica" in Clash Display, `#1E3A5F`
- Links: Universities | Scholarships | Countries | Tools | Blog
- Right CTA: "Get Started" outline button (future auth)
- Transparent on hero → white/frosted glass on scroll (CSS `backdrop-filter`)
- Mobile: hamburger → slide-in drawer

### HOMEPAGE (`app/page.tsx`)

**Hero Section — white bg, subtle dot grid CSS pattern:**
- Headline (Clash Display, 72px desktop): `"Find Your University."` / `"Fund Your Future."`
- Subheadline (DM Sans, 20px, gray): "The cleanest way for African students to discover universities and fully-funded scholarships worldwide."
- Two CTA buttons: `"Browse Universities"` (filled navy) + `"Find Scholarships"` (ghost)
- Country flag strip below: 🇰🇪 Kenya · 🇳🇬 Nigeria · 🇩🇪 Germany · 🇨🇦 Canada · 🇳🇴 Norway · 🇬🇧 UK ...

**Stats Bar (`#F8F9FB`):**
- 47 Universities | 10 Scholarships | 19 Countries | 100% Free

**Featured Universities — 3-col grid:**
- Section: "Top Universities for African Students"
- University cards (spec in 5.3)
- "View all →" link

**Scholarships Section (`#F8F9FB`):**
- "Fully Funded Scholarships"
- 3 scholarship cards with emerald badge
- "View all →"

**Study by Country — flag chips/pills:**
- Clickable: 🇩🇪 Germany (5 unis) | 🇨🇦 Canada (4 unis) | 🇰🇪 Kenya (4 unis) | 🇳🇴 Norway (3 unis) | 🇫🇮 Finland (3 unis) etc.

**Tools Teaser — 2 cards:**
- Cost Calculator | Eligibility Checker

**Blog Teaser — 3 editorial cards**

### UNIVERSITY LISTING (`app/universities/page.tsx`)

Layout: sticky sidebar filters + main grid (collapse sidebar to top drawer on mobile)

**Filter sidebar:**
- Live search input
- Country (checkboxes + count badges)
- Tuition range (segmented: Free <$3k | Budget $3k–$8k | Standard $8k+)
- Language of instruction (checkboxes)
- Programs (checkboxes)
- Reset filters link

**University Card:**
- White card, 12px radius, subtle shadow
- Country flag emoji + country name (small, gray `#9CA3AF`)
- University name (Clash Display, 18px, `#1E3A5F`)
- City tag
- Programs as gray pills (first 3, "+N more")
- Tuition: `$1,000–$4,000/yr` in amber
- Language badge (outlined pill)
- "View Details →" link

### INDIVIDUAL UNIVERSITY PAGE (`app/universities/[slug]/page.tsx`)

```
[Breadcrumb: Home > Universities > University of Nairobi]

[Hero block — navy #1E3A5F bg, white text]
  Flag emoji + Country
  University Name (Clash Display, large)
  City | Language of instruction
  Tuition badge (amber) | App fee badge
  [Apply Now →] amber button | [Visit Website] ghost

[Quick Stats Bar — white, 4 cards]
  Tuition Range | Application Fee | Intake Dates | No. of Programs

[Tabs: Overview | Programs | Costs | How to Apply | Scholarships]

[Related Universities — 3 cards]
  "Other universities in [Country]"

[SEO Content Block]
  H2: "Studying at [Name] as an African Student"
  Description paragraph
  FAQ Accordion (with JSON-LD FAQPage schema):
    - "How much does it cost to study at [University]?"
    - "What programs does [University] offer?"
    - "When are the intake dates at [University]?"
    - "Is [University] accepting international students?"

[AdSlot 300×250 — after tabs, before related]
```

### SCHOLARSHIP LISTING (`app/scholarships/page.tsx`)

Same sidebar + grid pattern.

**Filters:** Search | Country | Target students | Deadline month

**Scholarship Card:**
- Emerald "Fully Funded" badge + deadline month badge
- Scholarship name (Clash Display)
- Country flag + country
- Eligibility (1 line, gray)
- Target students tag
- "View Details →"

### INDIVIDUAL SCHOLARSHIP PAGE (`app/scholarships/[slug]/page.tsx`)

```
[Hero — emerald #10B981 bg, white text]
  "Fully Funded" badge
  Scholarship Name (large)
  Country | Deadline | Open To

[Details 2-col grid]
  Funding | Eligibility | Deadline | Target Students

[Description paragraph]

[How to Apply — numbered steps]
  [Apply Now →] button → application_link

[Related Scholarships — 3 cards]

[SEO FAQs with JSON-LD]
```

### COUNTRY PAGE (`app/countries/[slug]/page.tsx`)

```
[Hero — light navy bg]
  Large flag emoji
  "Study in [Country]"
  X Universities · Y Scholarships
  Key stats: Avg tuition | Language | Cost of living

[Why Study in [Country] — editorial paragraph]

[Universities in [Country] — filtered grid]

[Scholarships from [Country] — filtered grid]

[Cost of Living snapshot — clean table]

[SEO: "How to Study in [Country] as an African Student"]
[FAQs with JSON-LD]
```

### TOOLS

**Cost Calculator (`/tools/cost-calculator`):**
Step 1: Select destination country
Step 2: Select program duration (1–4 years)
Step 3: Results — tuition estimate + living costs + total
Clean step wizard UI, not a wall of inputs

**Eligibility Checker (`/tools/eligibility-checker`):**
Step 1: Your qualification level
Step 2: Your nationality / region
Step 3: Preferred destination country
Output: matched scholarships from database with "Apply" links

---

## 📈 STEP 6 — SEO STRATEGY

Target queries per page type:

**University pages:**
`"university of nairobi tuition international students"`
`"study at TU munich from kenya cost"`

**Country pages (highest value):**
`"study in germany free african student"`
`"cheapest universities norway africans"`
`"how to study in canada from nigeria 2025"`

**Scholarship pages:**
`"chevening scholarship kenya application guide"`
`"daad scholarship eligibility african students"`

**URL structure:**
```
/universities/university-of-nairobi
/universities/technical-university-of-munich
/scholarships/chevening-scholarship
/countries/germany
/blog/fully-funded-scholarships-african-students-2025
```

**JSON-LD schemas:**
- `BreadcrumbList` on all detail pages
- `FAQPage` on university + scholarship detail pages
- `WebPage` on all pages
- `ItemList` on listing pages

**generateMetadata templates:**
```typescript
// University
title: `${name} — Tuition, Programs & Apply | UniPathAfrica`
description: `Study at ${name} in ${country}. Tuition $${min}–$${max}/yr. Programs: ${programs.slice(0,3).join(', ')}. Full application guide for African students.`

// Country
title: `Study in ${country} — Universities & Scholarships | UniPathAfrica`
description: `${uniCount} universities in ${country}. Avg tuition $${min}–$${max}/yr. Complete guide for African students.`
```

---

## 💰 STEP 7 — MONETIZATION (AdSense)

**`<AdSlot>` component:**
```tsx
// dev: dashed gray placeholder
// prod: <ins class="adsbygoogle"> tag
const AdSlot = ({ slot, size }: { slot: string, size: 'rectangle' | 'leaderboard' }) => {
  if (process.env.NODE_ENV === 'development') {
    return <div className="border-2 border-dashed border-gray-200 bg-gray-50 flex items-center justify-center text-gray-400 text-sm rounded-lg" style={{width: size === 'rectangle' ? 300 : 728, height: size === 'rectangle' ? 250 : 90}}>Ad — {size}</div>
  }
  return <ins className="adsbygoogle" data-ad-client="ca-pub-XXXXXXXX" data-ad-slot={slot} />
}
```

**Placement rules (Unisphere-level cleanliness):**
- Max **2 ad slots per page**
- University listing: 1 rectangle after 6th card
- University detail: 1 rectangle after tabs section
- Scholarship listing: 1 rectangle after 6th card
- Country pages: 1 leaderboard at bottom of content
- Blog articles: 1 rectangle mid-article
- NEVER in hero, NEVER inside filter panel, NEVER breaking card grids

---

## 📝 STEP 8 — BLOG (5 seed articles)

Create `lib/blog-data.ts`:

**Article 1:** `fully-funded-scholarships-african-students-2025`
"10 Fully Funded Scholarships for African Students in 2025"
1200 words covering all 10 scholarships in the database with deadlines, links, eligibility per scholarship.

**Article 2:** `study-in-germany-free-african-students`
"How to Study in Germany for Free as an African Student"
1000 words: €0–300/semester admin fee, DAAD path, student visa from Kenya/Nigeria, Munich vs Berlin living costs.

**Article 3:** `cheapest-countries-to-study-abroad-africa`
"The 7 Cheapest Countries to Study Abroad for African Students"
1100 words: Germany, Norway, Turkey, Poland, Portugal, Rwanda, Ethiopia with cost breakdowns.

**Article 4:** `chevening-scholarship-kenya-application-guide`
"How to Apply for Chevening from Kenya — Step by Step"
900 words: eligibility, application portal, leadership essay tips, interview prep, timeline.

**Article 5:** `study-in-canada-african-student-2025`
"How to Study in Canada as an African Student: Full Guide 2025"
1000 words: university options, study permit, Vanier scholarship, provinces, work rights.

---

## 🔐 STEP 9 — TRUST & COMPLIANCE

- Footer disclaimer on every page: *"Tuition figures are estimates. Always verify with the official university website. UniPathAfrica is an independent discovery platform."*
- `updated_at` timestamp shown on university/scholarship detail pages
- All university name/cards link to official `website` field
- Full **Privacy Policy** page (data collection, cookies, AdSense disclosure)
- Full **Terms of Service** page
- Both required before AdSense application

---

## 🚀 STEP 10 — BUILD ORDER

```
WEEK 1 — Foundation
[ ] 1. next.js 14 + typescript + tailwind + shadcn/ui init
[ ] 2. Install deps: @supabase/supabase-js xlsx next-seo next-sitemap clsx
[ ] 3. Supabase project + run SQL schema
[ ] 4. lib/supabase.ts (server + browser clients)
[ ] 5. Run import scripts → seed 46 universities + 10 scholarships
[ ] 6. globals.css: CSS variables, Clash Display + DM Sans fonts, card utility
[ ] 7. Navbar + Footer
[ ] 8. AdSlot component

WEEK 1-2 — Core Pages
[ ] 9.  University listing with filters
[ ] 10. University [slug] detail page (generateStaticParams + generateMetadata + ISR)
[ ] 11. Scholarship listing with filters
[ ] 12. Scholarship [slug] detail page
[ ] 13. Country listing
[ ] 14. Country [slug] page
[ ] 15. Homepage (all sections)

WEEK 2-3 — Tools, Blog, SEO
[ ] 16. Cost Calculator
[ ] 17. Eligibility Checker
[ ] 18. Blog system + 5 articles
[ ] 19. JSON-LD on all pages
[ ] 20. next-sitemap (auto-generates sitemap for all slugs)
[ ] 21. Privacy + Terms pages
[ ] 22. robots.txt

WEEK 3 — Polish & Launch
[ ] 23. Mobile audit at 375px — every page
[ ] 24. Loading skeletons + Suspense boundaries
[ ] 25. 404 page (on-brand)
[ ] 26. Vercel deploy + domain + Google Search Console sitemap submit
```

---

## 📊 DATA REFERENCE

**Universities (46 unique):**
- Kenya: University of Nairobi, Kenyatta University, Strathmore University, + 1 more
- Germany (5): TU Munich, LMU Munich, Heidelberg, Bonn, Hamburg — tuition $0–$3,000
- Norway (3): Oslo, NTNU, Bergen — tuition $0–$2,000 (near free)
- Canada (4): Toronto, UBC, McGill, Alberta — tuition $6,000–$15,000
- Finland (3): Helsinki, Aalto, Turku — tuition $8,000–$18,000
- Netherlands (3): Amsterdam, Delft, Leiden — tuition $8,000–$18,000
- + South Africa, Ghana, Nigeria, Ethiopia, Egypt, Rwanda, Turkey, Poland, Portugal, Spain, Italy, Belgium

**Scholarships (10 unique, all Fully Funded):**
DAAD · Chevening · Erasmus+ · Mastercard Foundation (Africa-focused) · Commonwealth · Fulbright · Turkiye Burslari · Australia Awards · Swiss Government Excellence · Vanier Canada

---

## ⚠️ RULES FOR CURSOR

1. **Always match the Unisphere aesthetic** — clean, white, generous spacing, navy accents. When in doubt, add more whitespace.
2. **Mobile first** — design at 375px, enhance for desktop.
3. **ISR on all dynamic routes** — `export const revalidate = 86400`
4. **`notFound()`** — every `[slug]` route must handle missing data gracefully.
5. **TypeScript strictly** — all types in `types/index.ts`, no `any`.
6. **Max 2 ad slots per page** — tasteful placement only.
7. **FAQs use JSON-LD** — `FAQPage` schema on every detail page.
8. **Upsert not insert** — import scripts use `onConflict: 'slug'` to stay idempotent.
9. **Components stay lean** — under 150 lines, extract sub-components if growing larger.
10. **Test every page at 375px** before marking a section done.

---

*UniPathAfrica — Built for African students. Clean. Fast. Trustworthy.*
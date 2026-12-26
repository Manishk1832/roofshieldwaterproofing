<<<<<<< HEAD
# RoofShield Waterproofing Solutions — Premium Next.js Website

> **Tagline:** Protecting Every Roof. Building a Stronger Tomorrow.  
> **Service Area:** Noida, Ghaziabad, Delhi, Gurugram, Greater Noida & Delhi NCR  
> **Phone:** +91 8799761140  
> **WhatsApp:** https://wa.me/918799761140  

An architectural engineering-grade digital landing page and multi-location SEO web platform for **RoofShield Waterproofing Solutions**, combining scroll-scrubbed cinematic HTML5 video, GSAP ScrollTrigger animations, interactive Three.js 3D visuals, Lenis smooth scrolling, and conversion-optimized lead capture.

---

## 1. Technology Stack

- **Framework:** Next.js (App Router, Turbopack)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4 with custom architectural dark theme
- **Scroll Interactions:** GSAP with ScrollTrigger (`gsap/ScrollTrigger`)
- **Smooth Scrolling:** Lenis (`lenis`), integrated with GSAP ticker & lag smoothing
- **3D Visualization:** Three.js, React Three Fiber (`@react-three/fiber`), React Three Drei (`@react-three/drei`)
- **Iconography:** Lucide React (`lucide-react`)
- **SEO & Data:** Typed location configuration (`lib/locationData.ts`), dynamic XML sitemap (`app/sitemap.ts`), robots.txt (`app/robots.ts`), and JSON-LD structured data (Organization, LocalBusiness, BreadcrumbList)

---

## 2. Brand Identity & Visual Theme

- **Deep Navy Blue:** `#050C18`, `#0A192F` (represents structural authority and engineering trust)
- **Electric Blue:** `#0284C7`, `#38BDF8`, `#0077FF` (represents water chemistry and polymer barriers)
- **Warm Orange CTA:** `#FF6B35`, `#EA580C` (high-contrast action triggers: "Get Free Inspection")
- **Official Brand Mark:** Shield emblem featuring orange chimney, white roof gable, water droplet, and undulating wave ripples (`/public/images/roofshield-logo.png`).

---

## 3. The 10 Core Landing Page Sections

1. **Cinematic Hero (`components/sections/HeroVideo.tsx`):**  
   100vh pinned sequence with scroll-scrubbed HTML5 video (`/public/videos/roofshield-hero.mp4`). Features 3 synchronized narrative stages:
   - *Stage 1 — The Problem:* Water leakage damages roofs, walls, and structural foundations.
   - *Stage 2 — The Solution:* Non-destructive diagnostic audits & advanced elastomeric PU polymers.
   - *Stage 3 — The Result:* A fortified property and verified zero-seepage barrier.
2. **Trust & Expertise (`components/sections/TrustSection.tsx`):**  
   Four engineering proof pillars (Residential, Commercial, Industrial, Diagnostic Led) animated into view via GSAP stagger. Uses verifiable technical standards rather than fabricated vanity statistics.
3. **Our Waterproofing Services (`components/sections/ServicesSection.tsx`):**  
   Six premium cards with custom technical illustrations:
   - Roof & Terrace Waterproofing
   - Internal & External Wall Seepage Treatment
   - PU Injection Grouting (100+ Bar high-pressure active leak repair)
   - Basement & Lift Pit Waterproofing
   - Industrial Warehouse & Metal Roof Waterproofing
   - Bathroom & Wet-Area Tanking
4. **The Problem & Solution Storytelling (`components/sections/ProblemSolutionSection.tsx`):**  
   Touch-enabled and keyboard-accessible interactive before-and-after comparison slider (`components/ui/BeforeAfterSlider.tsx`) showing visible symptoms, underlying diagnostic causes, and engineered treatments.
5. **Our Waterproofing Process (`components/sections/ProcessSection.tsx`):**  
   5-step workflow: Site Inspection → Root-Cause Identification → Surface Preparation (70% foundation) → Waterproofing Application → Quality Check & Handover (48-hr ponding test). Includes animated GSAP horizontal timeline on desktop and responsive vertical cards on mobile.
6. **Industries We Protect (`components/sections/IndustriesSection.tsx`):**  
   Sector-specific scope for Residential Homes, Commercial Offices, Industrial Warehouses, Retail Plazas, and Institutional Buildings, paired with an interactive 3D Three.js water shield model.
7. **Featured Projects & Case Studies (`components/sections/ProjectsSection.tsx`):**  
   Filterable engineering case studies across Noida, South Delhi, Gurugram, and Greater Noida West with labeled representative data, substrate types, and turnaround durations.
8. **Why Choose RoofShield (`components/sections/WhyChooseUsSection.tsx`):**  
   Six core differentiators: inspection-led recommendations, substrate-specific chemistry, 70% focus on mechanical diamond grinding, itemized BOQ quotes, residential-to-commercial capabilities, and honest workmanship terms.
9. **Customer Reviews & FAQs (`components/sections/ReviewsFaqSection.tsx`):**  
   Ethical review placeholder linking directly to the official Google Business profile, plus 7 accessible accordion FAQ items answering causes, costs per sq ft, timelines, warranties, and PU grouting.
10. **Contact & Lead Generation (`components/sections/ContactSection.tsx`):**  
    Validated lead capture form (Name, 10-digit Indian mobile, property type, service, location, problem description), direct click-to-call (`+91 8799761140`), direct WhatsApp link (`https://wa.me/918799761140`), and clear operational hours.

---

## Gallery uploads

The homepage gallery is managed from **Admin → Gallery**. Add these server-only variables to `.env` and your deployment environment to enable Cloudinary uploads:

```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Apply the gallery table migration with `npm run db:migrate` after configuring `DATABASE_URL`. The API secret is only used by the server; uploaded photos are limited to 8 MB and JPG, PNG, WebP, or AVIF formats.

## Enquiry and quotation workflow

Website enquiries can include an optional email. When `RESEND_API_KEY` and a verified `RESEND_FROM_EMAIL` are configured, the system sends the customer a reference confirmation and sends new enquiry alerts to `NOTIFICATION_EMAIL_TO`. Configure `RESEND_FROM_EMAIL` with a sender address verified in Resend. Apply `005-enquiry-workflow.sql` with `npm run db:migrate` to add the expanded stages, quotation versions, and communication history.

Admins and sales staff can assign enquiries, record contact outcomes, schedule follow-ups, build versioned quotations, email a PDF attachment, and prepare a WhatsApp message with a private tokenized PDF link. WhatsApp delivery stays manual unless a WhatsApp Business Platform account is integrated. Approved or won enquiries can be handed off into project management.

## 4. Multi-Location SEO Architecture

Dedicated, server-prerendered landing pages for target NCR corridors:

- **Noida:** `/waterproofing-services-in-noida` (Sectors 62, 75, 137, Expressway high-rises)
- **Delhi:** `/waterproofing-services-in-delhi` (South Delhi kothis, builder floors, shared party walls, Dwarka)
- **Gurugram:** `/waterproofing-services-in-gurugram` (DLF, Golf Course Road, Manesar industrial plants, high water tables)
- **Greater Noida:** `/waterproofing-services-in-greater-noida` (Noida Extension, Gaur City, terrace ponding slope correction)
- **Dynamic Route:** `/locations/[slug]` (supports future expansion to Ghaziabad, Faridabad, etc.)

Each location page includes:
- Unique SEO title and meta description
- Localized hero messaging with city-specific CTA
- Geographic sector coverage chips
- Regional structural & climatic challenge analysis
- City-specific FAQs and BreadcrumbList JSON-LD structured data
- Pre-filled location lead form that tracks the source slug

---

## 5. Scroll-Controlled Video Implementation

Implemented in `components/sections/HeroVideo.tsx`:

1. **Pinned Viewport:** GSAP ScrollTrigger pins the container for a scroll distance of `+=2600px`.
2. **Smooth Seeking:** Video currentTime is mapped as `progress * video.duration`. Instead of firing redundant browser seeks on every scroll pixel, updates are batched inside a `requestAnimationFrame` loop that seeks only when `Math.abs(currentTime - targetTime) > 0.03s`.
3. **Preloading & Readiness:** Waits for `loadedmetadata` before binding ScrollTrigger scrub triggers.
4. **Mobile & Reduced Motion:** Detects `prefers-reduced-motion` and screen widths under 768px, gracefully defaulting to smooth ambient looping video or static SVG poster fallback without scroll hijacking.
5. **Resource Cleanup:** All ScrollTriggers, animation frames, and GSAP contexts are reverted via `ctx.revert()` on component unmount to prevent memory leaks.

---

## 6. Three.js 3D Visual Experience

Implemented in `components/3d/WaterShieldScene.tsx`:

- **Building Geometry:** Low-poly architectural tower cluster with foundation slab, glass curtain panels, and terrace parapet.
- **Translucent Water Forcefield:** Custom physical water material (`ior=1.33`, `transmission=0.88`, emissive cyan glow) with breathing sine wave oscillation.
- **Particle Deflection:** 120 orbiting water droplet particles simulating rain bouncing off the protective dome.
- **Interaction:** Pointer parallax following mouse movement.
- **Fallback:** Automatic WebGL feature detection falling back to `public/images/water-shield-fallback.svg` when WebGL is unavailable or when reduced motion is preferred.

---

## 7. Lead Generation & CRM Integration Point

Form submissions submit to `/api/lead` (`app/api/lead/route.ts`):
- Validates 10-digit Indian mobile numbers (`/^[6-9]\d{9}$/` or `91[6-9]\d{9}`)
- Generates a unique enquiry reference
- Persists the enquiry and initial activity record in PostgreSQL
- Returns the saved reference to the confirmation state

## 8. PostgreSQL setup and admin CRM

The lead form now saves enquiries in PostgreSQL through Sequelize. The initial schema covers users and roles, enquiries and activity, follow-ups, the blog CMS, services, projects and images, location pages, first-party analytics, site settings, media assets, and audit logs.

1. Create a PostgreSQL database named `roofshield` (or use your hosted database URL).
2. Copy `.env.example` to `.env.local` and set `DATABASE_URL`, `ADMIN_JWT_SECRET`, `ANALYTICS_HASH_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`. Use unique random secrets and a password of at least 12 characters.
3. Install dependencies with `pnpm install`.
4. Apply schema migrations and create the initial roles/admin account with `pnpm db:migrate` and `pnpm db:seed`.
5. Start the website with `pnpm dev`, then sign in at `/admin`.
6. Schedule `pnpm db:purge-analytics` to run periodically; it applies `ANALYTICS_RETENTION_DAYS` (default 180, bounded between 30 and 730 days).

The admin session is a signed JWT in a secure, HttpOnly, SameSite=Strict cookie. Backend endpoints enforce the role permissions stored in PostgreSQL. The initial admin is created only when both `ADMIN_EMAIL` and `ADMIN_PASSWORD` are set. Analytics are disabled until the visitor opts in; visitors can later delete their pseudonymous analytics through Privacy settings. No form contents are sent to analytics.

The app uses Next.js App Router Route Handlers for its REST endpoints so the current website and backend deploy together. The SQL migrations are run through Sequelize and are recorded in `schema_migrations`.

> The `.env.example` values are examples only. Configure production secrets and a reachable PostgreSQL database before deployment.

---

## 9. Asset Inventory & Replacement

| Asset Path | Description | Recommended Dimensions |
|------------|-------------|------------------------|
| `/public/videos/roofshield-hero.mp4` | Main cinematic scroll video | 1920x1080, H.264/MP4, ~5MB |
| `/public/images/roofshield-logo.png` | Official shield emblem logo | High-res PNG with transparent background |
| `/public/images/hero-poster.svg` | Video loading & fallback poster | 1920x1080 SVG |
| `/public/images/service-*.svg` | 6 service technical schematics | 800x600 SVG |
| `/public/images/water-shield-fallback.svg` | 3D WebGL fallback graphic | 900x700 SVG |

To replace the hero video with new drone or high-definition field footage, simply drop an optimized MP4 at `/public/videos/roofshield-hero.mp4`.

---

## 10. Development & Deployment

### Installation
\`\`\`bash
cd d:\roofshield
pnpm install
\`\`\`

### Local Development Server
\`\`\`bash
pnpm dev
# Open http://localhost:3000 in your browser
\`\`\`

### Production Build
\`\`\`bash
pnpm build
\`\`\`

### Production Start
\`\`\`bash
pnpm start
\`\`\`

### Code Quality & Linting
\`\`\`bash
pnpm lint
\`\`\`
*(Build compiles with zero TypeScript errors and passes all strict ESLint checks).*
=======
# roofshieldwaterproofing
>>>>>>> f72913faa5b85142e8960d9b98c282321bacc226

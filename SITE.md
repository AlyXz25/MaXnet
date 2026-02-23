---
title: MAXnet Site Vision & Roadmap
---

# MAXnet — Site Vision, Sitemap & Roadmap

## 1. Site Vision
MAXnet is an early-stage AI Systems & Automation agency for growing businesses. The site must position MAXnet as credible, AI-native, and honest — built for B2B decision-makers who are ready to automate, but not ready to be oversold.

**One-liner:** "We build automation infrastructure so growing businesses stop losing leads, time, and revenue to manual operations."

**Stitch Project ID:** `1770517018986712376`

---

## 2. Target Audience
- Founders & operators of SMBs (10–100 employees)
- Growth-stage companies with manual operational bottlenecks
- Decision-makers who understand AI value but haven't implemented it

---

## 3. Brand Constraints
- Do NOT add fake testimonials or fake case studies
- Do NOT fabricate experience or credentials
- Use ethical scarcity: "Limited founding partner spots"
- Tone: Confident, professional, clear — not inflated

---

## 4. Sitemap

| Page | Status | Notes |
|------|--------|-------|
| Home (`/`) | [x] Complete | All 8 sections assembled in `app/page.tsx` |
| - Navbar | [x] Complete | Sticky, translucent, mobile menu |
| - Hero Section | [x] Complete | Gradient headline, dual CTA, node dots |
| - Problem Section | [x] Complete | 6 pain point cards |
| - Services Grid | [x] Complete | 9 services, outcome copy |
| - How It Works | [x] Complete | 4-step process |
| - Founding Partner | [x] Complete | Scarcity card with benefit list |
| - Founder Section | [x] Complete | Arpit Saha bio + placeholder image |
| - Booking Form | [x] Complete | 2-field form, API route, success state |
| - Footer | [x] Complete | Logo, links, copyright |
| API `/api/book` | [x] Complete | POST, validation, Prisma, optional SMTP |

---

## 5. Roadmap (Future Pages)

- [ ] `/case-studies` — Add when real client work is available
- [ ] `/services/[slug]` — Individual service detail pages
- [ ] `/blog` — Content marketing (AI automation insights)
- [ ] `/thank-you` — Dedicated post-booking confirmation page
- [ ] Privacy Policy page
- [ ] Terms of Service page

---

## 6. Creative Freedom — Ideas for Future Screens

- **FAQ Section:** Common questions about AI automation ROI, timeline, pricing model
- **Tool Stack Section:** Logos of automation tools used (Make, n8n, Zapier, OpenAI, etc.)
- **Results Preview:** Placeholder for when first case study metrics are ready to share
- **Live Chat / WhatsApp Widget:** For immediate contact
- **Trust Signals:** Security badges, GDPR notice, data handling policy

---

## 7. Technical Notes

- **Framework:** Next.js 14.0.4, App Router, TypeScript
- **Styling:** Tailwind CSS v3 + CSS custom properties design system
- **Database:** PostgreSQL via Prisma ORM v5 (BookingLead model)
- **Deployment:** Vercel (see `vercel.json`)
- **Design:** See `DESIGN.md` for full design system
- **Stitch Skill:** See `.agent/skills/stitch-loop/SKILL.md` for loop pattern

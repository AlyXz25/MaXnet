---
title: MAXnet Website
---

# Design System: MAXnet – AI Systems & Automation Agency
**Stitch Project ID:** 1770517018986712376

## 1. Visual Theme & Atmosphere
**Mood:** *Precise, Cool, and Authoritative* — the UI feels like professional-grade software from a team that understands both enterprise AI and clean product design. The aesthetic is AI-native: dark, structured, and deliberately minimal. Nothing is decorative; everything communicates competence.

**Density:** Medium-low. Generous whitespace around sections, moderately tight card interiors. Breathing room is used strategically to give headlines maximum visual impact.

**Philosophy:** Dark premium SaaS — no neon "startup" energy, no cluttered dashboards. Clean hierarchy, purposeful colors.

---

## 2. Color Palette & Roles

| Descriptive Name | Hex | Role |
|-----------------|-----|------|
| Abyss Black | `#080C14` | Page background — the deepest layer |
| Deep Navy | `#0F172A` | Section backgrounds (alternating surfaces) |
| Elevated Navy | `#1E293B` | Cards, form containers, elevated surfaces |
| Electric Blue | `#3B82F6` | Primary action color — buttons, eyebrows, icons |
| Signal Cyan | `#06B6D4` | Gradient complement, hover triggers, arrow accents |
| Ghost White | `#F1F5F9` | Primary text — headlines, bold labels |
| Cool Slate | `#94A3B8` | Secondary text — body copy, labels, subtext |
| Muted Blue Border | `rgba(59,130,246,0.15)` | Card borders — barely visible, creates depth |

**Gradient:** Linear `135deg` from Electric Blue `#3B82F6` → Signal Cyan `#06B6D4` — used on buttons, number labels, and the gradient "X" in the MAXnet wordmark.

---

## 3. Typography Rules
- **Font Family:** Inter (Google Fonts) — loaded via Next.js `next/font/google`
- **Headings (H1):** Inter 800, `clamp(2.25rem, 6vw, 3.75rem)`, tracking `-0.03em`
- **Section Titles (H2):** Inter 800, `clamp(1.75rem, 4vw, 2.75rem)`, tracking `-0.02em`
- **Card Titles (H3):** Inter 700, `1rem–1.0625rem`
- **Body/Secondary:** Inter 400–500, `0.9–1rem`, line-height `1.65`
- **Eyebrow Labels:** Inter 600, `0.8125rem`, `tracking 0.12em`, ALL CAPS, Electric Blue
- **Gradient Text:** Applied via CSS `background-clip: text` on select headline words

---

## 4. Component Stylings

### Buttons
- **Primary (Gradient Pill):** Full-radius pill, `gradient(135deg, #3B82F6, #06B6D4)`, white text, font-weight 600. On hover: `translateY(-1px)` + blue glow `box-shadow: 0 8px 30px rgba(59,130,246,0.4)`.
- **Secondary (Outline Pill):** Full-radius pill, transparent background, `border: 1px solid rgba(241,245,249,0.25)`, Ghost White text. On hover: Blue-tinted border + very faint blue fill.

### Cards / Containers
- Background: Elevated Navy `#1E293B`
- Corners: Generously rounded (14px radius)
- Border: 1px Muted Blue Border (`rgba(59,130,246,0.15)`)
- On hover: `translateY(-2px)` + `box-shadow: 0 12px 40px rgba(59,130,246,0.1)` + border brightens to `rgba(59,130,246,0.3)`
- Special: Service cards have a 2px gradient left-border accent line at the top (Electric Blue → transparent, horizontal)

### Inputs / Forms
- Background: Deep Navy `#0F172A`
- Border: 1px `rgba(148,163,184,0.2)`
- Border radius: 10px (slightly rounded, not pill)
- Focus state: Border changes to Electric Blue, glow ring `0 0 0 3px rgba(59,130,246,0.15)`
- Placeholder: Cool Slate at 50% opacity

---

## 5. Layout Principles

- **Max-width container:** `1200px`, centered, `0 1.5rem` padding on mobile
- **Section rhythm:** `6rem 0` vertical padding — consistent throughout
- **Alternating backgrounds:** Sections alternate between Abyss Black and Deep Navy to create visual separation without borders
- **Grids:** CSS `auto-fit minmax()` grids — responsive without breakpoint management overhead
- **Visual hierarchy:** Eyebrow → H2 → Subtitle → Content → CTA, consistently applied
- **Z-layers:** Hero glow + node dots on `z-index: 0`, content on `z-index: 1`, navbar at `z-index: 100`

---

## 6. Design System Notes for Stitch Generation

Use this block verbatim when prompting Stitch for new MAXnet screens:

```
**DESIGN SYSTEM (REQUIRED):**
- Platform: Web, Desktop-first
- Theme: Dark, premium, AI-native, clean
- Background: Abyss Black (#080C14)
- Surface: Deep Navy (#0F172A) for section backgrounds
- Card: Elevated Navy (#1E293B) with subtle 1px rgba(59,130,246,0.15) border
- Primary Accent: Electric Blue (#3B82F6)
- Secondary Accent: Signal Cyan (#06B6D4)
- Text Primary: Ghost White (#F1F5F9)
- Text Secondary: Cool Slate (#94A3B8)
- Buttons: Full pill-radius, gradient Electric Blue (#3B82F6) to Cyan (#06B6D4), white text
- Cards: 14px rounded corners, Elevated Navy, subtle blue border, hover lift
- Inputs: Deep Navy bg, 10px rounded, blue focus ring
- Typography: Inter font (Google Fonts); 800 for headings, 700 for card titles, 400-500 body
- Eyebrows: Inter 600, uppercase, letter-spacing wide, Electric Blue
- Gradient text: CSS background-clip on select headline words, same blue-cyan gradient
- Layout: 1200px max-width container, 6rem vertical section padding
```

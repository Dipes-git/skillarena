# SkillArena Design System (`DESIGN.md`)

**Brand Personality:** Structured, Direct, Editorial (Devpost-inspired builder directory)
**Stack:** React + Vite + Tailwind CSS v4

---

## 1. Color Tokens

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--bg-page` | `#EEF5F6` | Primary page canvas (cool marine-tinted off-white) |
| `--bg-surface` | `#FFFFFF` | Cards, directory rows, tables, inputs |
| `--bg-nav` | `#003844` | Deep marine teal Navbar and Footer framing |
| `--text-primary` | `#111827` | Headings, primary labels |
| `--text-secondary` | `#475569` | Body copy, descriptions, secondary metadata |
| `--border-default` | `#CFE0E4` | 1px structural borders and table/list dividers |
| `--accent` | `#005F73` | **Primary CTA, active/selected states, focus rings** |
| `--accent-hover` | `#004A59` | Primary CTA hover |
| `--accent-active` | `#003844` | Primary CTA active press |
| `--accent-tint` | `#E2F1F4` | Hero tint and selected state background fill |
| `--status-success` | `#0F766E` / `#ECFDF5` | Open submission status and success alerts |
| `--status-warning` | `#B45309` / `#FFFBEB` | Voting phase status and warning notices |
| `--status-error` | `#B91C1C` / `#FEF2F2` | Validation errors and destructive actions |

**Strict Accent Rule:** `#005F73` is reserved exclusively for primary CTAs, active/selected interactive states, and keyboard focus rings. Never use it for decorative backgrounds, icons, or non-interactive text.

---

## 2. Typography

- **Heading Font:** `Space Grotesk` (weights `600`, `700`) — technical neo-grotesk suited to developer briefs and structured directories.
- **Body Font:** `IBM Plex Sans` (weights `400`, `500`, `600`) — high legibility for technical rules, tables, and forms.
- **Numeric / Code Font:** `IBM Plex Mono` (`font-variant-numeric: tabular-nums`) — aligned tabular numbers for points, deadlines, and counts.

### Type Scale
| Role | Size | Line Height | Weight |
| :--- | :--- | :--- | :--- |
| Caption / Meta | `14px` | `1.5` | `400` / `500` |
| Body | `16px` | `1.6` | `400` |
| Card / Row Title | `20px` | `1.35` | `600` |
| Section Heading (`h2`) | `28px` | `1.25` | `700` |
| Tablet Hero (`h1`) | `40px` | `1.12` | `700` |
| Desktop Hero (`h1`) | `52px` | `1.08` | `700` |

---

## 3. Spacing Scale

Use **only** values from this scale:
`4px` (`1`), `8px` (`2`), `12px` (`3`), `16px` (`4`), `24px` (`6`), `32px` (`8`), `48px` (`12`), `64px` (`16`), `96px` (`24`), `128px` (`32`).

---

## 4. Radius & Elevation

- **Controls** (buttons, inputs, tags): `6px` (`rounded-[6px]`).
- **Containers** (cards, challenge rows, tables, modals): `10px` (`rounded-[10px]`).
- **Elevation 0 (default):** `none` with `1px solid #D8DEE6`.
- **Elevation 1 (interactive row/card hover):** `0 2px 6px rgba(17, 24, 39, 0.06)`.
- **Elevation 2 (modals only):** `0 12px 28px rgba(17, 24, 39, 0.12)`.
- **Zero colored glows, zero gradients, zero backdrop-blur.**

---

## 5. Interactive States & Motion

- **Hover:** Background darkens (`#004A59` on primary CTA, `#F7F8FA` on secondary buttons/rows) in `150ms ease-out`.
- **Focus-visible:** `2px solid #005F73` with `2px` offset on every button, link, input, and disclosure control.
- **Active:** `#003844` on primary CTA, `#E5E7EB` on secondary controls.
- **Selected:** Solid `#005F73` fill with white text (filter pills) or `#E6F2F4` fill + `600` weight + `2px` `#005F73` border (active tabs/nav).
- **Reduced Motion:** Disable transitions under `@media (prefers-reduced-motion: reduce)`.

---

## 6. Layout Rhythm (12-Column Grid, `max-width: 1200px`)

1. **Hero:** Asymmetric 7/5 split — left headline, subline, 1 primary CTA, tabular facts; right structured active challenge card (no stock photos or fake mockups).
2. **Problem:** Asymmetric 4/8 split — heading left, direct founder prose right.
3. **Challenge Directory:** Devpost-style full-width horizontal listing rows with status tag, metadata strip, and tabular reward/entry counts.
4. **How a Round Runs:** 3 numbered horizontal rows (`01`, `02`, `03`) with hairline dividers.
5. **Comparison Table:** Semantic 3-column HTML `<table>`.
6. **FAQ:** Expandable `<details>` rows with `1px` borders.
7. **Final CTA:** Horizontal left-copy / right-button bar (not centered).
8. **Footer:** Minimal single-row/two-row utility footer.

# Visual Design System & Implementation Plan

## STEP 1 — Design Token System

### Color Palette

| Token | Hex | Usage | Rationale |
|---|---|---|---|
| `surface` | `#f8fafc` (Slate-50) | App background | Warm-cool neutral — avoids pure white flatness and the overused cream/beige AI-default. Has just enough warmth to feel friendly without going corporate-gray. |
| `surface-raised` | `#ffffff` | Cards, modals, inputs | White-on-slate creates natural elevation without needing heavy shadows. |
| `primary` | `#0ea5e9` (Sky-500) | Primary accent, CTAs, active states | Sky-blue reads as "tech-forward but approachable" — deliberately NOT the current teal (teal reads medical/wellness). Pairs well with the Arabic typography direction and has strong contrast on both light and dark surfaces. |
| `primary-deep` | `#0284c7` (Sky-600) | Hover/pressed states, gradient endpoint | Gives depth to interactive elements. |
| `secondary` | `#a78bfa` (Violet-400) | Secondary accent, gradients, tags | Carries over the purple hint from the current button gradient. Violet is energetic and youth-coded without being garish. |
| `secondary-deep` | `#7c3aed` (Violet-600) | Gradient endpoints, emphasis | Rich saturation for gradient termination. |
| `success` / `buy` | `#22c55e` (Green-500) | Buy transactions, positive states | Standard financial green — users already have this mental model. Keeping current. |
| `danger` / `sell` | `#f43f5e` (Rose-500) | Sell transactions, destructive actions, errors | Shifting from pure red (`#ef4444`) to rose — rose is softer/more modern, less "error" and more "alert." Reads better in both light and dark contexts. |
| `text-primary` | `#0f172a` (Slate-900) | Headings, primary text | Near-black with blue undertone — warmer than pure black, harmonizes with sky-blue primary. |
| `text-secondary` | `#64748b` (Slate-500) | Body text, labels, descriptions | Mid-gray with enough contrast for accessibility. |
| `text-muted` | `#94a3b8` (Slate-400) | Placeholders, disabled states, tertiary info | Distinct from secondary — clearly "less important." |
| `border` | `#e2e8f0` (Slate-200) | Card borders, dividers | Subtle but visible — current `gray-100` borders are too faint to create structure. |

> [!NOTE]
> **Self-critique against AI defaults**: The initial instinct was to use a dark/midnight theme (overused "premium fintech" default). Rejected because: (1) the product is "conversational and friendly," not "Bloomberg terminal"; (2) the target audience (18-35 Egypt/Gulf) uses primarily mobile in bright environments where dark themes reduce readability; (3) RTL Arabic text is harder to read on dark backgrounds at small sizes.

---

### Typography

| Role | Face | Weight | Justification |
|---|---|---|---|
| **Display/Heading** | `Inter` (EN) / `IBM Plex Sans Arabic` (AR) | 700–800 | Already loaded in the app. Inter has excellent tabular figures and Arabic pairing. No new font needed. |
| **Body** | Same stack | 400–500 | Consistent family reduces load. |
| **Numeric/Financial** | `Inter` with `font-variant-numeric: tabular-nums` | 600–700 | **Critical for this app**: prices, quantities, and totals must align in columns. Tabular numbers ensure `1,234.56` and `999.99` occupy the same width. This is the single biggest typography fix. |

> [!IMPORTANT]
> Adding `tabular-nums` CSS utility class for all financial figures. This is the most impactful single change for scannability in portfolio and history views.

---

### Spacing Scale

Using Tailwind's default 4px base: `1`=4px, `2`=8px, `3`=12px, `4`=16px, `5`=20px, `6`=24px, `8`=32px.

| Context | Value | Token |
|---|---|---|
| Card inner padding | `p-5` (20px) | Generous for touch targets |
| Card gap in lists | `space-y-3` (12px) | Tight enough to show multiple items |
| Section gap | `space-y-8` (32px) | Clear visual separation between groups |
| Field gap in forms | `space-y-5` (20px) | Comfortable editing on mobile |
| Screen horizontal padding | `px-5` (20px) | Consistent edge margin |

---

### Elevation System

| Level | Treatment | Usage |
|---|---|---|
| **Level 0** | No shadow, `bg-surface` | Page background |
| **Level 1** | `border border-slate-200/60 bg-white shadow-sm shadow-slate-900/[0.04]` | Cards in lists (history, portfolio assets) |
| **Level 2** | `border border-slate-200/60 bg-white shadow-md shadow-slate-900/[0.06]` | Active/selected cards, input fields on focus |
| **Level 3** | `bg-white shadow-xl shadow-slate-900/[0.08]` | Bottom nav, sticky header, floating action buttons |
| **CTA glow** | `shadow-lg shadow-sky-500/25` | Primary action buttons — the sky-blue glow replaces the current brand-300/30 teal glow |

> [!TIP]
> Using `shadow-slate-900/[0.04]` (opacity-based) instead of color-specific shadows. This ensures shadows look correct regardless of background color and in both LTR and RTL layouts.

---

### Motion

| Element | Animation | Duration | Condition |
|---|---|---|---|
| Card list entrance | `slideUp` — staggered 50ms per item | 300ms | `prefers-reduced-motion: no-preference` |
| Mic button idle → recording | Scale 1→1.1 + color transition + outer ring pulse | 200ms scale, continuous pulse | Always (reduced: no pulse, just color) |
| Send button press | Scale 0.97 + shadow reduction | 150ms | Always |
| Selection state change (buy/sell toggle, platform pick) | Background color cross-fade + subtle scale bounce | 200ms | Reduced: no scale, just color |
| Loading overlay | Progress bar + rotating step text | 1800ms per step | Always |
| Save confirmation | Checkmark scale-in + green flash | 600ms | Reduced: no scale, just opacity |

---

### Signature Element: The "Pulse Ring" Recording State

The app's primary differentiator is **voice input for financial trades**. The recording state should be the most visually distinctive moment in the entire app.

**Design**: When recording, the mic button gets a **double concentric ring pulse** — an inner ring at 120% scale pulsing at 1.5s, an outer ring at 160% scale pulsing at 2s (offset timing creates an organic, breathing feel). Both rings use the primary→secondary gradient (`sky-500` → `violet-400`), creating a **signature gradient halo** that appears nowhere else in the app.

This gradient-pulse is the app's "logo moment" — recognizable even in a screenshot. It ties directly to the core use case (voice logging) and uses the full primary+secondary palette in a way that's functional, not decorative.

---

## STEP 2 — Files to Change

### Global / Shared

#### [MODIFY] [tailwind.config.js](file:///c:/Users/Mega%20Store/Downloads/TRA/tailwind.config.js)
- Replace `brand` color scale with `primary` (sky) scale
- Replace `accent` with `secondary` (violet) scale
- Update `buy`/`sell` colors
- Add `surface`, `surface-raised` semantic tokens
- Add new keyframes for the signature pulse-ring and stagger animations
- Add `tabular-nums` utility

#### [MODIFY] [index.css](file:///c:/Users/Mega%20Store/Downloads/TRA/src/index.css)
- Add `.tabular-nums` utility class
- Update base body styles to use new surface color
- Add `prefers-reduced-motion` media query overrides

#### [MODIFY] [index.html](file:///c:/Users/Mega%20Store/Downloads/TRA/index.html)
- Update `theme-color` meta to new primary (`#0ea5e9`)

---

### Components

#### [MODIFY] [Header.tsx](file:///c:/Users/Mega%20Store/Downloads/TRA/src/components/Header.tsx)
- Apply Level 3 elevation
- Update gradient to primary→secondary
- Use new color tokens throughout

#### [MODIFY] [BottomNav.tsx](file:///c:/Users/Mega%20Store/Downloads/TRA/src/components/BottomNav.tsx)
- Apply Level 3 elevation
- Update active tab accent to primary
- Stronger active vs inactive contrast

#### [MODIFY] [VoiceButton.tsx](file:///c:/Users/Mega%20Store/Downloads/TRA/src/components/VoiceButton.tsx)
- Implement signature double-ring pulse
- Update idle gradient to primary palette
- Recording state uses primary→secondary gradient halo

#### [MODIFY] [Waveform.tsx](file:///c:/Users/Mega%20Store/Downloads/TRA/src/components/Waveform.tsx)
- Update bar colors to primary→secondary gradient

#### [MODIFY] [LoadingOverlay.tsx](file:///c:/Users/Mega%20Store/Downloads/TRA/src/components/LoadingOverlay.tsx)
- Update gradient orb and progress bar to new tokens
- Use new surface backdrop color

#### [MODIFY] [PlatformPicker.tsx](file:///c:/Users/Mega%20Store/Downloads/TRA/src/components/PlatformPicker.tsx)
- Apply Level 1/2 elevation to cards
- Update focus ring and selection states to new primary
- Update search input styling

#### [MODIFY] [PlatformIcon.tsx](file:///c:/Users/Mega%20Store/Downloads/TRA/src/components/PlatformIcon.tsx)
- No changes needed (brand colors are per-platform, independent of the design system)

---

### Screens

#### [MODIFY] [InputScreen.tsx](file:///c:/Users/Mega%20Store/Downloads/TRA/src/screens/InputScreen.tsx)
- Update heading colors to new text tokens
- Update CTA button gradient to primary→secondary
- Update attachment badges and error states
- Apply new elevation to text input

#### [MODIFY] [ConfirmScreen.tsx](file:///c:/Users/Mega%20Store/Downloads/TRA/src/screens/ConfirmScreen.tsx)
- Update form field styling with new border/elevation tokens
- Update buy/sell toggle to new `success`/`danger` colors
- Update CTA buttons
- Apply `tabular-nums` to numeric inputs

#### [MODIFY] [PortfolioScreen.tsx](file:///c:/Users/Mega%20Store/Downloads/TRA/src/screens/PortfolioScreen.tsx)
- Apply Level 1 elevation to asset cards
- Apply `tabular-nums` to all financial figures
- Restyle "coming soon" placeholder from faint gray to an intentional badge treatment
- Update total cost badge styling
- Apply new surface background

#### [MODIFY] [HistoryScreen.tsx](file:///c:/Users/Mega%20Store/Downloads/TRA/src/screens/HistoryScreen.tsx)
- Apply Level 1 elevation to transaction cards
- Apply `tabular-nums` to price/quantity display
- Update buy/sell badge colors to new success/danger
- Strengthen visual hierarchy

#### [MODIFY] [App.tsx](file:///c:/Users/Mega%20Store/Downloads/TRA/src/App.tsx)
- Update background gradient to use new surface color

---

## Open Questions

> [!IMPORTANT]
> **Font loading**: The current `index.html` loads Inter and IBM Plex Sans Arabic from Google Fonts. The new system uses these same fonts — no new fonts to load. Should I add `Geist Mono` or `JetBrains Mono` for a dedicated numeric face in financial displays, or is `Inter` with `tabular-nums` sufficient? (I recommend Inter with tabular-nums — one fewer font to load, Inter's tabular figures are excellent.)

## Verification Plan

### Automated Tests
- `cmd.exe /c npm run build` — verify zero TypeScript/build errors

### Manual Verification
- Run `cmd.exe /c npm run dev` and verify all 4 screens render correctly
- Toggle Arabic↔English to verify RTL layout correctness
- Verify `prefers-reduced-motion` behavior

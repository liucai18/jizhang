# Design System: 记帐能手 (iOS HIG Minimalist Ledger)
**Project ID:** `14077809222704250392`

## 1. Visual Theme & Atmosphere
"记帐能手" embodies **Apple iOS Human Interface Guidelines (HIG)** minimalism: airy, unhurried, and ultra-legible. Every screen balances generous breathing room with crisp, high-contrast financial hierarchy so that daily money tracking feels effortless rather than intimidating.

- **Light Mode Atmosphere:** System-grouped cool whisper-gray canvas (`#F2F2F7`) paired with pure, crisp elevated white surfaces (`#FFFFFF`) that lift gently without heavy drop shadows, letting content breathe naturally.
- **Dark Mode Atmosphere:** True OLED pure-black canvas (`#000000`) layered with elevated charcoal graphite containers (`#1C1C1E`) and secondary charcoal groupings (`#2C2C2E`), preserving stark tabular legibility at night while preventing glare.
- **Tactile & Motion Character:** Featherweight press feedback (`scale(0.97)` on tap), smooth spring-like bottom sheet presentation, and translucent frosted-glass navigation chrome (`backdrop-filter: blur(24px)`).

---

## 2. Color Palette & Roles

### Brand & Semantic Accents
- **iOS System Accent Blue (`#007AFF`):** Primary interactive tint for active navigation tabs, primary "完成" submit actions, active filter pills, and focus cursors. In dark mode, softens slightly to iOS Dark System Blue (`#0A84FF`) for optimal contrast against `#1C1C1E`.
- **Income Emerald Green (`#34C759` / Dark `#30D158`):** Dedicated semantic indicator for positive cash inflow (salary, refunds, income summaries) and healthy remaining budget status.
- **Expense Coral Red (`#FF3B30` / Dark `#FF453A`):** Dedicated semantic indicator for budget overruns, destructive delete actions, and high-urgency spending alerts.
- **Warning Amber (`#FF9500` / Dark `#FF9F0A`):** Secondary alert tone used when monthly budget consumption approaches the warning threshold (80%+) and for dining/coffee category accents.

### Light Mode Surfaces & Ink
- **Grouped Canvas Gray (`#F2F2F7`):** Primary viewport background behind inset grouped cards.
- **Elevated Card White (`#FFFFFF`):** Surface for summary hero cards, grouped transaction lists, analytics cards, and bottom sheets.
- **Secondary Pill Fill (`#E5E5EA` / `#F3F3F8`):** Tinted soft background for segmented controls, filter chips, and keypad function keys.
- **Primary Ink (`#000000` / `#1A1C1F`):** High-contrast ink for primary monetary totals, headings, and transaction titles.
- **Secondary Label Gray (`#8E8E93` / `#6E6E73`):** Muted ink for timestamps, payment channel subtitles, and axis labels.
- **Hairline Separator (`rgba(60, 60, 67, 0.12)`):** Ultra-delicate 1px inset dividers separating grouped rows.

### Dark Mode Surfaces & Ink
- **OLED Pure Black (`#000000`):** Primary dark canvas background.
- **Elevated Charcoal (`#1C1C1E`):** Primary card surface and bottom sheet background in dark mode.
- **Tertiary Elevated Slate (`#2C2C2E`):** Nested metric tiles, segmented control tracks, and keypad keys in dark mode.
- **Dark Primary Ink (`#FFFFFF`):** Crisp white numerals and headings.
- **Dark Secondary Gray (`#8E8E93` / `#AEAEB2`):** Muted secondary text and captions.
- **Dark Hairline Separator (`rgba(84, 84, 88, 0.45)`):** Subtle structural divider inside grouped lists.

### Category Accents
- **Warm Amber (`#FF9500`):** Dining & Coffee.
- **System Blue (`#007AFF`):** Transit & Commute.
- **Deep Indigo (`#5856D6`):** Home & Groceries.
- **Vibrant Rose (`#FF2D55`):** Entertainment & Leisure.
- **Fresh Emerald (`#34C759`):** Shopping & Salary.
- **Cyan Teal (`#32ADE6`):** Digital Subscriptions & Services.

---

## 3. Typography Rules
- **Font Stack:** Native Apple San Francisco UI hierarchy (`-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "PingFang SC", "Inter", sans-serif`) for authentic Chinese and numeric rendering.
- **Tabular Numerals (Mandatory):** Every currency amount, date total, percentage badge, and axis value applies `font-variant-numeric: tabular-nums` (`tabular-nums`) so digits align vertically without horizontal jitter during live entry or month switching.
- **Hierarchy & Weight:**
  - *Hero Currency Totals:* `32px–40px`, Bold/Extrabold (`700–800`), tight tracking (`-0.025em`).
  - *Screen Titles:* `22px–28px`, Bold (`700`), crisp tight tracking.
  - *Card & Section Headers:* `15px–17px`, Semibold (`600`).
  - *Row Titles & Values:* `14px–15px`, Medium/Semibold (`500–600`).
  - *Subtitles & Metadata:* `11px–12px`, Regular/Medium (`400–500`) in secondary label gray.

---

## 4. Component Stylings
- **Cards & Containers:** Generously rounded continuous corners (`20px` / `rounded-[20px]`), flat hairline borders (`1px solid`), and whisper-soft ambient elevation in light mode (`0 4px 20px rgba(0, 0, 0, 0.03)`). No heavy drop shadows.
- **Buttons & Pills:** Pill-shaped (`9999px`) controls for month selectors, segmented switches, and filter chips; softly rounded squircle keys (`12px`) inside the custom numeric keypad with instant press scale feedback (`active:scale-95`).
- **Frosted Glass Bottom Tab Bar:** Translucent blurred dock (`bg-white/80 dark:bg-[#1C1C1E]/80 backdrop-blur-xl`) pinned to the bottom edge with a subtle hairline top border, housing 3 balanced navigation tabs (`明细`, `统计`, `预算`) alongside an elevated circular `+` ("记一笔") quick-entry button in iOS System Blue (`#007AFF`).
- **Half-Screen Quick-Add Drawer:** Native-style `<dialog>` modal sheet rising from the bottom with `28px` rounded top corners, centered pill drag indicator, segmented "支出 / 收入" control, 4×2 category icon grid, and custom 4×4 calculator keypad.
- **iOS Toggle Switches:** Pill-shaped native switch (`51px × 31px`) transitioning smoothly between neutral track gray and Income Emerald (`#34C759`) or System Blue (`#007AFF`) with a crisp circular white thumb.

---

## 5. Layout Principles
- **Responsive Dual-Shell Presentation:**
  - *Desktop Viewports (`>= 640px`):* Centered gracefully inside a refined iPhone device simulator bezel (`390px × 844px` internal viewport, Dynamic Island status bar, subtle metallic side frame, and Home Indicator) over a calm studio backdrop.
  - *Mobile Viewports (`< 640px` / `390px` true mobile):* Automatically strips the simulator bezel and expands seamlessly edge-to-edge (`100dvh`, `100%` width) with safe-area padding (`env(safe-area-inset-*)`).
- **Spacing Rhythm:** Consistent `16px` horizontal outer gutter (`px-4`), `16px` vertical section spacing (`space-y-4`), and `14px` internal card row padding (`px-4 py-3.5`) with inset dividers aligned to text starts.

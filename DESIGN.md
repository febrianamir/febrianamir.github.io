---
name: Febrian Amir
description: A software engineer's work drawn as a commuter-rail route map, on white enamel signage by day and a dark night map.
colors:
  ground: "#f7f7f4"
  panel: "#ffffff"
  ink: "#16181d"
  ink-2: "#434852"
  muted: "#5f6570"
  rule: "#dcddd8"
  sign: "#16181d"
  sign-ink: "#f4f5f2"
  sign-muted: "#a9aeb6"
  sign-rule: "#31353d"
  career-red: "#d22f29"
  freelance-blue: "#1c5ab3"
  product-green: "#1e7d47"
  signal-yellow: "#f6b900"
  on-line: "#ffffff"
  focus: "#1c5ab3"
  night-ground: "#0f1318"
  night-panel: "#171c23"
  night-ink: "#eef0f3"
  night-ink-2: "#c4c9d1"
  night-muted: "#98a0ab"
  night-rule: "#2a313b"
  night-sign: "#1b2129"
  night-sign-rule: "#313944"
  night-career-red: "#ff5d52"
  night-freelance-blue: "#5e9dff"
  night-product-green: "#3fc276"
  night-signal-yellow: "#ffc71c"
  night-on-line: "#0f1318"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif-condensed, sans-serif"
    fontSize: "clamp(3.5rem, 7.2vw, 6rem)"
    fontWeight: 700
    lineHeight: 0.88
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif-condensed, sans-serif"
    fontSize: "clamp(2.5rem, 5vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0em"
  offer:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif-condensed, sans-serif"
    fontSize: "clamp(1.625rem, 2.6vw, 2.125rem)"
    fontWeight: 600
    lineHeight: 1.1
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif-condensed, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 600
    lineHeight: 1.1
  sign-action:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif-condensed, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 700
    lineHeight: 1.1
  body:
    fontFamily: "Barlow, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  lede:
    fontFamily: "Barlow, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.6
  prose:
    fontFamily: "Barlow, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.7
  meta:
    fontFamily: "Barlow, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  board-label:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif-condensed, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    letterSpacing: "0.06em"
  code:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.88em"
rounded:
  code: "4px"
  badge: "5px"
  control: "6px"
  sign: "8px"
  media: "10px"
  board: "12px"
  feature: "14px"
  pill: "999px"
  dot: "50%"
spacing:
  route-stroke: "7px"
  page-gutter: "clamp(20px, 4.5vw, 48px)"
  wrap: "1200px"
  wrap-narrow: "720px"
  stop-gutter: "60px"
  stop-gutter-mobile: "48px"
  stop-gap: "clamp(48px, 6vw, 72px)"
  section-block: "clamp(72px, 10vw, 128px)"
  section-head-gap: "clamp(40px, 5vw, 64px)"
  header-height: "64px"
components:
  signboard-career:
    backgroundColor: "{colors.career-red}"
    textColor: "{colors.on-line}"
    rounded: "{rounded.sign}"
    padding: "12px 18px 12px 14px"
    typography: "{typography.sign-action}"
  signboard-freelance:
    backgroundColor: "{colors.freelance-blue}"
    textColor: "{colors.on-line}"
    rounded: "{rounded.sign}"
    padding: "12px 18px 12px 14px"
    typography: "{typography.sign-action}"
  line-bullet-career:
    backgroundColor: "{colors.career-red}"
    textColor: "{colors.on-line}"
    rounded: "{rounded.dot}"
    size: "1.75rem"
  line-key:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "5px 14px 5px 5px"
  now-badge:
    backgroundColor: "{colors.signal-yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.badge}"
    padding: "2px 10px"
  sign-strip:
    backgroundColor: "{colors.sign}"
    textColor: "{colors.sign-ink}"
    height: "64px"
  nav-link:
    textColor: "{colors.sign-ink}"
    rounded: "{rounded.control}"
    padding: "8px 12px"
  departure-board:
    backgroundColor: "{colors.sign}"
    textColor: "{colors.sign-ink}"
    rounded: "{rounded.board}"
    padding: "28px 28px 24px"
  feature-panel:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.feature}"
    padding: "clamp(28px, 5vw, 56px)"
  copy-button:
    textColor: "{colors.sign-ink}"
    rounded: "{rounded.control}"
    padding: "4px 12px"
  term-chip:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
---

# Design System: Febrian Amir

## Overview

**Creative North Star: "The Commuter Line Map"**

The site is a Jakarta commuter-rail network map of one engineer's working life. Jobs, products and freelance offers are stations on coloured lines, and every line runs to a single interchange called "Now". Colour is wayfinding, never decoration: a visitor learns in the hero which line is theirs (red for hiring, blue for clients) and then meets the same colour beside every section, title bullet, route line and call to action that belongs to it.

The ground is white enamel signage (day map) with a near-black enamel sign strip across the top, a near-black departure board for skills and a near-black terminus for contact. The night map is the same system with brighter line colours on a dark ground, never a separate theme. Type is station-sign Barlow Condensed for anything a traveller reads at a glance (names, titles, actions, station labels) over plain Barlow for reading text. Surfaces are flat; the only shadows sit under photographed objects (CV sheets, product screenshots).

Motion is one authored moment: on load the route lines draw toward "Now" with an exponential ease-out, staggered per line. Nothing else enters. The signature interaction is line isolation: hovering or focusing a line key or a station dims every other line to 14% opacity.

**Key Characteristics:**
- Line colours carry fixed meaning: red Career, blue Freelance, green Product, signal yellow "Now" only.
- Sections run beside a vertical route line in their line colour, with a ringed station dot per item.
- Station-sign condensed type for anything scanned, Barlow for anything read.
- Flat enamel surfaces; tonal panels and near-black sign surfaces carry hierarchy, not shadows.
- Day and night maps share every token name; only values change.

## Colors

A white-enamel signage palette with near-black ink and four saturated transit line colours whose meaning never changes.

### Primary
- **Career Red** (career-red; night: night-career-red): the hiring line. Download CV signboard, the career route on the map, Experience and Production platforms route lines, the "C" line bullet, the Hiring terminus column, and job bullet markers.
- **Freelance Blue** (freelance-blue; night: night-freelance-blue): the client line. Start a project and WhatsApp signboards, Services and How a project runs route lines, the "F" bullet, the Projects terminus column. It doubles as the focus ring, selection tint, caret and form accent, and as the prose link underline.

### Secondary
- **Product Green** (product-green; night: night-product-green): the product line. BikininCV's route on the map, its feature panel tint (7% into panel) and border (30% into rule), its mini-line and "P" bullet.

### Tertiary
- **Signal Yellow** (signal-yellow; night: night-signal-yellow): the "Now" marker and nothing else. The Now badge on the map, the Now badge in the contact headline, and the terminus fill on hover. Text on it is always ink (#16181d) in both themes.

### Neutral
- **Enamel Ground** (ground / night-ground): page background.
- **White Panel** (panel / night-panel): station dot fill, line keys, feature panel base, screenshot frames, blockquotes.
- **Sign Ink** (ink / night-ink): text, station dot rings, route-map labels, the skip link.
- **Secondary Ink** (ink-2 / night-ink-2): ledes, section intros, job points, supporting paragraphs.
- **Timetable Grey** (muted / night-muted): meta lines, dates, station sublabels, footer.
- **Rule** (rule / night-rule): section dividers, line-key and chip borders, image frames.
- **Enamel Sign** (sign / night-sign) with **Sign Ink**, **Sign Muted** and **Sign Rule**: the header strip, the skills departure board, the contact terminus, and every control placed on them.
- **On-line** (on-line / night-on-line): text and icons placed on a line colour; white by day, the night ground by night.

### Named Rules
**The Line Means Something Rule.** A line colour appears only where the content belongs to that line. Red is hiring and employment, blue is freelance and clients, green is the product. A colour never decorates a neutral element.

**The Signal Is Now Rule.** Signal yellow marks the "Now" interchange and nothing else: not warnings, not highlights, not hover states elsewhere.

**The Two Maps Rule.** Night is the same map. Add a token by giving it both a day value in `:root` and a night value in `:root[data-theme="dark"]`; never style night-only components.

## Typography

**Display Font:** Barlow Condensed 600/700 (with Arial Narrow, sans-serif-condensed, sans-serif)
**Body Font:** Barlow 400/500/600, plus 400 italic (with system-ui, -apple-system, Segoe UI, sans-serif)
**Label/Mono Font:** ui-monospace stack for code only

**Character:** Station-sign condensed caps over a plain, legible grotesque: the condensed face is what you read from the platform, the text face is what you read on the timetable. Both are self-hosted woff2 with latin and latin-ext subsets.

### Hierarchy
- **Display** (700, clamp 3.5–6rem, 0.88, uppercase): the hero name only. Page titles on inner pages use the same treatment at clamp(3rem, 7vw, 5rem), line-height 0.92; the terminus headline at clamp(2.5rem, 6vw, 4.5rem), 0.95.
- **Headline** (700, clamp 2.5–3.5rem, 1.0): section titles (Work, Hire me to build it, Experience, Writing). Feature titles sit at clamp(2.25rem, 4vw, 3rem); article titles at clamp(2.375rem, 5.5vw, 3.75rem).
- **Offer** (600, clamp 1.625–2.125rem, 1.1): the one-sentence offer under the hero name.
- **Title** (600, 1.625rem, 1.1): station titles in route lists; 1.375rem for compact and minor stops; 1.5rem for post-list titles.
- **Sign action** (700, 1.625rem, 1.1): the verb on a signboard ("Download CV"); 1.375rem on compact signboards.
- **Body** (400, 1.0625rem, 1.6): default text. Ledes and section intros step to 1.125–1.1875rem in ink-2. Measures: 44ch hero lede, 46–64ch elsewhere.
- **Prose** (400, 1.125rem, 1.7): articles, in a 720px column.
- **Meta** (400, 0.9375rem): dates, companies, sublabels, footer, in muted.
- **Board label** (Barlow Condensed 600, 0.9375rem, 0.06em, uppercase): row labels on the skills departure board only.

### Named Rules
**The Sign Face Rule.** Anything a visitor scans (names, headings, signboard actions, station labels, line keys, badges) is Barlow Condensed. Anything they read in sentences is Barlow. Headings never use the text face.

**The Caps Are Earned Rule.** Uppercase is reserved for the display tier (hero name, page titles, the terminus headline) and departure-board row labels. Section headlines and titles stay in sentence case.

## Layout

A 1200px wrap with a fluid side gutter (clamp 20–48px); articles and taxonomy chips use a 720px narrow column. The hero is a 5/7 two-column grid (copy left, route map right) filling up to 800px of viewport height under the 64px sign strip; it stacks to one column at 1023px and below, and at 680px the wide map is swapped for a separately drawn portrait map with the legend flush left.

Sections are separated by a 1px rule and padded clamp(72px, 10vw, 128px) top and bottom. Content within a section runs as a route: an ordered list with a 60px left gutter (48px on mobile) holding a vertical line in the section's line colour (7px wide) and a ringed station dot per item, spaced clamp(48px, 6vw, 72px) apart (32px in compact lists). Horizontal variants exist where a sequence reads left to right: the service offers ride a horizontal blue line, and BikininCV's three steps ride a short green mini-line; both rotate to vertical at 680px.

Secondary grids: Work projects 5/6 (copy, screenshot), Experience 7/4 (route list, sticky departure board), the process block 6/5, the terminus two equal columns. All collapse to one column at 959px (terminus and offers at 680px). The header nav wraps under the brand at 820px and below.

## Elevation & Depth

Flat by default. Hierarchy comes from tonal surfaces: the enamel ground, white panels, a green-tinted feature panel, and near-black sign surfaces (header, departure board, terminus). In the night map, sign surfaces gain a 1px rule border so they still separate from the dark ground.

### Shadow Vocabulary
- **Paper lift** (`box-shadow: 0 18px 40px -18px rgb(22 24 29 / 0.35)`; night `rgb(0 0 0 / 0.7)`): under the stacked BikininCV template sheets at rest, and under a project screenshot on hover (with a 2px rise).

### Named Rules
**The Only Paper Casts Shadows Rule.** Shadows belong to photographed or printed objects (CV sheets, screenshots). Signboards, panels, keys and boards are enamel and stay flat.

## Shapes

Transit geometry. Route strokes are 7px with round caps and joins, bending at 45 degrees, and each line terminates in a short perpendicular end bar. Stations are white dots ringed in ink (23px with a 4px ring; 17px with 3px for minor stops; 20px with 3.5px on the mini-line); the interchange is a tall pill. Line bullets are full circles carrying a single condensed letter (C, F, P).

Corners are quietly rounded and scale with the object: 4px code, 5px badges, 6px nav links and small buttons, 8px signboards and the theme toggle, 10px screenshots, code blocks and blockquotes, 12px the departure board and portrait, 14px the feature panel. Line keys and taxonomy chips are full pills.

## Components

### Signboards (primary actions)
Character: a full-colour line plate, like a platform sign.
- **Shape:** gently rounded plate (8px).
- **Fill:** the whole plate is the line colour (career red for Download CV, freelance blue for Start a project and WhatsApp), with on-line text. A reversed line bullet (on-line circle, line-coloured letter) leads, a small question label sits above the condensed action verb, and an authored SVG arrow trails.
- **Hover / Active:** fill mixes 16% toward ink (toward white on the night map); press shifts down 1px. Focus is the global 3px blue ring.
- **Compact:** no bullet or label, 12px 18px padding, 1.375rem action.

### Text actions
Inline links styled as actions: 600 weight with a 2px underline in the current line colour at 0.3em offset, thickening to 3px on hover, followed by the arrow partial (right, out for external, down for downloads).

### Language dropdown
- **Style:** a `<details>` disclosure in the sign strip, matching the theme toggle: 40px tall, 1.5px sign-rule border, 8px corners, the current language's flag, its code in condensed 600 (EN, ID) and a chevron that turns when open.
- **Menu:** a white panel (night: panel) with a 1px rule border, 10px corners and the shared paper shadow, right-aligned under the toggle. Each option is a flag, the language's own name, and a blue check on the current one. Flags are authored SVG (Union Jack for English, red-over-white for Indonesia), 3:2, with a hairline edge so white reads on white.
- **Behaviour:** links to the same page in the other language, or to that language's home when the page has no translation (blog posts are English-only). Closes on outside click and Escape; works without JavaScript.

### Line keys (chips)
- **Style:** white panel pill with a 1.5px rule border, a 28px line bullet and the line name in condensed 600.
- **State:** hover or focus darkens the border to ink and isolates that line on the map. The legend is a single compact row of three keys under the map, inset to the map's left terminus; at 680px and below the three keys stack in one left-aligned column so no key sits alone on a row.

### Cards / Containers
- **Feature panel:** 14px corners, panel tinted 7% product green, 30%-green rule border, clamp(28–56px) padding. Used once, for the product.
- **Departure board:** near-black sign surface, 12px corners, 28px padding, rows split by sign-rule lines with uppercase condensed labels. Sticky beside Experience on desktop.
- **Project screenshot:** 1px rule frame, 10px corners, cropped to the top of the page; lifts with the paper shadow on hover.

### Navigation
The enamel sign strip: a 64px near-black bar with the brand (a red route stub with an ink-ringed station, beside the name in condensed 700) and plain Barlow 500 links. Hover adds a 10% white wash; the current page has a 3px sign-ink underline at 0.45em offset. A 40px outlined theme toggle (sun or moon) switches between day and night maps. At 820px and below the links wrap onto a second row.

### Buttons (utility)
Outlined, quiet: 1.5px sign-rule border, 6px corners, Barlow 500 0.875rem, transparent fill. Used for Copy on the terminus.

### Route Map (signature)
An inline SVG network drawn twice (880x560 wide, portrait for 680px and below). Product, freelance and career lines run to a single pill interchange labelled with a signal-yellow "Now" badge and two status lines. Every station is a link to the section that explains it; hover or focus fills its dot with the line colour and underlines its name. Lines draw on load over 1.5s with the exponential ease-out (cubic-bezier(0.16, 1, 0.3, 1)), staggered product, freelance, career, career branch; reduced motion shows them drawn.

### Vertical Route List (signature)
The section body pattern described under Layout: a line-coloured 7px spine, ringed station dots, condensed station titles with muted meta beneath.

## Do's and Don'ts

### Do:
- **Do** give every new section or list a line: put `data-line` on it, run its items beside the 7px spine with ringed station dots, and lead its heading with the matching line bullet.
- **Do** make the primary action a full line-colour signboard plate in the colour of the audience it serves.
- **Do** use Barlow Condensed for anything scanned and Barlow for sentences.
- **Do** define every new colour token twice, day in `:root` and night in `:root[data-theme="dark"]`.
- **Do** use the authored arrow partial (right, out, down, left) for directional cues.
- **Do** keep motion to the single route draw and to short state transitions (0.15–0.25s); respect reduced motion.

### Don't:
- **Don't** use signal yellow for anything except the "Now" marker.
- **Don't** use a line colour on content that does not belong to that line, or as a generic success, error or highlight colour.
- **Don't** add shadows to enamel surfaces (signboards, panels, keys, boards); only paper and screenshots lift.
- **Don't** add entrance animations, scroll reveals or a second animated moment.
- **Don't** return to the dark developer-portfolio pattern: hero greeting, tech-badge cloud, equal project cards.
- **Don't** put small uppercase labels above headings; uppercase lives only on display titles and board row labels.

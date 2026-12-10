---
name: BetterDavaoCity
description: An independent guide to Davao City services, set as open ruled sections on a civic board in logo navy and navy.
colors:
  logo-navy: '#0d2859'
  logo-navy-deep: '#061a3f'
  logo-navy-ink: '#040e24'
  logo-navy-bright: '#2c4d8c'
  logo-navy-rule: '#5673ae'
  logo-navy-light: '#8aa0cc'
  logo-mist: '#dce4f2'
  logo-wash: '#eef2f9'
  board-navy: '#0b1f4d'
  night-navy: '#07142f'
  navy-hover: '#142755'
  navy-slate: '#1f3260'
  navy-dim: '#34456e'
  navy-muted: '#4a5a80'
  navy-rule: '#c9d3ea'
  navy-hairline: '#e3e9f6'
  navy-wash: '#f3f6fc'
  golden-time: '#d4af37'
  hotline-red: 'oklch(57.7% 0.245 27.325)'
  hotline-red-deep: 'oklch(50.5% 0.213 27.518)'
  thread-red: '#9b2d20'
  thread-amber: '#e0a030'
  thread-green: '#5b7f2a'
  thread-orchid: '#c2577f'
  thread-teal: '#2a7f86'
  thread-indigo: '#2b3a8a'
  thread-black: '#1b1b1b'
  thread-slate: '#5d6b7a'
  thread-moss: '#2f6b45'
  thread-rust: '#c4561c'
  thread-husk: '#6b6f24'
  white: '#ffffff'
typography:
  display:
    fontFamily: "'Figtree', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: '3rem'
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: '-0.025em'
  display-phone:
    fontFamily: "'Figtree', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: '2.5rem'
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: '-0.025em'
  headline:
    fontFamily: "'Figtree', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: '3rem'
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: '-0.025em'
  figure:
    fontFamily: "'Figtree', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: '1.875rem'
    fontWeight: 700
    lineHeight: 1
    letterSpacing: '-0.01em'
    fontFeature: '"tnum"'
  section-title:
    fontFamily: "'Figtree', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: '1.5rem'
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: '-0.015em'
  title:
    fontFamily: "'Figtree', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: '1.125rem'
    fontWeight: 700
    lineHeight: 1.375
  lead:
    fontFamily: "'Figtree', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: '1.125rem'
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "'Figtree', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: '1rem'
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: '"tnum"'
  slug:
    fontFamily: "'JetBrains Mono', ui-monospace, 'SFMono-Regular', monospace"
    fontSize: '0.75rem'
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: '0.08em'
    fontFeature: '"tnum"'
rounded:
  none: '0px'
  sm: '4px'
  pill: '9999px'
spacing:
  head-top: '14px'
  head-bottom: '12px'
  row-y: '16px'
  card-padding: '20px'
  card-gap: '16px'
  section-gap: '56px'
  section-gap-phone: '40px'
  gutter-phone: '20px'
  gutter-tablet: '32px'
  gutter-desktop: '48px'
  container-max: '1408px'
components:
  section-head:
    textColor: '{colors.board-navy}'
    typography: '{typography.section-title}'
    rounded: '{rounded.none}'
    padding: '14px 0 12px'
  button-primary:
    backgroundColor: '{colors.logo-navy}'
    textColor: '{colors.white}'
    rounded: '{rounded.sm}'
    padding: '0 20px'
    height: '48px'
  button-primary-hover:
    backgroundColor: '{colors.logo-navy-deep}'
  button-secondary:
    backgroundColor: '{colors.white}'
    textColor: '{colors.board-navy}'
    rounded: '{rounded.sm}'
    padding: '0 20px'
    height: '48px'
  button-secondary-hover:
    backgroundColor: '{colors.logo-mist}'
  button-search:
    backgroundColor: '{colors.board-navy}'
    textColor: '{colors.white}'
    rounded: '{rounded.sm}'
    padding: '0 28px'
    height: '52px'
  button-search-hover:
    backgroundColor: '{colors.navy-hover}'
  input-search:
    backgroundColor: '{colors.white}'
    textColor: '{colors.board-navy}'
    typography: '{typography.body}'
    rounded: '{rounded.sm}'
    padding: '0 12px 0 40px'
    height: '52px'
  header-search:
    backgroundColor: '{colors.white}'
    textColor: '{colors.board-navy}'
    typography: '{typography.body}'
    rounded: '{rounded.sm}'
    padding: '0 12px'
    height: '44px'
  header-search-button:
    backgroundColor: '{colors.board-navy}'
    textColor: '{colors.white}'
    size: '44px'
  header-search-button-hover:
    backgroundColor: '{colors.navy-hover}'
  quick-link:
    backgroundColor: '{colors.white}'
    textColor: '{colors.logo-navy-deep}'
    rounded: '{rounded.pill}'
    padding: '0 16px'
    height: '40px'
  quick-link-hover:
    backgroundColor: '{colors.logo-navy}'
    textColor: '{colors.white}'
  topic-card:
    backgroundColor: '{colors.white}'
    textColor: '{colors.board-navy}'
    rounded: '{rounded.sm}'
    padding: '20px'
  tab:
    backgroundColor: '{colors.white}'
    textColor: '{colors.board-navy}'
    rounded: '{rounded.none}'
    height: '48px'
  tab-selected:
    backgroundColor: '{colors.logo-navy}'
    textColor: '{colors.white}'
  text-size-option:
    backgroundColor: '{colors.white}'
    textColor: '{colors.board-navy}'
    size: '44px'
    height: '40px'
  text-size-option-active:
    backgroundColor: '{colors.board-navy}'
    textColor: '{colors.white}'
  hotline-call:
    backgroundColor: '{colors.white}'
    textColor: '{colors.hotline-red-deep}'
    rounded: '{rounded.sm}'
    padding: '4px 12px'
  hotline-featured:
    backgroundColor: '{colors.hotline-red}'
    textColor: '{colors.white}'
    rounded: '{rounded.sm}'
    padding: '20px'
  hotline-featured-hover:
    backgroundColor: '{colors.hotline-red-deep}'
  step-marker:
    backgroundColor: '{colors.board-navy}'
    textColor: '{colors.white}'
    rounded: '{rounded.sm}'
    size: '1.875rem'
  step-marker-last:
    backgroundColor: '{colors.golden-time}'
    textColor: '{colors.board-navy}'
  view-toggle-option:
    backgroundColor: '{colors.white}'
    textColor: '{colors.board-navy}'
    padding: '0 12px'
    height: '40px'
  view-toggle-option-pressed:
    backgroundColor: '{colors.board-navy}'
    textColor: '{colors.white}'
  notice-panel:
    backgroundColor: '{colors.logo-wash}'
    textColor: '{colors.navy-hover}'
    rounded: '{rounded.sm}'
    padding: '16px 20px'
---

# Design System: BetterDavaoCity

## Overview

**Creative North Star: "The Posted Board"**

The site is a ruled civic board, and each section on it is open, not boxed. A section starts with a 3px navy rule. Under the rule sit the section's own heading in bold Figtree and, when there is something to count, one measured slug on the right. The rows below are split by 1px pale navy rules, and the list ends in one more. Sections sit inside one 88rem container. The home lead is a full-bleed Navy Wash band that holds the page's question, its search and pill quick links, and closes on Davao's real skyline, Mount Apo from the Coastal Road. Every inner page opens on a full-bleed Logo Navy band with its title. On the home page, whole sections sometimes sit on a full-bleed pale tint so the page alternates white and tinted. Hierarchy comes from scale contrast and weight, not from colour, depth or ornament.

The board is civic, not newspaper costume. There is no serif, there are no columns of body text and there is no fake newsprint. It is also not a hero banner over a grid of tiles. The look is flat civic tech: Figtree for everything people read, JetBrains Mono only for things that were measured, like counts, figures, phone numbers and dates. Davao's own colour comes in as data: each service topic keeps one small swatch, taken mostly from the artwork "Davao's Golden Time of 2021".

The audience is residents on cheap phones and slow data, including seniors and readers with low literacy. Density is moderate, tap targets are at least 44px, every figure uses tabular digits, and every type size is set in rem so the A / A+ / A++ switch scales the whole page.

**Key Characteristics:**

- Sections are open: a 3px navy rule and the section's real heading, then rows split by 1px pale navy rules.
- Logo navy, the logo's own colour (#0d2859), is the core colour: the inner page heads and the only action colour. It replaced royal blue on 2026-12-11.
- Flat: no shadows, no gradients. Corners are 4px or less, apart from the hero's pill quick links.
- Section tints are full-bleed bands for whole sections, used sparingly.
- JetBrains Mono slugs are for measured data only.
- Gold appears in three places at most. Topic colours appear only as 10px squares.
- The hotline bar is always visible at the top: Night Navy, with the 911 call in red.
- Davao is the Durian Capital of the Philippines, and the board carries it in two fixed places only: the husk mark in the footer and the Agriculture swatch. There is no durian copy on the site.
- The home lead closes on Davao's real skyline as seen from the Davao City Coastal Road: Davao Gulf, Mount Apo and Talomo, and the city's own shore, drawn from elevation data.

## Colors

Two navies do the work, both close to the logo: Logo Navy is for acting and the inner page heads, Board Navy for structure and ink. White is the ground, a gold thread is the rare highlight, the topic swatches are data, and the durian is the city's own fruit, held to two places.

### Primary

- **Logo Navy** (logo-navy): the logo's colour. It fills the inner page heads, the selected verb tab and the main buttons ("Report a mistake", a guide's action). It carries white text at 14:1. Link text (Logo Navy Deep) sits close to body navy, so links are always underlined: the underline, not the hue, marks them. Hover is shown the same way: the underline thickens to 2px (`hover:decoration-2`), since a colour change alone no longer shows. Unlined targets (phone numbers) gain an underline on hover, and desktop nav links a Navy 200 bar.
- **Logo Navy Deep** (logo-navy-deep): link text ("Explore", "All services and guides", the source link), topic-card titles on hover, the text of a hovered quick link, and the hover state of the main button.
- **Logo Navy Ink** (logo-navy-ink): link hover.
- **Logo Navy Bright** (logo-navy-bright): the 2px keyboard focus ring on light surfaces.
- **Logo Navy Rule** and **Logo Navy Light** (logo-navy-rule, logo-navy-light): Logo Navy Light is the 1px border of the hero's pill quick links.
- **Logo Mist** and **Logo Wash** (logo-mist, logo-wash): hover fills for tabs, menu items and district links, search highlights and text selection. Logo Wash is also the full-bleed band behind "Spotted something wrong?", the guide's independence notice panel and the blockquote ground.

### Secondary

- **Board Navy** (board-navy): the 3px rule that opens every section, page header and guide, body text (the `body` colour), headings, the Search buttons, the border of the header search and other controls, the active text-size option, guide step squares and guide list bullets, and the border of a hovered topic card.
- **Night Navy** (night-navy): the hotline bar and the footer ground only.
- **Navy Hover** (navy-hover): hover on the Search buttons, and the text colour of notices, blockquotes and table cells.
- **Navy Slate, Navy Dim, Navy Muted** (navy-slate, navy-dim, navy-muted): secondary text, from descriptions down to slugs. Navy Slate also draws the rules inside the footer. Navy Muted is the lightest navy used for text and is the colour of a section head's slug.
- **Navy Rule** (navy-rule): the 1px rules between rows, at the end of every list, inside tab grids and figure grids, the info-strip baseline, and the resting border of a topic card.
- **Navy Hairline** (navy-hairline): the rule above a topic card's footer, and row dividers in menus.
- **Navy Wash** (navy-wash): the full-bleed band behind "Browse by topic" on the home page, the open submenu in the mobile menu and table head rows.

### Tertiary

- **Golden Time** (golden-time): a 3px underline under the active nav item, a 3px inset rule on the hero Search button's hover, and the square of the last guide step. Nowhere else.
- **Hotline Red** and **Hotline Red Deep** (hotline-red, hotline-red-deep): the 911 call button and chip in the hotline bar (white text, Hotline Red Deep on hover), the 911 block on the Hotlines page, the small phone icon beside each hotline number and "Call a hotline" links. They are never used for errors or emphasis.

### Data swatches

- **Thread colours** (thread-red, thread-amber, thread-green, thread-orchid, thread-teal, thread-indigo, thread-black, thread-slate, thread-moss, thread-rust, thread-husk): one per service topic, mapped in `src/lib/threads.ts`. The first seven come from the artwork. Slate, moss and rust were added so that every topic has a colour of its own, and they were not sampled from the artwork. Husk is the durian husk's olive and belongs to Agriculture & Fisheries (2026-12-11), which leaves thread-green unassigned for the next new topic. A new topic gets a new entry; the fallback is indigo.

### Durian

Davao is the Durian Capital of the Philippines (added 2026-12-11). The fruit enters the board as one mark and one swatch, each in a fixed place, never as copy or ornament elsewhere.

- **Husk green** (thread-husk): the husk's olive, the Agriculture swatch.
- **Husk mark** (`public/durian-mark.svg`, generated by `scripts/durian-mark.js`): the fruit drawn as flat facets, never gradients. Pyramid thorns are set over an egg-shaped husk and drawn back to front, so they crowd toward the edges and the fruit reads round; each thorn face takes one of four navy tones (Navy 900, 800, 700, 600) from a light at the upper left, under a two-tone stalk and collar. The tones sit just above Night Navy, so the fruit stays quiet behind the footer links (Navy Rule link text stays above 6:1 on its lightest face). It is a lazy `<img>`, 20rem tall (24rem from lg), anchored past the footer's bottom-right edge, behind the text and hidden from assistive tech.

### Neutral

- **White** (white): the board's ground, topic cards, the text on the Logo Navy page heads and the 911 block, and the search fields.

### Named Rules

**The One Action Colour Rule.** Anything that you can press and that leads somewhere is Logo Navy: a solid Logo Navy fill (buttons, the selected tab, a hovered pill) or underlined Logo Navy Deep text (links). Gold, red and the topic swatches never mark an action, apart from hotline calls.

**The Three Golds Rule.** Gold appears in the active nav underline, the hero Search button's hover rule and the last guide step. A fourth use needs a design decision first.

**The Swatch Is Data Rule.** A topic colour is only ever a 10px square beside the topic's name or its mono topic label. It is never a fill, a band, a border or a text colour.

**The Red Means Call Rule.** Hotline red is only for hotline actions: the 911 button in the hotline bar, the 911 block, phone icons and "Call a hotline" links. It is never a whole band, so the 911 call is the one red thing at the top of every page.

**The Tint Is A Band Rule.** A tinted ground (Navy Wash or Logo Wash) behind a whole section runs full-bleed, edge to edge, as a band. It is used sparingly, so that the page alternates white and tinted sections, and it is never drawn as a box around a section. The home lead (Navy Wash) and the one strong band, Logo Navy, on every inner page head run full-bleed the same way, never as a contained box. A small aside inside a section may sit on Logo Wash with a 1px Navy Rule border and 4px corners: the "Can't find your topic?" tile at the end of the topic grid, and the guide's independence notice.

**The Two Durians Rule.** The durian shows in two places: the husk mark in the footer and the Agriculture swatch. A third needs a design decision first. Tried on 2026-12-11 and dropped at the user's call: a cream section band behind the Melting Pot (the warm tint did not sit with the blue board), a husk-green thorn row on a blue footer rule, and a thorn-cut footer edge (replaced by the skyline). The husk mark is the footer's only image. The site does not print "Durian Capital" as a claim.

## Typography

**Display Font:** Figtree (with ui-sans-serif, system-ui), self-hosted variable woff2 in `public/fonts`
**Body Font:** Figtree
**Label/Mono Font:** JetBrains Mono (with ui-monospace, SFMono-Regular), self-hosted, through the `slug` utility and phone numbers only

**Character:** Bold, slightly tight Figtree carries the voice, friendly but firm. Small uppercase JetBrains Mono, widely tracked, reads like figures on a data desk: it marks what was counted or measured, and the short column heads of data (fact labels, table heads, footer columns), never a label above a heading. The body sets tabular figures site-wide, so counts, fees and phone numbers line up.

### Hierarchy

- **Display** (700, 2.5rem on phones as `display-phone`, 3rem from md; line-height 1.05; -0.025em; max 11ch, widening to 14ch from lg): the home lead's question only.
- **Headline** (700, 1.875rem on phones, 3rem from md; line-height 1.1; -0.025em; max 22ch): the h1 of every inner page and of every guide.
- **Figure** (700, 1.5rem on phones, 1.875rem from lg; line-height 1; tabular figures): "Davao at a glance" values, with the label in 1rem semibold below.
- **Section title** (700, 1.25rem on phones, 1.5rem from md; line-height 1.25; -0.015em): the heading in a section head. Guide h2s use 1.5rem, then 1.875rem from md.
- **Title** (700, 1.125rem): topic-card titles, ruled-row titles and office names. Task rows use the same size at 600.
- **Lead** (400, 1.125rem to 1.25rem, line-height 1.625, max 46 to 62ch): the opening paragraph of a page or section.
- **Body** (400, 1rem, line-height 1.5, tabular figures): descriptions are 0.875rem at line-height 1.625. Guides cap lines at 72ch.
- **Slug** (JetBrains Mono 500, 0.75rem, 0.08em tracking, uppercase, tabular figures): counts ("4 GUIDES"), figures, topic names under tasks, datelines, exchange rate and time, the column headings in the footer, fact labels, the hero's bottom line ("10 topics · 16 guides · Independent guide · Not the City Government"), and short inline tags (a search result's type). Hotline numbers on the Hotlines page are JetBrains Mono 500 at 1rem to 1.125rem, in sentence case. Figure notes are Figtree 0.875rem, not mono, so older readers can read them.

Weight 800 is not a heading weight. It is kept only for the white hotline call chips and the large 911 figure. (The wordmark is part of the logo artwork, not set in type.)

### Named Rules

**The Measured Slug Rule.** Mono is for what was measured (counts, figures, numbers and dates) and for short inline tags that sit beside what they label (a topic name under a task, a search result's type). It never sits above a heading as a label or kicker. A section's title is the heading itself, set in Figtree.

**The Rem Rule.** Every type size is in rem, because the text-size switch changes the root size to 112.5% (A+) or 125% (A++). Pixel font sizes break the switch.

**The Scale Not Colour Rule.** Hierarchy comes from size and weight. Headings and body share Board Navy; actions are set apart by a Logo Navy fill or an underline, not by hue alone.

**The Bold Not Black Rule.** Headings are 700. Size and tight tracking make them strong; 800 stays with the hotline figures.

## Layout

One container for the whole site: full width up to 88rem (1408px), centred, with 1.25rem side padding on phones, 2rem from 640px and 3rem from 1024px. Tinted section bands, the home lead and the page-head bands run full-bleed outside the container, and the container sits inside them, so their text lines up with the sections below.

The home page opens on a full-bleed Navy Wash band (2rem of padding above and below on phones, 2.5rem from md, 3rem from lg). Inside it, from lg, a two-column grid (1.15fr / 1fr, 3rem gap): the question, greetings, search and pills on the left, and the "I want to…" task panel on the right, a white panel with a 1px Navy Rule border and 4px corners. Below lg the panel stacks under the search. From lg the left column stretches to the panel's height, so the slug row lines up with the panel's foot.

The band's text is Board Navy (the lead paragraph Navy 700, the greetings Navy 600, the bottom slug row Navy Muted over a Navy Rule line). The band closes on the Mount Apo skyline (see Skyline). Its one pattern is the map of Davao City's 182 barangays (see Barangay map): no mark sits behind the text, and there is no other texture or pattern. Below, sections are stacked with 2.5rem gaps on phones and 3.5rem from md. A tinted band adds the same 2.5rem / 3.5rem of padding above and below its content. On the home page "Browse by topic" sits on a Navy Wash band and "Spotted something wrong?" on a Logo Wash band; the sections between stay white, so the page alternates.

Inside a section the rows are ruled, not boxed. Rows run to the section's edges with no side padding, use 0.875rem to 1rem of vertical padding, and are at least 64px tall when they are tappable (dense rows in side columns: at least 44px; see Ruled List). "Davao at a glance" is 2 columns on phones and 4 from lg, and the verb tabs are a fixed 3 × 2 grid. Two-column ruled lists (from md) are separated by a 2.5rem column gap, not a rule. Topic cards are a grid of 1 column, 2 from 640px and 3 from lg, with 0.75rem gaps (1rem from md). On the Hotlines page each row has the office in an 18rem left column (from md) and its numbers wrapping across the rest of the row.

On phones, the hotline bar becomes a full-width red 911 button over three city numbers in white, with "View all hotlines" under them (three columns while the bar is at least 19rem wide, so a 360px phone at default size keeps them in a row; narrower, as at A++, each number gets its own row with the label on the left), the masthead keeps the logo and a Menu button, the header search moves to the top of the mobile menu, and the white task panel stacks under the search.

## Elevation & Depth

The board is flat. There are no drop shadows and no colour gradients anywhere. Depth comes from three things only: a solid colour field (logo navy for the page heads, hotline red for the 911 block, night navy for the hotline bar and the footer), 1px and 3px navy rules, and pale full-bleed tints for whole sections. The two inset shadows in the code (the gold nav underline and the gold Search hover rule) are drawn rules, not depth. The page head's Logo Navy band is painted out to the screen edges by a border image whose `conic-gradient` has a single solid stop, so it never widens the page; it is a flat fill, not a gradient and not depth. The home skyline is flat layers of colour, not depth either.

### Named Rules

**The Pinned Flat Rule.** A section is pinned flat to the board. If something needs to stand out, give it a rule, a tinted band or a solid field. Never lift it.

## Shapes

Corners are square or nearly square. Section heads, rows, bands and tabs have no radius. Controls and small surfaces use 4px: the home task panel, buttons, the search fields, the tab grid, the text-size group, the Menu button, dropdowns, hotline call buttons, topic cards, the 911 block and the notice panel. Lines are drawn with rules: a 3px Board Navy rule opens each section and guide, 1px Navy Rule lines split rows and close lists, and the footer opens on its Night Navy band with no rule. The 10px topic swatch is a hard square. Guide step numbers sit in 4px-radius squares, and guide list bullets are 6px hard squares.

### Named Rules

**The One Pill Rule.** The hero's quick links are the one sanctioned exception to the 4px corner limit: they are fully rounded pills, chosen by the user from their reference. No other element is a pill.

## Components

### Section Head (signature)

The head of every open section (`SheetBand`, `sheet-band` utility).

- **Shape:** a 3px Board Navy rule across the full width of the section, then 0.875rem above and 0.75rem below the heading, with no side padding and no fill.
- **Content:** the section's own h2 or h3 on the left in Board Navy Figtree bold (1.25rem, 1.5rem from md). Optionally, one measured slug on the right in Navy Muted (for example "10 TOPICS · 16 GUIDES"), baseline-aligned. It wraps, so on narrow screens or large text the slug drops under the heading.
- **Below:** rows split by 1px Navy Rule lines, and a 1px Navy Rule line closing the list. No box, no side rules.
- **Never:** a label above the heading, a second slug, or a section number. The §01 / §02 numbers in the original direction were dropped on purpose, because section numbers and eyebrows are banned by the craft floor.

### Buttons

- **Shape:** 4px corners, at least 48px tall, Figtree bold.
- **Primary:** Logo Navy with white text, padding 0 1.25rem. Hover turns it Logo Navy Deep.
- **Secondary:** white with a 1px Board Navy border and navy text. Hover fills it with Logo Mist.
- **Search:** Board Navy with white text, joined to the right edge of the field (4px only on its outer corners), 52px tall. Hover turns it Navy Hover and, in the hero, adds a 3px gold inset rule at the bottom.
- **Text links as actions:** Logo Navy Deep, semibold, underlined with a 4px offset, at least 44px tall, often ending in an arrow icon.

### Quick Links (pills)

A wrapping row of the pages residents reach for most, under the hero search (`QUICK_LINKS` in `Hero`).

- **Shape:** fully rounded pills, at least 40px tall, padding 0 1rem, 0.5rem apart.
- **Style:** a 1px Logo Navy Light border, a white fill and Logo Navy Deep Figtree semibold 0.875rem text, so they stand off the Navy Wash band and its barangay map.
- **Hover:** a solid Logo Navy fill and border with white text.

### Inputs / Fields

- **Hero search:** a flat white field, 52px tall, square on its right with 4px left corners, a navy-muted magnifier icon at 14px from the left, and 1rem navy text. A 1px Board Navy border (none on the right, where the Search button joins it) sets it off the Navy Wash band; its focus ring is a 2px Logo Navy Bright outline.
- **Header search:** from lg, a white field in the masthead between the links and the text-size control, 44px tall, 9rem to 20rem wide, with a 1px Board Navy border and 4px corners. A 44px Board Navy icon button with a white magnifier sits flush on its right and turns Navy Hover on hover. The field's focus ring is a 2px Logo Navy Bright outline inset. It also opens the mobile menu. It sends the query to the search results page.
- **Results dropdown:** white, 1px Board Navy border, 4px corners. Rows show a swatch, the name, the topic in a slug, and the type in a Logo Navy Deep slug. The active row is Logo Wash.
- **Search again (results page):** on white ground, the field and its button sit in one box with a 1px Board Navy border and 4px corners, at most 36rem wide. The field is 48px tall. The Search button is Board Navy with white bold text and turns Navy Hover on hover.

### Topic Cards

The topic index on the home page and on /services (`ServicesSection`).

- **Shape:** white cards with a 1px Navy Rule border and 4px corners, padding 1.25rem, all the same height in a row.
- **Content:** the 10px swatch beside the topic title (Figtree bold 1.125rem, Board Navy), then the description (0.875rem Navy Slate, line-height 1.625). A footer under a 1px Navy Hairline rule holds the guide count as a slug on the left ("4 GUIDES", or "BEING WRITTEN" in Navy Muted) and "Explore →" in Logo Navy Deep semibold on the right.
- **Hover:** the border turns Board Navy, the title turns Logo Navy Deep, "Explore" is underlined, and the arrow moves 2px to the right (not with reduced motion).

### Verb Tabs

A 3 × 2 grid of tabs under the "I want to…" head, which sits in the white task panel on the lead band without its own 3px rule, in a 1px Board Navy box with 4px corners and ruled inside in Navy Rule. Unselected tabs are white with navy semibold text and turn Logo Wash on hover. The selected tab is solid Logo Navy with white text. They follow WAI-ARIA tabs (arrow keys, Home and End). Every verb's panel is laid out in the same grid cell and only the selected one is visible (the others are `visibility: hidden`, so they are out of the tab order and the accessibility tree). The panel therefore always takes the height of the tallest verb, and the lead band keeps one height whichever tab is picked; a verb with fewer tasks leaves white space under its rows. The Report verb fills that space with the Davao City Reports numbers as `tel:` links (from `src/data/hotlines.ts`), under the line "Or call or text Davao City Reports:". The block is found by the hotline's `id: 'reports'`, not its label.

### Task Rows

A three-column grid under the tabs: a 10px swatch, the task title (Figtree semibold 1.125rem), then a Logo Navy arrow. Below the title is the guide's one-line description (0.875rem Navy Slate, from 640px up only) and then the mono topic slug. Rows are at least 64px tall and closed by 1px Navy Rule lines. Hover turns the title Logo Navy Deep and underlined, and the arrow moves 2px to the right, but not with reduced motion.

### Page Header

The head of every inner page (`PageHeader`): listings, topics, government sections, nested indexes, History, Hotlines and Officials. It has two tones, named by the `tone` prop: `navy` (the default, a Logo Navy band) for pages people browse, and plain for Hotlines and History.

- **Order (navy tone):** breadcrumbs on white, then a full-bleed Logo Navy band holding the page's h1, with 2rem of padding above and below (3rem from md). The band's text lines up with the container. It has no navy rule above it. The band is painted to the screen edges with a border image (`conic-gradient` fill, 0 100vmax outset), which adds no sideways scroll and, unlike a clipped box-shadow, leaves no hairline under the band.
- **Title:** the Headline style in white, balanced, max 22ch.
- **Lead (optional):** 1rem (1.125rem from md) at line-height 1.625 in Logo Wash (primary-50), max 62ch.
- **Meta (optional):** one line of measured mono slugs in primary-100 (counts, dates), wrapping with 1rem gaps. Never a label above the title.
- **Plain tone (Hotlines, History):** no band. A 3px Board Navy rule, then the h1 in Board Navy, the lead in Navy Slate and the meta in Navy Muted, with 1.25rem (1.5rem from md) above the title. Hotlines uses it so the red 911 block below stays the page's only colour field.
- **Guide pages** keep their own white head under a 3px Board Navy rule (see Guide Layout). The rule: Logo Navy heads for pages people browse (listings, topics, Officials; the home page opens on its own light lead instead), white for pages people read or act on (guides, Hotlines, History).

### Ruled List

Rows in an open section (`RuledList`). It sits directly under a Section Head.

- **Row:** a grid of optional swatch, title, then an arrow or a status, with the description and a mono slug line under the title. 1rem of vertical padding and no side padding. Rows are divided by 1px Navy Rule lines, and the list ends in one.
- **Swatch:** the 10px topic square, shown only when the list mixes topics. A list from a single topic has no swatch column.
- **Title:** Figtree bold 1.125rem, Board Navy. On a linked row, hover turns the title Logo Navy Deep and underlined (4px offset), and the Logo Navy arrow moves 2px right. The row gets no fill.
- **Description:** 0.875rem at line-height 1.625 in Navy Slate, max 68ch. **Slug line:** a measured mono slug in Navy Muted.
- **Unlinked rows:** an item that is not written yet is still listed, never linked. Its title is Navy Dim, it has no arrow and no hover, and a mono status ("Guide being written", "Being written") sits at the right in Navy Muted.
- **Columns:** one column, or two from md with a 2.5rem column gap and no rule between them.
- **Dense (side columns):** in the side columns (25% wide, at least 18rem; "More in this topic" on guides, "More offices" on office pages), titles drop to Figtree semibold 1rem and rows to 0.625rem of vertical padding (still at least 44px tall), under a Section Head whose heading is 1.125rem (`dense` on `RuledList` and `SheetBand`).

### Fact Box ("At a glance")

The guide's summary section (`GuideSummary`), placed after the guide's intro and before its first section.

- **Head:** a Section Head titled "At a glance".
- **Facts:** a definition list. Each fact is a row divided by 1px Navy Rule: the label is a mono slug in Navy Muted in a 9rem column (stacked above the value on phones), and the value is Figtree semibold, 1rem (1.125rem from md), Board Navy.
- **Map link:** a fact with `map` (office addresses) gets an "Open in Google Maps" text link under its value: a 16px map pin, the underlined label in Logo Navy Deep semibold 1rem and an up-right arrow, at least 44px tall. The `map` value is a place name checked by hand to land on one pin, not the street address.
- **Footer:** after a 1px Navy Rule line, on white. On the left, a mono "Source" slug beside the source link (Logo Navy Deep, semibold, underlined). On the right, the guide's single action as a primary button with an up-right arrow. On phones the action stacks above the source. A 1px Navy Rule line closes the box.

### Hotlines Page

- **911 block:** a full-width tap-to-call block in Hotline Red with 4px corners and white text, padding 1.25rem (2rem by 1.5rem from md). The label and description sit on the left; a phone icon and the number in Figtree 800 at 3rem (3.75rem from md) sit on the right. Hover turns it Hotline Red Deep. Focus rings inside it are white.
- **Categories:** each is an open section with a Section Head. Rows put the office (title and a Navy Slate description) in an 18rem left column from md. The numbers wrap across the rest of the row as `tel:` links: a small Hotline Red phone icon, then the number in JetBrains Mono 500 at 1rem (1.125rem from md), Board Navy, with a Navy Rule underline that turns Logo Navy Deep on hover. Each link is at least 44px tall.

### Departments Page

The office directory (`DepartmentsPage`).

- **Head:** a Logo Navy Page Header (`tone="navy"`) with the office count and the "Checked" date as meta slugs.
- **Search:** a "Find an office" field (48px tall, 1px Board Navy border, 4px corners, magnifier icon) that filters the list as you type and keeps the query in the URL. Below it, one line linking 911 and all hotlines in Hotline Red Deep, then the sources line.
- **Groups index:** when not filtering, a Section Head "Offices by what they do" over a ruled grid of group links (1 column, 2 from sm, 4 from lg), each with its office count as a mono slug.
- **Office rows:** one Section Head per group with an "N OFFICES" slug, then ruled rows: the office name (Figtree bold 1.125rem) with a Logo Navy arrow, or a "Page being written" status when unlinked; the description; the topic's 10px swatch and name as a slug. From md the phone lines sit in a right column (16rem to 26rem). A linked row is one tap target; its phone links sit above it.
- **No match:** a Section Head echoing the query (at most 40 characters), one sentence of hints, and links to show all offices or see all hotlines.

### Guide Layout

The guide page (`Document`).

- **Head:** breadcrumbs, then a 3px Board Navy rule over the whole content grid. The guide's own h1 (Headline style) opens the article.
- **Title:** a guide's Markdown title ends in " — Davao City" for search results. The `<title>` and meta keep it; the visible h1 and the breadcrumb drop it (`stripCitySuffix` in `src/lib/utils.ts`), since the whole site is about Davao City.
- **Breadcrumbs:** below sm, the trail collapses to one link back to the topic ("← Business and Livelihood"), so a phone does not show the long title twice. The full trail stays for screen readers (`collapseOnPhone` on `Breadcrumbs`).
- **Grid:** one column on phones. From lg, the side column takes 25% of the content width (at least 18rem; 328px at the full 88rem container) and the article takes the rest, with a 3rem gap. Both run edge to edge under the 3px rule, so no empty strip is left at the right. Prose inside the article still caps at 72ch; headings, tables and the fact box use the article's full width. Below lg the article caps at 52rem. Office pages use the same grid. A page with nothing for the side column (no other guides in the topic, or an office with no known group) drops to one column and the article takes the full width, so no empty quarter is left.
- **Side column:** "More in this topic", sticky from lg. A Section Head, then the topic's 10px swatch and its name as a Navy Dim slug, then a single-topic Ruled List of the other guides (unwritten ones unlinked with "Being written").
- **Independence notice:** at the end of the article, a Section Head titled "This is an independent guide" over a Logo Wash panel with 4px corners and 1rem by 1.25rem padding, holding one paragraph and a "Report a mistake" text link.
- **Error state:** a Section Head titled "We couldn't open this page" (max 52rem) with one plain sentence and text links back to the topic and the section.

### Guide Text

Markdown inside a guide.

- **h2:** Figtree bold, 1.5rem (1.875rem from md), opened by a 3px Board Navy top rule with 1rem above the text. Section breaks come from these rules, so horizontal rules in the Markdown are hidden.
- **Steps (ordered lists):** each number sits in a 1.875rem Board Navy square with 4px corners, set in JetBrains Mono 500 at 1rem in white with tabular figures. A 1px Navy Rule line joins each square to the next. The last step's square is Golden Time with Board Navy numerals.
- **Bullets:** 6px Board Navy squares.
- **Line length:** paragraphs, lists and blockquotes cap at 72ch. Headings, tables and the fact box use the full article width.
- **Blockquote:** a flat panel with a 1px Board Navy border on Logo Wash.
- **Tables:** flat, with a 1px Board Navy border. The head row is Navy Wash with mono slug column heads in Navy Slate. Cells are 1rem Navy Hover text with tabular figures, divided by 1px Navy Rule lines, and rows fill with Logo Wash on hover. The first column sticks on horizontal scroll behind a 1px Board Navy rule: it is 12rem on phones and fits its content, up to 22rem, from 40rem up.

### Table / List Toggle

The view switch above every guide table (`TableWithToggle`). Phones open in list view, wider screens in table view.

- **Control:** two joined options, "Table" and "List", each with a 16px icon, in a 1px Board Navy box with 4px corners and a 1px navy divider. Options are 40px tall, Figtree semibold 0.875rem. They use `aria-pressed`.
- **States:** unpressed is white with navy text and turns Logo Wash on hover. Pressed is solid Board Navy with white text.
- **List view:** each table row becomes a definition list between 1px Navy Rule dividers inside a 1px Board Navy top and bottom rule. Column heads become mono dt slugs in Navy Muted (a third of the width from 640px), with values beside them.

### Navigation

- **Hotline bar:** solid Night Navy across the top on every page, matching the footer. The 911 call is the only red in it: a Hotline Red chip (a full-width button on phones) with white Figtree 800 text and 4px corners, turning Hotline Red Deep on hover. City numbers are white, with labels in bold and numbers set as slugs. Focus rings inside it are white. (It was a solid red band until 2026-12-08; the user chose navy so the 911 call stands alone as the red.)
- **Masthead:** white, sticky, with a 1px Board Navy rule below. It holds the logo (`BetterDavaoCity-logo-stacked.svg`, 3.5rem tall, 4rem from lg; where the space left by the Menu button is under 9.5rem, the same image cropped to the mark alone at 3rem), Figtree semibold links in Navy Slate that turn Logo Navy on hover, a gold 3px underline on the active link, and dropdowns with a 1px navy border and 4px corners. From lg the header search and the text-size control sit on the right. The "Independent guide / Not the City Government" line lives in the hero's bottom slug row at every width, not in the masthead.
- **Text-size control:** three joined 44 × 40px options (A, A+, A++) in a 1px navy box with 4px corners. The active option is solid Board Navy.
- **Info strip:** a white row of slugs under a 1px Navy Rule line: the exchange rate (rotating, with a pause button), the temperature and Philippine time.
- **Skyline (home lead):** the home lead closes on an inline SVG (`Skyline`, generated into `src/components/layout/Skyline.tsx`), the view from the seawall of the Davao City Coastal Road at Times Beach, standing (2m eye height), turned 14° left of Mount Apo so the open gulf fills the left: the shore curving out toward Talomo, Apo and Talomo right of centre, the hills of Calinan and Marilog to the right. The script walks from the road to the last land before the water, so the viewer stands on the seawall. It is computed from Mapzen Terrain Tiles (USGS SRTM) by `scripts/apo-skyline.js`, never drawn by hand: change the view there and re-run it. Each layer is a Tailwind navy text colour painted through `fill="currentColor"`, so it follows the tokens. Five flat layers, far to near: Navy 300 for the far range with Apo and Talomo, Navy 500 for ridges within 22km, Navy 800 for hills within 9km, a Navy 200 strip for the open gulf, and the shore's own ground within 2km in Night Navy, the darkest front, which eases down into the water where the coast ends. Heights are exaggerated about 4.5 times so the range reads on a wide strip. Its sky is the lead band's Navy Wash: the strip sits inside the band, so no seam shows between them. It is full width at its own aspect from lg; below that it is 5rem (7rem from sm) tall and crops the sides around Apo (the SVG is anchored 60% across). It has no caption: a caption in the sky collided with the summits at mid widths, so its data and the barangay map's are credited in the footer instead. In forced-colours mode it is hidden (`forced-colors:hidden`), since every layer would flatten into one block. The footer carried the same skyline until 2026-12-11; it now appears only here.
- **Barangay map (home lead):** the lead's one pattern is `public/davao-barangays.svg`, the outlines of Davao City's 182 barangays, north-up (Web Mercator), generated by `scripts/davao-barangays.js` from faeldon/philippines-json-maps pinned to one commit (2026-3q PSGC). The shapes are NAMRIA and PSA boundaries from OCHA's COD-AB, licensed CC BY-IGO, credited in the footer; the script stops if the count is not 182. One 1px non-scaling Navy 200 line on the Navy Wash band, faint enough that text over it stays easy to read. It is a decorative `<img>`, 118% of the band's height, anchored to the band's bottom edge at 7% from the left: the coast and downtown's small barangays sit behind the Coastal Road skyline, and the rural north (Marilog, Paquibato) runs up behind the question, cropped at the top. It shows the city's scale without claiming it: the outlines are PSA's survey boundaries, so they total about 2,117 km², not the official land area. It is the only pattern on the board; sections, cards and inner page heads stay plain. Real elevation contours were tried on 2026-12-11 and dropped at the user's call.
- **Footer:** Night Navy, with no top rule. The husk mark sits in a clipped layer behind the content. It opens with the white logo (`BetterDavaoCity-logo-stacked-white.svg`, 4rem tall). Column headings are white slugs over a 1px Navy Slate rule. Links are Navy Rule colour, turn white on hover, and are at least 44px tall. Under the copyright, small text credits the live data (Exchange Rate API, Open-Meteo) and the home artwork's data: the skyline's USGS SRTM elevation via Mapzen Terrain Tiles, and the barangay map's NAMRIA and PSA boundaries via OCHA, with the CC BY-IGO licence linked and the map noted as simplified.

## Do's and Don'ts

### Do:

- **Do** open every section with a 3px Board Navy rule and the section's real heading, and add a measured slug only when there is a count.
- **Do** leave sections open: split rows with 1px Navy Rule lines and end each list with one.
- **Do** put a tint behind a whole section only as a full-bleed band (Navy Wash or Logo Wash), and use it sparingly so the page alternates.
- **Do** use Logo Navy for every action and Board Navy for structure and text.
- **Do** set mono slugs only for measured data: counts, figures, offices, numbers, dates and footer column headings.
- **Do** give each topic exactly one thread colour, shown as a 10px square, and add new topics to `src/lib/threads.ts`.
- **Do** set every font size in rem and keep tap targets at least 44px.
- **Do** keep the hotline bar, with its red 911 call, visible on every page and breakpoint.
- **Do** add new colour tokens to `@theme` in `src/index.css`. There is no `tailwind.config.js`.

### Don't:

- **Don't** use box shadows or gradients, and don't round corners past 4px, apart from the hero's pill quick links.
- **Don't** box a section, fill a section head with navy, or draw a 1px navy frame around a list.
- **Don't** put a tint behind a section as a box inside the container.
- **Don't** set headings at 800; headings are 700.
- **Don't** put a mono label, kicker or eyebrow above a heading, and don't number sections (§01, §02).
- **Don't** use gold outside its three places, and don't make a gold button.
- **Don't** use a thread colour as a fill, band, border or text colour, and don't bring back the woven band.
- **Don't** use hotline red for errors, alerts or emphasis.
- **Don't** add a serif, columns of body text or newsprint texture.
- **Don't** use the durian outside its two places: no thorn edges, no husk-green rules, no durian icons, no durian-cream band, no husk green as text or an action, and no "Durian Capital" claim in copy.
- **Don't** show government office logos or seals on office pages or in the directory (decided 2026-12-08): they make an independent guide look official. Offices are known by name and acronym.
- **Don't** add to the home page an A–Z index, a language switcher, sources or "Needs verification" stamps, or a Latest updates list.

## Status

This system was recorded from the shell (hotline bar, masthead, info strip, footer) and the home page, then extended by the listing and guide layout pass (services and government listings, topic and section pages, search results, the guide page) and by the Officials, Hotlines and History layout pass. On 2026-12-08 the user approved the open-section restyle: section heads replaced the navy sheet bands and boxed sheets, Figtree and JetBrains Mono replaced Inter and Roboto Mono, and the header search, pill quick links, topic cards, the Hotlines layout and the home page's tinted bands were added. The gold "Needs verification" stamp is not part of this system. On 2026-12-11 the user approved the Davao layer: the logo's navy (#0d2859) replaced royal blue as the core colour, the home lead became a light Navy Wash band closing on the Mount Apo skyline (replacing the eagle mark), the faceted durian joined the footer, the map of the 182 barangays became the lead's pattern, and the durian husk became the Agriculture swatch.

Open items, not rules:

- Guide H2s are not numbered (decided 2026-12-08; numbers removed from 14 guides). The steps list carries any order a guide needs.
- The home topic grid leaves one orphan card at lg (10 topics in 3 columns).

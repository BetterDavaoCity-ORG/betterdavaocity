---
name: BetterDavaoCity
description: An independent guide to Davao City services, posted like sheets on a ruled civic board in royal blue and navy.
colors:
  royal-blue: '#1d4ed8'
  royal-blue-deep: '#1a3fb0'
  royal-blue-ink: '#132a6b'
  royal-blue-bright: '#2f5fe3'
  royal-blue-rule: '#5b82ef'
  royal-blue-light: '#8eabf8'
  royal-mist: '#dbe5ff'
  royal-wash: '#eef3ff'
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
  white: '#ffffff'
typography:
  display:
    fontFamily: "'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: '4rem'
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: '-0.03em'
  figure:
    fontFamily: "'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: '1.875rem'
    fontWeight: 700
    lineHeight: 1
    letterSpacing: '-0.01em'
    fontFeature: '"tnum"'
  band-title:
    fontFamily: "'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: '1.125rem'
    fontWeight: 700
    lineHeight: 1.375
  title:
    fontFamily: "'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: '1.125rem'
    fontWeight: 700
    lineHeight: 1.375
  lead:
    fontFamily: "'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: '1.125rem'
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: '1rem'
    fontWeight: 400
    lineHeight: 1.5
  slug:
    fontFamily: "'Roboto Mono', ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: '0.75rem'
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: '0.04em'
    fontFeature: '"tnum"'
rounded:
  none: '0px'
  sm: '4px'
spacing:
  band-y: '10px'
  band-x: '16px'
  row-y: '16px'
  row-x: '20px'
  section-gap: '56px'
  section-gap-phone: '40px'
  gutter-phone: '20px'
  gutter-tablet: '32px'
  gutter-desktop: '48px'
  container-max: '1280px'
components:
  sheet-band:
    backgroundColor: '{colors.board-navy}'
    textColor: '{colors.white}'
    typography: '{typography.band-title}'
    rounded: '{rounded.none}'
    padding: '10px 16px'
  button-primary:
    backgroundColor: '{colors.royal-blue}'
    textColor: '{colors.white}'
    rounded: '{rounded.sm}'
    padding: '0 20px'
    height: '48px'
  button-primary-hover:
    backgroundColor: '{colors.royal-blue-deep}'
  button-secondary:
    backgroundColor: '{colors.white}'
    textColor: '{colors.board-navy}'
    rounded: '{rounded.sm}'
    padding: '0 20px'
    height: '48px'
  button-secondary-hover:
    backgroundColor: '{colors.royal-mist}'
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
  tab:
    backgroundColor: '{colors.white}'
    textColor: '{colors.board-navy}'
    rounded: '{rounded.none}'
    height: '48px'
  tab-selected:
    backgroundColor: '{colors.royal-blue}'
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
  fact-box-footer:
    backgroundColor: '{colors.navy-wash}'
    textColor: '{colors.navy-slate}'
    padding: '16px 20px'
---

# Design System: BetterDavaoCity

## Overview

**Creative North Star: "The Posted Board"**

Every section of the site is a sheet pinned to a ruled civic board. A sheet opens with a navy band that carries the section's own heading and, when there is something to count, one measured slug on the right. Under the band the sheet is flat white (or a pale blue wash for quiet sheets) and boxed with 1px navy rules. Sheets sit in a strict grid inside one 80rem container. The lead sheet is solid royal blue and holds the page's question and its search. Hierarchy comes from scale contrast and weight, not from colour, depth or ornament.

The board is civic, not newspaper costume. There is no serif, there are no columns of body text and there is no fake newsprint. It is also not a hero banner over a grid of tiles. The look is flat civic tech: Inter for everything people read, Roboto Mono only for things that were measured, like counts, figures, phone numbers and dates. Davao's own colour comes in as data: each service topic keeps one small swatch, taken mostly from the artwork "Davao's Golden Time of 2021".

The audience is residents on cheap phones and slow data, including seniors and readers with low literacy. Density is moderate, tap targets are at least 44px, and every type size is set in rem so the A / A+ / A++ switch scales the whole page.

**Key Characteristics:**

- A navy sheet band opens every section and holds its real heading.
- Royal blue is the lead sheet and the only action colour.
- Flat: no shadows, no gradients, corners of 4px or less.
- 1px navy rules box each sheet. A 3px navy rule sits over the lead.
- Roboto Mono slugs are for measured data only.
- Gold appears in three places at most. Topic colours appear only as 10px squares.
- The red hotline bar is always visible at the top.

## Colors

Two blues do the work. Royal blue is for acting, navy is for structure and ink. White is the ground, a gold thread is the rare highlight, and the topic swatches are data.

### Primary

- **Royal Blue** (royal-blue): fills the lead sheet, the selected verb tab, the main button ("Report a mistake") and the 3px rule over the footer. It carries white text at 6.7:1.
- **Royal Blue Deep** (royal-blue-deep): link text ("See all services", topic guide counts) and the hover state of the main button.
- **Royal Blue Ink** (royal-blue-ink): link hover.
- **Royal Blue Bright** (royal-blue-bright): the 2px keyboard focus ring on light surfaces.
- **Royal Blue Rule** and **Royal Blue Light** (royal-blue-rule, royal-blue-light): only inside the lead sheet, for the 1px rule above its slug row (at 60% opacity) and the underline on the "Try" queries.
- **Royal Mist** and **Royal Wash** (royal-mist, royal-wash): hover fills for rows, tabs and menu items, search highlights and text selection. Royal Wash is also the quiet-sheet ground ("Spotted something wrong?").

### Secondary

- **Board Navy** (board-navy): sheet bands, 1px sheet rules, the 3px rule over the lead, body text (the `body` colour), the Search button, the active text-size option, guide step squares and guide list bullets.
- **Night Navy** (night-navy): the footer ground only.
- **Navy Hover** (navy-hover): hover on the Search button.
- **Navy Slate, Navy Dim, Navy Muted** (navy-slate, navy-dim, navy-muted): secondary text, from descriptions down to slugs. Navy Slate also draws the rules inside the footer. Navy Muted is the lightest navy used for text.
- **Navy Rule** (navy-rule): the 1px rules inside a sheet (between figures, tab cells and topic rows), the info-strip baseline, and the slug in a band.
- **Navy Hairline** (navy-hairline): row dividers in lists and menus.
- **Navy Wash** (navy-wash): the open submenu in the mobile menu.

### Tertiary

- **Golden Time** (golden-time): a 3px underline under the active nav item, a 3px inset rule on Search button hover, and the square of the last guide step. Nowhere else.
- **Hotline Red** and **Hotline Red Deep** (hotline-red, hotline-red-deep): the emergency bar, the white call buttons inside it (deep red text) and "Call a hotline" links. They are never used for errors or emphasis.

### Data swatches

- **Thread colours** (thread-red, thread-amber, thread-green, thread-orchid, thread-teal, thread-indigo, thread-black, thread-slate, thread-moss, thread-rust): one per service topic, mapped in `src/lib/threads.ts`. The first seven come from the artwork. Slate, moss and rust were added so that every topic has a colour of its own, and they were not sampled from the artwork. A new topic gets a new entry; the fallback is indigo.

### Neutral

- **White** (white): the board's ground, the text inside bands and the blue lead sheet, and the search field.

### Named Rules

**The One Action Colour Rule.** Anything that you can press and that leads somewhere is royal blue, or navy on blue ground. Gold, red and the topic swatches never mark an action, apart from hotline calls.

**The Three Golds Rule.** Gold appears in the active nav underline, the Search button's hover rule and the last guide step. A fourth use needs a design decision first.

**The Swatch Is Data Rule.** A topic colour is only ever a 10px square beside the topic's name or its mono topic label. It is never a fill, a band, a border or a text colour.

**The Red Means Call Rule.** Hotline red is only for the hotline bar and hotline actions.

## Typography

**Display Font:** Inter (with ui-sans-serif, system-ui)
**Body Font:** Inter
**Label/Mono Font:** Roboto Mono (with ui-monospace, Menlo), through the `slug` utility only

**Character:** Heavy, tightly tracked Inter carries the voice. Small uppercase Roboto Mono reads like figures on a data desk: it marks what was counted, never what something is called.

### Hierarchy

- **Display** (800, 2.5rem on phones, 3.75rem, then 4rem from lg; line-height 1.02; -0.03em; max 11ch, widening to 14ch from lg): the lead sheet's question only.
- **Figure** (700, 1.5rem on phones, 1.875rem from lg; line-height 1; tabular figures): "Davao at a glance" values, with the label in 1rem semibold below.
- **Band title** (700, 1rem on phones, 1.125rem from md): the section heading inside a sheet band.
- **Title** (700, 1.125rem): topic names in the index. Task rows use the same size at 600.
- **Lead** (400, 1.125rem to 1.25rem, line-height 1.625, max 46 to 60ch): the opening paragraph of a sheet.
- **Body** (400, 1rem, line-height 1.5): descriptions are 0.875rem at line-height 1.625. Guides cap lines at 72ch.
- **Slug** (Roboto Mono 500, 0.75rem, 0.04em tracking, uppercase, tabular figures): counts ("4 GUIDES"), figures, topic names under tasks, phone numbers, datelines, exchange rate and time, the column headings in the footer, and short inline tags ("Hotlines", "Try", a search result's type). Sentence case without tracking is used for the artwork credit. Figure notes are Inter 0.875rem, not mono, so older readers can read them.

### Named Rules

**The Measured Slug Rule.** Mono is for what was measured (counts, figures, numbers and dates) and for short inline tags that sit beside what they label ("Hotlines", "Try", a topic name under a task, a search result's type). It never sits above a heading as a label or kicker. A band's title is the heading itself, set in Inter.

**The Rem Rule.** Every type size is in rem, because the text-size switch changes the root size to 112.5% (A+) or 125% (A++). Pixel font sizes break the switch.

**The Scale Not Colour Rule.** Hierarchy comes from size and weight. Headings and body share Board Navy, so blue stays free for actions.

## Layout

One container for the whole site: full width up to 80rem (1280px), centred, with 1.25rem side padding on phones, 2rem from 640px and 3rem from 1024px. On phones, full-bleed sheets escape it with negative margins.

The home page has a two-column lead from lg (1.15fr / 1fr) under a 3px navy top rule: the royal-blue lead sheet on the left, the bordered task sheet on the right. Below, each section is one sheet stacked with 2.5rem gaps on phones and 3.5rem from md. Inside sheets the grid is ruled, not spaced. "Davao at a glance" is 2 columns on phones and 4 from lg, the topic index is 1 column and then 2 from md, and the verb tabs are a fixed 3 × 2 grid. Cells are separated by 1px Navy Rule lines. Rows use 1rem to 1.25rem of padding and are at least 64px tall when they are tappable.

On phones, the hotline bar becomes a full-width white 911 button over three city numbers, the masthead keeps the wordmark and a Menu button, and the lead sheet stacks above the task sheet.

## Elevation & Depth

The board is flat. There are no box shadows and no gradients anywhere. Depth comes from three things only: a solid colour field (royal blue for the lead, navy for bands and the footer), 1px and 3px navy rules, and the pale Royal Wash ground for quiet sheets. The two inset shadows in the code (the gold nav underline and the gold Search hover rule) are drawn rules, not depth.

### Named Rules

**The Pinned Flat Rule.** A sheet is pinned flat to the board. If something needs to stand out, give it a band, a rule or a solid field. Never lift it.

## Shapes

Corners are square or nearly square. Sheets, bands, tabs and rows have no radius. Controls (buttons, the search field, the text-size group, the Menu button, dropdowns, hotline call buttons) use 4px. Boxes are drawn with rules: 1px Board Navy around a sheet's edges, 1px Navy Rule between its cells, a 3px navy rule over the lead, and a 3px royal-blue rule over the footer. The 10px topic swatch is a hard square. Guide step numbers sit in 4px-radius squares, and guide list bullets are 6px hard squares.

## Components

### Sheet Band (signature)

The navy strip that opens every sheet (`SheetBand`, `sheet-band` utility).

- **Shape:** full width of the sheet, square corners, padding 0.625rem 1rem.
- **Content:** the section's own h2 or h3 on the left in white Inter bold. Optionally, one measured slug on the right in Navy Rule (for example "10 TOPICS · 16 GUIDES" or "1620 TO TODAY"), baseline-aligned.
- **Below:** the sheet continues with 1px Board Navy rules on its sides and bottom (no top rule, because the band is the top).
- **Never:** a label above the band, a second slug, or a section number. The §01 / §02 numbers in the original direction were dropped on purpose, because section numbers and eyebrows are banned by the craft floor. A band carries only its heading and a measured slug.

### Buttons

- **Shape:** 4px corners, at least 48px tall, Inter bold.
- **Primary:** Royal Blue with white text, padding 0 1.25rem. Hover turns it Royal Blue Deep.
- **Secondary:** white with a 1px Board Navy border and navy text. Hover fills it with Royal Mist.
- **Search:** Board Navy with white text, joined to the right edge of the field (4px only on its outer corners), 52px tall. Hover turns it Navy Hover and adds a 3px gold inset rule at the bottom.
- **Text links as actions:** Royal Blue Deep, semibold, always underlined with a 4px offset, at least 44px tall, often ending in an arrow icon.

### Inputs / Fields

- **Search:** a flat white field, 52px tall, square on its left with 4px corners, a navy-muted magnifier icon at 14px from the left, and 1rem navy text. It sits on the royal-blue lead, so its focus ring is a 2px white outline.
- **Results dropdown:** white, 1px Board Navy border, 4px corners. Rows show a swatch, the name, the topic in a slug, and the type in a blue slug. The active row is Royal Wash.
- **Search again (results page):** on white ground, the field and its button sit in one box with a 1px Board Navy border and 4px corners, at most 36rem wide. The field is white with 1rem navy text, 48px tall, and shows a 2px Royal Blue Bright focus ring inset. The Search button is Board Navy with white bold text and turns Navy Hover on hover.

### Verb Tabs

A 3 × 2 grid of tabs at the head of the task sheet, ruled in Navy Rule. Unselected tabs are white with navy semibold text and turn Royal Wash on hover. The selected tab is solid Royal Blue with white text. They follow WAI-ARIA tabs (arrow keys, Home and End).

### Ruled Rows (tasks and topics)

A three-column grid: a 10px swatch, the title, then an arrow or a count slug. Below the title, topic rows show a 0.875rem Navy Slate description. Task rows show the guide's one-line description (0.875rem Navy Slate, from 640px up only) and then the mono topic slug. Rows are divided by Navy Hairline or Navy Rule. Hover fills the row with Royal Wash and turns the title Royal Blue Deep and underlined. The task arrow moves 2px to the right, but not with reduced motion.

### Page Header

The head of every inner page (`PageHeader`): listings, topics, government sections and nested indexes.

- **Order:** breadcrumbs, then a 3px Board Navy rule across the full width, then the page's h1 with 1.25rem (1.5rem from md) of space above it.
- **Title:** Inter 800, 1.875rem on phones and 3rem from md, line-height 1.1, -0.025em tracking, balanced, max 22ch, Board Navy.
- **Lead (optional):** 1rem (1.125rem from md) at line-height 1.625 in Navy Slate, max 62ch.
- **Meta (optional):** one line of measured mono slugs in Navy Muted (counts, dates), wrapping with 1rem gaps. Never a label above the title.

### Ruled List

Rows inside a posted sheet (`RuledList`). It sits directly under a Sheet Band and continues the sheet's 1px Board Navy sides and bottom on white.

- **Row:** a grid of optional swatch, title, then an arrow or a status, with the description and a mono slug line under the title. Padding 1rem, with 1.25rem sides from 640px. Rows are divided by 1px Navy Rule lines.
- **Swatch:** the 10px topic square, shown only when the list mixes topics. A list from a single topic has no swatch column.
- **Title:** Inter bold 1.125rem, Board Navy. On a linked row, hover fills the row with Royal Wash and turns the title Royal Blue Deep and underlined (4px offset), and the Royal Blue arrow moves 2px right.
- **Description:** 0.875rem at line-height 1.625 in Navy Slate, max 68ch. **Slug line:** a measured mono slug in Navy Muted.
- **Unlinked rows:** an item that is not written yet is still listed, never linked. Its title is Navy Dim, it has no arrow and no hover, and a mono status ("Guide being written", "Being written") sits at the right in Navy Muted.
- **Columns:** one column, or two from md with a 1px Navy Rule between the columns.

### Fact Box ("At a glance")

The guide's summary sheet (`GuideSummary`), placed after the guide's intro and before its first section.

- **Band:** a Sheet Band titled "At a glance".
- **Facts:** a definition list. Each fact is a row divided by 1px Navy Rule: the label is a mono slug in Navy Muted in a 9rem column (stacked above the value on phones), and the value is Inter semibold, 1rem (1.125rem from md), Board Navy.
- **Footer:** a 1px Board Navy rule, then a Navy Wash row. On the left, a mono "Source" slug beside the source link (Royal Blue Deep, semibold, underlined). On the right, the guide's single action as a primary button (Royal Blue, white bold text, 4px corners, at least 48px tall, an up-right arrow). On phones the action stacks above the source.

### Guide Layout

The guide page (`Document`).

- **Head:** breadcrumbs, then a 3px Board Navy rule over the whole content grid. The guide's own h1 opens the article.
- **Grid:** one column on phones. From lg, the article (max 52rem) and an 18rem side column, with a 3rem gap.
- **Side column:** "More in this topic", sticky from lg. A Sheet Band, then a Navy Wash row with the topic's 10px swatch and its name as a slug, then a single-topic Ruled List of the other guides (unwritten ones unlinked with "Being written").
- **Independence notice:** at the end of the article, a banded sheet titled "This is an independent guide" with Royal Wash ground and a "Report a mistake" text link.
- **Error state:** a banded sheet titled "We couldn't open this page" (max 52rem) with one plain sentence and text links back to the topic and the section.

### Guide Text

Markdown inside a guide.

- **h2:** Inter bold, 1.5rem (1.875rem from md), opened by a 3px Board Navy top rule with 1rem above the text. Section breaks come from these rules, so horizontal rules in the Markdown are hidden.
- **Steps (ordered lists):** each number sits in a 1.875rem Board Navy square with 4px corners, set in Roboto Mono 500 at 1rem in white with tabular figures. A 1px Navy Rule line joins each square to the next. The last step's square is Golden Time with Board Navy numerals.
- **Bullets:** 6px Board Navy squares.
- **Line length:** paragraphs, lists and blockquotes cap at 72ch. Headings, tables and the fact box use the full article width.
- **Blockquote:** a flat sheet with a 1px Board Navy border on Royal Wash.
- **Tables:** flat, with a 1px Board Navy border. The head row is Navy Wash with mono slug column heads in Navy Slate. Cells are 1rem dark navy text (navy-hover's shade) with tabular figures, divided by 1px Navy Rule lines, and rows fill with Royal Wash on hover. The first column sticks on horizontal scroll behind a 1px Board Navy rule: it is 12rem on phones and fits its content, up to 22rem, from 40rem up.

### Table / List Toggle

The view switch above every guide table (`TableWithToggle`). Phones open in list view, wider screens in table view.

- **Control:** two joined options, "Table" and "List", each with a 16px icon, in a 1px Board Navy box with 4px corners and a 1px navy divider. Options are 40px tall, Inter semibold 0.875rem. They use `aria-pressed`.
- **States:** unpressed is white with navy text and turns Royal Wash on hover. Pressed is solid Board Navy with white text.
- **List view:** each table row becomes a definition list between 1px Navy Rule dividers inside a 1px Board Navy top and bottom rule. Column heads become mono dt slugs in Navy Muted (a third of the width from 640px), with values beside them.

### Navigation

- **Hotline bar:** solid Hotline Red across the top on every page. White call chips use deep red text and 4px corners. City numbers are set as slugs. Focus rings inside it are white.
- **Masthead:** white, sticky, with a 1px Board Navy rule below. It holds the wordmark at 800 weight, Inter semibold links in Navy Slate that turn Royal Blue on hover, a gold 3px underline on the active link, and dropdowns with a 1px navy border and 4px corners. On the right sit a two-line mono dateline ("Independent guide / Not the City Government") and the text-size control.
- **Text-size control:** three joined 44 × 40px options (A, A+, A++) in a 1px navy box with 4px corners. The active option is solid Board Navy.
- **Info strip:** a white row of slugs under a 1px Navy Rule line: the exchange rate (rotating, with a pause button), the temperature and Philippine time.
- **Footer:** Night Navy with a 3px Royal Blue top rule. Column headings are white slugs over a 1px Navy Slate rule. Links are Navy Rule colour, turn white on hover, and are at least 44px tall.

## Do's and Don'ts

### Do:

- **Do** open every home section with a sheet band that holds the section's real heading, and add a measured slug only when there is a count.
- **Do** box sheets with 1px Board Navy rules and divide cells with 1px Navy Rule lines.
- **Do** use Royal Blue for every action and Board Navy for structure and text.
- **Do** set mono slugs only for measured data: counts, figures, offices, numbers, dates and footer column headings.
- **Do** give each topic exactly one thread colour, shown as a 10px square, and add new topics to `src/lib/threads.ts`.
- **Do** set every font size in rem and keep tap targets at least 44px.
- **Do** keep the red hotline bar visible on every page and breakpoint.
- **Do** add new colour tokens to `@theme` in `src/index.css`. There is no `tailwind.config.js`.

### Don't:

- **Don't** use box shadows, gradients or corners larger than 4px.
- **Don't** put a mono label, kicker or eyebrow above a heading, and don't number sections (§01, §02).
- **Don't** use gold outside its three places, and don't make a gold button.
- **Don't** use a thread colour as a fill, band, border or text colour, and don't bring back the woven band.
- **Don't** use hotline red for errors, alerts or emphasis.
- **Don't** add a serif, columns of body text or newsprint texture.
- **Don't** add to the home page an A–Z index, a language switcher, sources or "Needs verification" stamps, or a Latest updates list.

## Status

This system was recorded from the shell (hotline bar, masthead, info strip, footer) and the home page, then extended by the listing and guide layout pass: services and government listings, topic and section pages, search results, and the guide page. Those pages now use Page Header, Sheet Band and Ruled List. A government category with no pages shows a banded "Pages being written" sheet.

The Officials, Hotlines and History pages use the new tokens, but their layout pass is still to come. Their current layouts are not yet part of this system. The gold "Needs verification" stamp is also not part of this system.

Open items, not rules:

- Guide H2s are not numbered (decided 2026-12-08; numbers removed from 14 guides). The steps list carries any order a guide needs.
- The home lead's 2.5rem phone headline is named in the Display prose but is not a token.

---
version: 1
slug: 'src-pages-home-tsx'
primary_target: 'src/pages/Home.tsx'
related_targets: ['src/pages/Services.tsx', 'src/pages/Document.tsx']
---

# Surface brief: BetterDavaoCity site (shell and home hub first; listings and guides follow)

Scope: redesign, pass 1 = shell (hotline bar, masthead, info strip, footer) and home. Listings, guides, officials and hotlines pick up the new tokens now and get their layout pass later. Mode: Operate (guides read in Read register).
Audience: Davao residents on cheap phones and slow data; seniors, PWDs and lower-literacy readers; business owners.
Job: reach the right service in one tap from the hub, understand it, and see its source.
Constraints: always-visible red hotline bar; task-first layout; Inter for text; WCAG 2.2 AA; "unofficial" labelling; text-size switch keeps working (rem). User decisions 2026-12-08: flat civic-tech look, royal blue and navy, newspaper-style section layouts, small monospace labels like a data-journalism site; gold only as a small accent; the seven artwork thread colours survive only as data swatches (no woven band). Binding removals carried over: no A–Z index; no language switcher; no sources or "Needs verification" stamps on home; no "Latest updates" on home; no city advisories or barangay notices. Guide pages keep their sources, summary and stamps.
Chosen sketch: .impeccable/mocks/decision/assigned.html (local only: mocks are git-ignored). The shipped build dropped the mock's §01/§02 section numbers; see DESIGN.md.

## Direction contract

THESIS: The Posted Board. Every home section is a posted sheet: a navy header band (the section's heading in Inter and a measured mono count) over a flat sheet, pinned in a strict ruled newspaper grid. It refuses the BetterGov hero-plus-tiles clone and refuses a broadsheet costume (no serif, no columns of body text, no fake newsprint).

OWN-WORLD: Royal blue (#1d4ed8 family) fills the lead sheet and every action; navy (#0b1f4d family) owns header bands, rules, text and footer; white ground with a pale blue wash for quiet sheets. Flat: no shadows, no gradients, radius 4px or less. 1px navy rules and a 3px navy top rule open each section. Inter at heavy weight for headlines, Roboto Mono 0.75rem uppercase for slugs, counts, datelines and topic labels. Gold appears at most three times: active nav underline, the search button's focus/hover rule, the last guide step. Topic colours appear only as 10px square swatches beside a mono topic label. Raises kept: hierarchy by scale contrast alone (from Type Specimen); royal blue the only action colour, gold ≤3 places (from Monochrome); every number in a slug is measured, never decorative (from Dance Score); the task sheet shows one verb's guides in full (from Vertical Feed).

STORY: A resident sees the hotline bar, then "What do you need to do today?" on the royal-blue lead sheet with search. Beside it the "I want to…" sheet: pick a verb tab, tap a task, open its guide. Below, ruled sections: Davao at a glance (census figures in mono slugs), Browse by topic (a ruled index of topics with swatches and guide counts), The Melting Pot (peoples, artwork, history link), and Spotted something wrong (report a mistake, help write a guide).

FIRST VIEWPORT: Desktop: red hotline bar; white masthead with wordmark, nav (gold underline on active), text-size switch and a mono dateline "Independent guide · Not the City Government"; mono info strip under a 1px rule. Then a two-column lead under a 3px navy rule: left the royal-blue sheet (band "Start here" with "N topics · N guides", 4rem headline, lead, white search with navy Search button, mono Try queries); right the bordered task sheet (band "I want to…", verb tabs, task rows with swatch + mono topic, arrow). Phone: hotline bar with full-width 911, masthead, the blue sheet with headline and search, then the task sheet stacked.

FORM: The Posted Board, position 4 of 7 on the grounded list (assigned by the roll); signature move: the navy mono header band on every sheet. seed:016530f56c22d767

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

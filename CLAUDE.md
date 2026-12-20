# CLAUDE.md — project memory

Read this first. It carries the full context of how this project was built and what's still open.

## What this is

A bilingual (English / سنڌي) animated wedding invitation website for **Tashkeen & Anusha**.
React 18 + Vite, no router, no backend. Fully static, built into `docs/` for GitHub Pages.

## The event — verified facts, do not change without asking

- **Event name (Nov 2026): the Baarat, and the Rukhsati of Anusha.** The evening is the groom's
  side's event, so the user asked for it to be named as the Baarat, with the Rukhsati as Anusha's.
  The card's title line now reads, in two lines of the same Italianno gold at the same size,
  **"Baarat" over "& Rukhsati"** ("of Anusha" was on the second line and the user took it off) — set by `scripts/card-baarat.py`, which takes every size and colour off
  the artwork. It always starts from the original card in git (`e003ce4`), never from its own
  output — an earlier version re-read the gold from its last result and dulled it every run. The user asked for "& Rukhsati" **not** to be the small line:
  an italic sub-line in the parents' voice was built first and rejected. Everywhere else the
  event is "Baarat & Rukhsati" (title, og:title, calendar, manifest, JSON-LD, the og-card kicker)
  or "the Baarat & Rukhsati of Tashkeen & Anusha" (descriptions, the WhatsApp invite text
  in `guest-links.mjs` and `rsvp-sheet.gs`, the RSVP message header — its four labels unchanged).
  "12:00 AM Rukhsati" stays in the schedule: that is the moment itself. `og:image` is `?v=4`.
- **Before that:** "Rukhsati" — the invitation was for the Rukhsati alone, on the 27th. It was
  "Rukhsati & Walima" until the user asked for the Walima to come off; do not put it back. The
  card artwork was changed to match by `scripts/card-title.py`, which lifted "& Walima" off both
  cuts and moved the existing Italianno "Rukhsati" to the centre axis (no re-typesetting). The
  `.ics` UID still says `rukhsati-walima` on purpose — changing it would make a guest's calendar
  treat the evening as a second event.
- **Two invitations, one from each family (Nov 2026).** The site itself is the groom's family's:
  the card reads **JALLAL HYDER SHAH BUKHARI & RUBINA / SYED / INVITE YOU TO THE / Baarat &
  Rukhsati / TASHKEEN / their son / & / ANUSHA / daughter of Barkat Ali & Mumtaz** ("TOGETHER WITH THEIR FAMILIES" is
  gone). **`/bridal/`** is the bride's family's: **BARKAT ALI & MUMTAZ / NIZAMANI** invite, and Anusha is named
  first everywhere — on the card (ANUSHA / their daughter / & / TASHKEEN / son of Jallal Hyder
  Shah Bukhari & Rubina), the intro, the Sindhi names, the farewell, the h1, the calendar, the RSVP header, the
  link preview and the manifest. See *Two invitations* below for how it is built.
- **Groom:** Tashkeen Syed, son of **Jallal Hyder Shah Bukhari & Rubina** — the **Syed** family
- **Bride:** Anusha Nizamani, daughter of **Barkat Ali & Mumtaz** — the **Nizamani** family
- **Syed and Nizamani are the families' last names, set on a line of their own under the
  hosts** (the user: "Syed and Nizamani below", "last names i meant"). They are not run on after
  a parent's name ("Rubina Syed", "Mumtaz Nizamani" was built and corrected), and the "son of /
  daughter of" lines carry the parents' names without them. `cardText` says "The Syed family, Jallal Hyder
  Shah Bukhari & Rubina, invite you…" / "The Nizamani family, Barkat Ali & Mumtaz, …".
- The surnames belong to one person each — Syed is Tashkeen's, Nizamani is Anusha's. They are
  never set as a pair ("Syed and Nizamani" under both names was wrong and was corrected).
- **The card artwork carries first names only.** Setting the names on it as TASHKEEN SYED and
  ANUSHA NIZAMANI was built and rejected — the artwork was put back. The surnames live on the
  link-preview card (`og-card.jpg`), one under each name, and nowhere else. If they are ever
  wanted on the artwork after all, the working script is in git at 5e2a7cd, along with the
  measurements it took.
- **Date:** Sunday, 27 December 2026
- **Venue:** Nerunkot Hall, Qasimabad, Hyderabad, Sindh, Pakistan
- **Schedule:** 7:00 PM guests arrive · 8:00 PM entrance of the bride & groom · 9:00 PM dinner ·
  10:30 PM rasms · 12:00 AM Rukhsati (Rukhsati is the final event of the night — the rasms happen
  before it, not after)
- Parking is directly at Nerunkot Hall
- The nikkah has **already happened** — do not add nikkah details
- There is **no mehndi event** on this invitation — it was deliberately removed
- There is **no printed menu** on this invitation — the menu section was removed; do not re-add it
- There is **no dress code** on this invitation — the user asked for it to come off because it
  would not go down well with Pakistani guests. The whole section (`s5`, its strings, the cloth
  swatches and their CSS) was removed; do not re-add it or hint at attire anywhere
- There is **no share button** on this invitation — it was removed from both the topbar and the
  closing section; RSVP is now the sole call-to-action button

## Hard rules

1. **No negative phrasing anywhere.** The user asked for this explicitly and it was a full rewrite pass.
   "Venue closes" → "The evening concludes". "Kindly avoid" → "Reserved with love".
   The timing notice must stay **firm but warm** — it currently says "Kindly be seated by 7:00 PM…
   the evening will move forward on schedule." Keep that balance; don't soften it into vagueness
   and don't make it sound like a warning.
2. **Everything must translate.** Every user-visible string lives in `src/i18n.js` with both
   `en` and `sd` keys. If you add UI text, add both. Sindhi elements need `className="sd-t"`
   for the Sindhi face (Lateef, Naskh), line-height and right-to-left direction. The two key sets must stay identical — this has
   already drifted twice (a Plum dress-code chip lived on in Sindhi after being dropped from
   English; the nikkah note was cleared in English but kept shipping in Sindhi). Check with:

   ```bash
   npm run check
   ```

   That one-liner has been replaced by `npm run check`, which runs before every build and also
   catches a key that is empty in one language and still asserting itself in the other. A string
   that is genuinely one-sided has to be listed in `ONE_SIDED` in `scripts/check.mjs` with a
   reason — `closeSd` is the only one, because in Sindhi the farewell heading already *is* that
   phrase.

   A line that mixes a Latin guest name into Sindhi needs an RTL base direction or the
   honorific renders before the name instead of after it — see `.greet.sd-t,.sig.sd-t` in
   `styles.css`. Pure-Arabic runs do not need it.
3. **Sindhi register:** warm and polite, using the **-جو** imperative form (اچجو، رکجو، ڇهجو)
   rather than bare commands. The user rejected an earlier stiff, literal translation.
   **The Sindhi has NOT been checked by a native speaker.** Flag this if asked.
4. **Card artwork is edited with PIL, never regenerated.** `public/assets/card-print.png` is the
   master; it was hand-typeset with PIL (erased Canva's baked text, re-set with Italianno +
   Cormorant SC). Do not regenerate it with AI and do not edit the Canva file — that design is
   out of date. A line of type on it is changed by lifting it off the wine and re-setting it in
   place — the ground under the text is a smooth vertical gradient, so a column redrawn from the
   clean rows just outside the erase is invisible. **`src/assets/card-web.webp` is not a resize
   of the master** — it is a separate, flatter rendering with a brighter wine and a paler cream,
   so any edit has to be made to both cuts on their own terms, each measured against its own
   ground. 5e2a7cd is a worked example of all of this.

## The redesign — "one evening over Hyderabad" (prototype, Nov 2026)

The user asked for a full rework that makes people say "wow". The idea is that the whole page is
one evening, from dusk to the Rukhsati at midnight, rather than six cards stacked up.

- **The sky** (`src/components/Sky.jsx`) is a fixed layer behind everything. One scroll listener
  writes `--p` (0 → 1, rAF-throttled) on `.sky`, and *everything* in it is a pure function of
  that: the wine-red dusk gives way to an indigo night (`.sky-night` opacity), stars come out at
  their own thresholds (`--at`), the moon rises out of the rooftops on the right, and the windows
  of the city light one by one. **Nothing in the sky moves on its own** — stop scrolling and it
  is still. The moon is kept low over the skyline, in the clear ground under each section's
  content (sections carry `padding-bottom:max(58px,18svh)` for this), because a moon that
  crossed the page passed behind lines of text.
- **The skyline is Hyderabad's**: flat roofs crowned with *manghs*, the windcatchers the city is
  known for, all leaning the same way into the sea breeze; a mosque dome and minaret; and one
  house dressed in strings of wedding lights, which come on at `--at:.1`. It is generated from a
  fixed seed, so it is identical on every load and the build stays reproducible.
- **Sections have no background of their own any more** (`.wine`/`.deep` are still on the
  markup but style nothing; the gold seams between sections are gone). They are panes over the
  one sky. The per-section `.ajrak`, `.vig` and `.grain` went with them; a single grain sits on
  the sky. `.notice` and `.gtk` got a dark translucent ground of their own because on `s4` they
  sit over the lit windows.
- **The intro is the envelope again, and the heart is plain gold foil again.** A haveli door
  (carved leaves, toran, a measured zoom through the arch onto the s1 card) and a shisha
  mirror-work foil on the heart were both built in the redesign, and the user asked for both to
  be put back as they were. `Intro.jsx` and `ScratchHeart.jsx` are `main`'s versions, and the
  intro CSS is `main`'s envelope block — except the greeting, names, invite line and "Tap the
  seal", which keep their large-print sizes and the Sindhi (Lateef) settings. Do not bring
  the door or the mirror-work back unasked; the door is in git at `ee720a3` if it is wanted.
- **The schedule is a string of lanterns** (`Lantern.jsx`). Each hour's fanoos is dark until the
  reader scrolls to it, then lights and stays lit (`useLit`, an IntersectionObserver). The last,
  the Rukhsati, is the largest lantern and is set in Italianno. The rows are no longer `.rv` —
  the lighting is their reveal.
- **Dress code colours are cloth swatches** — folded, with a weave and gold stitching — and
  the two reserved colours are small swatches beside their sentence. The diagonal strike that
  used to cross them out is gone; the heading "Reserved with love" says it.
- **Corners are top-only and fade out.** Over the open sky, the four square-cut corner
  ornaments read as boxes stuck onto the page, and the bottom pair drew their pattern over the
  skyline and the moon. Sections now carry only `tl`/`tr`, and `.corner` has a radial mask so
  the ornament fades toward the middle instead of ending in a hard edge.
- **On phones the dot labels are hidden** (`max-width:600px`): the section name beside the
  active dot printed straight over the body text. The dots alone carry the position.
- The moon rises only to just above the rooftops, and each lantern's light is a small 48px
  pool — the larger 124px glows ran into one smudge down the schedule.
- The card on `s1` has a `.sheen` that follows the phone's tilt (`--gx`). It moves only when the
  hand does; it is not the looping `.shine` the restraint pass removed.

**How this squares with the restraint pass below.** The user asked for the showy effects to go
because they read as unprofessional, and that still stands: no bursts, sparks, petals, pings,
motes, breathing halos or loops were brought back. The new light on the page — lit windows,
lanterns, the moon — is light *in a scene*, and every bit of it answers either a tap or the
reader's scroll. If a future change wants something to move by itself, that is the line.

## Layout / design system

- Palette: madder crimson `--wine1..4`, antique gold `--gold*`, chalk. Set in `src/styles.css`.
- Ornament (`orn-corner/band/star.webp`) was **cut from the card artwork itself** with alpha,
  so it matches exactly. Corners sit flush at section edges and bloom in on scroll.
- The ajrak background is a custom SVG *kakar jaal* — eight-petal rosettes on a lattice.
  An earlier generic star-grid version was rejected as inauthentic.
- 5 sections: `s1` card · `s2` countdown+scratch heart · `s3` verse · `s4` schedule ·
  `s5` closing. (The dress code was `s5` until it was removed; the closing moved up from `s6`
  because the ids are positional.) The closing carries an RSVP button of its own — the farewell is
  the natural moment to answer, and it is the one place a guest who scrolled past `s4` ends up. (There used to be a `s4` menu section between the countdown
  and schedule — it was removed along with the share button; RSVP moved into `s4` schedule's
  `.acts` row as the solid CTA, and `s4` switched from `deep` to `wine` tone to keep the
  wine/deep alternation from running three `deep` sections in a row.)
  The scratch heart used to sit *after* the verse and was moved in front of it — the ids are
  positional, so they moved with the content rather than the numbering going out of order.
  Both sections are `deep`, so the tone rhythm is untouched; the four corner ornaments stayed
  with the verse, which is the framed section, not with the countdown.)

**Known CSS trap:** a class named `.tl` will collide with `.corner.tl` and break corner
positioning. This bug already happened once (a timeline used `.tl`; renamed to `.sched`).

**Second trap, same shape:** `.cardwrap` is a `transform-style:preserve-3d` context, so z-index
does not decide what is on top there — the tilted `.card3d` reaches further toward the viewer
than any flat sibling, whatever its z-index. A tap target laid over the card as an absolutely
positioned sibling therefore sat *behind* the artwork and "Tap to read" did nothing in Chromium.
The handler now lives on `.cardwrap` itself and clicks bubble up to it. Don't put an overlay
back inside that element expecting z-index to save it.

### Restraint pass (gold-contrast cleanup)

The user asked for stronger gold contrast and for the showy effects to go — they read as
unprofessional. **Do not reintroduce any of these:**

- the gold bloom / burst / flying sparks and the full-screen flash when the envelope opens
- the falling rose-petal shower (on open and on scratch-complete)
- the pulsing "ping" ring on the wax seal, and the seal's spin-in entrance
- the breathing crimson halo on the intro, the floating gold motes, the breathing `.aura`
  behind the card, and the looping `.shine` glare sweep across it
- the perpetual float/bob on the card
- emoji: the ❤ burst on scratch-complete, the ♡ before the scratch hint, the ✦ on the foil
  (the foil hint is now text between two etched hairlines)
- blinking text and gold `box-shadow` glows on the thread, dots, timeline markers and heart ring

The envelope still opens (flap, letter rise, cross-fade), the reveal-on-scroll and the
device-tilt parallax stay — motion should come from real interaction, not decoration.

Gold contrast is a system, not ad-hoc tints:
- `--gold-line` (.62α) for structural hairlines, `--gold-hair` (.26α) for secondary inner rules,
  `--gold-l` for small caps/kickers, `--gold-fill` (the leaf ramp) for display type and the
  one filled call to action per section (`.btn.solid` — RSVP is the only one now).
- `--gold-fill` is applied via one grouped `background-clip:text` rule near the top of
  `styles.css`; add new display type to that selector list rather than repeating the gradient.
- A gold seam (`.sec::after`) separates sections; `.gilt` is the offset gold rule around the card.
- The revealed scratch heart keeps a gilt outline (`.heartring-base`); only the progress ring fades.

### Readability pass (type scale and the scroll cue)

The whole page was set a size too small to read comfortably on a phone held at arm's length,
so every size was lifted in one pass. Treat these as floors, not suggestions — do not set new
type below them:

- body copy `.body` / `.sched span` **15px**, the framed notes `.notice p` 13.2px and `.gtk p` 13px
- letterspaced small caps — `.kicker`, `.btn`, `.chip`, `.sc-hint`, `.rsvp-lab`, `.cd small`,
  `.zoomhint`, the dot labels, `.tap`, `.pre-sub`, both close buttons — **at least 9.5px**, and
  their tracking was eased in step (`.kicker` .44em → .38em, `.btn` .2em → .18em, and so on):
  a bigger face at the old tracking wraps a line that used to fit.
- every Sindhi twin (`.sd-t`) moved with its English rule. Nastaliq needs about 1.3× the size
  of the Latin to read at all, which is why those numbers are the larger ones.
- the two `.dc h3` headings and `verseNote` are set inline in `App.jsx` rather than from the
  stylesheet, so they had to be changed there as well. `.dm-t` on the gold band is the one thing
  deliberately left alone — it is measured against the band, not the page.

Sizes were re-swept at 360 / 393 / 430 / 820 in both languages: nothing overflows, nothing
scrolls sideways, and the RSVP sheet's send button is still on screen at 360 in Sindhi with the
count, names, note and contact fields all open. `s4` is still the one section taller than the
viewport, as it always was.

The scroll cue on `s1` (`.cue`) was 8.5px of text and a bare 12px chevron over the busiest
artwork on the site, and read as part of the ornament. It is now 11px (Sindhi 14px) at .95
opacity, and the chevron sits in a 30px gold-hairline disc with a dark ground of its own so it
carries against the card. The existing `bob` is what makes it a scroll cue rather than a
decoration — travel went 7px → 9px, and it is still the only looping motion on the page, so
this is not the door back in for the effects the restraint pass removed. The scroll progress
thread and the dot navigation were lifted with it (thread 2px → 3px on a .2α track, dots
6px → 8px, labels 8.5px → 10px).

### Large-print pass (Nov 2026)

The user found the type still too small for guests with poor eyesight, so the scale went up a
second time, by a lot. These are the new floors — the older figures above are history:

- body copy `.body` / `.sched span` **19px** at weight **400** (was 15px at 300), with
  `--chalk-d` raised from .7 to .92 alpha and `--chalk-x` from .42 to .66. Cormorant has a small
  x-height and its 300 weight is a hairline; size alone did not fix it.
- the framed notes `.notice p` / `.gtk p` 16.5px, swatch names 14px, the reserved-colour lines 16.5px
- every letterspaced small cap at **12–14.5px** (kickers 13px, buttons 14.5px, hints 14px,
  countdown labels 12px), with tracking eased to .1–.22em so lines that fit still fit
- Sindhi running text has sizes of its own now: `.body.sd-t` and `.sched span.sd-t` 20px,
  notes 17.5px. Before this they inherited the Latin size, so Sindhi body copy was set *smaller*
  than English — the opposite of what Nastaliq needs.
- buttons are at least 48px tall; swatch names dropped uppercase (four tracked capitals no
  longer fit four columns at 360px)
- the inline sizes in `App.jsx` (`.dc h3`, `verseNote`) moved into the stylesheet
- the skyline is `clamp(80px,19svh,200px)` tall, down from `clamp(110px,24svh,210px)`, because
  the taller Sindhi sections now reach the bottom of a 640px screen and lit windows behind the
  text hurt legibility

Re-swept at 360/393/430/820 in both languages: no overflow, no sideways scroll, no console
errors, the scratch completes, the RSVP send button is on screen at 360×640 in both languages.

### Text-size control (Nov 2026)

Top left, beside the language pill, **A− / A+** step the type through four sizes — small (.8),
**medium (.9, the default)**, large (1.08), extra large (1.3). Medium was 1 until the user asked
for the base type a little smaller; the CSS sizes were left alone and the whole ladder moved instead — for guests with poor eyesight.
`FZ` in `App.jsx` holds the steps; the choice is remembered on that phone in `localStorage`
(`ta-fz`, wrapped in try/catch — a convenience, never needed for the page to work).

How it works: App.jsx sets `--fz` on `<html>`, and **every `font-size` in `styles.css` is
`calc(<size>*var(--fz,1))`**, as are the two inline sizes in `App.jsx`. So only type grows — the
layout, the card, the envelope and the heart keep their size. **Any new font-size must be
written the same way**, or it will not follow the control. Deliberately left out: the language
pill and the control itself (so the bar never moves), `.dm-t` on the gold band (it is measured
against the card), `.heartbase b` (the date has to fit the fixed 300px heart), and `.bare`.
Two things were changed to make extra large fit at 360px: the schedule's time column is
`calc(84px*var(--fz,1))` with `white-space:nowrap` on the time (it wrapped "10:30 / PM"), and
the Italianno "Rukhsati" in the schedule is capped at `12vw`.

Swept at all four steps, at 360×640 and 430×932, in both languages: no overflow, no sideways
scroll, no console errors, the scratch completes, the envelope and its "Tap the seal" fit on the
intro, and the RSVP send button stays on screen.

### Design-critique fixes (Nov 2026)

A full critique (design + WCAG audit) was run and its five priority fixes made:

- **Gold over the dusk.** Where the sky turns orange, `--gold-l` small caps measured 2.7–2.9:1.
  `.sc-hint` and `.cd small` are now `--gold-p` at full opacity (the hint with a dark halo), and the
  countdown cells have a dark `rgba(22,4,10,.55)` ground: about 6:1 and better.
- **The notices are short.** The timing notice is two sentences and still firm but warm ("…the
  evening will move forward on schedule — and we would love you with us for every moment of it");
  the travel note no longer restates the date. The Sindhi was trimmed from its own existing
  sentences, not rewritten.
- **Tap targets.** Each section dot is a 28×28 hit area around the unchanged 8px dot (drawn by
  `::before`; `::after` is still the label), and the top bar is 44px tall. On phones `.sec` has
  34px side padding so no line of text runs under the dot column.
- **Focus stays on the envelope.** `main`, `.dots` and `.thread` are `inert` until it opens — Tab
  used to walk into the invisible page behind it. The top bar stays live (the language pill must
  be reachable on the intro).
- **The card has a text alternative.** `cardText` (both languages, without the date) is the
  `aria-describedby` of the card on `s1` and the `alt` of the reader's image — the parents' names
  existed only as pixels before. There is a visually hidden `<h1>` (`calSummary`).
- **Small type has a real floor.** Every `font-size` of 14.5px or less is
  `max(<size>,calc(<size>*var(--fz,1)))`, so the default 0.9 step and "small" no longer pull
  kickers, labels and hints under the large-print floors. Body copy still follows `--fz` freely.
  New small type must be written the same way.
- **The Sindhi Rukhsati** is the climax in Sindhi too: `.sched span.fin.sd-t` sets it in Lateef 600
  at 30px, where before it was the same size as every other row.

## Sindhi is set in Naskh, not Nastaliq (Nov 2026)

**Do not put Nastaliq back.** The user, reading the site, said plainly: "the script is Urdu, not
Sindhi". Nastaliq is the Urdu convention; Sindhi is printed in Naskh — newspapers, books, signage.
Everything Sindhi now uses **Lateef** (SIL), a Naskh face made for Sindhi and named after Shah
Abdul Latif Bhittai. It covers every Sindhi letter (ڄ ڃ ٻ ڀ ٽ ٿ ڌ ڏ ڊ ڍ ڙ ڪ ڳ ڱ ڻ ٺ ڦ ڇ) and
carries a `SND` language system, picked up from `lang="sd"` on `<html>` (and
`font-language-override:'SND'` where Sindhi shows on an English page).

- Lateef draws small for its em, so both cuts carry **`size-adjust:135%`** — in the `@font-face`
  that `npm run fonts` writes and in the `FontFace` call in `App.jsx`. That one figure is why the
  Sindhi CSS sizes look like the Latin ones; change it in both places or neither.
- Naskh is far shorter and tighter than Nastaliq: every Sindhi line-height came down (1.9–2.4 →
  1.4–1.85). The old Nastaliq notes elsewhere in this file about 2.14em ink, the 19% upward
  nudge on `.dm-t.sd-t`, and descenders touching on `s6` no longer apply.
- **`.sd-t` is `direction:rtl`.** Before, Sindhi paragraphs had a left-to-right base, so a full
  stop typed at the end of a sentence was drawn at the start of the line. The framed notes and
  the reserved-colour lines align right in Sindhi, and the schedule mirrors as a whole
  (`.sched.rtl`: lantern on the right, then the time, then the event), with `.sched b` isolated
  LTR so "7:00 PM" never reorders.
- `.h-lg.sd-t` has a real display size: `.script.sd-t` had been sizing the Sindhi schedule heading
  as a fraction of the *body* text, so it rendered smaller than the kicker above it.
- Font weight is lower too: English first paint 208 KB (was ~247), and switching to سنڌي adds
  27 KB (was ~159).

## Fonts — self-hosted and split

Nothing is fetched from fonts.googleapis.com any more (two connections before first paint, and
it made offline impossible). `npm run fonts` builds `src/assets/fonts/` and generates
`src/fonts.css`, both committed:

- Latin faces are copied out of `@fontsource`, declared with the real `unicode-range` so
  latin-ext is only fetched when a guest's name actually needs it
- Noto Naskh Arabic is subset to the Qur'anic verse and the bismillah — 51 KB → 13 KB
- Lateef (formerly Noto Nastaliq Urdu — see above) is split in two. **`Lateef Core`** is a ~8 KB cut holding only the
  Sindhi flourishes that appear while the site is in English (bismillah, the couple's names,
  the closing line) and is used by `.pre-sd`, `.nm-sd`, `.sdt` via `--fsd-c`. The full Sindhi
  cut is *not* in the CSS at all — `App.jsx` loads it through the FontFace API the moment a
  reader picks سنڌي. That is why the two have different family names: sharing one name would
  render Sindhi body copy half in Nastaliq and half in the fallback while it loaded.

English first paint is ~247 KB of fonts, down from ~393 KB. Sindhi adds ~159 KB on the switch.

**Gotcha: `npm run fonts` reads the Sindhi strings straight out of `src/i18n.js`, `src/config.js`
and the components. Add or change any Sindhi text and you must re-run it, or the new characters
are not in the subset and render in a fallback face.** It needs `python3` with `fonttools` and
`brotli`; a plain `npm run build` does not. `src/config.js` is in that list because `RSVP_BY`
carries a Sindhi date the moment the family sets one.

One place is deliberately outside the subset: `scripts/guest-links.mjs` holds a Sindhi WhatsApp
invitation, but it is a Node script whose output is pasted into WhatsApp and never rendered by
the page, so it needs no glyphs of ours.

The language pill spells its font stack out — `'Cormorant Garamond','Noto Naskh Arabic',serif` —
rather than using `var(--fs)`. That variable ends in a generic `serif`, which would have won the
Arabic of "سنڌي" before our own Naskh face was ever offered it.

## Offline and installable

`npm run build` runs `vite build` then `scripts/gen-sw.mjs`, which writes `docs/sw.js` with the
built file list baked in and a cache name hashed from it (so a new build evicts the old cache).
Everything is precached except `card-print.png` (2.1 MB) and `og-card.jpg`, which are cached at
runtime instead. Navigations go to the network first and fall back to the cached shell, so a `?to=` link
still opens with no signal (see the white-screen note below). `public/manifest.webmanifest` plus the generated
icons make it installable to a home screen.

**The white-screen bug (fixed Nov 2026).** GitHub Pages sends `Cache-Control: max-age=600`, and
the precache used to be filled with plain `fetch`es — so a new service worker could store the
*previous* build's `index.html`, served from the browser's ten-minute copy, as its shell. That page
asks for hashed scripts the server no longer has: on a phone that had seen the old site, the
redesign rendered a completely white screen. Three things now prevent it, and each was reproduced
against a local server sending the same header:

- the precache fetches with `cache: "reload"`, and navigations go **network-first** with
  `cache: "no-cache"`, falling back to the cached shell offline or after 3 seconds
- the cache name hashes file *contents*, not just names (`index.html` never changes name)
- an inline script in `index.html` catches a failed load of `./assets/main-*` (or the older `index-*`), unregisters the
  worker, clears the caches and reloads once (guarded by `sessionStorage`), and an inline style
  paints the page dark before any stylesheet arrives, so a failure is never a white page

Registration is guarded by `import.meta.env.PROD` — there is no `sw.js` in dev and a stale cache
there would be a nuisance.

## Generated artwork

- `npm run og` → `public/assets/og-card.jpg` (1200×630, ~94 KB) and the three PWA icons.
  `og:image` used to point at the 2.1 MB portrait `card-print.png`, which WhatsApp will not
  render — and WhatsApp is how this invitation actually travels. Needs pillow + fonttools.
  **The preview card carries the venue and a hint, not the date** — see *Nothing previews the date*.
- `npm run links` → personalised `?to=` links as CSV and as paste-ready WhatsApp messages, plus
  the gold QR for the printed cards, into `out/` (not committed). Reads `guests.txt`, or names
  as arguments, or `--list <file>`; `--qr-each` adds a QR per guest. The QR is deliberately
  **wine modules on a pale gold ground**, not gold on wine — inverted polarity is not something
  every phone camera will read.

## Nothing previews the date

The date is what the scratch heart reveals, so nothing a guest meets *before* opening the
invitation may state it. `DateMask` covers the line printed on the artwork (see the scratch-heart
invariants under *Testing convention*); this is the rest of that rule, and the outside half of it
was open for a while — WhatsApp was printing "Sunday, 27 December 2026" both in the preview card
and in the line of text under it, so the heart revealed something every guest already knew.

Where the date must **not** appear:

- `public/assets/og-card.jpg`. The venue now takes the place under the rule where
  "SUNDAY · 27 DECEMBER 2026" was set, and `maskHint` follows it as a quiet `--gold-l` kicker.
  **Do not put `.datemask`'s gold band on this card.** It was tried and it is far too loud here:
  the band exists to cover ink already printed on the artwork, and there is nothing to cover on a
  card we draw ourselves — the date is simply not set. The one rule under the names is all the
  ornament this half wants; hairlines around the hint as well only crowded it.
- `og:description`, `og:image:alt` and `<meta name="description">` in `index.html`, and
  `description` in `public/manifest.webmanifest`.
- The paste-ready WhatsApp message in `scripts/guest-links.mjs` (both languages) and its twin
  `INVITE_TEXT` in `scripts/rsvp-sheet.gs`. That message sits directly above the preview in the
  thread, so fixing the preview and leaving the message fixes nothing. **Keep the two in step** —
  the Sheet's copy is only a default and the family can rewrite it in `Guest list!J3`.

Where it deliberately still does: the `<noscript>` invitation and the error boundary in
`main.jsx` (a guest whose script never runs cannot scratch anything, and a fallback that withholds
the date is worse than a plain one); the Event JSON-LD's `startDate`, which is search-only — an
Event without one is not an Event, and no link preview reads JSON-LD, so delete the whole block if
the date should be nowhere at all; the Summary header in the family's own Sheet; and the printed
card, which is paper.

The venue stays everywhere. Only the date is the surprise.

**Caches:** WhatsApp holds a scraped preview per URL for days, so `og:image` ends `?v=3` — bump it
whenever the card is redrawn. Each personalised `?to=` link is its own URL and is scraped fresh;
it is the bare site URL, in threads where it has already been shared, that can keep showing the
old card for a while.

## The RSVP is composed, not free-text

The RSVP button opens `src/components/Rsvp.jsx` rather than jumping straight to WhatsApp. A
`wa.me` link cannot carry a headcount and free-text replies arrive in twenty different shapes,
so the sheet asks the two questions that matter and hands WhatsApp a message with the same shape
every time:

```
Assalamu alaikum! RSVP for the Rukhsati of Tashkeen & Anusha, 27 December 2026.
Invitation: Ahmed Memon        ← only when the link carried ?to=
Attending: yes
How many: 3
Names: Ahmed Memon, Fatima, Zoya
```

Declines get the same header and `Attending: no`, with no headcount asked for. **Keep the four
labels stable** — the whole point is that the family can scan a thread and count.

The count and the names are allowed to disagree (four coming, two named, is a real answer about
children) — do not "fix" that by forcing one to match the other.

The sheet also asks for a note and, optionally, a number to reach them on. The note is asked of
the guests who *cannot* come as well — a regret often carries the kindest thing anyone writes all
week. Both are appended to the WhatsApp message after the four labels, never among them.

A guest who has replied from this phone before is shown their own answer instead of an empty
form. Changing it reuses the id their phone generated the first time, which the Apps Script
matches on and overwrites — so remembering a cousin an hour later corrects one row rather than
adding a second. `lastRsvp()` in `src/rsvp-store.js` is what remembers.

### Where a reply goes

Two places, on purpose. `RSVP_ENDPOINT` in **`src/config.js`** (not App.jsx any more — see
*Configuration* below) is a Google Apps Script web app that appends a row to the family's Sheet;
`scripts/rsvp-sheet.gs` is the script and carries its own setup instructions. WhatsApp still
opens as well, because it lands on a phone immediately and it is what works when the Sheet cannot
be reached.

`scripts/rsvp-sheet.gs` is more than an endpoint now. `setup()`, run once from the Apps Script
editor, builds and formats three sheets: **RSVPs** (one row per reply), **Summary** (live counts
and the notes guests left) and **Guest list** — where the family types names into column A and
the personalised link, a ready-to-send WhatsApp message and that guest's reply fill themselves
in. An **RSVPs** menu in the Sheet turns on an email per reply or an evening digest. Nothing is
emailed unless someone asks for it.

`src/rsvp-store.js` is what makes that safe:

- the reply is written to `localStorage` **before** anything that can fail is attempted
- `flushRsvps` claims the whole queue synchronously before its first `await`, so two flushes
  cannot send the same reply twice
- retries reuse the id the phone generated, and the Apps Script matches on it and overwrites in
  place — a reply that saved but whose response the browser could not read is updated, never
  duplicated
- the queue drains on the next visit and on the `online` event, and gives up after 25 tries

**The POST must stay a CORS "simple" request** — `Content-Type: text/plain;charset=utf-8`, no
custom headers. Apps Script has no `OPTIONS` handler, so anything that provokes a preflight
(`application/json` included) never arrives. `keepalive: true` matters too: WhatsApp opens in the
same click and would otherwise cancel the request.

`window.open` for WhatsApp has to be called straight from the click handler, before any `await`,
or Safari blocks it as an unrequested popup.

The endpoint is public and write-only — it is in the page source, so anyone could post a junk
row. The script caps field lengths and validates the shape; do not put anything sensitive in
that Sheet.

**The sheet used to have nowhere to scroll**, so one longer string could push the send button off
a 360px phone. It scrolls inside itself now (`.rsvp-in`, capped at 92svh) and the send button
lives in a sticky `.rsvp-foot` that holds its place while the fields scroll under it — measured
across 360×640 up to 430×932, in both languages, with the button on screen everywhere. Two
things to know if you touch it: the footer's `padding-top` is load-bearing (without it
`.rsvp-acts`' top margin collapses through the footer and takes the fade with it), and 360px in
Sindhi is still the tightest case worth re-checking.

## Configuration

Everything the family might change lives in **`src/config.js`**: `RSVP_PHONE`, `RSVP_ENDPOINT`,
`SITE`, an optional `RSVP_BY` deadline, the venue, the maps URL and the three instants the
countdown and the calendar are built from. `.env` values (`VITE_RSVP_PHONE`, `VITE_RSVP_ENDPOINT`,
`VITE_SITE`) win over the file, so the family can rebuild without editing source.

Nothing else should hard-code the date, the venue or the URL. `scripts/guest-links.mjs` and
`src/ics.js` both import from here, which is why the .ics and the Google Calendar link cannot
drift apart.

`RSVP_BY` ships empty in both languages and renders nothing until both are set — a deadline is
the family's fact to state, not one to invent.

## npm run check

`scripts/check.mjs` runs before every build and proves the four things this project has broken
before or would not notice breaking:

- the two languages are the same shape — same keys, same types, arrays the same length, and no
  key emptied in one language while still asserting itself in the other
- every `t.something` a component reaches for exists, and nothing is defined that nothing renders
  (this is what found `photoSoon` and `names`, both long dead)
- the `.ics` is RFC 5545 in **both** languages: CRLF, folded under 75 octets, every BEGIN closed,
  and a plain UTC `DTSTART` so it needs no `VTIMEZONE`
- the config is readable, and it says out loud which of `RSVP_PHONE` / `RSVP_ENDPOINT` are still
  blank

Warnings do not fail the build; a malformed phone number or endpoint does.

`.github/workflows/check.yml` runs it on every push and then fails if `docs/` has fallen behind
`src/`. The site is served from the committed `docs/`, so a source change that was never rebuilt
ships nothing at all while looking perfectly fine. The build is byte-for-byte reproducible, which
is what makes that check trustworthy.

## The countdown has three phases

`useCountdown` returns `phase`, and s2 renders one of three things:

- `before` — the digits, counting down to **7:00 PM on the 27th**, not to midnight. Running to
  the top of the day left the digits at `00:00:00:00` from midnight onwards, on the one day
  every guest opens this.
- `today` — from midnight on the 27th, "Today is the day" and the evening's start time.
- `past` — from 6:00 AM on the 28th, a thank-you. The invitation ages gracefully instead of
  sitting at zero forever.

The ticking interval stops itself once the day arrives.

## Reaching a guest who is not you

Four things exist because the invitation travels further than the people who built it:

- **The calendar is a choice, not a download.** One button used to hand everyone an `.ics`. That
  is right for Apple Calendar and Outlook and close to useless on Android, where the file lands
  in a folder and no calendar app offers to open it — so the guests most likely to be driving up
  from Karachi were the ones who could not add the evening to their phone. `CalPick` in `App.jsx`
  offers Google Calendar alongside the file; both are built from the same two instants in
  `config.js`, so they cannot drift.
- **`?lang=sd`** on a guest link opens the invitation in Sindhi, and beats whatever that phone
  last chose — the family sent that link on purpose. `npm run links` writes it per guest from a
  `Name, sd` line in `guests.txt`.
- **A `<noscript>` invitation** in `index.html`, and an error boundary in `main.jsx` that renders
  the same essentials if the app ever throws. Both are built from literals: a fallback that read
  from `i18n.js` would fail alongside it. An invitation that renders a blank screen is worse than
  a plain one.
- **Event JSON-LD** in the head, so a WhatsApp or search preview states the evening rather than
  guessing at it.

Accessibility, in the same spirit: every section carries a real `<h2>` (visually hidden, using
the same label the dot navigation shows) because the design is built out of ornament and script
faces and offers a screen reader nothing to navigate by. `Sheet.jsx` owns the scroll lock,
Escape and the tab ring for both panels, and hands focus back to whatever opened it. The card on
`s1` is now a real tab stop that opens on Enter or Space, the reader closes on Escape, its close
affordance is a real button rather than a `<span>`, and focus makes the whole round trip — card →
close button → back to the card. The countdown is
`role="timer"` and deliberately **not** a live region — four numbers announced once a second
would make that section unusable. And with `prefers-reduced-motion` the envelope's 3.2-second
opening is cut to 0.26s, because with the animation switched off that wait is just a stall.

## Testing convention

Every change was verified in a real browser before shipping. Please keep this up:

```bash
npm run build && cd docs && python3 -m http.server 8901
```

Then check with Playwright (or manually) at **360, 393, 430 and 820px**, in **both languages**.
The sweep that was run for the configuration/RSVP pass covered all of the below plus the scratch
reveal, the RSVP sheet fitting with its send button on screen, Escape closing both panels and the
reader, offline reload with a `?to=` name intact, and `@media print`. Chromium is at
`/opt/pw-browsers/chromium`; pass it as `executablePath` if the installed Playwright expects a
different build.


- no section content taller than its section (overflow)
- no horizontal scroll
- corners flush to section edges
- no duplicated visible Sindhi strings
- no console errors
- the language pill is reachable **on the intro**, before the envelope is opened
- in English only `Lateef Core` loads; picking سنڌي pulls in `Lateef` 400 and 600

Note that **s4 is legitimately taller than the viewport** at every width — it carries the
schedule, the timing notice, the parking and travel notes and four buttons. `.sec` grows to fit
and `scroll-snap-type` is `proximity`, so nothing is clipped; it is a section you scroll
through. Do not "fix" this by cutting content.

Worth checking too, since none of it is visible on screen: the `.ics` parses (no `TZID` without
a `VTIMEZONE`, lines folded under 75 octets, CRLF endings), the site still opens with the
network off once it has been seen, and `@media print` gives ink on white with the chrome gone.

The scratch heart specifically: it must survive re-renders. The countdown ticks every second and
once silently repainted the canvas, wiping the user's scratch. `ScratchHeart`'s effect must not
depend on anything that changes per-tick (`onDone` is held in a ref for this reason).

More scratch-heart invariants (added in the scratch-card-improvements pass):
- **`s2` must not show the date before scratching.** The big "27 December 2026" heading used to
  sit right above the heart and spoiled the reveal; it now lives *inside* `.cd-wrap` (with the
  venue line) and only appears after `onDone`. Don't re-add a visible date above the heart.
- **Nor may the card on `s1`, nor the letter that rises out of the envelope.** The artwork prints
  "SUNDAY · 27 DECEMBER 2026" in full, so the date was given away on the opening screen and the
  scratch revealed nothing. `DateMask` keeps a leaf of gold over that one line — on the `s1` card,
  in the full-screen `#reader`, and on `.letter` in the intro, which scales up 1.85× as it leaves
  the envelope and is perfectly readable while it does — until `scratched` is true, then it fades
  and scales away. (The intro is unmounted long before anyone can scratch, so its mask never
  lifts; that is correct.) Its percentages are of the card itself, so it holds at every width:
  the date line sits at 76.6–77.9% of the height and 26.8–73.1% of the width, identical in
  `card-web.webp` and `card-print.png`, and the band is set wider and taller than that — 15–85%
  across, 74.5% down, 4.9% tall — to carry its writing. That fills the clear ground between the
  divider ornament (ends 73.9%) and the venue line (starts 79.8%) with almost nothing to spare,
  so re-measure all of it if the artwork is ever re-typeset. It is hidden under `@media print` —
  paper should carry the date. The download button on `s4` still hands over the unveiled PNG,
  which is deliberate: it sits after `s2`, and the file is the real invitation.
- **The band says why it is there** (`maskHint`, "Scratch the heart to find out the date"),
  struck into the leaf in wine. Sizing is proportional, not fixed: each host sets `--cw` to the
  width of the card the band is sitting on — `.cardwrap`, `.rd-card` and `.letter` all differ,
  and `.letter` is the smallest — and `.dm-t` is a fraction of that, so the writing holds its
  proportion everywhere and through the letter's scale-up. Both sizes are already at their
  ceiling: English is limited by the band's width (the line fills it at .0265`--cw`) and Sindhi
  by its height, because Nastaliq's ink runs 2.14em tall for this phrase and the band is only
  ~2.5em. Lengthen either string and it will not fit. Nastaliq also hangs most of that ink above
  the baseline, so `.dm-t.sd-t` is nudged up 19% to centre the ink rather than the line box —
  without it the tails of `کرچجو` are clipped by the band's bottom edge.
- Scratch progress is measured against a baseline count of the foil's own opaque pixels taken
  right after painting (`foilTotal`), so the ring starts at zero. The old whole-canvas ratio made
  the ring start half-full because everything outside the heart is already transparent.
  `REVEAL_AT` (0.95) is therefore a fraction of the *foil*, not the canvas.
- **`foilTotal` must be counted before the heart outline is stroked, and the outline's own
  contribution held as `floor`.** The outline straddles the clip edge, so its outer half can
  never be scratched off — counted as foil it puts a ceiling of ~0.985 on progress, which at
  `REVEAL_AT` 0.95 leaves almost no headroom. With the correction a full scratch reaches a true
  1.0 and the bar fires at 0.95 (measured: 0.952, after ~34 short strokes; it does not fire at
  0.94). Raising `REVEAL_AT` without this correction will make the heart feel broken.
- Strokes are drawn as round-capped lines between pointer positions (not discrete circles), so a
  fast swipe doesn't leave a dotted trail; `setPointerCapture` keeps the stroke alive when the
  finger drifts off the canvas, and `pointercancel` is treated like pointer-up.

## Still open — ask the user, don't invent

1. **`RSVP_PHONE` and `RSVP_ENDPOINT` are both still empty** — they now live in
   `src/config.js`, or in `.env` as `VITE_RSVP_PHONE` / `VITE_RSVP_ENDPOINT`. `RSVP_PHONE` needs
   the family WhatsApp number, digits only (e.g. `"923001234567"`); until then RSVP opens
   WhatsApp's contact picker. `RSVP_ENDPOINT` needs the deployed Apps Script URL — the script is
   ready and `setup()` builds the whole Sheet, but only the family can create the Sheet and
   deploy it. These two are still the highest-value things left, and `npm run check` says so on
   every build.
2. **Couple photograph** — there is no frame for one any more. The old `.frame` CSS and its
   "Photograph to follow" string were never rendered by any component, so both were removed
   rather than left as dead code. When there is a photograph, build the frame around the real
   image and check `s2` for overflow at 360px — that section already carries the countdown and
   the scratch heart.
3. **Native Sindhi proofread** — outstanding, especially the timing notice. Also unchecked:
   the honorific `جن` used in the greeting (`{name} جن،`), the closing `خاص اوهان لاءِ،`,
   and the three new countdown strings (`today`/`todayNote`/`past`/`pastNote`), and
   `maskHint` on the gold band (`تاريخ ڄاڻڻ لاءِ دل کي کرچجو`).
   Newer and equally unchecked: `langSwitch`, the RSVP additions (`rsvpNote`, `rsvpNotePh`,
   `rsvpContact`, `rsvpAgain`, `rsvpAgainYes`, `rsvpAgainNo`, `rsvpUpdate`, `rsvpKeep`,
   `rsvpQueued`, `rsvpBy`), the calendar chooser (`calPick`, `calGoogle`, `calIcs`), and the
   Sindhi WhatsApp invitation in `scripts/guest-links.mjs`. Newest: the shortened `notice` and
   `travel`, and `cardText` (read by screen readers only).
4. **"The verse that was recited at our nikkah"** on `s3` — `verseNote` is now empty in *both*
   languages. It had been cleared in English but was still asserting the claim in Sindhi.
   Restore both, or neither.
5. **What the "rasms" at 10:30 PM are** — the schedule just says "Rasms" / "رسمون" for now;
   ask the user if they want the specific rituals named.
6. **Cosmetic:** on the closing section (then `s6`) the Nastaliq descenders of `دعائن سان` touch the ascenders of
   "With love and prayers" below it — the two line boxes are exactly adjacent. Pre-existing;
   a small `margin-bottom` on `.sdt` fixes it, but it is the user's typography to change.

## Music (Nov 2026)

The user asked for **"Alfaaz" (the instrumental, no vocals)** to play as background music (it replaced "Hum" by Murtaza Qizilbash, the first choice, before any file was ever supplied), starting when the
envelope is opened — **no play button** (they said so explicitly). `src/music.js` (`useMusic`)
creates the audio on the seal tap and calls `play()` synchronously inside it (Intro's `onTap`),
because browsers only allow sound from within a gesture and Safari refuses it after a timeout.
It loops, fades in to full volume where the browser allows volume (not iOS — so **the loudness lives in the file, not in JS**; turn the file down, never the fade's ceiling, or iPhones end up louder than everyone else), pauses when the page is hidden and
resumes on return unless the guest turned it off. A small speaker icon (`.pill.mu`) appears in
the top bar only once sound is actually playing — the mute control, which audio that plays by
itself needs (WCAG 1.4.2). It is not a play button; do not add one.

The file is `public/assets/music.mp3` (re-encoded to 96k stereo, ~2.2 MB, from the user's upload, then turned down 11 dB to about -29.5 LUFS when the user found it too loud), set in `MUSIC` in `src/config.js` with the credit read on
the mute control. **The file is supplied by the family**, who are responsible for having the
right to publish it — the site and its repo are public, so the whole track can be downloaded by
anyone. Until it is there the envelope opens in silence and `npm run check` warns. Audio is kept
out of the service worker entirely (no precache, no cache-served range requests — Safari will
not play a whole-file reply to a range request).

## Video invitation (Dec 2026 — the cinematic rebuild)

`npm run video` → `out/baarat-rukhsati-invite.mp4` and its cover `.jpg`; `npm run video -- --bridal`
→ the bride's family's `…-bridal.mp4` / `.jpg` (1080×1920, 46s, 30fps, Alfaaz from 0:30 of the
track, levelled to −16 LUFS — a shared video plays at the phone's volume, unlike the site's
autoplaying copy). `scripts/video/scene.html` is the whole scene (`?side=bridal` for the bride's);
`render(t)` is a pure function of time, so the script screenshots each frame with Playwright and
hands them to ffmpeg (~9 min a side, a frame takes about a second); `--still <t>` renders one frame.

**History.** The first cut filmed the card artwork; the user asked for it to be made for video,
"not a 1:1 conversion". The second set the card's text a page at a time on a flat wine page, and
the user rejected that outright as looking like no effort. **Do not go back to flat pages.** The
current version is built as a shot, with depth, light and material:

- **The table.** A sealed envelope lies on an ajrak cloth (indigo, madder rosettes; a generated
  SVG tile plus a weave) under a warm lamp in the top-left corner. The pocket carries "Baarat &
  Rukhsati", the couple and their Sindhi names in foil; the seal is wax with the monogram. The
  camera pushes in, the flap opens (it has a liner and a real back face), the card slides out and
  lifts to fill the frame on the swell at 6.2s while the table drops away out of focus.
- **The card** is generated card stock (mottle, fibres, a debossed kakar-jaal watermark) with a
  Mughal multifoil arch, the corner ornament cut from the artwork in the spandrels, and every line
  set in **lit foil** — the SVG filter `#foil`, a metallic ramp under specular and diffuse lighting
  whose light moves a little each frame, so the gold catches as the card turns. Pages: the hosts
  (family name on its own line), "Baarat / & / Rukhsati", the couple, and the date under a
  crinkled gold leaf that is scratched off in the breath at 17.6s; the date stands on the
  downbeat at 18.15s.
- **Through the arch.** The card stock inside the arch fades to reveal the night behind it, and
  the camera flies through the arch into the sky (20.25–21.3s). The verse (Ar-Rum 30:21) writes
  itself right to left; the schedule is a string of lanterns that light one by one as the camera
  pans down them; the farewell carries the venue, the date, the QR to this side's own page (wine on
  pale gold, the polarity every camera reads) and the URL. The moon sits low over the roofs for the
  verse, is hidden for the schedule, and comes back beside the QR — clear of the bride's URL, which
  runs to the right edge.
- **The night** is three skyline layers with lit windows and the house in wedding lights,
  moonlit clouds, two star fields and out-of-focus bokeh along the bottom, all moving at their
  own depths. Film grain, a vignette and two light leaks (on the lift and the fly-through) sit
  over everything.

Chromium trap, learned the hard way: **do not share one `preserve-3d` context** between the
table and the card. Chromium sorted the cloth over the card and hid it while it slid out. `#table`
and `#card` are flat siblings under `#view` (one perspective), painted in DOM order; the envelope
has its own perspective for the flap; and the card is reparented — inside the envelope (behind the
pocket) until it lifts at 5.3s, then into `#view` with its world pose computed by `toWorld()`.

Every texture is generated from a fixed seed, so a render is reproducible. The scene changes are
cut to the music (swell 6.2, breath 17.6, downbeat 18.15, then a phrase every 3s: verse 20.6,
schedule 26.6, farewell 35.6, QR 38.6, quiet from ~43s). Re-measure if `MUSIC_FROM` or the track
changes. The first frame is already composed — the sealed envelope with the names, no date —
because it is what a chat shows before the video plays, and it is saved as the cover. No petals,
sparks or bursts were added: the restraint pass applies here too, and the motion is the camera's
and the light's. All Sindhi is taken from `i18n.js`, because the Lateef subsets only hold glyphs
the site uses. The video shows the date: it is the invitation itself, like the printed card.

### The still images, for sending as pictures

`npm run video -- --images` (and `-- --images --bridal`) writes two JPEGs per side into `out/`,
built from the same scene at twice its size (2160×3840): **`baarat-rukhsati-card[-bridal].jpg`**,
the whole invitation on the one card — bismillah, hosts with the family name, "Baarat &
Rukhsati", the couple with their parents, the date with 7 PM and the venue — and
**`baarat-rukhsati-evening[-bridal].jpg`**, the night with all five lanterns lit, "Kindly be
seated by 7:00 PM", the venue in both languages, the QR to that side's page and its URL. They are
`?still=card` and `?still=evening` on `scene.html` (`window.still(kind)`), each set up on a settled
frame of the film (9.4s and 44s) and then rearranged, so they share every texture and the lit foil.
The user asked for them as pictures "to send with the information", so like the video they carry
the date. One trap: `show(el, true)` sets `visibility:visible` inline, and a child set visible keeps
showing through a hidden parent — the card still's page has to be put away again for the evening,
or it comes through at the fly-through's 6.5× scale.

## Two invitations: the groom's side and `/bridal/` (Nov 2026)

The user asked for a version at `/bridal` that says "Anusha & Tashkeen" with the bride's parents
inviting, and for the standard version to have the groom's side inviting. One app, two pages:

- **`bridal/index.html` is generated** from `index.html` by `scripts/bridal-html.mjs` (run in
  `prebuild`, and committed so `npm run dev` serves it). It swaps the couple's order, the URLs,
  the preview card and the manifest, and adds `data-side="bridal"` to `<html>`. Edit `index.html`,
  never the copy; the script stops if any substitution no longer lands.
- **`SIDE` / `BRIDAL` / `COUPLE` / `ROOT_PATH`** in `src/config.js` read that attribute. Every place
  the couple is named uses `COUPLE` (`.en` / `.sd`), never a literal. Public files (print card,
  song, `sw.js`) are reached through `ROOT_PATH` because the bridal page is one folder down — a
  bare `./assets/...` from `/bridal/` is a 404.
- **Strings that name the hosts** — `cardText`, and through `COUPLE` `calSummary` and the RSVP
  headers — follow the side inside `i18n.js`. The four RSVP labels are unchanged.
- **Cards:** `npm run card` (`scripts/card-hosts.py`) writes all four files from the artwork at
  `89d2b1b`, never from its own output: `card-print.png` / `card-web.webp` (groom's) and
  `card-print-bridal.png` / `card-web-bridal.webp` (bride's). The hosts are set in the kicker's own
  Cormorant SC, size, tracking and gold, with "invite you to the" a step smaller, on three lines (names,
  family name, "invite you to the") in the ground between the bismillah and the title; the star and
  bismillah were moved up together (28px print / 21px web) into the open arch to make the room. On the bride's
  card the two names are **moved, not re-typeset**: each is lifted
  as ink off its own ground and laid onto the ground where it goes; "their son / their daughter" and the bride's card's "son of
  Jallal Hyder Shah Bukhari & Rubina" are set in the italic of the line they replace, at its size,
  baseline and gold. The groom's card keeps its original "daughter of Barkat Ali & Mumtaz". Nothing at or below the date
  line moves, so DateMask still holds. `html[data-side=bridal] .cardimg,.letter` swaps the web cut.
- **Preview:** `npm run og` writes `og-card.jpg` and `og-card-bridal.jpg` (Anusha Nizamani first).
  The bridal page's `og:image` is `og-card-bridal.jpg?v=1`.
- **Offline:** `sw.js` precaches both shells, `./` and `./bridal/`, and a navigation falls back to
  the shell of its own side — the bride's page must never open as the groom's with no signal.
- **RSVP:** `RSVP_PHONE_BRIDAL` / `RSVP_ENDPOINT_BRIDAL` (`VITE_…_BRIDAL` in `.env`) send `/bridal/`
  replies to the bride's family. Empty, they fall back to the groom's side's number and Sheet.
- **Guest links:** `npm run links -- --bridal` reads `guests-bridal.txt` and writes
  `/bridal/?to=` links, messages and the QR into `out/bridal/`.
- The app bundle is `main-*.js` now (two entries share it), so the self-heal script in `index.html`
  matches `(index|main)-`.

## Nice-to-haves discussed but not built

- "Light a diya for us" tap interaction on the closing page

## Deployment

`npm run build` outputs to `docs/`. GitHub Pages: Settings → Pages → deploy from branch
`main`, folder `/docs`. Guest links take `?to=Name` and render "Dear Name," on the envelope, and
`?lang=sd` opens it in Sindhi.

`docs/` is committed, so the build is part of the change — push a source edit without rebuilding
and the site quietly keeps serving the previous version. `.github/workflows/check.yml` catches
exactly that.

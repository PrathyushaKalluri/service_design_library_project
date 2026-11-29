# Showcase build notes (for whoever builds a page)

Site root: `docs/` (GitHub Pages serves it as `/`). Everything is static HTML, CSS and vanilla JS. No build step, no frameworks, no external requests except optional Google Fonts. Works offline when opened from disk.

## Files

| Page | Path |
|---|---|
| Explainer (the redesign end to end) | `docs/index.html` |
| Tap In: entry and saved laptop | `docs/prototypes/tap-in.html` |
| Find It: catalogue, map and accessible wayfinding | `docs/prototypes/find-it.html` |
| Ask Once: requests, audiobooks, braille on request | `docs/prototypes/ask-once.html` |
| Hold It: desk, back-by time, held items (last) | `docs/prototypes/hold-it.html` |

Each page links `../assets/style.css` (or `assets/style.css` from index) and uses its classes: `.topbar`, `.wrap`, `.proto` (two columns: `.stage` interactive on the left, `.notes` explanation on the right), `.compare` with `.today` and `.after`, `.steps`, `.device.phone|kiosk|desktop` with `.screen`, `.btn.primary|go|ghost`, `.pill.change|fail|warn`, `.switcher` with `button[aria-pressed]`, `table.simple`, `.toast`, `.sr-only`.

## Shared top bar (copy into every page, set aria-current on the current link)

```html
<a class="skip-link" href="#main">Skip to content</a>
<header class="topbar">
  <a class="brand" href="../index.html">IIITH Library redesign</a>
  <nav aria-label="Prototypes">
    <a href="../index.html">Explainer</a>
    <a href="tap-in.html">Tap In</a>
    <a href="find-it.html">Find It</a>
    <a href="ask-once.html">Ask Once</a>
    <a href="hold-it.html">Hold It</a>
  </nav>
</header>
```

## Every prototype page has

1. A title, the one-line promise, and a short "how to use this prototype" line.
2. A view switcher where it makes sense: Student view / Staff view (backstage) / What changed.
3. The interactive flow on the left, inside a device frame, with a step indicator. Every step works with keyboard and screen reader; status changes announced through an `aria-live` region.
4. On the right, for each step, a note that updates with the step: what happens today (`.today`), what happens after (`.after`), which fragment it fixes (by plain name, e.g. "one visit recorded four ways"), who owns it backstage, and the offline fallback.
5. A "Today vs after" summary and a "Who benefits" list at the bottom.
6. A footer: "Prototype for PD1.402 Service Design, IIITH. Demo data only; no real student data."

## Content rules

- Demo data only: made-up names like "Student A", roll numbers like 2025XXXX01, laptop "Dell Latitude 5440, serial ends 7Q2".
- No face recognition anywhere. Entry is ID card tap or a QR from the student's ID, with the paper register as fallback.
- No individual tracking. Counts are totals.
- Plain, friendly microcopy. Contractions. No em or en dashes. No words like leverage, seamless, robust, delve.
- Don't name other universities on the pages. Describe patterns generically.
- Must work at 360 px wide, in light and dark mode, and with `prefers-reduced-motion`.
- Library facts to use: two floors; ground floor has the gate, property counter, circulation desk ("CIRCULATION DESK / CHECK-OUT"), stacks; first floor has the 54-seat reading room with carrels. Counter 10 AM to 8 PM, Monday to Saturday. LIBSYS 10 with Web OPAC; RFID since 2018. Dewey Decimal call numbers (e.g. 005.133 KER for a C programming book).

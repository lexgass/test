// TYPE AND GRID. The idea gives each widget its motif, its color and its layout. Type, spacing and parts are 1 system: copy `system` from start.js and build with it.
// - Face: default or rounded, on the root. Monospaced only for small codes. No serif, fontWidth, italic or tracking. Sentence case, no capitals as a label.
// - Sizes: words 13, 15, 17, 20; the hero 28, 34, 48. No size between, none computed, no text shrinks below 13. 3 sizes in a family, 4 at most (5 from large on). Weight and the second ink give the order, not size: a row is 15 semibold over 15 regular, or 13 over 13 where it is dense, and its value and button have that size (`font: 13`). 3 or more columns, steps, and the labels of a chart or line: 13. A title or Header is 1 Text at 17 semibold (15 in medium and small if it is long). 1 size in a line. The hero is 34 (28 if long, 48 for a short number that stands alone), bold, with its unit in the same Text ("39 days"), no `monospacedDigit` unless it runs live, RIGHT UNDER its label at 15 in the second ink, with 1 quiet line after it. 1 hero. A hero of words: 28 (20 if long) bold, in small 17.
// - Inks: `ink` for titles and values, `gray` (70%) for labels and second lines, `muted` (down to 50%) for the least: times, units, axes, done rows.
// - Margin: 20 on all 4 sides for letters and icons, 16 for buttons and boxes. The host gives 16, the root of `system` adds 4; a button or box reaches out by `margin: -4` on its side. With a Header of 32 at the top: no padding at the top. Heights add up to 122 in small and medium, 318 in large, 514 in extraLarge (4 more for each side with no padding). 8 or more between a button and the text over it. The first line starts at the top margin, the last part ends at the bottom one: in small the 1 row of a List fills its page (title and second line together at the top, state or button at the bottom), and its page buttons stand in a Header. Only grounds, blocks and charts run to the edge: then a root ZStack with `fullBleed: true, padding: 0`, and padding 20 on the layer of words. An icon button in a corner: frameAlign its icon to the margin. In a band of color at the top (52 or more) the words stand in its middle, and the first row 12 under it.
// - Room is short in medium: 2 rows where they fit, 1 only if long titles crowd; a list beside a hero of 34 is 13, with icons 17, and the whole row takes the tap. 3 or 4 short items show whole (rows of 32, no pages), a row keeps its name, sender and amount, and drops to 13 over 13 before a fact goes. In a row with a button the time follows the name, as a 2nd Text with `fixedSize` ("Ana · 9:20"). If a title is cut, take the tile out, or give it 2 lines. A List has spacing 2 at most: the air is inside the row, and whole rows fill the room, 7 a page at most.
// - Gaps: the root has `lineGap: 3` for text that wraps. 6 between lines of 15 or more, 4 between lines of 13 and in small, rows 2 x that apart, 8 between buttons and boxes, 12 after an icon tile, 16 between blocks.
// - Icons: 17, 1 style, 20 in a tile or as a tick, in rows only if they differ from row to row. The arrow of a trend or the mark of a state stands AFTER its words, so that text keeps 1 left edge. The line of the page buttons holds 1 short Text with no icon, which names the things ("7 tasks left", not "7 left"), and Refresh at most. 8 between it and the first row.
// - 1 main button, 40 tall (36 beside text or under 3 lines in small; 44 only across large), filled with the ink. Others are quiet: 32 tall, a thin line, no wider than their word needs. With an icon: 6 before the word, 4 more padding after it. Only a button has an outline. A chip is flat, no capsule, at font 15 or at the size of its row. A box (radius 16, words 12 inside) only where it is the thing itself (a sign, a meeting) or holds another kind of content (ticks beside a countdown, a quote): never round a row, round all content, as a highlight, or in a box. Rows need no dividers. In a table the last column stands right.
// - The bar: 2 or 3 groups, each on 1 left edge, each with room around it. A price in medium: label, number and change at the left, the chart and its 2 small lines at the right, nothing more.
// STATES. An empty track keeps its steps (8 glasses = 8 marks), never 1 blank box or stripes at the edge. A hidden answer is a few words ("Answer hidden"), not gray bars. No made-up history to fill a size. Empty or done: what comes next, a calm picture or a short good word. "Done" takes the caption away and makes the value 1 step larger. A rest day has its own picture. A warning is a 17 pt badge on the icon, not a new line. The hour: 4 to 6 `timeline` entries a day with other grounds or pictures. All entries of a family together have 400,000 characters as text at most, or the iPhone ends the widget for its memory.

// ICONS. `Icon(name, {style, fill})` draws Phosphor Icons by their names ("arrow-up-right"), in a square of 1.2 x the font. No SF Symbols, no logos. The drawing is smaller than its square: font 17 beside words and in buttons, 20 in a tile. Find a name: `check.mjs --icons coffee rain`.
// STYLES. No `style`: lines, for controls and beside words; bold at weight semibold or more, also an inherited one ("bold" and "regular" force it). "fill": solid, for the on state, tiny sizes and busy ground. "duotone": thin lines over a pale shape, for things (sun, cup, pet) from font 17 on: take it where icons tell rows or cells apart, and for an empty state. The prop `fill` gives that shape a second color: the thing's own or the accent. Keep it far from the lines' color in both modes, as in `Icon("sun", {font: 28, style: "duotone", color: "#3A2A00", fill: "#FFC53D"})`; under white lines take a middle or deep tone. A tinted or clear Home Screen drops that color: never show a state by it. 1 style for the things of a widget, plus "fill" for on. plus, minus, x, check, checks and dots-three keep lines: fill and duotone put them in a box. fill does so with waves, chart-line and list-checks too, and puts snowflake on a disc.
// AN IDEA that you may use, not a rule: if the widget is about 1 thing that an icon shows well (a cat, a plant, a coffee, a race, a target), 1 duotone icon of it in 2 colors, font 40 to 56, can name the subject in the FIRST picture. Pick its place by the direction: beside the title, beside the number, in a corner, in a ring, on a badge or a stamp. Look the thing up with `--icons`. Leave it out where you draw the thing, or where the number or the manner needs the room.
// Actions: plus minus x check checks plus-circle x-circle check-circle circle play pause stop shuffle arrow-clockwise (refresh) arrow-counter-clockwise (reset) arrow-bend-up-left (undo) arrows-clockwise pencil-simple trash copy export (share) magnifying-glass gear-six dots-three
// Arrows: arrow-up arrow-down arrow-left arrow-right arrow-up-right arrow-square-out caret-up caret-down caret-left caret-right trend-up trend-down
// State: warning warning-circle info question prohibit seal-check lock lock-open eye eye-slash bell bell-slash cloud-slash (offline) star heart flag push-pin thumbs-up smiley crown target trophy lightning lightbulb fire sparkle
// Time, sky, place: clock timer alarm hourglass calendar sun sun-horizon moon moon-stars cloud cloud-sun cloud-rain cloud-snow cloud-fog cloud-lightning drop wind snowflake umbrella thermometer globe map-pin house buildings tree leaf mountains waves
// Things: envelope chat phone user users book-open note file folder list-checks gift ticket key coffee fork-knife pill barbell bed bicycle car train airplane person-simple-run paw-print plant credit-card wallet coins chart-bar chart-line gauge camera music-note headphones game-controller dice-five cake wrench broom brain
// 4 names draw another thing than in Phosphor: memory a brain, notification a bell, share an arrow out of a box, book an open book. Names in older widgets (add, starFilled) still work. Weather in 2 or 3 colors: `skyGlyph` of parts.js, not mixed with the cloud icons. If no icon shows the thing: draw it, say it in a word, or leave it out: no icon of another meaning, no emoji in its place. A thin icon over 40 pt is no hero: take duotone or fill, or draw it.

// 1. FUNCTIONS. Copy into widget.js only those that you use, as they are, with those that they call. x, y, w, h, d, r are points from the top left. A part with x and y goes into pin(...).
// PARTS. Copy the ones that you need, as they are. x, y, w, h, d are points from the top left of the widget. A part with x and y goes into pin(...).
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const pin = (...kids) => ZStack({ align: "topLeading", ...FULL, frameAlign: "topLeading" }, kids);
const box = (x, y, w, h, ...kids) => ZStack({ align: "topLeading", width: w, height: h, frameAlign: "topLeading", offset: { x, y } }, kids);   // a part with its own 0...1 room for Paths
const dice = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;                                       // the same chance at each render
const draw = (d, w, h, paint) => Path({ d, width: w, height: h, ...paint });
const line = (color, lineWidth = 2) => ({ stroke: color, lineWidth, lineCap: "round" });
// system(): the parts of TYPE AND GRID in 1 palette, each color a {light, dark} pair or 1 value. With no argument: the white card. root: the props of the root. t: a text in the ink, second: in gray. hero: a value under its label. pair: a title over its gray line. chip: a value on a flat sign. tile: an icon on a plate. box: a group on the well color. main and quiet take o.icon and o.font. round: a button with only an icon. Its code is in the example.
// DATES AND COUNTS. Do not work out a date, a count of days, a streak or the moon anew: copy these, as they are. The first 5 (DAY, dayAt, FORMATS and formatOf, dayOf, partsOf) go with each of the others.
// A day is a whole number here: the count of calendar days since Jan 1 1970. Days add and subtract as numbers, with no hours, no zone and no change of the clocks between them. dayAt, dayOf, nextOccurrence and nextWeekday give such a day.
// now is ctx.now and zone is ctx.timeZone, each time. when: ms, seconds (as many APIs send them), a Date, a day, or a text of an API ("2026-11-30", "2026-11-30T18:00": the day as it stands there. With "Z" or "+01:00" at its end: that moment, in the zone).
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;                                           // month: 1 to 12. dayAt(2026, 11, 31) is Dec 1
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };   // each format is made 1 time: to make one is slow
const dayOf = (when, zone) => {   // NaN when there is no date: null, "", a text that is no date. Guard it, and show a dash
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;   // a day already
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};   // 1e9 to 4e9 are the seconds of 2001 to 2096. As ms they would be 5 weeks of 1970
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const partsOf = day => { const d = new Date(day * DAY); return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, n: d.getUTCDate(), weekday: d.getUTCDay() }; };   // weekday: 0 is Sunday
const sayDay = (day, locale, options = { weekday: "short", month: "short", day: "numeric" }) => formatOf(locale, { ...options, timeZone: "UTC" }).format(new Date(day * DAY));   // the weekday and the date from 1 number: "Sat, Nov 14"
const daysUntil = (when, now, zone) => dayOf(when, zone) - dayOf(now, zone);                                        // calendar days: 0 is today, 1 is tomorrow, below 0 is past
const sayIn = n => (n === 0 ? "today" : n === 1 ? "tomorrow" : n === -1 ? "yesterday" : n > 0 ? "in " + n + " days" : -n + " days ago");
const count = (n, one, many = one + "s") => n + " " + (+n === 1 ? one : many);                                       // "1 day", "2 days", "0 days"
const nextOccurrence = (month, n, now, zone) => { const today = dayOf(now, zone), year = partsOf(today).year; for (let y = year; y <= year + 8; y++) { const day = dayAt(y, +month, +n); if (day >= today && partsOf(day).n === +n) return day; } return undefined; };   // a birthday, a holiday: today counts. Feb 29 waits for a leap year. Feb 30: undefined
const nextWeekday = (weekday, now, zone) => { const today = dayOf(now, zone); return today + (weekday - partsOf(today).weekday + 7) % 7; };   // today counts
const daysFrom = (first, n) => Array.from({ length: n }, (_, i) => first + i);                                      // a forecast: daysFrom(dayOf(now, zone), 5)
// For `timeline`: 1 picture ahead at the start of each of the next n days, by the iPhone's own clock and zone. No code runs by itself at midnight. With `refreshMinutes: 720` the list is made anew long before it ends, and each entry costs memory and time, so 3 are enough: timeline(ctx) { return midnights(ctx.now); }
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });
const weekOf = (day, firstWeekday = 0) => daysFrom(day - (partsOf(day).weekday - firstWeekday + 7) % 7, 7);         // the 7 days of the week that holds the day. firstWeekday: 0 Sunday, 1 Monday
const weekNumber = day => { const thursday = day - (partsOf(day).weekday + 6) % 7 + 3; return 1 + Math.floor((thursday - dayAt(partsOf(thursday).year, 1, 1)) / 7); };   // ISO 8601
const dayOfYear = day => day - dayAt(partsOf(day).year, 1, 1) + 1;
const daysInMonth = (year, month) => partsOf(dayAt(year, month + 1, 0)).n;
const monthGrid = (year, month, firstWeekday = 0) => { const first = weekOf(dayAt(year, month, 1), firstWeekday)[0], weeks = Math.ceil((dayAt(year, month + 1, 1) - first) / 7); return Array.from({ length: weeks }, (_, w) => daysFrom(first + w * 7, 7).map(day => ({ day, n: partsOf(day).n, inMonth: partsOf(day).month === (month + 11) % 12 + 1 }))); };   // rows of 7 cells. Leave a cell empty, or faint, when inMonth is false
const weekdayLabels = (locale, firstWeekday = 0, width = "narrow") => daysFrom(3 + firstWeekday, 7).map(day => sayDay(day, locale, { weekday: width }));   // the head of the grid, in the same order
// markOf(day): true (or 1, or a time) when the day is done, false when it has failed, undefined when it has no mark. Today with no mark is still open and does not end the streak. Today failed gives 0. The count stops at the first day that is not done, and after 10 years.
const streak = (markOf, today) => { if (markOf(today) === false) return 0; let n = 0; for (let day = markOf(today) ? today : today - 1; markOf(day) && n < 3660; day--) n++; return n; };
const bestStreak = (markOf, first, today) => { let best = 0, run = 0; for (let day = first; day <= today; day++) { run = markOf(day) ? run + 1 : 0; best = Math.max(best, run); } return best; };
const share = (part, whole) => (!(whole > 0) || !(part > 0) ? 0 : part >= whole ? 100 : Math.min(Math.max(Math.round(part / whole * 100), 1), 99));   // the % for the words, rounded. 100 only when all is done, 0 only when nothing is. The bar takes part / whole

// 2. THE EXAMPLE for your build. Take its build and its finish (type, gaps, parts, calm), not its colors. For the very same subject keep its motif too.
// EXAMPLE, level 2. Build: a summary that a scheduled task of the person writes. The request: "each morning give me a summary of my unread mail, the things that matter most. as a widget"
// Level 2, motif: an envelope holds the count, chips number the points. Learn: data.json, its age, a run that found nothing.
// THE TOOL'S NAME AND ITS INPUT IN task.txt ARE MADE UP. Take yours from the real call in the chat. The keys of data.json are yours to choose, but for "at". Do not copy the minute in "cron": take yours from ROUTINE.
// widget.json: "feed": true, "connector": null, "updates": [{"kind": "routine", "origin": "asked", "words": "each morning", "cron": "CRON_TZ=America/Los_Angeles 38 6 * * *", "when": "every morning at about 7", "reads": ["Gmail"], "most": {"points": 5}}]
// task.txt: Read the unread mails of the last 24 hours in the inbox with Gmail's search_threads (query: is:unread in:inbox newer_than:1d, 30 at the most). Pick the 5 at the most that need the person to act or to know today. Leave out newsletters, receipts and notices. headline: the morning in 6 words or less. For each pick, title: what it is about, in the person's language, and note: who wrote, and what they want. With no such mail: headline All quiet, and no points.
// data.json, published as the 4th file, with texts as long as the widget has room for, since their lengths are the runs' limits: {"at": "2026-11-15T14:52:07Z", "headline": "...", "points": [{"title": "...", "note": "..."}, ... up to 5]}
// look: {"idea":"What in my mail needs me today","hero":"A mint envelope with the count","verdict":"the run's own headline / All quiet","archetype":"headline","palette":"indigo, white ink, mint","type":"system"}
// from parts.js, as it is
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o }), pill = (label, color, { icon, font = 15, ...o }) => HStack({ spacing: 6, clip: "capsule", ...o }, icon ? Icon(icon, { font: 17, weight: "semibold", color }) : null, t(label, font, "semibold", { color, padding: { trailing: icon ? 4 : 0 } }));
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    main: (label, action, args, o = {}) => Button({ action, args }, pill(label, ground, { height: 40, padding: { horizontal: 16 }, background: ink, ...o })),
    quiet: (label, action, args, o = {}) => Button({ action, args }, pill(label, ink, { height: 32, padding: { horizontal: 12 }, border: { color: { color: ink, opacity: 0.2 }, width: 1 }, ...o })),
    round: (icon, label, action, args, o = {}) => Button({ action, args }, Icon(icon, { label, font: 17, color: gray, width: 32, height: 32, ...o })),
    tile: (name, o = {}) => Icon(name, { font: 20, color: accent, width: 36, height: 36, background: well, cornerRadius: 12, ...o }),
    hero: (label, value, font = 34, o = {}) => VStack({ align: "leading", spacing: 2 }, t(label, 15, "regular", { color: gray }), t(value, font, "bold", { contentTransition: "numericText", accentable: true, ...o })),
    pair: (title, line, font = 15, o = {}) => VStack({ align: "leading", spacing: font > 13 ? 6 : 4, maxWidth: "infinity", frameAlign: "leading" }, t(title, font, "semibold", o), line ? t(line, font, "regular", { color: gray, ...o }) : null),
    chip: (value, font = 15, o = {}) => t(value, font, "bold", { color: ground, background: accent, cornerRadius: 10, height: 36, padding: { horizontal: 8 }, ...o }),
    box: (o, ...kids) => VStack({ align: "leading", spacing: 6, padding: 12, background: well, cornerRadius: 16, ...o }, kids),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, ...FULL } }; };
const P = (light, dark) => ({ light, dark }), MINT = "#7DF5D5", SOFT = "#FFFFFFB3";
const { t, second, chip, well, root } = system({ ground: P("#2B1FA8", "#1D1570"), well: P("#4438CC", "#30279A"), ink: "#FFFFFF", gray: SOFT, accent: MINT });
// WAIT: the longest time between 2 runs (weekdays only: 3 days). A run with nothing new may send no push, so data is old only after 2 waits plus 1 hour.
const DAY = 86400000, WAIT = DAY, OLD = 2 * WAIT + 3600000, LEFT = { textAlign: "leading", maxWidth: "infinity", frameAlign: "leading" };
// the largest size at which n characters fit in w x h
const fit = (n, w, h, sizes) => sizes.find(s => Math.ceil(n * s * 0.54 / (w * 0.94)) <= Math.floor(h / (s * 1.2))) || sizes[sizes.length - 1];
const INK = "#150F55", EDGE = { leading: -4 };
// the envelope holds the count or an icon
const env = (h, v, z) => ZStack({ align: "bottom", width: h * 4 / 3, height: h, background: MINT, cornerRadius: h > 40 ? 16 : 8, margin: h > 28 ? EDGE : { bottom: 4 } }, Path({ d: [["M", 0, 0], ["L", 0.5, 0.4], ["L", 1, 0], ["Z"]], fill: "#3FCFAE", ...FULL }),
  v > 0 ? t(v, z, "bold", { color: INK, height: h * 0.66, accentable: true }) : Icon(v, { font: z, style: "bold", color: INK, height: h * 0.6 }));
const text = v => (typeof v === "string" ? v.trim() : "");

widget = {
  layout: 2,
  initialState: { at: 0, headline: "", points: [] }, refreshMinutes: 60,
  // The iPhone puts the newest data.json into the storage under "data", also with the app closed, and then runs load(). A run can write less than the sample, so each level is tested.
  async load(ctx) {
    const d = storage.get("data", null), at = d && typeof d.at === "string" ? Date.parse(d.at) : NaN;
    ctx.state.at = isNaN(at) ? 0 : at;
    ctx.state.headline = d ? text(d.headline) : "";
    ctx.state.points = (d && Array.isArray(d.points) ? d.points : []).filter(p => p && text(p.title)).slice(0, 5).map(p => ({ title: text(p.title), note: text(p.note) }));
  },
  // The entry comes no sooner than 1 day: iOS shows it with no check for new data, so after a night it would call good data old.
  timeline(ctx) { return [{ at: ctx.state.at + Math.max(OLD, DAY), state: {} }]; },
  render(ctx) {
    const H = ctx.height, f = ctx.family, w = ctx.width - 40, s = ctx.state, list = s.points, small = f === "small", tall = f === "large" || f === "extraLarge", xl = f === "extraLarge";
    const base = { ...root, spacing: 0, align: "leading" };
    // The meta line: the day of the brief. After 2 missed runs: its age, which iOS counts itself.
    const old = s.at > 0 && ctx.now - s.at >= OLD, day = s.at ? new Intl.DateTimeFormat(ctx.locale, { weekday: "long", timeZone: ctx.timeZone }).format(new Date(s.at)) : "";
    const meta = z => HStack({ spacing: 4, height: z * 1.2, maxWidth: "infinity" }, old ? [second("Age", z), Text({ date: s.at, style: "relative", font: z, color: SOFT, lineLimit: 1, ...LEFT })] : second(day || "Your brief", z, LEFT));
    // No row: no run yet, or a run that found nothing.
    if (!list.length) { const [big, note] = s.at ? [s.headline || "All quiet", "All done."] : ["No brief yet", "Soon."], name = s.at ? "check" : "sun-horizon";
      return VStack({ ...base, padding: { horizontal: 4, bottom: 4 } }, env(tall ? (xl ? w * 0.75 + 6 : 160) : small ? 32 : 44, name, tall ? 64 : 17), Spacer(), meta(small ? 13 : 15),
        t(big, tall ? 28 : small ? 17 : 20, "semibold", { lineLimit: tall ? 3 : small ? 2 : 1, minScale: 0.8, ...LEFT, padding: { top: 4 }, privacy: !!(s.at && s.headline) }), second(note, 15, { ...LEFT, padding: { top: small ? 4 : 6 } })); }
    const head = Header({ spacing: small ? 6 : 12, height: 32 }, tall ? null : env(small ? 28 : 30, list.length, 15), t(small ? "new" : "Mail that needs you", tall ? 17 : 15, "semibold", { minScale: 0.9, ...LEFT }));
    const words = (p, a, b, z, o) => VStack({ align: "leading", spacing: z > 13 ? 6 : 4, ...LEFT, ...o }, t(p.title, z, "semibold", { lineLimit: a, ...LEFT, privacy: true }), p.note ? second(p.note, z, { lineLimit: b, ...LEFT, privacy: true }) : null);
    const row = (i, h, o, kid) => HStack({ spacing: 12, height: h, ...LEFT, ...o }, chip(i + 1, 15, { color: MINT, background: well, width: 40, margin: EDGE }), kid);
    // In small 1 point fills its page.
    if (!tall) { const top = old && !small, h = (H - (top ? 94 : 68)) / (small || old ? 1 : 2);
      const one = (p, i) => small ? VStack({ spacing: 0, height: h }, words(p, 2, 2, 13), Spacer({ minLength: 0 }), meta(13)) : row(i, h, { frameAlign: "bottomLeading" }, words(p, 1, old ? 2 : 1, old ? 15 : 13));
      return VStack({ ...base, spacing: 6, padding: { horizontal: 4, bottom: 4, top: top ? 4 : 0 } }, top ? meta(13) : null, List({ id: "points", spacing: 0 }, head, list.map(one))); }
    // The tall ones: envelope, day and headline, then the List. The air of the last row is the bottom margin.
    const n = xl ? 5 : H < 350 ? 3 : 4, rh = xl ? 76 : 54, eh = H - 72 - n * rh, room = eh - 26, z = fit(s.headline.length, w - eh * 4 / 3 - 12, room, [20, 17]);
    return VStack({ ...base, padding: { horizontal: 4 } }, HStack({ spacing: 16 }, env(eh, list.length, xl ? 34 : 28), VStack({ spacing: 6, padding: { top: 2 } }, meta(15),
      t(s.headline, z, "semibold", { lineLimit: Math.max(1, Math.floor(room / (z * 1.2))), minScale: 0.8, ...LEFT, height: room, frameAlign: "topLeading", privacy: true }))), List({ id: "points", spacing: 0, padding: { top: 8 } }, head, list.map((p, i) => row(i, rh, {}, words(p, 1, xl ? 2 : 1, 15)))));
  },
};

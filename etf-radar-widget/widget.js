// ETF Radar: today's change of a watchlist of ETFs (Euronext Paris), from Yahoo Finance.
const ETFS = [
  { s: "CW8.PA", name: "MSCI World", short: "World" },
  { s: "ESE.PA", name: "S&P 500", short: "S&P" },
  { s: "PUST.PA", name: "Nasdaq-100", short: "Nasdaq" },
  { s: "MEUD.PA", name: "Europe 600", short: "Europe" },
  { s: "C40.PA", name: "CAC 40", short: "CAC" },
  { s: "PAEEM.PA", name: "Émergents", short: "Émerg." },
];
const chartUrl = s => "https://query1.finance.yahoo.com/v8/finance/chart/" + s + "?range=1mo&interval=1d";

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

const P = (light, dark) => ({ light, dark }), UP = P("#1E7B34", "#4ADE80"), DOWN = P("#C0392B", "#FF7A70");
const S = system({ accent: P("#1F5FBF", "#6AA8FF") }), { t, second, root } = S, LEFT = { maxWidth: "infinity", frameAlign: "leading" };

const chg = r => (r.now / r.prev - 1) * 100, month = r => (r.now / r.closes[0] - 1) * 100;
const tone = v => (v > 0 ? UP : v < 0 ? DOWN : S.gray);
const pct = (ctx, v) => (v > 0.005 ? "+" : v < -0.005 ? "\u2212" : "") + new Intl.NumberFormat(ctx.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Math.abs(v)) + " %";
const money = (ctx, r) => new Intl.NumberFormat(ctx.locale, { style: "currency", currency: r.cur || "EUR", minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(r.now);
const spark = (r, w, h) => Chart({ type: "line", data: r.closes, color: tone(chg(r)), lineWidth: 2, xAxis: false, yAxis: false, width: w, height: h, label: "Cours de " + r.name + " sur un mois" });
const row = (ctx, r, f, rh) => Link("https://finance.yahoo.com/quote/" + r.s,
  HStack({ spacing: 12, height: rh, maxWidth: "infinity" },
    VStack({ align: "leading", spacing: f > 13 ? 6 : 4, ...LEFT }, t(r.name, f, "semibold"), second(r.s.replace(".PA", ""), f)),
    spark(r, 56, 24),
    VStack({ align: "trailing", spacing: f > 13 ? 6 : 4, width: 92 },
      t(money(ctx, r), f, "semibold", { monospacedDigit: true }),
      t(pct(ctx, chg(r)), f, "semibold", { color: tone(chg(r)), monospacedDigit: true, contentTransition: "numericText" }))));

widget = {
  layout: 2,
  initialState: { rows: [], at: 0 },
  refreshMinutes: 15,
  async load(ctx) {
    ctx.state.rows = await Promise.all(ETFS.map(async e => {
      const r = await fetch(chartUrl(e.s));
      if (!r.ok) throw new Error("HTTP " + r.status + " for chart " + e.s + ": " + (await r.text()).slice(0, 200));
      const res = (await r.json())?.chart?.result?.[0];
      const closes = (res?.indicators?.quote?.[0]?.close || []).filter(v => v > 0).map(v => Math.round(v * 100) / 100);
      if (closes.length < 2) throw new Error("no prices for " + e.s);
      const now = res?.meta?.regularMarketPrice > 0 ? res.meta.regularMarketPrice : closes[closes.length - 1];
      return { s: e.s, name: e.name, short: e.short, cur: res?.meta?.currency || "EUR", now, prev: closes[closes.length - 2], closes: closes.slice(-23) };
    }));
    ctx.state.at = ctx.now;
  },
  leftOut: { small: ["refresh"] },
  actions: { async refresh(ctx) { await widget.load(ctx); } },
  render(ctx) {
    const f = ctx.family, W = ctx.width, H = ctx.height, rows = ctx.state.rows || [];
    if (!rows.length) return VStack({ ...root, align: "center", spacing: 12 }, Icon("chart-line", { font: 34, style: "duotone", color: S.accent, fill: P("#D6E4F8", "#24344D") }), t(ctx.loadError ? "Cours indisponibles" : "Chargement des cours", 15, "semibold", { lineLimit: 2, textAlign: "center" }));
    const avg = rows.reduce((a, r) => a + chg(r), 0) / rows.length, up = rows.filter(r => chg(r) > 0).length, down = rows.filter(r => chg(r) < 0).length;
    const again = side => S.round("arrow-clockwise", "Actualiser", "refresh", undefined, { frameAlign: side });
    if (f === "small") return VStack({ ...root, align: "leading", spacing: 0, padding: { horizontal: 4, bottom: 4 } },
      List({ id: "etf", spacing: 0 }, Header({ height: 32 }, t("Mes ETF", 17, "semibold", LEFT)),
        rows.map(r => VStack({ align: "leading", spacing: 0, height: H - 68, maxWidth: "infinity" },
          second(r.name + " auj.", 15),
          t(pct(ctx, chg(r)), 28, "bold", { color: tone(chg(r)), minScale: 0.7, contentTransition: "numericText", accentable: true }),
          Spacer({ minLength: 0 }),
          HStack({ spacing: 8, maxWidth: "infinity" }, t(money(ctx, r), 15, "semibold", { monospacedDigit: true, ...LEFT }), spark(r, 44, 20))))));
    if (f === "medium") return ZStack({ ...root, align: "topTrailing", padding: { horizontal: 4, bottom: 4 } },
      List({ id: "etf", spacing: 0 }, Header({ height: 32, padding: { trailing: 32 } }, t("Mes ETF · moy. " + pct(ctx, avg), 15, "semibold", { ...LEFT, minScale: 0.8 })),
        rows.map(r => row(ctx, r, 13, (H - 68) / 2))),
      again("trailing"));
    const top = withRefresh => HStack({ spacing: 12, align: "top", height: 61, maxWidth: "infinity" }, S.hero("Mes ETF · moyenne du jour", pct(ctx, avg), 34, { color: tone(avg) }), Spacer({ minLength: 0 }), withRefresh ? again("topTrailing") : null);
    const list = (avail, f, pitch, withRefresh) => { const n = Math.max(1, Math.floor(avail / pitch));
      return ZStack({ align: "topTrailing", ...FULL }, List({ id: "etf", spacing: 0 }, Header({ height: 32, padding: { trailing: withRefresh ? 32 : 0 } }, t(up + " en hausse · " + down + " en baisse", 15, "semibold", { ...LEFT, minScale: 0.8 })), rows.map(r => row(ctx, r, f, avail / n))), withRefresh ? again("trailing") : null); };
    const best = rows.reduce((a, r) => (month(r) > month(a) ? r : a), rows[0]);
    const bars = h => VStack({ align: "leading", spacing: 4, maxWidth: "infinity" },
      second("Sur un mois · en tête : " + best.short + " " + pct(ctx, month(best)), 15),
      Chart({ type: "bar", data: rows.map(r => ({ x: r.short, y: Math.round(month(r) * 100) / 100, color: tone(month(r)) })), barRadius: 4, yAxis: false, height: h, maxWidth: "infinity", label: "Variation sur un mois par ETF" }));
    if (f === "extraWide") { const cw = (W - 72) / 2;
      return HStack({ ...root, align: "top", spacing: 32 },
        VStack({ align: "leading", spacing: 16, width: cw, maxHeight: "infinity" }, top(false), Spacer({ minLength: 0 }), bars(H - 40 - 61 - 16 - 22 - 20)),
        VStack({ align: "leading", spacing: 0, width: cw, maxHeight: "infinity" }, list(H - 40 - 32, 15, 56, true))); }
    if (f === "extraLarge") return VStack({ ...root, align: "leading", spacing: 0 }, top(true), VStack({ margin: { vertical: 16 }, maxWidth: "infinity" }, bars(70)), list(H - 40 - 61 - 32 - 92 - 32, 15, 56, false));
    return VStack({ ...root, align: "leading", spacing: 12 }, top(true), list(H - 40 - 61 - 12 - 32, 13, 50, false));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => { const rows = ctx.state.rows || [], avg = rows.length ? rows.reduce((a, r) => a + chg(r), 0) / rows.length : null;
      return VStack({ spacing: 0 }, Icon("chart-line", { font: 15, label: "ETF" }), Text(avg === null ? "\u2014" : pct(ctx, avg).replace(" %", "%"), { font: 15, weight: "semibold", lineLimit: 1, minScale: 0.6 })); },
    rectangular: ctx => { const rows = ctx.state.rows || [], avg = rows.length ? rows.reduce((a, r) => a + chg(r), 0) / rows.length : null;
      return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" },
        Text("Mes ETF", { font: 15, weight: "semibold", lineLimit: 1 }),
        Text(rows.length ? rows[0].name + " " + pct(ctx, chg(rows[0])) : "Pas encore de cours", { font: 15, lineLimit: 1, minScale: 0.6 }),
        Text(avg === null ? "Moyenne \u2014" : "Moyenne " + pct(ctx, avg), { font: 15, lineLimit: 1, minScale: 0.6, color: "secondary" })); },
    inline: ctx => { const rows = ctx.state.rows || [], avg = rows.length ? rows.reduce((a, r) => a + chg(r), 0) / rows.length : null;
      return Text(avg === null ? "ETF \u2014" : "ETF moy. " + pct(ctx, avg), { lineLimit: 1 }); },
  },
};

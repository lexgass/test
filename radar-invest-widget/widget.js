// Radar Invest: questions answered each morning, best indices over 1 year, AI indices, best 50/50 mixes (Yahoo Finance) and upcoming IPOs (daily task).
const IDX = [
  { k: "^GSPC", name: "S&P 500", short: "S&P 500", where: "États-Unis", cos: ["NVDA", "MSFT", "AAPL"] }, { k: "^NDX", name: "Nasdaq-100", short: "Nasdaq", where: "États-Unis", cos: ["NVDA", "MSFT", "AVGO"] },
  { k: "URTH", name: "MSCI World", short: "World", where: "Monde", cos: ["NVDA", "MSFT", "AAPL"] }, { k: "^FCHI", name: "CAC 40", short: "CAC 40", where: "France", cos: ["MC.PA", "TTE.PA", "AIR.PA"] },
  { k: "^STOXX", name: "Stoxx 600", short: "Stoxx", where: "Europe", cos: ["ASML.AS", "SAP.DE", "MC.PA"] }, { k: "^NSEI", name: "Nifty 50", short: "Nifty", where: "Inde", cos: ["RELIANCE.NS", "HDFCBANK.NS"] },
  { k: "^BSESN", name: "Sensex", short: "Sensex", where: "Inde", cos: ["RELIANCE.NS", "HDFCBANK.NS"] },
  { k: "^SOX", name: "Semi-conducteurs", short: "Semis", where: "Indice SOX", ai: true, cos: ["NVDA", "AVGO", "AMD"] }, { k: "BOTZ", name: "Robotique et IA", short: "Robots", where: "ETF BOTZ", ai: true, cos: ["NVDA", "ISRG"] },
  { k: "AIQ", name: "IA et tech", short: "IA tech", where: "ETF AIQ", ai: true, cos: ["NVDA", "MSFT"] }, { k: "CHAT", name: "IA générative", short: "IA géné.", where: "ETF CHAT", ai: true, cos: ["NVDA", "MSFT"] },
];
// Large companies held by these indices (not a full list, not ranked by weight).
const COS = { NVDA: "Nvidia", MSFT: "Microsoft", AAPL: "Apple", AVGO: "Broadcom", AMD: "AMD", ISRG: "Intuitive Surgical", "MC.PA": "LVMH", "TTE.PA": "TotalEnergies", "AIR.PA": "Airbus",
  "ASML.AS": "ASML", "SAP.DE": "SAP", "RELIANCE.NS": "Reliance", "HDFCBANK.NS": "HDFC Bank" };
// [key, label, VoiceOver label when chosen]
// [key, icon, VoiceOver label when chosen, when not]
const TABS = [["ask", "chat-circle", "Questions, choisi", "Questions"], ["idx", "trophy", "Indices, choisi", "Indices"], ["ai", "brain", "Indices IA, choisi", "Indices IA"],
  ["co", "buildings", "Entreprises, choisi", "Entreprises"], ["mix", "intersect", "Mixes, choisi", "Mixes"], ["ipo", "bell", "IPO, choisi", "IPO"]];
const TITLE = { ask: "Questions du jour", idx: "Indices sur 1 an", ai: "Indices IA sur 1 an", co: "Entreprises sur 1 an", mix: "Meilleurs mixes 50/50", ipo: "IPO à venir" };

const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o });
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    round: (icon, label, action, args, o = {}) => Button({ action, args }, Icon(icon, { label, font: 17, color: gray, width: 32, height: 32, ...o })),
    chip: (value, font = 15, o = {}) => t(value, font, "bold", { color: ground, background: accent, cornerRadius: 10, height: 36, padding: { horizontal: 8 }, ...o }),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, design: "rounded", ...FULL } }; };
const P = (light, dark) => ({ light, dark });
const S = system({ ground: P("#99EBAA", "#042F12"), well: P("#7CDD93", "#0D401E"), ink: P("#04270F", "#E7F7E9"), gray: P("#04270FBF", "#E7F7E9B8"), accent: P("#005725", "#86DF9A"), muted: P("#04270FB8", "#E7F7E99E") });
const { t, second, chip, root } = S, LEFT = { maxWidth: "infinity", frameAlign: "leading" }, DOWN = P("#8A1C1C", "#FF9B8F");
const DAY = 86400000, OLD = 2 * DAY + 3600000;
const text = v => (typeof v === "string" ? v.trim() : "");
const pct = (ctx, v) => (v > 0.05 ? "+" : v < -0.05 ? "\u2212" : "") + new Intl.NumberFormat(ctx.locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(Math.abs(v)) + " %";
const week = ts => Math.floor((ts + 3 * 86400) / 604800);
const std = a => { const m = a.reduce((x, y) => x + y, 0) / a.length; return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / Math.max(1, a.length - 1)); };

// Every entry of every view as 1 shape: kind, title, line, value (a % or null), url, rank.
const entries = (s, tab) => tab === "ask" ? (s.answers || []).map(a => ({ kind: "ask", title: a.q, line: a.a }))
  : tab === "ipo" ? (s.ipos || []).map(x => ({ kind: "ipo", title: x.name, line: [x.where, x.when].filter(Boolean).join(" · "), when: x.when, url: x.url }))
  : tab === "mix" ? (s.mixes || []).map((x, i) => ({ kind: "mix", title: x.name, line: "50/50 · risque " + x.vol + " %", value: x.ret, rank: i + 1 }))
  : tab === "co" ? (s.cos || []).map((x, i) => ({ kind: "co", title: x.name, line: x.in, value: x.r1y, rank: i + 1 }))
  : (s.items || []).filter(x => !!x.ai === (tab === "ai")).map((x, i) => ({ kind: tab, title: x.name, short: x.ai ? x.where : x.name, line: x.where + (x.lead ? " · " + x.lead : ""), value: x.r1y, rank: i + 1 }));
const KIND = { ask: "Question du jour", ipo: "IPO à venir", idx: "Indice sur 1 an", ai: "Indice IA sur 1 an", co: "Entreprise sur 1 an", mix: "Mix 50/50 sur 1 an" };

widget = {
  layout: 2,
  initialState: { items: [], mixes: [], cos: [], ipos: [], answers: [], at: 0, tab: {} },
  refreshMinutes: 60,
  async load(ctx) {
    const d = storage.get("data", null), at = d && typeof d.at === "string" ? Date.parse(d.at) : NaN, s = ctx.state;
    s.at = isNaN(at) ? 0 : at;
    s.ipos = (d && Array.isArray(d.ipos) ? d.ipos : []).filter(x => x && text(x.name)).slice(0, 8).map(x => ({ name: text(x.name), where: text(x.where), when: text(x.when), url: /^https:\/\//.test(text(x.url)) ? text(x.url) : "" }));
    s.answers = (d && Array.isArray(d.answers) ? d.answers : []).filter(x => x && text(x.q) && text(x.a)).slice(0, 3).map(x => ({ q: text(x.q), a: text(x.a) }));
    // 1 weekly chart of 1 year for each index and each company: 24 requests, sent together.
    const weekly = async k => {
      const r = await fetch("https://query1.finance.yahoo.com/v8/finance/chart/" + encodeURIComponent(k) + "?range=1y&interval=1wk");
      if (!r.ok) throw new Error("HTTP " + r.status + " for chart " + k + ": " + (await r.text()).slice(0, 200));
      const res = (await r.json())?.chart?.result?.[0], ts = res?.timestamp || [], cl = res?.indicators?.quote?.[0]?.close || [], w = {};
      ts.forEach((x, i) => { if (cl[i] > 0) w[week(x)] = cl[i]; });
      const keys = Object.keys(w).map(Number).sort((a, b) => a - b);
      return keys.length < 10 ? null : { r1y: (w[keys[keys.length - 1]] / w[keys[0]] - 1) * 100, w };
    };
    const coKeys = Object.keys(COS), [got, coGot] = await Promise.all([Promise.all(IDX.map(e => weekly(e.k))), Promise.all(coKeys.map(weekly))]);
    const coR = {}; coKeys.forEach((k, i) => { if (coGot[i]) coR[k] = Math.round(coGot[i].r1y * 10) / 10; });
    s.cos = coKeys.filter(k => coR[k] !== undefined).map(k => { const inIdx = IDX.filter(e => e.cos.includes(k)).map(e => e.short);
      return { name: COS[k], r1y: coR[k], in: inIdx[0] + (inIdx.length > 1 ? " et " + (inIdx.length - 1) + " autres" : "") }; }).sort((x, y) => y.r1y - x.r1y);
    const items = IDX.map((e, i) => got[i] && { ...e, ...got[i], lead: e.cos.filter(k => coR[k] !== undefined).sort((a, b) => coR[b] - coR[a]).map(k => COS[k])[0] || "" }).filter(Boolean);
    if (!items.length) throw new Error("no index data");
    const mixes = [];
    for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
      const a = items[i], b = items[j], keys = Object.keys(a.w).filter(k => b.w[k]).map(Number).sort((x, y) => x - y);
      if (keys.length < 10) continue;
      const rets = keys.slice(1).map((k, n) => 0.5 * (a.w[k] / a.w[keys[n]] - 1) + 0.5 * (b.w[k] / b.w[keys[n]] - 1));
      const ret = (0.5 * a.w[keys[keys.length - 1]] / a.w[keys[0]] + 0.5 * b.w[keys[keys.length - 1]] / b.w[keys[0]] - 1) * 100, vol = std(rets) * Math.sqrt(52) * 100;
      if (ret > 0 && vol > 0) mixes.push({ name: a.short + " + " + b.short, ret: Math.round(ret * 10) / 10, vol: Math.round(vol), score: ret / vol });
    }
    s.mixes = mixes.sort((x, y) => y.score - x.score).slice(0, 5).map(({ score, ...m }) => m);
    s.items = items.map(({ w, cos, ...e }) => ({ ...e, r1y: Math.round(e.r1y * 10) / 10 })).sort((x, y) => y.r1y - x.r1y);
  },
  timeline(ctx) { return ctx.state.at ? [{ at: ctx.state.at + Math.max(OLD, DAY), state: {} }] : []; },
  leftOut: { small: ["tab", "refresh"], medium: ["tab"] },
  actions: {
    async refresh(ctx) { await widget.load(ctx); },
    async tab(ctx, args) { ctx.state.tab = { ...ctx.state.tab, [ctx.family]: args.to }; },
  },
  render(ctx) {
    const s = ctx.state, f = ctx.family, W = ctx.width, H = ctx.height;
    const old = s.at > 0 && ctx.now - s.at >= OLD, day = s.at ? new Intl.DateTimeFormat(ctx.locale, { day: "numeric", month: "short", timeZone: ctx.timeZone }).format(new Date(s.at)) : "";
    const tab = s.tab?.[f] || "ask";
    const again = S.round("arrow-clockwise", "Actualiser", "refresh", undefined, { frameAlign: "trailing" });
    const val = (v, z) => t(pct(ctx, v), z, "bold", { color: v < 0 ? DOWN : S.ink, monospacedDigit: true, fixedSize: true });
    const all = [...entries(s, "ask"), ...entries(s, "ipo"), ...entries(s, "idx"), ...entries(s, "ai"), ...entries(s, "co"), ...entries(s, "mix")];
    // A row of a tab: the rank as a chip, the title over its line, the value at the right.
    const row = (z, rh, answerLines) => e => { const body = HStack({ spacing: 12, height: rh, maxWidth: "infinity" },
        e.rank ? chip(e.rank, 13, { width: 32, height: 24, cornerRadius: 8, padding: { horizontal: 2 }, accentable: true }) : null,
        VStack({ align: "leading", spacing: z > 13 ? 6 : 4, ...LEFT }, t(e.title, z, "semibold"), e.line ? second(e.line, z, { lineLimit: e.kind === "ask" ? answerLines : 1 }) : null),
        e.value === undefined ? null : val(e.value, z));
      return e.url ? Link(e.url, body) : body; };
    const head = (title, refresh) => Header({ height: 32, padding: { trailing: refresh ? 32 : 0 } }, t(old ? "Infos du " + day : title, 15, "semibold", { ...LEFT, minScale: 0.8 }));
    const none = (k, h) => VStack({ align: "center", spacing: 8, ...FULL, height: h }, Icon(k === "ipo" ? "bell" : k === "ask" ? "chat" : "chart-line", { font: 28, style: "duotone", color: S.accent, fill: S.well }),
      t(k === "ipo" ? (s.at ? "Aucune IPO annoncée" : "IPO demain matin") : k === "ask" ? "Réponses demain matin" : ctx.loadError ? "Indices indisponibles" : "Chargement des indices", 15, "semibold", { lineLimit: 2, textAlign: "center" }));
    const tabList = (z, avail, pitch, lines) => { const rows = entries(s, tab), n = Math.max(1, Math.floor(avail / pitch));
      return ZStack({ align: "topTrailing", ...FULL }, List({ id: "list-" + tab, spacing: 0 }, head(TITLE[tab], true), rows.length ? rows.map(row(z, avail / n, lines)) : null),
        rows.length ? null : VStack({ padding: { top: 32 }, ...FULL }, none(tab, avail)), again); };
    const tabBar = () => HStack({ spacing: 6, maxWidth: "infinity", margin: { horizontal: -4 } }, TABS.map(([k, icon, on, off]) => Button({ action: "tab", args: { to: k } },
      Icon(icon, { font: 17, style: k === tab ? "fill" : undefined, color: k === tab ? S.ground : S.ink, height: 32, maxWidth: "infinity", background: k === tab ? S.ink : S.well, cornerRadius: 10, border: k === tab ? { color: S.ink, width: 2 } : undefined, label: k === tab ? on : off }))));
    const top = (s.items || []).slice(0, 6);
    const bars = h => VStack({ align: "leading", spacing: 6, maxWidth: "infinity", height: h }, t("Rendement sur 1 an, les 6 premiers", 15, "semibold"),
      top.length ? Chart({ type: "bar", data: top.map(x => ({ x: x.short, y: x.r1y, color: x.r1y < 0 ? DOWN : S.accent })), barRadius: 4, yAxis: false, maxWidth: "infinity", maxHeight: "infinity", label: "Rendement sur 1 an des 6 meilleurs indices" }) : none("idx", h - 24));

    if (f === "small") return VStack({ ...root, align: "leading", spacing: 0, padding: { horizontal: 4, bottom: 4 } },
      all.length ? List({ id: "all", spacing: 0 }, Header({ height: 32 }, t(old ? day : "Radar", 15, "semibold", LEFT)),
        all.map(e => VStack({ align: "leading", spacing: 4, height: H - 68, maxWidth: "infinity" },
          e.kind === "ask" ? second(e.line, 13, { color: S.ink, lineLimit: 6, ...LEFT }) : [second(KIND[e.kind], 13, LEFT), e.kind === "mix" ? VStack({ align: "leading", spacing: 0 }, e.title.split(" + ").map((p, i) => t((i ? "+ " : "") + p, 15, "semibold"))) : t(e.short || e.title, 15, "semibold", { lineLimit: 2 }), Spacer({ minLength: 0 }),
            e.value === undefined ? second(e.when || e.line, 13, { lineLimit: 2 }) : t(pct(ctx, e.value), 28, "bold", { color: e.value < 0 ? DOWN : S.ink, minScale: 0.7 })])))
      : none("idx", H - 40));
    if (f === "medium") return ZStack({ ...root, align: "topTrailing", padding: { horizontal: 4, bottom: 4 } },
      List({ id: "all-m", spacing: 0 }, head("Radar Invest", true), all.map(e => HStack({ spacing: 12, height: (H - 68) / 2, maxWidth: "infinity" },
        e.kind === "ask" ? second(e.line, 13, { color: S.ink, lineLimit: 2, ...LEFT }) : VStack({ align: "leading", spacing: 4, ...LEFT }, t(e.title, 13, "semibold"), second(e.kind === "ipo" ? e.line : KIND[e.kind] + (e.kind === "mix" ? "" : " · " + e.line), 13)),
        e.value === undefined ? null : val(e.value, 13)))),
      all.length ? null : VStack({ padding: { top: 32 }, ...FULL }, none("idx", H - 68)), again);
    if (f === "extraWide") { const cw = (W - 72) / 2;
      return HStack({ ...root, align: "top", spacing: 32 },
        VStack({ width: cw, maxHeight: "infinity" }, bars(H - 40)),
        VStack({ align: "leading", spacing: 12, width: cw, maxHeight: "infinity" }, tabBar(), tabList(13, H - 40 - 44 - 32, tab === "ask" ? 72 : 50, 2))); }
    if (f === "extraLarge") return VStack({ ...root, align: "leading", spacing: 12 }, tabBar(), bars(150), tabList(tab === "ask" ? 15 : 15, H - 40 - 44 - 162 - 32, tab === "ask" ? 84 : 56, 3));
    return VStack({ ...root, align: "leading", spacing: 12 }, tabBar(), tabList(13, H - 40 - 44 - 32, tab === "ask" ? 72 : 50, 2));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => { const b = (ctx.state.items || [])[0];
      return VStack({ spacing: 0 }, Icon("trophy", { font: 15, label: "Meilleur indice" }), Text(b ? pct(ctx, b.r1y).replace(" %", "%") : "\u2014", { font: 15, weight: "semibold", lineLimit: 1, minScale: 0.6 })); },
    rectangular: ctx => { const b = (ctx.state.items || [])[0], ipo = (ctx.state.ipos || [])[0];
      return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" },
        Text("Top 1 an", { font: 15, weight: "semibold", lineLimit: 1 }),
        Text(b ? b.name + " " + pct(ctx, b.r1y) : "Pas encore de données", { font: 15, lineLimit: 1, minScale: 0.6 }),
        Text(ipo ? "IPO : " + ipo.name : "IPO : aucune annoncée", { font: 15, lineLimit: 1, minScale: 0.6, color: "secondary" })); },
    inline: ctx => { const b = (ctx.state.items || [])[0]; return Text(b ? "Top " + b.short + " " + pct(ctx, b.r1y) : "Top 1 an \u2014", { lineLimit: 1 }); },
  },
};

// NusaData router, chart mounting, province table and search.
// Hash routes: #/overview #/population #/economy #/prices #/employment #/provinces
import { barChart, lineChart, hbarChart } from "./charts.js";
import {
  POPULATION_SERIES, ISLAND_SHARES, AGE_STRUCTURE, PROVINCES,
  GDP_GROWTH_SERIES, GDP_NOMINAL_SERIES, INFLATION_SERIES,
  UNEMPLOYMENT_SERIES, POVERTY_SERIES, HEADLINES, COUNTRY_FACTS,
} from "./data.js";
import { renderPage, PAGE_TITLES } from "./pages.js";

const ROUTES = ["overview", "population", "economy", "prices", "employment", "provinces"];
const TOTAL_POP = 281.6; // million, 2024, BPS — denominator for province shares.

// Which chart goes in each slot, and how to draw it in either style.
const CHARTS = {
  "pop-line": { points: POPULATION_SERIES.map((p) => ({ label: String(p.year), value: p.value })), unit: "M", decimals: 1, label: "Population 2015-2025" },
  "gdp-bar": { points: GDP_GROWTH_SERIES.map((p) => ({ label: String(p.year), value: p.value })), unit: "%", decimals: 2, label: "GDP growth 2020-2025" },
  "gdp-nominal": { points: GDP_NOMINAL_SERIES.map((p) => ({ label: String(p.year), value: p.value })), unit: "", decimals: 0, label: "Nominal GDP 2020-2024" },
  "inflation-bar": { points: INFLATION_SERIES.map((p) => ({ label: String(p.year), value: p.value })), unit: "%", decimals: 2, label: "CPI inflation 2020-2025" },
  "unemp-line": { points: UNEMPLOYMENT_SERIES.map((p) => ({ label: String(p.year), value: p.value })), unit: "%", decimals: 2, label: "Unemployment 2020-2024" },
  "poverty-bar": { points: POVERTY_SERIES.map((p) => ({ label: String(p.year), value: p.value })), unit: "%", decimals: 2, label: "Poverty rate 2018-2024" },
  "island-hbar": { rows: ISLAND_SHARES.map((r) => ({ label: r.island, value: r.share, suffix: "%" })), decimals: 2, label: "Population share by island" },
  "age-hbar": { rows: AGE_STRUCTURE.map((r) => ({ label: r.group, value: r.share, suffix: "%" })), decimals: 1, label: "Age structure 2024" },
  "province-hbar": { rows: PROVINCES.map((r) => ({ label: r.name, value: r.population, suffix: "M" })), decimals: 1, label: "Largest provinces" },
};

const chartKind = {}; // slot key -> "line" | "bar" (persisted per slot while on the site)

function drawChart(slot) {
  const key = slot.dataset.chart;
  const spec = CHARTS[key];
  if (!spec) return;
  slot.innerHTML = "";
  if (spec.rows) {
    slot.appendChild(hbarChart(spec.rows, { decimals: spec.decimals, label: spec.label }));
    return;
  }
  const kind = chartKind[key] || (key.includes("bar") ? "bar" : "line");
  const opts = { unit: spec.unit, decimals: spec.decimals, label: spec.label };
  slot.appendChild(kind === "bar" ? barChart(spec.points, opts) : lineChart(spec.points, opts));
}

function mountCharts(root) {
  root.querySelectorAll(".chart").forEach(drawChart);
}

// ---- Province table ----
let provSort = { key: "rank", dir: 1 };
let provIsland = "all";
let provQuery = "";

function provinceRows() {
  let rows = PROVINCES.map((p, i) => ({ ...p, rank: i + 1, share: (p.population / TOTAL_POP) * 100 }));
  if (provIsland !== "all") rows = rows.filter((r) => r.island === provIsland);
  if (provQuery) rows = rows.filter((r) => r.name.toLowerCase().includes(provQuery));
  const k = provSort.key, d = provSort.dir;
  rows.sort((a, b) => {
    const av = a[k], bv = b[k];
    return (typeof av === "string" ? av.localeCompare(bv) : av - bv) * d;
  });
  return rows;
}

function renderProvinceTable(root) {
  const tbody = root.querySelector("#prov-table tbody");
  if (!tbody) return;
  const rows = provinceRows();
  tbody.innerHTML = rows.map((r) => `<tr data-province="${r.name}" tabindex="0">
    <td>${r.rank}</td><td>${r.name}</td><td>${r.island}</td>
    <td>${r.population.toFixed(1)}</td><td>${r.share.toFixed(1)}%</td></tr>`).join("");
  const count = root.querySelector("#prov-count");
  if (count) count.textContent = rows.length === PROVINCES.length
    ? `Showing all ${rows.length} largest provinces.`
    : `Showing ${rows.length} of ${PROVINCES.length} provinces.`;
}

function showProvinceDetail(root, name) {
  const p = PROVINCES.find((x) => x.name === name);
  const box = root.querySelector("#prov-detail");
  const picker = root.querySelector("#prov-picker");
  if (picker) picker.value = name;
  if (!p || !box) return;
  const share = ((p.population / TOTAL_POP) * 100).toFixed(1);
  const rank = PROVINCES.findIndex((x) => x.name === name) + 1;
  box.innerHTML = `<dl class="facts">
    <div class="fact"><dt>Province</dt><dd><strong>${p.name}</strong><span>Rank #${rank} of ${PROVINCES.length} largest</span></dd></div>
    <div class="fact"><dt>Population</dt><dd><strong>${p.population.toFixed(1)} million</strong><span>Mid-2024 estimate, BPS</span></dd></div>
    <div class="fact"><dt>Island</dt><dd><strong>${p.island}</strong><span></span></dd></div>
    <div class="fact"><dt>Share of Indonesia</dt><dd><strong>${share}%</strong><span>Of 281.6 million people, 2024</span></dd></div>
  </dl>`;
}

function mountProvinces(root) {
  const picker = root.querySelector("#prov-picker");
  if (picker) {
    picker.innerHTML = `<option value="">— Select a province —</option>` +
      PROVINCES.map((p) => `<option value="${p.name}">${p.name} — ${p.population.toFixed(1)}M</option>`).join("");
    picker.addEventListener("change", () => { if (picker.value) showProvinceDetail(root, picker.value); });
  }
  renderProvinceTable(root);
  const filter = root.querySelector("#prov-filter");
  if (filter) filter.addEventListener("input", () => { provQuery = filter.value.trim().toLowerCase(); renderProvinceTable(root); });
  root.querySelectorAll("[data-island]").forEach((btn) => btn.addEventListener("click", () => {
    provIsland = btn.dataset.island;
    root.querySelectorAll("[data-island]").forEach((b) => b.classList.toggle("on", b === btn));
    renderProvinceTable(root);
  }));
  root.querySelectorAll("#prov-table th[data-sort]").forEach((th) => th.addEventListener("click", () => {
    const k = th.dataset.sort;
    if (provSort.key === k) provSort.dir *= -1; else provSort = { key: k, dir: 1 };
    renderProvinceTable(root);
  }));
  root.querySelector("#prov-table tbody").addEventListener("click", (e) => {
    const tr = e.target.closest("tr[data-province]");
    if (tr) showProvinceDetail(root, tr.dataset.province);
  });
}

// ---- Search: every headline, fact and page, navigable from the header ----
const SEARCH_INDEX = [
  ...ROUTES.map((r) => ({ name: PAGE_TITLES[r] + " page", page: r, target: null })),
  ...HEADLINES.map((h) => ({ name: `${h.label}: ${h.value} (${h.note})`, page: "overview", target: `kpi-${h.key}` })),
  ...COUNTRY_FACTS.map((f) => ({ name: `${f.label}: ${f.value}`, page: "overview", target: "ov-facts" })),
  { name: "Population 2015–2025 chart", page: "population", target: "pop-main" },
  { name: "GDP growth chart", page: "economy", target: "eco-growth" },
  { name: "Inflation chart", page: "prices", target: "pri-main" },
  { name: "Unemployment chart", page: "employment", target: "emp-main" },
  { name: "Poverty chart", page: "employment", target: "emp-pov" },
  { name: "Province table", page: "provinces", target: "prov-table-card" },
];

function mountSearch() {
  const input = document.querySelector("#site-search");
  const box = document.querySelector("#search-results");
  if (!input || !box) return;
  const close = () => { box.innerHTML = ""; box.hidden = true; };
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (q.length < 2) { close(); return; }
    const hits = SEARCH_INDEX.filter((i) => i.name.toLowerCase().includes(q)).slice(0, 8);
    if (!hits.length) { box.innerHTML = `<p class="search-empty">No indicator matches “${input.value.trim()}”.</p>`; box.hidden = false; return; }
    box.innerHTML = hits.map((h, i) => `<button type="button" data-hit="${i}">${h.name}</button>`).join("");
    box.hidden = false;
    box.querySelectorAll("[data-hit]").forEach((btn) => btn.addEventListener("click", () => {
      const hit = hits[Number(btn.dataset.hit)];
      close(); input.value = "";
      go(hit.page, hit.target);
    }));
  });
  input.addEventListener("keydown", (e) => { if (e.key === "Escape") { close(); input.blur(); } });
  document.addEventListener("click", (e) => { if (!e.target.closest(".search")) close(); });
}

function go(route, targetId) {
  if (!ROUTES.includes(route)) route = "overview";
  if (location.hash !== `#/${route}`) location.hash = `#/${route}`;
  render(route);
  if (targetId) {
    requestAnimationFrame(() => {
      const t = document.getElementById(targetId);
      if (t) { t.scrollIntoView({ behavior: "smooth", block: "start" }); t.classList.add("flash"); setTimeout(() => t.classList.remove("flash"), 1600); }
    });
  } else window.scrollTo(0, 0);
}

function render(route) {
  if (!ROUTES.includes(route)) route = "overview";
  const main = document.querySelector("#page");
  main.innerHTML = renderPage(route);
  mountCharts(main);
  if (route === "provinces") mountProvinces(main);
  document.querySelectorAll(".nav-link").forEach((a) => {
    const on = a.dataset.route === route;
    a.classList.toggle("on", on);
    if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  document.title = `NusaData — ${PAGE_TITLES[route]} · Indonesia`;
}

function currentRoute() {
  const m = location.hash.match(/^#\/([a-z]+)/);
  return m && ROUTES.includes(m[1]) ? m[1] : "overview";
}

function init() {
  mountSearch();
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#main-nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", (e) => {
      if (e.target.closest(".nav-link") && nav.classList.contains("open")) {
        nav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }
  document.querySelector("#page").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-chart-toggle]");
    if (!btn) return;
    const key = btn.dataset.chartToggle;
    chartKind[key] = btn.dataset.kind;
    btn.parentElement.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b === btn));
    const slot = document.querySelector(`.chart[data-chart="${key}"]`);
    if (slot) drawChart(slot);
  });
  window.addEventListener("hashchange", () => render(currentRoute()));
  render(currentRoute());
}

init();

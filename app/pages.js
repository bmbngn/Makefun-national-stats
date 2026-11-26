// One render function per page. Each returns an HTML string; chart slots are
// <div class="chart" data-chart="..."> filled in by app.js after insertion.
import {
  HEADLINES, POPULATION_SERIES, POPULATION_SOURCE, ISLAND_SHARES, ISLAND_SOURCE,
  AGE_STRUCTURE, AGE_SOURCE, PROVINCES, PROVINCE_SOURCE, GDP_GROWTH_SERIES,
  GDP_GROWTH_SOURCE, GDP_NOMINAL_SERIES, GDP_NOMINAL_SOURCE, INFLATION_SERIES,
  INFLATION_SOURCE, UNEMPLOYMENT_SERIES, UNEMPLOYMENT_SOURCE, POVERTY_SERIES,
  POVERTY_SOURCE, COUNTRY_FACTS, RELEASES,
} from "./data.js";

function sourceLine(text) {
  return `<p class="source">Source: ${text}</p>`;
}

function chartCard(id, title, subtitle, chartKey, toggle) {
  return `<section class="card chart-card" id="${id}">
    <div class="card-head"><div><h2>${title}</h2><p class="muted">${subtitle}</p></div>
    ${toggle ? `<div class="toggle" role="group" aria-label="Chart type">
      <button type="button" data-chart-toggle="${chartKey}" data-kind="line" class="on">Line</button>
      <button type="button" data-chart-toggle="${chartKey}" data-kind="bar">Bars</button>
    </div>` : ""}</div>
    <div class="chart" data-chart="${chartKey}"></div>
  </section>`;
}

function kpiCards() {
  return HEADLINES.map((h) => `<article class="kpi" id="kpi-${h.key}">
    <p class="kpi-label">${h.label}</p>
    <p class="kpi-value">${h.value}</p>
    <p class="kpi-note">${h.note}</p>
    <p class="kpi-source">${h.source}</p>
  </article>`).join("");
}

export function renderOverview() {
  return `
  <h1>Indonesia at a glance</h1>
  <p class="lede">The headline numbers for the world's fourth most populous country — population, economy, prices, jobs and poverty — each with its source and year.</p>
  <div class="kpi-grid">${kpiCards()}</div>
  ${chartCard("ov-pop", "Population keeps growing", "Millions of people, 2015–2025", "pop-line", true)}
  ${sourceLine(POPULATION_SOURCE)}
  ${chartCard("ov-gdp", "Growth settled near 5%", "Real GDP growth, percent year-on-year, 2020–2025", "gdp-bar", true)}
  ${sourceLine(GDP_GROWTH_SOURCE)}
  <section class="card" id="ov-islands">
    <h2>Where people live</h2>
    <p class="muted">Share of the national population by island group, SUPAS 2025.</p>
    <div class="chart" data-chart="island-hbar"></div>
    ${sourceLine(ISLAND_SOURCE)}
  </section>
  <section class="card" id="ov-facts">
    <h2>Country facts</h2>
    <dl class="facts">${COUNTRY_FACTS.map((f) => `<div class="fact"><dt>${f.label}</dt><dd><strong>${f.value}</strong><span>${f.note}</span></dd></div>`).join("")}</dl>
  </section>
  <section class="card" id="ov-releases">
    <h2>Latest releases</h2>
    <ul class="releases">${RELEASES.map((r) => `<li><span class="rel-date">${r.date}</span><span>${r.title}</span><span class="rel-src">${r.source}</span></li>`).join("")}</ul>
  </section>`;
}

export function renderPopulation() {
  return `
  <h1>Population</h1>
  <p class="lede">281.6 million people in 2024, growing about 1% a year. The 2020 census counted 270,203,917; the 2025 intercensal survey counted 284.67 million.</p>
  ${chartCard("pop-main", "Population, 2015–2025", "Millions of people", "pop-line", true)}
  ${sourceLine(POPULATION_SOURCE)}
  <section class="card" id="pop-age">
    <h2>Age structure, 2024</h2>
    <p class="muted">A young country: about 69% of people are of working age (15–64).</p>
    <div class="chart" data-chart="age-hbar"></div>
    ${sourceLine(AGE_SOURCE)}
  </section>
  <section class="card" id="pop-islands">
    <h2>Population by island</h2>
    <p class="muted">Java holds 158.41 million people — 55.65% of everyone in Indonesia — on about 7% of the land.</p>
    <div class="chart" data-chart="island-hbar"></div>
    ${sourceLine(ISLAND_SOURCE)}
  </section>
  <section class="card" id="pop-facts">
    <h2>Key facts</h2>
    <dl class="facts">
      <div class="fact"><dt>2020 census</dt><dd><strong>270,203,917</strong><span>BPS</span></dd></div>
      <div class="fact"><dt>Growth rate</dt><dd><strong>1.08% a year</strong><span>Average over the past five years, SUPAS 2025</span></dd></div>
      <div class="fact"><dt>Median age</dt><dd><strong>30.1 years</strong><span>2024, United Nations</span></dd></div>
      <div class="fact"><dt>Urban share</dt><dd><strong>59.0%</strong><span>2024, United Nations</span></dd></div>
      <div class="fact"><dt>Dependency ratio</dt><dd><strong>45.05</strong><span>2025, SUPAS — about 45 dependants per 100 working-age people</span></dd></div>
      <div class="fact"><dt>Density</dt><dd><strong>≈148 / km²</strong><span>National · Java: 1,171 / km² (2020 census)</span></dd></div>
    </dl>
  </section>`;
}

export function renderEconomy() {
  return `
  <h1>Economy</h1>
  <p class="lede">Southeast Asia's largest economy: US$1.40 trillion of output in 2024, growing 5.03% — the world's 15th largest economy by nominal GDP.</p>
  ${chartCard("eco-growth", "GDP growth, 2020–2025", "Percent year-on-year", "gdp-bar", true)}
  ${sourceLine(GDP_GROWTH_SOURCE)}
  ${chartCard("eco-nominal", "Nominal GDP, 2020–2024", "US$ billions", "gdp-nominal", true)}
  ${sourceLine(GDP_NOMINAL_SOURCE)}
  <section class="card" id="eco-table">
    <h2>The economy in numbers</h2>
    <table class="data-table"><tbody>
      <tr><th>GDP, nominal (2024)</th><td>US$1,396.3 billion</td><td>World Bank</td></tr>
      <tr><th>GDP, rupiah (2024)</th><td>Rp22,138.96 trillion</td><td>BPS</td></tr>
      <tr><th>GDP per capita (2024)</th><td>Rp78.62 million · US$4,960.33</td><td>BPS</td></tr>
      <tr><th>GDP, PPP (2024)</th><td>US$4.66 trillion</td><td>World Bank</td></tr>
      <tr><th>GDP growth (2025)</th><td>5.11%</td><td>BPS</td></tr>
      <tr><th>Manufacturing share</th><td>≈19% of GDP</td><td>World Bank, 2024</td></tr>
      <tr><th>Exchange rate</th><td>Rp15,855 per US$</td><td>2024 average, CIA World Factbook</td></tr>
    </tbody></table>
  </section>
  <section class="card" id="eco-note">
    <h2>Reading the numbers</h2>
    <p>Growth dipped to −2.07% in the pandemic year 2020, then recovered to above 5% in 2022 and has held near 5% since. Nominal GDP passed US$1.3 trillion in 2022 and US$1.4 trillion in 2024. In purchasing-power terms the economy is about US$4.66 trillion — the world's 8th largest on that measure.</p>
  </section>`;
}

export function renderPrices() {
  return `
  <h1>Prices &amp; inflation</h1>
  <p class="lede">Consumer prices rose 1.57% in the year to December 2024 — inside Bank Indonesia's 2.5% ± 1% target band, after the 5.51% spike of 2022.</p>
  ${chartCard("pri-main", "CPI inflation, 2020–2025", "December, year-on-year, percent", "inflation-bar", true)}
  ${sourceLine(INFLATION_SOURCE)}
  <section class="card" id="pri-target">
    <h2>The target</h2>
    <p>Bank Indonesia targets inflation of <strong>2.5% ± 1%</strong>. December 2024 came in at 1.57%, below the middle of the band; the full-year 2024 average was 1.84%.</p>
    ${sourceLine(SOURCES_NOTE_PRICES)}
  </section>
  <section class="card" id="pri-table">
    <h2>Year by year</h2>
    <table class="data-table"><thead><tr><th>Year</th><th>CPI inflation (Dec, yoy)</th></tr></thead>
    <tbody>${INFLATION_SERIES.map((r) => `<tr><td>${r.year}</td><td>${r.value.toFixed(2)}%</td></tr>`).join("")}</tbody></table>
    ${sourceLine(INFLATION_SOURCE)}
  </section>`;
}
const SOURCES_NOTE_PRICES = "Bank Indonesia, inflation target corridor; BPS CPI";

export function renderEmployment() {
  return `
  <h1>Employment &amp; poverty</h1>
  <p class="lede">Unemployment fell to 4.91% in August 2024 — 7.47 million people — and poverty to 8.57% in September 2024, the lowest in the series shown here.</p>
  ${chartCard("emp-main", "Open unemployment rate, 2020–2024", "August, percent of the labour force", "unemp-line", true)}
  ${sourceLine(UNEMPLOYMENT_SOURCE)}
  ${chartCard("emp-pov", "Poverty rate, 2018–2024", "Percent of the population", "poverty-bar", true)}
  ${sourceLine(POVERTY_SOURCE)}
  <section class="card" id="emp-facts">
    <h2>Labour market in 2024</h2>
    <dl class="facts">
      <div class="fact"><dt>Unemployed</dt><dd><strong>7.47 million</strong><span>August 2024, BPS</span></dd></div>
      <div class="fact"><dt>New jobs</dt><dd><strong>4.78 million</strong><span>Created during 2024</span></dd></div>
      <div class="fact"><dt>Underemployment</dt><dd><strong>8.0%</strong><span>Working under 35 hours a week and wanting more, Aug 2024</span></dd></div>
      <div class="fact"><dt>Provincial range</dt><dd><strong>1.32% – 6.75%</strong><span>Papua Pegunungan lowest, Jawa Barat highest, Aug 2024</span></dd></div>
      <div class="fact"><dt>Latest reading</dt><dd><strong>4.76%</strong><span>February 2025, BPS</span></dd></div>
      <div class="fact"><dt>Extreme poverty</dt><dd><strong>0.83%</strong><span>2024, down from 1.12% in 2023</span></dd></div>
    </dl>
  </section>
  <section class="card" id="emp-pov-table">
    <h2>Poverty, year by year</h2>
    <table class="data-table"><thead><tr><th>Year</th><th>Poverty rate</th></tr></thead>
    <tbody>${POVERTY_SERIES.map((r) => `<tr><td>${r.year}</td><td>${r.value.toFixed(2)}%</td></tr>`).join("")}</tbody></table>
    ${sourceLine(POVERTY_SOURCE + " — 2020 not shown: no verified figure from a comparable survey round was available for this series.")}
  </section>`;
}

export function renderProvinces() {
  return `
  <h1>Provinces &amp; regions</h1>
  <p class="lede">Indonesia has 38 provinces. The three on Java — Jawa Barat, Jawa Timur and Jawa Tengah — hold more people than the other 35 combined.</p>
  <section class="card" id="prov-chart">
    <h2>Ten largest provinces</h2>
    <p class="muted">Population in millions, mid-2024 estimates.</p>
    <div class="chart" data-chart="province-hbar"></div>
    ${sourceLine(PROVINCE_SOURCE)}
  </section>
  <section class="card" id="prov-table-card">
    <h2>Province table</h2>
    <p class="muted">Type to filter, tap a column heading to sort, tap a row to see its detail.</p>
    <div class="table-tools">
      <label class="visually-hidden" for="prov-filter">Filter provinces</label>
      <input id="prov-filter" type="search" placeholder="Filter provinces…" autocomplete="off">
      <div class="island-filters" role="group" aria-label="Filter by island">
        <button type="button" data-island="all" class="on">All islands</button>
        <button type="button" data-island="Jawa">Jawa</button>
        <button type="button" data-island="Sumatera">Sumatera</button>
        <button type="button" data-island="Sulawesi">Sulawesi</button>
      </div>
    </div>
    <div class="table-wrap"><table class="data-table sortable" id="prov-table">
      <thead><tr>
        <th data-sort="rank">#</th>
        <th data-sort="name">Province</th>
        <th data-sort="island">Island</th>
        <th data-sort="population">Population (millions)</th>
        <th data-sort="share">Share of Indonesia</th>
      </tr></thead>
      <tbody></tbody>
    </table></div>
    <p class="muted" id="prov-count"></p>
    ${sourceLine(PROVINCE_SOURCE)}
  </section>
  <section class="card" id="prov-detail-card">
    <h2>Province detail</h2>
    <label for="prov-picker">Choose a province</label>
    <select id="prov-picker"></select>
    <div id="prov-detail"><p class="muted">Pick a province from the list, or tap a row in the table above.</p></div>
  </section>`;
}

export const PAGE_TITLES = {
  overview: "Overview",
  population: "Population",
  economy: "Economy",
  prices: "Prices & inflation",
  employment: "Employment",
  provinces: "Provinces & regions",
};

export function renderPage(route) {
  switch (route) {
    case "population": return renderPopulation();
    case "economy": return renderEconomy();
    case "prices": return renderPrices();
    case "employment": return renderEmployment();
    case "provinces": return renderProvinces();
    default: return renderOverview();
  }
}

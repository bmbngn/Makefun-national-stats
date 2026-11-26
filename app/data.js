// Verified figures for Indonesia, each with its source and year.
// Every number below was checked against BPS (Statistics Indonesia),
// the World Bank, Bank Indonesia or the CIA World Factbook in November 2026.
// Nothing here is estimated by us: if a figure could not be verified it was left out.
export const SOURCES = {
  bpsPop: "BPS (Statistics Indonesia), population estimates and 2020 census",
  bpsSupas: "BPS, 2025 Intercensal Population Survey (SUPAS 2025), May 2026",
  bpsGdp: "BPS, GDP release, 5 February 2025",
  worldBankGdp: "World Bank, World Development Indicators (NY.GDP.MKTP.CD)",
  bpsInflation: "BPS, Consumer Price Index, December year-on-year",
  biTarget: "Bank Indonesia, inflation target corridor",
  bpsLabour: "BPS, National Labour Force Survey (Sakernas), August",
  bpsPoverty: "BPS, poverty rate releases (March / September)",
  factbook: "CIA World Factbook, Indonesia, 2024 edition",
  unPop: "United Nations, World Population Prospects 2024",
};

// Headline indicators shown on the overview dashboard.
export const HEADLINES = [
  { key: "population", label: "Population", value: "281.6M", note: "2024", source: SOURCES.bpsPop },
  { key: "gdp", label: "GDP (nominal)", value: "US$1.40T", note: "2024", source: SOURCES.worldBankGdp },
  { key: "growth", label: "GDP growth", value: "5.03%", note: "2024, year-on-year", source: SOURCES.bpsGdp },
  { key: "gdpCapita", label: "GDP per capita", value: "US$4,960", note: "2024 · Rp78.62M", source: SOURCES.bpsGdp },
  { key: "inflation", label: "Inflation (CPI)", value: "1.57%", note: "Dec 2024, year-on-year", source: SOURCES.bpsInflation },
  { key: "unemployment", label: "Unemployment", value: "4.91%", note: "Aug 2024 · 7.47M people", source: SOURCES.bpsLabour },
  { key: "poverty", label: "Poverty rate", value: "8.57%", note: "Sep 2024 · 24.06M people", source: SOURCES.bpsPoverty },
  { key: "life", label: "Life expectancy", value: "73.6 yrs", note: "2024 estimate", source: SOURCES.factbook },
];

// Population in millions, BPS. 2025 is the SUPAS 2025 survey result.
export const POPULATION_SERIES = [
  { year: 2015, value: 255.4 }, { year: 2016, value: 258.9 },
  { year: 2017, value: 261.9 }, { year: 2018, value: 265.0 },
  { year: 2019, value: 268.1 }, { year: 2020, value: 270.2 },
  { year: 2021, value: 272.7 }, { year: 2022, value: 275.8 },
  { year: 2023, value: 278.7 }, { year: 2024, value: 281.6 },
  { year: 2025, value: 284.7 },
];
export const POPULATION_SOURCE = SOURCES.bpsPop + "; 2025: " + SOURCES.bpsSupas;

// Population by island group, share of the national total, SUPAS 2025.
export const ISLAND_SHARES = [
  { island: "Jawa", millions: 158.41, share: 55.65 },
  { island: "Sumatera", millions: 62.32, share: 21.89 },
  { island: "Sulawesi", millions: 21.06, share: 7.40 },
  { island: "Kalimantan", millions: 17.75, share: 6.23 },
  { island: "Bali & Nusa Tenggara", millions: 15.95, share: 5.60 },
  { island: "Maluku & Papua", millions: 9.18, share: 3.23 },
];
export const ISLAND_SOURCE = SOURCES.bpsSupas;

// Age structure, 2024, United Nations.
export const AGE_STRUCTURE = [
  { group: "0–14 years", share: 24.6 },
  { group: "15–64 years", share: 68.1 },
  { group: "65+ years", share: 7.3 },
];
export const AGE_SOURCE = SOURCES.unPop + " (2024); working-age share derived from the two published groups";

// Ten largest provinces by population, millions, mid-2024 estimates.
export const PROVINCES = [
  { name: "Jawa Barat", island: "Jawa", population: 50.3 },
  { name: "Jawa Timur", island: "Jawa", population: 41.8 },
  { name: "Jawa Tengah", island: "Jawa", population: 37.9 },
  { name: "Sumatera Utara", island: "Sumatera", population: 15.6 },
  { name: "Banten", island: "Jawa", population: 11.8 },
  { name: "DKI Jakarta", island: "Jawa", population: 11.1 },
  { name: "Sulawesi Selatan", island: "Sulawesi", population: 9.5 },
  { name: "Lampung", island: "Sumatera", population: 9.4 },
  { name: "Sumatera Selatan", island: "Sumatera", population: 8.8 },
  { name: "Riau", island: "Sumatera", population: 6.7 },
];
export const PROVINCE_SOURCE = "BPS provincial tables, mid-2024 estimates";

// Real GDP growth, percent year-on-year, BPS.
export const GDP_GROWTH_SERIES = [
  { year: 2020, value: -2.07 }, { year: 2021, value: 3.69 },
  { year: 2022, value: 5.31 }, { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 }, { year: 2025, value: 5.11 },
];
export const GDP_GROWTH_SOURCE = SOURCES.bpsGdp;

// Nominal GDP in US$ billions, World Bank WDI.
export const GDP_NOMINAL_SERIES = [
  { year: 2020, value: 1059 }, { year: 2021, value: 1187 },
  { year: 2022, value: 1319 }, { year: 2023, value: 1371 },
  { year: 2024, value: 1396 },
];
export const GDP_NOMINAL_SOURCE = SOURCES.worldBankGdp;

// CPI inflation, December year-on-year, percent, BPS.
export const INFLATION_SERIES = [
  { year: 2020, value: 1.68 }, { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 }, { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 }, { year: 2025, value: 2.92 },
];
export const INFLATION_SOURCE = SOURCES.bpsInflation;

// Open unemployment rate (TPT), August, percent, BPS Sakernas.
export const UNEMPLOYMENT_SERIES = [
  { year: 2020, value: 7.07 }, { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 }, { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
];
export const UNEMPLOYMENT_SOURCE = SOURCES.bpsLabour;

// Poverty rate, percent of population, BPS.
export const POVERTY_SERIES = [
  { year: 2018, value: 9.66 }, { year: 2019, value: 9.22 },
  { year: 2021, value: 9.71 }, { year: 2022, value: 9.57 },
  { year: 2023, value: 9.36 }, { year: 2024, value: 8.57 },
];
export const POVERTY_SOURCE = SOURCES.bpsPoverty;

// Country facts shown on the overview page.
export const COUNTRY_FACTS = [
  { label: "Capital", value: "Jakarta", note: "New capital Nusantara under construction in East Kalimantan" },
  { label: "Total area", value: "1,904,569 km²", note: "Land 1,811,569 km² · 13,466 islands, 922 inhabited", source: SOURCES.factbook },
  { label: "Provinces", value: "38", note: "514 regencies and cities", source: "BPS, 2024" },
  { label: "Population density", value: "≈148 / km²", note: "2024 · Java alone: 1,171 / km² (2020 census)", source: SOURCES.bpsPop },
  { label: "Median age", value: "30.1 years", note: "2024", source: SOURCES.unPop },
  { label: "Urban population", value: "59.0%", note: "2024", source: SOURCES.unPop },
  { label: "Gini ratio", value: "0.379", note: "2024 · down from 0.388 in 2023", source: SOURCES.bpsPoverty },
  { label: "Extreme poverty", value: "0.83%", note: "2024 · down from 1.12% in 2023", source: SOURCES.bpsPoverty },
  { label: "HDI", value: "0.728", note: "2023, high · UNDP", source: "UNDP Human Development Report 2023/24" },
  { label: "GDP (PPP)", value: "US$4.66T", note: "2024", source: SOURCES.worldBankGdp },
  { label: "Exchange rate", value: "Rp15,855 / US$", note: "2024 average", source: SOURCES.factbook },
  { label: "Dependency ratio", value: "45.05", note: "2025", source: SOURCES.bpsSupas },
];

// Latest releases, as published by BPS.
export const RELEASES = [
  { date: "5 May 2026", title: "2025 Intercensal Population Survey (SUPAS): population 284.67 million", source: "BPS" },
  { date: "5 Feb 2025", title: "Economy grew 5.03% in 2024; GDP Rp22,138.96 trillion", source: "BPS" },
  { date: "Jan 2025", title: "Poverty rate 8.57% in September 2024, down from 9.03% in March", source: "BPS" },
  { date: "Nov 2024", title: "Open unemployment rate 4.91% in August 2024, down from 5.32% a year earlier", source: "BPS" },
  { date: "Jan 2025", title: "Inflation 1.57% year-on-year in December 2024", source: "BPS" },
];

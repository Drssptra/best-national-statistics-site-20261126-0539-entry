// Page templates for the Aldermere statistics site. Every page is a function
// of the data; the router in main.js picks one per hash route.

import { META, HEADLINES, SERIES, YEARS, SECTORS, REGIONS, PYRAMID, CPI_CATEGORIES, EMPLOYMENT_SECTORS, INDICATORS, RELEASES, QUARTERLY_GDP } from './data.js';
import { lineChart, barChart, hbarChart, donut, pyramid, sparkline } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const DONUT_COLORS = ['#0f2a43', '#0e7c7b', '#c98a2e', '#5b7fa6', '#8a6fb8', '#3f9e6b', '#b4552d', '#7a8a99'];

function kpiCard(h) {
  return `<a class="kpi" href="#/indicators">
    <span class="kpi-label">${esc(h.label)}</span>
    <span class="kpi-value">${esc(h.value)}</span>
    <span class="kpi-change">${esc(h.change)} <em>vs ${esc(h.prev)}</em></span>
    <span class="kpi-note">${esc(h.note)}</span>
  </a>`;
}

function sectionHead(kicker, title, text, link) {
  return `<div class="section-head"><p class="kicker">${esc(kicker)}</p><h2>${esc(title)}</h2>` +
    (text ? `<p class="lede">${esc(text)}</p>` : '') + (link || '') + `</div>`;
}

export function home() {
  const pop = lineChart({ labels: YEARS.map(String), values: SERIES.population.values, unit: 'million people', decimals: 2 });
  const sectorSlices = SECTORS.map((s, i) => ({ label: s.name, value: s.share, color: DONUT_COLORS[i % DONUT_COLORS.length] }));
  const sectorDonut = donut({ slices: sectorSlices, centerTop: '312.4bn', centerBottom: 'ALD of GDP, 2025' });
  const sectorLegend = SECTORS.map((s, i) =>
    `<li><span class="swatch" style="background:${DONUT_COLORS[i % DONUT_COLORS.length]}"></span><span>${esc(s.name)}</span><b>${s.share.toFixed(1)}%</b></li>`).join('');
  const regionRows = [...REGIONS].sort((a, b) => b.gdpPc - a.gdpPc).map((r) => ({ label: r.name, value: r.gdpPc }));
  const releases = RELEASES.slice(0, 4).map((r) =>
    `<li><a href="#/releases"><span class="rel-date">${esc(r.date)}</span><span class="rel-title">${esc(r.title)}</span><span class="rel-text">${esc(r.text)}</span></a></li>`).join('');
  return `
  <section class="hero">
    <p class="kicker">Official statistics · ${esc(META.updated)}</p>
    <h1>Aldermere in numbers</h1>
    <p class="lede">The Republic of Aldermere's population, economy, jobs and prices — measured, checked and published by ${esc(META.office)} for everyone to use, free of charge.</p>
    <form class="hero-search" action="#/indicators" onsubmit="location.hash='#/indicators';return false;">
      <label for="hero-q">Search 36 published indicators</label>
      <div class="search-row"><input id="hero-q" type="search" placeholder="Try “unemployment”, “house prices”, “births”…"><button type="submit">Search</button></div>
    </form>
    <p class="hero-meta">Next release: ${esc(META.nextRelease)}</p>
  </section>

  <section class="kpis">${HEADLINES.map(kpiCard).join('')}</section>

  <section class="grid-2">
    <article class="card">
      ${sectionHead('Population', '8.42 million people — and still growing', 'Growth has slowed from the 2010s but stayed positive every year since 2015, driven lately by migration rather than births.', '<a class="more" href="#/population">Population in depth →</a>')}
      ${pop}
      <p class="chart-note">Mid-year population estimates, 2015–2025. Source: Population estimates.</p>
    </article>
    <article class="card">
      ${sectionHead('Economy', 'Where the 312.4bn ALD comes from', 'Services make up more than two-thirds of the economy. Manufacturing is the largest single goods industry; wind and hydro now anchor energy.', '<a class="more" href="#/economy">Economy in depth →</a>')}
      <div class="donut-wrap">${sectorDonut}<ul class="legend">${sectorLegend}</ul></div>
      <p class="chart-note">Share of gross value added by industry, 2025. Source: National accounts.</p>
    </article>
  </section>

  <section class="card">
    ${sectionHead('Regions', 'The richest region earns 72% more per person than the poorest', 'Merrow City leads on output per head; Highland trails but grows fastest in renewable energy jobs. Click any region for its full profile.', '<a class="more" href="#/regions">All eight regions →</a>')}
    ${hbarChart({ rows: regionRows, unit: 'ALD per person', decimals: 0, height: 280 })}
    <p class="chart-note">GDP per head by region, 2024. Source: Regional accounts.</p>
  </section>

  <section class="grid-2">
    <article class="card">
      ${sectionHead('Latest releases', 'Fresh from the office', '', '<a class="more" href="#/releases">All releases →</a>')}
      <ul class="releases">${releases}</ul>
    </article>
    <article class="card cta-card">
      ${sectionHead('Data explorer', 'Build your own chart', 'Pick any of 12 headline series, choose the years, and download the table as a CSV. No account, no sign-up.', '')}
      <p><a class="btn" href="#/explorer">Open the explorer →</a></p>
      <h3>Why trust these numbers?</h3>
      <ul class="ticks">
        <li>Every release is pre-announced and published at 09:30, with no early access.</li>
        <li>Methods are published alongside the figures, and revisions are flagged.</li>
        <li>All tables download as open CSV — reuse them however you like.</li>
      </ul>
    </article>
  </section>`;
}

export function indicatorsPage(query = '', cat = 'All') {
  const q = query.trim().toLowerCase();
  const rows = INDICATORS.filter((r) =>
    (cat === 'All' || r.cat === cat) &&
    (!q || r.name.toLowerCase().includes(q) || r.source.toLowerCase().includes(q)));
  const cats = ['All', 'Population', 'Economy', 'Labour', 'Prices', 'Health', 'Education', 'Environment'];
  const catBtns = cats.map((c) =>
    `<button type="button" data-cat="${esc(c)}" class="${c === cat ? 'active' : ''}">${esc(c)}</button>`).join('');
  const body = rows.map((r) => {
    const seriesKey = Object.keys(SERIES).find((k) => SERIES[k].label.toLowerCase().includes(r.name.toLowerCase().split(' ')[0]) && r.name.length < 30);
    const spark = seriesKey ? sparkline(SERIES[seriesKey].values.slice(-8)) : '<span class="no-spark">—</span>';
    return `<tr><td><b>${esc(r.name)}</b><span class="sub">${esc(r.source)}</span></td><td>${esc(r.cat)}</td><td class="num">${esc(r.value)}</td><td>${esc(r.unit)}</td><td class="num">${esc(r.change)}</td><td class="num">${r.year}</td><td>${spark}</td></tr>`;
  }).join('');
  return `
  <h1>Indicators</h1>
  <p class="lede">Every headline statistic the office publishes, in one searchable table. Figures are the latest available; the sparkline shows the recent trend where a series exists.</p>
  <div class="controls">
    <input id="ind-q" type="search" placeholder="Search indicators…" value="${esc(query)}" aria-label="Search indicators">
    <div class="cat-row" id="ind-cats">${catBtns}</div>
  </div>
  <p class="count">${rows.length} of ${INDICATORS.length} indicators shown.</p>
  <div class="table-wrap"><table class="data-table">
    <thead><tr><th>Indicator</th><th>Topic</th><th class="num">Latest</th><th>Unit</th><th class="num">Change</th><th class="num">Year</th><th>Trend</th></tr></thead>
    <tbody>${body || '<tr><td colspan="7">No indicators match that search. Try a broader word.</td></tr>'}</tbody>
  </table></div>
  <p class="chart-note">Change is on the previous year unless marked “pp” (percentage points). Sources are named per row; full methods sit on the <a href="#/about">About page</a>.</p>`;
}

export function populationPage() {
  const trend = lineChart({ labels: YEARS.map(String), values: SERIES.population.values, unit: 'million people', decimals: 2 });
  const births = lineChart({ labels: YEARS.map(String), values: SERIES.births.values, unit: 'thousand births', color: '#c98a2e', decimals: 1 });
  const life = lineChart({ labels: YEARS.map(String), values: SERIES.life_expectancy.values, unit: 'years', color: '#5b7fa6', decimals: 1 });
  return `
  <h1>Population</h1>
  <p class="lede">8.42 million people at mid-2025. The population is ageing: the median age is now 41.3, up from 39.1 in 2015, and one person in five is over 65.</p>
  <section class="grid-2">
    <article class="card"><h2>Population, 2015–2025</h2>${trend}<p class="chart-note">Mid-year estimates, million people. Source: Population estimates.</p></article>
    <article class="card"><h2>Age structure, 2025</h2>${pyramid({ rows: PYRAMID })}<p class="chart-note">Thousands of people by five-year age band. Source: Population estimates.</p></article>
  </section>
  <section class="grid-2">
    <article class="card"><h2>Births are falling</h2>${births}<p class="chart-note">Live births, thousands, 2015–2025. The fertility rate is 1.62 children per woman. Source: Vital statistics.</p></article>
    <article class="card"><h2>We live longer</h2>${life}<p class="chart-note">Life expectancy at birth, years, 2015–2025. Source: Life tables.</p></article>
  </section>
  <section class="card"><h2>Where people live</h2>
    ${hbarChart({ rows: [...REGIONS].sort((a, b) => b.pop - a.pop).map((r) => ({ label: r.name, value: r.pop })), unit: 'million people', decimals: 2, height: 280 })}
    <p class="chart-note">Population by region, millions, mid-2025. Merrow City alone holds 23% of the country. Source: Population estimates.</p>
  </section>`;
}

export function economyPage() {
  const gdp = lineChart({ labels: YEARS.map(String), values: SERIES.gdp.values, unit: 'billion ALD', decimals: 1 });
  const growth = barChart({ labels: YEARS.map(String), values: SERIES.gdp_growth.values, unit: '%', color: '#0e7c7b', decimals: 1 });
  const trade = lineChart({ labels: YEARS.map(String), values: SERIES.exports.values, unit: 'billion ALD', color: '#0f2a43', decimals: 1 });
  const qrows = QUARTERLY_GDP.map((r) => `<tr><td>${esc(r.q)}</td><td class="num">${r.growth.toFixed(1)}%</td></tr>`).join('');
  return `
  <h1>Economy</h1>
  <p class="lede">GDP reached 312.4bn ALD in 2025, growing 2.8% in real terms. The economy has grown every year bar 2020, when it shrank 3.1% in the pandemic year.</p>
  <section class="grid-2">
    <article class="card"><h2>GDP, 2015–2025</h2>${gdp}<p class="chart-note">Billion ALD, current prices. Source: National accounts.</p></article>
    <article class="card"><h2>Real growth by year</h2>${growth}<p class="chart-note">% change on the previous year, 2015–2025. Source: National accounts.</p></article>
  </section>
  <section class="grid-2">
    <article class="card"><h2>Exports keep rising</h2>${trade}<p class="chart-note">Exports of goods, billion ALD, 2015–2025. Imports ran at 121.3bn ALD in 2025, leaving a 7.3bn surplus. Source: Trade in goods.</p></article>
    <article class="card"><h2>Quarter by quarter</h2>
      <table class="data-table"><thead><tr><th>Quarter</th><th class="num">Growth on previous quarter</th></tr></thead><tbody>${qrows}</tbody></table>
      <p class="chart-note">Seven straight quarters of growth into Q3 2025. Source: National accounts.</p>
    </article>
  </section>
  <section class="card"><h2>What the economy makes</h2>
    <div class="sector-grid">${SECTORS.map((s) => `<div class="sector"><b>${s.share.toFixed(1)}%</b><span>${esc(s.name)}</span><em>${esc(s.note)}</em></div>`).join('')}</div>
    <p class="chart-note">Share of gross value added, 2025. Source: National accounts.</p>
  </section>`;
}

export function labourPage() {
  const unemp = lineChart({ labels: YEARS.map(String), values: SERIES.unemployment.values, unit: '%', color: '#b4552d', decimals: 1 });
  const emp = lineChart({ labels: YEARS.map(String), values: SERIES.employment.values, unit: '%', color: '#0e7c7b', decimals: 1 });
  const wage = lineChart({ labels: YEARS.map(String), values: SERIES.median_wage.values, unit: 'ALD per month', color: '#0f2a43', decimals: 0 });
  const jobs = hbarChart({ rows: EMPLOYMENT_SECTORS.map((s) => ({ label: s.name, value: s.jobs })), unit: 'thousand jobs', decimals: 0, height: 280 });
  return `
  <h1>Labour market</h1>
  <p class="lede">4.05 million people are in work and 173,000 are looking for it. Unemployment at 4.1% is the lowest since records began, and vacancies outnumber the unemployed in three regions.</p>
  <section class="grid-2">
    <article class="card"><h2>Unemployment, 2015–2025</h2>${unemp}<p class="chart-note">% of the labour force, annual average. The 2020 spike to 7.2% unwound within two years. Source: Labour Force Survey.</p></article>
    <article class="card"><h2>More of us work</h2>${emp}<p class="chart-note">Employment rate, % of people aged 15–64. Source: Labour Force Survey.</p></article>
  </section>
  <section class="grid-2">
    <article class="card"><h2>Pay is rising again</h2>${wage}<p class="chart-note">Median monthly wage for full-time employees, ALD. Real pay rose 1.7% in 2025. Source: Earnings survey.</p></article>
    <article class="card"><h2>Jobs by industry</h2>${jobs}<p class="chart-note">Thousands of jobs, 2025. Public services employ more than one worker in four. Source: Labour Force Survey.</p></article>
  </section>
  <section class="card"><h2>Unemployment by region</h2>
    ${hbarChart({ rows: [...REGIONS].sort((a, b) => b.unemp - a.unemp).map((r) => ({ label: r.name, value: r.unemp, color: '#b4552d' })), unit: '%', decimals: 1, height: 280 })}
    <p class="chart-note">Unemployment rate by region, Q3 2025. Highland is highest at 5.2%; Merrow City lowest at 3.6%. Source: Labour Force Survey.</p>
  </section>`;
}

export function pricesPage() {
  const cpi = lineChart({ labels: YEARS.map(String), values: SERIES.inflation.values, unit: '%', color: '#b4552d', decimals: 1 });
  const cats = hbarChart({ rows: [...CPI_CATEGORIES].sort((a, b) => b.change - a.change).map((c) => ({ label: c.name, value: c.change, color: '#c98a2e' })), unit: '%', decimals: 1, height: 280 });
  return `
  <h1>Prices</h1>
  <p class="lede">Prices rose 2.3% in the year to October 2025 — inside the 1–3% target band. The 2022 peak of 5.8% has fully unwound, though food and transport still run above the average.</p>
  <section class="grid-2">
    <article class="card"><h2>Inflation, 2015–2025</h2>${cpi}<p class="chart-note">CPI, % change on a year earlier. Source: Consumer prices.</p></article>
    <article class="card"><h2>What got dearer this year</h2>${cats}<p class="chart-note">CPI by spending category, % change in the year to October 2025. Source: Consumer prices.</p></article>
  </section>
  <section class="card"><h2>The basket, by weight</h2>
    <table class="data-table"><thead><tr><th>Category</th><th class="num">Weight in the basket</th><th class="num">Price change, year to Oct 2025</th></tr></thead>
    <tbody>${CPI_CATEGORIES.map((c) => `<tr><td>${esc(c.name)}</td><td class="num">${c.weight.toFixed(1)}%</td><td class="num">${c.change.toFixed(1)}%</td></tr>`).join('')}</tbody></table>
    <p class="chart-note">The CPI basket is re-weighted every January from household spending surveys. Source: Consumer prices.</p>
  </section>
  <section class="card"><h2>Housing</h2>
    <p>The average home cost <b>486,000 ALD</b> in September 2025, up 3.1% on the year and 48% above its 2015 level. Prices rose fastest in Westfield (+4.8%) and slowest in Highland (+1.2%). Rents rose 2.6% on the year. Source: House prices.</p>
  </section>`;
}

export function regionsPage() {
  const cards = REGIONS.map((r) => `<a class="region-card" href="#/regions/${esc(r.slug)}">
    <h3>${esc(r.name)}</h3><p>${esc(r.desc)}</p>
    <dl><div><dt>Population</dt><dd>${r.pop.toFixed(2)}m</dd></div><div><dt>GDP per head</dt><dd>${r.gdpPc.toLocaleString('en-US')} ALD</dd></div><div><dt>Unemployment</dt><dd>${r.unemp.toFixed(1)}%</dd></div><div><dt>Urban share</dt><dd>${r.urban}%</dd></div></dl>
  </a>`).join('');
  return `
  <h1>Regions</h1>
  <p class="lede">Eight regions, one country. Output per head spans 29,800 ALD in Highland to 51,200 ALD in Merrow City — a gap that has narrowed by a tenth since 2015.</p>
  <div class="region-grid">${cards}</div>
  <section class="card"><h2>Unemployment by region</h2>
    ${hbarChart({ rows: [...REGIONS].sort((a, b) => b.unemp - a.unemp).map((r) => ({ label: r.name, value: r.unemp, color: '#b4552d' })), unit: '%', decimals: 1, height: 280 })}
    <p class="chart-note">Q3 2025, seasonally adjusted. Source: Labour Force Survey.</p>
  </section>`;
}

export function regionPage(slug) {
  const r = REGIONS.find((x) => x.slug === slug);
  if (!r) return missing();
  const others = REGIONS.filter((x) => x.slug !== slug);
  const cmp = hbarChart({ rows: [...others, r].sort((a, b) => b.gdpPc - a.gdpPc).map((x) => ({ label: x.name, value: x.gdpPc, color: x.slug === slug ? '#0e7c7b' : '#0f2a43' })), unit: 'ALD per person', decimals: 0, height: 300 });
  return `
  <p><a href="#/regions">← All regions</a></p>
  <h1>${esc(r.name)}</h1>
  <p class="lede">${esc(r.desc)}</p>
  <section class="kpis">
    <div class="kpi"><span class="kpi-label">Population</span><span class="kpi-value">${r.pop.toFixed(2)}m</span><span class="kpi-note">${((r.pop / 8.42) * 100).toFixed(1)}% of Aldermere</span></div>
    <div class="kpi"><span class="kpi-label">GDP per head</span><span class="kpi-value">${r.gdpPc.toLocaleString('en-US')} ALD</span><span class="kpi-note">National average: 37,100 ALD</span></div>
    <div class="kpi"><span class="kpi-label">Unemployment</span><span class="kpi-value">${r.unemp.toFixed(1)}%</span><span class="kpi-note">National rate: 4.1%</span></div>
    <div class="kpi"><span class="kpi-label">Urban share</span><span class="kpi-value">${r.urban}%</span><span class="kpi-note">National share: 68.4%</span></div>
  </section>
  <section class="card"><h2>GDP per head — ${esc(r.name)} in context</h2>${cmp}
  <p class="chart-note">GDP per head by region, 2024, ALD. ${esc(r.name)} is highlighted. Source: Regional accounts.</p></section>`;
}

export function explorerPage() {
  const keys = Object.keys(SERIES);
  const opts = keys.map((k) => `<option value="${esc(k)}">${esc(SERIES[k].label)} (${esc(SERIES[k].unit)})</option>`).join('');
  const yopts = YEARS.map((y) => `<option value="${y}">${y}</option>`).join('');
  return `
  <h1>Data explorer</h1>
  <p class="lede">Pick a series and a span of years. The chart and table update at once, and the table downloads as a CSV you can open anywhere.</p>
  <section class="card explorer">
    <div class="explorer-controls">
      <label>Indicator <select id="ex-series">${opts}</select></label>
      <label>From <select id="ex-from">${yopts}</select></label>
      <label>To <select id="ex-to">${yopts}</select></label>
      <label>Chart <select id="ex-type"><option value="line">Line</option><option value="bar">Bars</option></select></label>
      <button type="button" class="btn" id="ex-csv">Download CSV</button>
    </div>
    <div id="ex-chart"></div>
    <div class="table-wrap"><table class="data-table" id="ex-table"></table></div>
  </section>
  <p class="chart-note">All 12 series cover 2015–2025. Figures are the latest published vintage; earlier years are revised only when methods change, and revisions are flagged in the release notes.</p>`;
}

export function releasesPage() {
  const items = RELEASES.map((r) => `<li class="release"><span class="rel-date">${esc(r.date)}</span><span class="rel-tag">${esc(r.tag)}</span><h3>${esc(r.title)}</h3><p>${esc(r.text)}</p></li>`).join('');
  return `
  <h1>Releases</h1>
  <p class="lede">Every publication, in order, newest first. Releases appear here at 09:30 on the day, exactly as announced in the release calendar.</p>
  <ul class="releases full">${items}</ul>
  <section class="card"><h2>Release calendar — December 2025</h2>
  <table class="data-table"><thead><tr><th>Date</th><th>Release</th></tr></thead><tbody>
  <tr><td>5 Dec</td><td>Business Register — 2025</td></tr>
  <tr><td>12 Dec</td><td>Consumer Prices — November 2025</td></tr>
  <tr><td>16 Dec</td><td>Labour Force Survey — Q3 2025, detailed tables</td></tr>
  <tr><td>19 Dec</td><td>GDP — Q3 2025, second estimate</td></tr>
  </tbody></table></section>`;
}

export function aboutPage() {
  return `
  <h1>About the office</h1>
  <p class="lede">${esc(META.office)} is the Republic of Aldermere's independent statistics office. We count what the country does, and we publish it so anyone — a minister, a student, a shopkeeper — can check the same numbers.</p>
  <section class="grid-2">
    <article class="card"><h2>How we work</h2>
      <ul class="ticks">
        <li>Figures are published at 09:30 on pre-announced dates. Nobody sees them early — not ministers, not markets.</li>
        <li>Surveys are voluntary and confidential; published tables never identify a person or a business.</li>
        <li>When a figure is revised, the old value stays visible next to the new one, with the reason stated.</li>
        <li>Methods are published with every release, in plain language first and technical notes second.</li>
      </ul>
    </article>
    <article class="card"><h2>Using our data</h2>
      <p>Everything on this site is free to reuse, including commercially, with a credit to ${esc(META.office)}. Tables download as CSV from the <a href="#/explorer">data explorer</a>; headline figures are listed on the <a href="#/indicators">indicators page</a>.</p>
      <p>Figures are rounded for display; unrounded values sit in the downloadable tables. Where a number is provisional it is marked as such.</p>
    </article>
  </section>
  <section class="card"><h2>Contact</h2>
    <p>Aldermere National Statistics, 14 Census House, Merrow MC1 2ST · Enquiries desk open weekdays 09:00–17:00 · <a href="#/releases">See the release calendar</a> for what's coming next.</p>
    <p class="chart-note">This is a demonstration statistics portal for a fictional country. Its figures are invented for illustration and are not the statistics of any real nation.</p>
  </section>`;
}

export function missing() {
  return `<h1>Page not found</h1>
  <p class="lede">There is no page at this address. Try the <a href="#/">home page</a>, the <a href="#/indicators">indicators</a>, or the <a href="#/explorer">data explorer</a>.</p>`;
}

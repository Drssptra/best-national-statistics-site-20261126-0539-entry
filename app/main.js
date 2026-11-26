// Aldermere National Statistics — hash router and page wiring.
//
//   #/                  home
//   #/indicators        searchable indicator table
//   #/population        population pages
//   #/economy           economy
//   #/labour            labour market
//   #/prices            prices
//   #/regions           regions, and #/regions/<slug> one region
//   #/explorer          interactive chart + CSV download
//   #/releases          release list and calendar
//   #/about             about and methods
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { SERIES, YEARS } from './data.js';
import { lineChart, barChart } from './charts.js';
import { home, indicatorsPage, populationPage, economyPage, labourPage, pricesPage, regionsPage, regionPage, explorerPage, releasesPage, aboutPage, missing } from './views.js';

const app = document.getElementById('app');
const nav = document.getElementById('main-nav');

const TITLES = {
  '': 'Aldermere National Statistics — population, economy, jobs and prices',
  indicators: 'Indicators | Aldermere National Statistics',
  population: 'Population | Aldermere National Statistics',
  economy: 'Economy | Aldermere National Statistics',
  labour: 'Labour market | Aldermere National Statistics',
  prices: 'Prices | Aldermere National Statistics',
  regions: 'Regions | Aldermere National Statistics',
  explorer: 'Data explorer | Aldermere National Statistics',
  releases: 'Releases | Aldermere National Statistics',
  about: 'About the office | Aldermere National Statistics',
};

function wireIndicators() {
  const q = document.getElementById('ind-q');
  const cats = document.getElementById('ind-cats');
  if (!q || !cats) return;
  let cat = cats.querySelector('.active')?.dataset.cat || 'All';
  const rerender = () => {
    const wrap = document.createElement('div');
    wrap.innerHTML = indicatorsPage(q.value, cat);
    const fresh = wrap.firstElementChild;
    // Replace only the content below the page title block: simplest is to
    // re-render the whole view and restore focus + caret position.
    const pos = q.selectionStart;
    app.innerHTML = indicatorsPage(q.value, cat);
    wireIndicators();
    const nq = document.getElementById('ind-q');
    nq.focus();
    try { nq.setSelectionRange(pos, pos); } catch { /* older browsers */ }
  };
  q.addEventListener('input', rerender);
  cats.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-cat]');
    if (!b) return;
    cat = b.dataset.cat;
    rerender();
  });
}

function wireExplorer() {
  const seriesSel = document.getElementById('ex-series');
  const fromSel = document.getElementById('ex-from');
  const toSel = document.getElementById('ex-to');
  const typeSel = document.getElementById('ex-type');
  const chartEl = document.getElementById('ex-chart');
  const tableEl = document.getElementById('ex-table');
  const csvBtn = document.getElementById('ex-csv');
  if (!seriesSel) return;
  fromSel.value = '2015';
  toSel.value = '2025';
  const render = () => {
    const s = SERIES[seriesSel.value];
    let from = Number(fromSel.value), to = Number(toSel.value);
    if (from > to) { const t = from; from = to; to = t; }
    const idx = YEARS.map((y, i) => ({ y, i })).filter((o) => o.y >= from && o.y <= to);
    const labels = idx.map((o) => String(o.y));
    const values = idx.map((o) => s.values[o.i]);
    const chart = typeSel.value === 'bar'
      ? barChart({ labels, values, unit: s.unit, decimals: s.decimals })
      : lineChart({ labels, values, unit: s.unit, decimals: s.decimals });
    chartEl.innerHTML = chart;
    tableEl.innerHTML = `<thead><tr><th>Year</th><th class="num">${s.label} (${s.unit})</th></tr></thead><tbody>` +
      idx.map((o) => `<tr><td>${o.y}</td><td class="num">${s.values[o.i].toFixed(s.decimals)}</td></tr>`).join('') + '</tbody>';
  };
  [seriesSel, fromSel, toSel, typeSel].forEach((el) => el.addEventListener('change', render));
  csvBtn.addEventListener('click', () => {
    const s = SERIES[seriesSel.value];
    let from = Number(fromSel.value), to = Number(toSel.value);
    if (from > to) { const t = from; from = to; to = t; }
    const lines = ['year,' + JSON.stringify(s.label + ' (' + s.unit + ')')];
    YEARS.forEach((y, i) => { if (y >= from && y <= to) lines.push(`${y},${s.values[i]}`); });
    const blob = new Blob([lines.join('\n') + '\n'], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `aldermere-${seriesSel.value}-${from}-${to}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  });
  render();
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const parts = hash.replace(/^#\//, '').split('/');
  const page = parts[0] || '';
  let html;
  if (page === '') html = home();
  else if (page === 'indicators') html = indicatorsPage();
  else if (page === 'population') html = populationPage();
  else if (page === 'economy') html = economyPage();
  else if (page === 'labour') html = labourPage();
  else if (page === 'prices') html = pricesPage();
  else if (page === 'regions' && parts[1]) html = regionPage(decodeURIComponent(parts[1]));
  else if (page === 'regions') html = regionsPage();
  else if (page === 'explorer') html = explorerPage();
  else if (page === 'releases') html = releasesPage();
  else if (page === 'about') html = aboutPage();
  else html = missing();
  document.title = TITLES[page] || 'Aldermere National Statistics';
  app.innerHTML = html;
  nav.querySelectorAll('a').forEach((a) => {
    const target = a.getAttribute('href').replace(/^#\//, '').split('/')[0];
    a.classList.toggle('current', target === page || (page === '' && target === ''));
  });
  if (page === 'indicators') wireIndicators();
  if (page === 'explorer') wireExplorer();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();

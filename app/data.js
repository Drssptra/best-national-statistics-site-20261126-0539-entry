// Aldermere National Statistics — the dataset.
// The Republic of Aldermere is a fictional country; every figure here is an
// internally consistent invented series for this statistics portal, written
// for the site itself. Years run 2015–2025 unless a note says otherwise.

export const META = {
  country: 'Republic of Aldermere',
  short: 'Aldermere',
  office: 'Aldermere National Statistics',
  officeShort: 'ANS',
  capital: 'Merrow',
  currency: 'alder',
  currencyCode: 'ALD',
  updated: '26 November 2025',
  nextRelease: 'Consumer Prices — November 2025, 12 December 2025',
};

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];

// Headline indicators shown on the home page, each with its latest value,
// the previous-year value, unit and a one-line note.
export const HEADLINES = [
  { id: 'population', label: 'Population', value: '8.42m', prev: '8.38m', change: '+0.6%', unit: 'people, mid-2025', note: 'Merrow is home to 1.92 million of them.' },
  { id: 'gdp', label: 'GDP', value: '312.4bn ALD', prev: '306.8bn ALD', change: '+2.8% real', unit: 'current prices, 2025', note: 'Real growth of 2.8% after 2.4% in 2024.' },
  { id: 'gdp_pc', label: 'GDP per capita', value: '37,100 ALD', prev: '36,600 ALD', change: '+1.4%', unit: 'current prices, 2025', note: 'Roughly 2.5 times its 2015 level in nominal terms.' },
  { id: 'unemployment', label: 'Unemployment rate', value: '4.1%', prev: '4.4%', change: '−0.3 pp', unit: 'Q3 2025, seasonally adjusted', note: 'The lowest rate since the series began in 2015.' },
  { id: 'inflation', label: 'Inflation (CPI)', value: '2.3%', prev: '2.9%', change: '−0.6 pp', unit: 'year to October 2025', note: 'Inside the 1–3% target band for a second year.' },
  { id: 'life', label: 'Life expectancy', value: '81.2 yrs', prev: '81.0 yrs', change: '+0.2 yrs', unit: 'at birth, 2024', note: '82.9 years for women, 79.6 for men.' },
  { id: 'wage', label: 'Median monthly wage', value: '4,180 ALD', prev: '4,020 ALD', change: '+4.0%', unit: 'full-time employees, 2025', note: 'Real wages rose 1.7% once prices are taken out.' },
  { id: 'trade', label: 'Trade balance', value: '+7.3bn ALD', prev: '+5.9bn ALD', change: '+1.4bn', unit: 'goods, year to Sep 2025', note: 'Exports 128.6bn ALD against imports of 121.3bn.' },
];

// Yearly series used by the charts and the data explorer.
export const SERIES = {
  population: { label: 'Population', unit: 'million people', values: [7.81, 7.88, 7.96, 8.04, 8.12, 8.17, 8.21, 8.28, 8.34, 8.38, 8.42], decimals: 2 },
  gdp: { label: 'GDP, current prices', unit: 'billion ALD', values: [218.6, 228.4, 239.1, 251.3, 262.8, 255.2, 271.6, 289.4, 300.1, 306.8, 312.4], decimals: 1 },
  gdp_growth: { label: 'Real GDP growth', unit: '% per year', values: [2.4, 2.9, 3.1, 2.7, 2.2, -3.1, 4.6, 3.4, 2.1, 2.4, 2.8], decimals: 1 },
  unemployment: { label: 'Unemployment rate', unit: '% of labour force', values: [6.8, 6.4, 6.0, 5.5, 5.1, 7.2, 6.3, 5.4, 4.8, 4.4, 4.1], decimals: 1 },
  inflation: { label: 'CPI inflation', unit: '% per year', values: [1.2, 1.5, 1.9, 2.1, 1.8, 0.9, 2.2, 5.8, 4.1, 2.9, 2.3], decimals: 1 },
  exports: { label: 'Exports of goods', unit: 'billion ALD', values: [86.2, 90.5, 95.8, 101.4, 106.9, 98.7, 110.2, 122.8, 124.1, 126.4, 128.6], decimals: 1 },
  imports: { label: 'Imports of goods', unit: 'billion ALD', values: [82.4, 86.1, 91.2, 97.0, 102.3, 95.1, 106.4, 118.9, 119.8, 120.5, 121.3], decimals: 1 },
  births: { label: 'Live births', unit: 'thousands', values: [98.4, 97.1, 95.8, 94.6, 93.2, 88.9, 90.4, 92.1, 91.3, 90.2, 89.6], decimals: 1 },
  median_wage: { label: 'Median monthly wage', unit: 'ALD', values: [2980, 3090, 3210, 3340, 3470, 3520, 3680, 3850, 3960, 4020, 4180], decimals: 0 },
  employment: { label: 'Employment rate', unit: '% of people 15–64', values: [68.2, 68.9, 69.6, 70.4, 71.1, 68.7, 70.2, 71.8, 72.6, 73.1, 73.8], decimals: 1 },
  life_expectancy: { label: 'Life expectancy at birth', unit: 'years', values: [79.4, 79.7, 79.9, 80.2, 80.5, 80.1, 80.4, 80.7, 80.9, 81.0, 81.2], decimals: 1 },
  renewable: { label: 'Renewable share of electricity', unit: '% of generation', values: [31.2, 33.8, 36.1, 38.4, 41.0, 43.6, 46.9, 50.2, 53.8, 57.1, 60.4], decimals: 1 },
};

// GDP by sector, 2025, % of gross value added. Sums to 100.0.
export const SECTORS = [
  { name: 'Public services', share: 22.4, note: 'Health, education and administration' },
  { name: 'Finance & business', share: 19.2, note: 'Banking, insurance, professional services' },
  { name: 'Trade & hospitality', share: 16.8, note: 'Retail, wholesale, hotels and restaurants' },
  { name: 'Manufacturing', share: 15.1, note: 'Machinery, food processing, textiles' },
  { name: 'Transport & comms', share: 10.0, note: 'Freight, ports, telecoms and post' },
  { name: 'Agriculture & fishing', share: 7.7, note: 'Crops, livestock and the coastal fleet' },
  { name: 'Construction', share: 5.4, note: 'Homes, offices and infrastructure' },
  { name: 'Energy & mining', share: 3.4, note: 'Wind, hydro and quarrying' },
];

// The eight regions. Populations sum to 8.42m.
export const REGIONS = [
  { slug: 'merrow', name: 'Merrow City', pop: 1.92, gdpPc: 51200, unemp: 3.6, urban: 100, desc: 'The capital and the financial centre. Half of all finance jobs in the country sit within its ring road, and its port handles a third of container trade.' },
  { slug: 'northgate', name: 'Northgate', pop: 1.18, gdpPc: 38400, unemp: 4.0, urban: 71, desc: 'Old mill towns turned maker towns: precision engineering and food processing employ one worker in five here.' },
  { slug: 'eastvale', name: 'Eastvale', pop: 0.96, gdpPc: 34900, unemp: 4.4, urban: 58, desc: 'Flat farmland and market towns, with the country’s largest grain harvests and a fast-growing logistics corridor.' },
  { slug: 'southmoor', name: 'Southmoor', pop: 1.04, gdpPc: 33100, unemp: 4.8, urban: 63, desc: 'Coastal resorts and fishing ports. Tourism peaks in summer, when seasonal work lifts employment by a tenth.' },
  { slug: 'westfield', name: 'Westfield', pop: 0.88, gdpPc: 36200, unemp: 3.9, urban: 66, desc: 'Universities and research parks cluster around Westfield town; graduates stay at the highest rate of any region.' },
  { slug: 'highland', name: 'Highland', pop: 0.62, gdpPc: 29800, unemp: 5.2, urban: 34, desc: 'Thinly settled hills and valleys. Wind farms and hydro now provide a fifth of national electricity, and sheep still outnumber people.' },
  { slug: 'coastline', name: 'Coastline', pop: 0.98, gdpPc: 37500, unemp: 4.2, urban: 74, desc: 'Container ports, shipyards and offshore wind. The region’s exports per head are the highest outside the capital.' },
  { slug: 'lakeland', name: 'Lakeland', pop: 0.84, gdpPc: 31500, unemp: 4.6, urban: 49, desc: 'Lakes, forests and paper mills. Timber and tourism share the economy, and the lakes draw two million visitors a year.' },
];

// Age structure, 2025, thousands of people. Male + female sums to 8,424.
export const PYRAMID = [
  { band: '0–4', male: 241, female: 229 },
  { band: '5–9', male: 252, female: 240 },
  { band: '10–14', male: 258, female: 246 },
  { band: '15–19', male: 264, female: 252 },
  { band: '20–24', male: 278, female: 266 },
  { band: '25–29', male: 296, female: 288 },
  { band: '30–34', male: 302, female: 296 },
  { band: '35–39', male: 298, female: 294 },
  { band: '40–44', male: 286, female: 284 },
  { band: '45–49', male: 272, female: 274 },
  { band: '50–54', male: 258, female: 264 },
  { band: '55–59', male: 244, female: 252 },
  { band: '60–64', male: 218, female: 230 },
  { band: '65–69', male: 186, female: 202 },
  { band: '70–74', male: 148, female: 168 },
  { band: '75–79', male: 104, female: 128 },
  { band: '80–84', male: 66, female: 92 },
  { band: '85+', male: 38, female: 70 },
];

// CPI by spending category, October 2025.
export const CPI_CATEGORIES = [
  { name: 'Housing & utilities', weight: 24.6, change: 1.9 },
  { name: 'Food & drink', weight: 18.2, change: 2.8 },
  { name: 'Transport', weight: 13.4, change: 3.1 },
  { name: 'Recreation & culture', weight: 8.9, change: 1.7 },
  { name: 'Health', weight: 6.8, change: 2.4 },
  { name: 'Clothing & footwear', weight: 5.1, change: 0.8 },
  { name: 'Education', weight: 4.2, change: 3.6 },
  { name: 'Other goods & services', weight: 18.8, change: 2.1 },
];

// Employment by sector, thousands of jobs, 2025.
export const EMPLOYMENT_SECTORS = [
  { name: 'Public services', jobs: 1084 },
  { name: 'Trade & hospitality', jobs: 812 },
  { name: 'Finance & business', jobs: 684 },
  { name: 'Manufacturing', jobs: 512 },
  { name: 'Transport & comms', jobs: 348 },
  { name: 'Construction', jobs: 296 },
  { name: 'Agriculture & fishing', jobs: 214 },
  { name: 'Energy & mining', jobs: 96 },
];

// The indicator browser: every row is a published statistic.
export const INDICATORS = [
  { name: 'Population', cat: 'Population', value: '8.42m', unit: 'people', year: 2025, change: '+0.6%', source: 'Population estimates' },
  { name: 'Population density', cat: 'Population', value: '121', unit: 'people per km²', year: 2025, change: '+0.7%', source: 'Population estimates' },
  { name: 'Births', cat: 'Population', value: '89,600', unit: 'live births', year: 2025, change: '−0.7%', source: 'Vital statistics' },
  { name: 'Deaths', cat: 'Population', value: '74,300', unit: 'deaths', year: 2025, change: '−1.2%', source: 'Vital statistics' },
  { name: 'Net migration', cat: 'Population', value: '+18,900', unit: 'people', year: 2025, change: '+2,400', source: 'Migration statistics' },
  { name: 'Life expectancy at birth', cat: 'Population', value: '81.2 yrs', unit: 'years', year: 2024, change: '+0.2 yrs', source: 'Life tables' },
  { name: 'Fertility rate', cat: 'Population', value: '1.62', unit: 'children per woman', year: 2024, change: '−0.03', source: 'Vital statistics' },
  { name: 'Share living in towns & cities', cat: 'Population', value: '68.4%', unit: 'of population', year: 2025, change: '+0.4 pp', source: 'Population estimates' },
  { name: 'GDP', cat: 'Economy', value: '312.4bn ALD', unit: 'current prices', year: 2025, change: '+2.8% real', source: 'National accounts' },
  { name: 'GDP per capita', cat: 'Economy', value: '37,100 ALD', unit: 'current prices', year: 2025, change: '+1.4%', source: 'National accounts' },
  { name: 'Real GDP growth', cat: 'Economy', value: '2.8%', unit: 'per year', year: 2025, change: '+0.4 pp', source: 'National accounts' },
  { name: 'Government debt', cat: 'Economy', value: '41.2%', unit: 'of GDP', year: 2025, change: '−0.8 pp', source: 'Public finances' },
  { name: 'Government deficit', cat: 'Economy', value: '1.6%', unit: 'of GDP', year: 2025, change: '−0.5 pp', source: 'Public finances' },
  { name: 'Business investment', cat: 'Economy', value: '58.9bn ALD', unit: 'current prices', year: 2025, change: '+3.9%', source: 'National accounts' },
  { name: 'Household saving ratio', cat: 'Economy', value: '9.8%', unit: 'of disposable income', year: 2025, change: '+0.3 pp', source: 'National accounts' },
  { name: 'Exports of goods', cat: 'Economy', value: '128.6bn ALD', unit: 'current prices', year: 2025, change: '+1.7%', source: 'Trade in goods' },
  { name: 'Imports of goods', cat: 'Economy', value: '121.3bn ALD', unit: 'current prices', year: 2025, change: '+0.7%', source: 'Trade in goods' },
  { name: 'Unemployment rate', cat: 'Labour', value: '4.1%', unit: 'of labour force', year: 2025, change: '−0.3 pp', source: 'Labour Force Survey' },
  { name: 'Employment rate', cat: 'Labour', value: '73.8%', unit: 'of people 15–64', year: 2025, change: '+0.7 pp', source: 'Labour Force Survey' },
  { name: 'Youth unemployment (15–24)', cat: 'Labour', value: '9.4%', unit: 'of labour force 15–24', year: 2025, change: '−0.8 pp', source: 'Labour Force Survey' },
  { name: 'Median monthly wage', cat: 'Labour', value: '4,180 ALD', unit: 'full-time employees', year: 2025, change: '+4.0%', source: 'Earnings survey' },
  { name: 'Job vacancies', cat: 'Labour', value: '96,400', unit: 'open posts', year: 2025, change: '+3.1%', source: 'Vacancy survey' },
  { name: 'Part-time share of jobs', cat: 'Labour', value: '22.6%', unit: 'of employment', year: 2025, change: '+0.2 pp', source: 'Labour Force Survey' },
  { name: 'CPI inflation', cat: 'Prices', value: '2.3%', unit: 'year to Oct 2025', year: 2025, change: '−0.6 pp', source: 'Consumer prices' },
  { name: 'Food price inflation', cat: 'Prices', value: '2.8%', unit: 'year to Oct 2025', year: 2025, change: '−0.9 pp', source: 'Consumer prices' },
  { name: 'House price index', cat: 'Prices', value: '148.2', unit: 'index, 2015 = 100', year: 2025, change: '+3.4%', source: 'House prices' },
  { name: 'Average house price', cat: 'Prices', value: '486,000 ALD', unit: 'all dwellings', year: 2025, change: '+3.1%', source: 'House prices' },
  { name: 'Producer price inflation', cat: 'Prices', value: '1.4%', unit: 'year to Oct 2025', year: 2025, change: '−1.1 pp', source: 'Producer prices' },
  { name: 'Hospital beds', cat: 'Health', value: '3.4', unit: 'per 1,000 people', year: 2024, change: '−0.1', source: 'Health statistics' },
  { name: 'Doctors', cat: 'Health', value: '4.1', unit: 'per 1,000 people', year: 2024, change: '+0.1', source: 'Health statistics' },
  { name: 'Smoking prevalence', cat: 'Health', value: '14.2%', unit: 'of adults', year: 2024, change: '−0.8 pp', source: 'Health survey' },
  { name: 'Pupils per teacher (primary)', cat: 'Education', value: '15.8', unit: 'pupils', year: 2025, change: '−0.3', source: 'Education statistics' },
  { name: 'University graduates', cat: 'Education', value: '41.6%', unit: 'of 25–34 year olds', year: 2024, change: '+1.1 pp', source: 'Education statistics' },
  { name: 'Renewable electricity share', cat: 'Environment', value: '60.4%', unit: 'of generation', year: 2025, change: '+3.3 pp', source: 'Energy statistics' },
  { name: 'Greenhouse gas emissions', cat: 'Environment', value: '6.1 t', unit: 'CO₂e per person', year: 2024, change: '−2.4%', source: 'Emissions inventory' },
  { name: 'Recycling rate', cat: 'Environment', value: '58.7%', unit: 'of household waste', year: 2024, change: '+1.9 pp', source: 'Waste statistics' },
];

export const INDICATOR_CATS = ['All', 'Population', 'Economy', 'Labour', 'Prices', 'Health', 'Education', 'Environment'];

// Latest statistical releases.
export const RELEASES = [
  { date: '26 Nov 2025', title: 'Consumer Prices — October 2025', tag: 'Prices', text: 'Inflation eased to 2.3% in the year to October, down from 2.9% in September. Food prices rose 2.8%; transport 3.1%.' },
  { date: '20 Nov 2025', title: 'Labour Force Survey — Q3 2025', tag: 'Labour', text: 'Unemployment fell to 4.1%, the lowest since the series began. Employment rose by 41,000 on the quarter to 4.05 million.' },
  { date: '14 Nov 2025', title: 'GDP — Q3 2025, first estimate', tag: 'Economy', text: 'The economy grew 0.7% on the quarter and 2.8% on the year. Services led the rise; manufacturing grew 0.9%.' },
  { date: '7 Nov 2025', title: 'Population Estimates — mid-2025', tag: 'Population', text: 'The population reached 8.42 million at mid-year, up 0.6% on a year earlier. Net migration added 18,900 people.' },
  { date: '31 Oct 2025', title: 'Trade in Goods — September 2025', tag: 'Economy', text: 'Exports rose 1.7% on the year to 128.6bn ALD. The goods surplus widened to 7.3bn ALD over the last twelve months.' },
  { date: '24 Oct 2025', title: 'Regional Accounts — 2024', tag: 'Regions', text: 'GDP per head ranged from 29,800 ALD in Highland to 51,200 ALD in Merrow City. Coastline recorded the fastest growth, 3.4%.' },
  { date: '17 Oct 2025', title: 'Household Income — 2024', tag: 'Society', text: 'Median household income reached 62,400 ALD after housing costs, up 1.9% in real terms. Inequality was little changed.' },
  { date: '10 Oct 2025', title: 'House Prices — September 2025', tag: 'Prices', text: 'The average home cost 486,000 ALD, up 3.1% on the year. Prices rose fastest in Westfield, up 4.8%.' },
];

// Quarterly GDP growth, % on previous quarter.
export const QUARTERLY_GDP = [
  { q: 'Q1 2024', growth: 0.5 }, { q: 'Q2 2024', growth: 0.6 }, { q: 'Q3 2024', growth: 0.4 }, { q: 'Q4 2024', growth: 0.7 },
  { q: 'Q1 2025', growth: 0.6 }, { q: 'Q2 2025', growth: 0.8 }, { q: 'Q3 2025', growth: 0.7 },
];

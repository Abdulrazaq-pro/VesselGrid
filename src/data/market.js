// Market data shown on the home page. Every figure links to the page it came from.
// Checked 19 Dec 2026. Re-check before quoting in decks or applications.

export const sources = {
  npa: { label: 'BusinessDay — Nigerian ports record slower vessel turnaround in H1 2026 (22 Sep 2026)', url: 'https://businessday.ng/news/article/nigerian-ports-record-slower-vessel-turnaround-in-h1-2026/' },
  anchor: { label: 'Wärtsilä — Routine losses: ships spend up to 9 percent time at anchorage (28 Jul 2020)', url: 'https://www.wartsila.com/insights/article/routine-losses-ships-spend-up-to-9-percent-time-at-anchorage' },
  jit: { label: 'Maritime Executive — Study: just-in-time arrival could improve fuel efficiency 10–25 percent (Dec 2024)', url: 'https://maritime-executive.com/article/study-just-in-time-arrival-could-improve-fuel-efficiency-10-25-percent' },
  market: { label: 'MarketsandMarkets — Smart Port Market 2025–2030 (Aug 2025)', url: 'https://www.marketsandmarkets.com/Market-Reports/smart-ports-market-165784113.html' },
}

export const stats = [
  {
    value: '5.3 days',
    label: 'average vessel turnaround across Nigerian ports in H1 2026, up from 5.0 days a year earlier (NPA data).',
    note: 'At Lekki Deep Sea Port it rose from 2.1 to 3.3 days as traffic grew.',
    source: 'npa',
  },
  {
    value: '4–9%',
    label: 'of a ship\'s year is spent waiting at anchorage, based on MarineTraffic tracking of about 200,000 vessels.',
    note: 'Time at anchor is fuel, charter hire and crew cost with no cargo moving.',
    source: 'anchor',
  },
  {
    value: '~10%',
    label: 'fuel saving for bulkers and container ships from just-in-time arrival — up to 25% for chemical tankers (UCL / UMAS study).',
    note: 'Just-in-time arrival only works if the berth time ships slow down for is reliable.',
    source: 'jit',
  },
  {
    value: 'US$2.53B',
    label: 'estimated smart port market in 2025, forecast to reach US$7.95B by 2030 (25.8% CAGR).',
    note: 'Third-party market estimate; definitions differ between research firms.',
    source: 'market',
  },
]

// Categories of existing tools. Descriptions are general and based on vendors' public positioning.
export const alternatives = [
  { name: 'Spreadsheets, email and VHF', who: 'Most terminals and harbor service providers in West Africa', gap: 'Plans rebuilt by hand on every ETA change; tugs and pilots hear about jobs late.' },
  { name: 'Port call optimisation platforms', who: 'Large port authorities and hub ports (e.g. PortXchange in Rotterdam, Wärtsilä Navi-Port, Awake.AI)', gap: 'Built around port-wide collaboration programmes at major hubs; a multi-party rollout is a big step for a single terminal.' },
  { name: 'Cargo visibility and ETA feeds', who: 'Shippers, forwarders and traders (e.g. Kpler, Portcast)', gap: 'Predict when cargo arrives — they do not build the berth, crane, tug and pilot plan.' },
  { name: 'Terminal operating systems', who: 'Container terminals running yard and gate operations', gap: 'Strong inside the fence, but berth plans still depend on the declared ETA typed in by hand.' },
]

export const advantages = [
  ['Prediction tied to the plan', 'An ETA change re-sequences berths, cranes, tugs and pilots in one step instead of four phone calls.'],
  ['Works for one terminal', 'Self-serve workspace; no port-wide programme or system replacement needed to start.'],
  ['People approve the plan', 'Conflicts the scheduler cannot resolve go to a planner with the proposed fix and the reason.'],
  ['Focused first on West Africa', 'Built around Lagos-area terminals, anchorage queues and harbor services, priced for mid-size operators.'],
]

export const faqs = [
  ['What does Vesselgrid do today?', 'The workspace is live: sign-up, port calls you create or import from CSV, a berth timeline with clash detection and re-sequencing, an approve/reject queue, an activity log, and print-to-PDF reports. Predicted ETAs from AIS and weather data (Amazon SageMaker) and AI shift summaries (Amazon Bedrock) are in development and are not yet running for customers.'],
  ['Where does vessel data come from?', 'Today you enter or import your port calls and declared ETAs. The planned prediction engine will combine AIS position feeds, marine weather and historical port-call data from licensed providers.'],
  ['Does it replace our terminal operating system?', 'No. Vesselgrid sits alongside it to plan berths and harbor services around predicted arrivals. Integration support for terminal systems is part of the Enterprise plan.'],
  ['Who decides the berth plan?', 'Your planners. The scheduler proposes a sequence; every conflict it cannot resolve on its own goes to a review queue, and every change is logged with a reason and approver.'],
  ['Where is my data stored?', 'Accounts and port calls are stored in Google Firebase (Authentication and Cloud Firestore), restricted to your workspace. The prediction pipeline is being designed on Amazon Web Services (API Gateway, Lambda, S3, SageMaker, DynamoDB, Bedrock).'],
  ['Do you have customers or certifications?', 'Not yet. Vesselgrid was founded in 2026 and is building its initial product. We do not claim customers, certifications or funding. The in-page demo uses fictional vessels and terminals.'],
]

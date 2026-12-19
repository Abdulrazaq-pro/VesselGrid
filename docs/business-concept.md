# Vesselgrid — Business concept

_Research and checks run 19 December 2026. Facts carry a source; anything else is marked **Assumption**. Domain and LinkedIn results stay provisional until confirmed in the registrar and LinkedIn admin accounts._

## 1. Overview
- **Tagline:** AI vessel ETAs, berth scheduling and harbor dispatch for terminal operators and shipping lines.
- **Industry:** Logistics / maritime port operations
- **Description:** Vesselgrid predicts when each vessel will actually arrive from AIS position and marine weather data, then turns those predictions into a berth, crane, tug and pilot plan that updates as ships move. It is for terminal operators, port authorities, shipping lines and harbor service providers, starting in Nigeria and West Africa. AI forecasts arrivals and congestion (Amazon SageMaker) and writes shift handovers (Amazon Bedrock); planners approve every conflict the scheduler can't resolve.

## 2. Core features and target customers
**Core features**
1. Predictive ETA engine — AIS, weather and route history to a realistic arrival window _(planned)_.
2. Dynamic berth scheduler — sequencing against length, draft, cargo and cranes, with clash detection and re-sequencing _(live, from entered/imported port calls)_.
3. Congestion risk analytics — 72-hour outlook of berth and yard demand _(planned)_.
4. Tug and pilot dispatch — schedules derived from the berth plan and tide windows _(planned)_.
5. Exception review queue and AI shift reports — approve/reject queue and activity log _(live)_; AI-written summaries _(planned)_.

**Target customers:** container and multipurpose terminal operators, port authorities, shipping lines and fleet managers, tug/pilot/harbor service providers. First market: Lagos-area ports (Apapa, Tin Can, Lekki) and West Africa.

## 3. AWS technologies
| Service | Use |
|---|---|
| Amazon API Gateway | Authenticated API for AIS feeds, terminal updates and client requests |
| AWS Lambda | Normalise telemetry, run berth conflict checks, trigger re-planning when an ETA moves |
| Amazon S3 | Data lake of vessel tracks, weather and port calls for model training |
| Amazon SageMaker | Train and host ETA and congestion-risk time-series models |
| Amazon DynamoDB | Live operational state: berth assignments, queues, dispatch jobs |
| Amazon Bedrock | Plain-language shift handovers and risk reports |

Today the live workspace runs on Firebase Authentication and Cloud Firestore; the AWS architecture is proposed, not deployed.

## 4. Market research
**Key figures (sourced)**
- Average vessel turnaround across Nigerian ports rose to **5.3 days** in H1 2026 from 5.0 days a year earlier; Lekki rose from 2.1 to **3.3 days**, Tin Can from 4.4 to 5.1, Lagos Port Complex (Apapa) from 5.9 to 6.1 (NPA data). — [BusinessDay, 22 Sep 2026](https://businessday.ng/news/article/nigerian-ports-record-slower-vessel-turnaround-in-h1-2026/)
- Ships spend **4–9%** of their time at anchorage (MarineTraffic data, ~200,000 vessels; 2020 analysis). — [Wärtsilä, 28 Jul 2020](https://www.wartsila.com/insights/article/routine-losses-ships-spend-up-to-9-percent-time-at-anchorage)
- Just-in-time arrival could improve fuel efficiency by about **10%** for bulkers and container ships, 16% for oil tankers and **25%** for chemical tankers (UCL Energy Institute / UMAS study). — [Maritime Executive, Dec 2024](https://maritime-executive.com/article/study-just-in-time-arrival-could-improve-fuel-efficiency-10-25-percent)
- Smart port market: **US$2.53B** in 2025, forecast **US$7.95B** by 2030 (25.8% CAGR). Third-party estimate; other firms put 2025 at ~US$4B. — [MarketsandMarkets, Aug 2025](https://www.marketsandmarkets.com/Market-Reports/smart-ports-market-165784113.html)

**Competitors and how they make money**
| Category | Examples | Model | Gap for Vesselgrid's customer |
|---|---|---|---|
| Port call optimisation | PortXchange Synchronizer (Port of Rotterdam), Wärtsilä Navi-Port, Awake.AI | Platform contracts with ports/terminals; port-wide programmes | Built around large hub-port collaboration; heavy for a single West African terminal |
| Cargo visibility / ETA feeds | Kpler, Portcast | Data subscriptions to shippers, forwarders, traders | Predict cargo arrival; don't build berth, tug and pilot plans |
| Terminal operating systems | — | Enterprise licences | Berth plan still keyed off declared ETA |
| Spreadsheets, email, VHF | — | — | Manual rebuilds on every ETA change |

**The gap:** a self-serve tool for a single terminal or harbor service provider that ties predicted arrivals directly to the berth, crane, tug and pilot plan, focused on West African ports where turnaround is rising. **Assumption:** none of the platforms above currently targets Nigerian terminals as a primary market — none surfaced in research, but this is not proof.

## 5. Business model
- **Who pays:** terminal operators (main buyer), harbor service providers, shipping lines; port authorities for multi-terminal views.
- **How:** monthly or annual subscription per workspace. Current site prices: Starter US$30/mo, Growth US$70/mo, Enterprise US$100/mo; annual = 12× monthly. Prices confirmed by the founder but **untested with customers**.
- **Why:** each hour a vessel waits or a berth/crane gang sits idle has a direct cost; fewer manual re-plans and earlier tug/pilot notice.
- **Assumption / open question:** these prices are very low for terminal software. Consider usage- or berth-based pricing once AIS data licensing costs are known.

## 6. AWS Activate description (planned capabilities only)
> Vesselgrid is building AI berth scheduling software for port terminal operators, shipping lines and harbor service providers, starting with ports in Nigeria and West Africa. Planners rebuild berth plans by hand whenever a vessel's declared arrival time proves wrong, leaving ships at anchor and cranes, tugs and pilots idle. Vesselgrid plans to ingest AIS position and marine weather data through Amazon API Gateway and AWS Lambda into an Amazon S3 data lake, train arrival-time and congestion models in Amazon SageMaker, keep live berth and dispatch state in Amazon DynamoDB, and use Amazon Bedrock to write shift handover reports. Planners approve every change. Activate credits would fund model training and the data pipeline for our first terminals.

(116 words)

## 7. Name, domain and LinkedIn checks
| Check | Result | How checked |
|---|---|---|
| Name conflict | **Not found.** No company named "Vesselgrid" / "Vessel Grid" surfaced. Closest: BlueGrid (Rimot, Canada — vessel-to-grid charging, different product), VesselBot, VesselMan, VesselFinder (different names). | Web search, 19 Dec 2026 |
| vesselgrid.site | **Registered (taken)** — resolves to Vercel, MX at Cloudflare; serves the Vesselgrid site ("Vesselgrid \| AI berth scheduling…"), so appears to be yours. | Spaceship availability API, DNS, HTTP fetch |
| vesselgrid.com | **Registered (taken)** since 3 Jan 2023 via GoDaddy; serves a parking "lander" page, no business found on it. | RDAP (Verisign), HTTP fetch |
| linkedin.com/company/vesselgrid | **Occupied** — page title "Vesselgrid \| LinkedIn"; linked from the site, so likely yours. Ownership not verified. | HTTP fetch |
| Alternative | vesselgridhq.site — **Appears available** (US$1.98/yr). | Spaceship availability API |

**Watch:** vesselgrid.com is held by a third party. It is parked, not in use, so it's not a conflict today, but email typos and brand confusion are possible. Consider asking the GoDaddy listing for a price if the brand grows.

## 8. Risks and open questions
- **Data licensing:** AIS and weather feeds cost money and have usage terms; budget and pricing depend on them.
- **Regulatory / institutional:** Nigerian Ports Authority and terminal concessionaires control berth allocation; check what data sharing and approvals are needed (e.g. NPA, NIMASA). The product proposes plans; it does not control vessel traffic.
- **Integration:** terminals run their own operating systems; without integration, planners double-enter data.
- **Accuracy:** ETA models need historical port-call data per port; early predictions may be weak — confidence windows and human approval mitigate this.
- **Pricing:** US$30–100/month is untested and likely below value; FX and procurement cycles at port operators are slow.
- **Data protection:** Nigeria Data Protection Act 2023 applies to user personal data.
- **Open:** first terminal partner; launch date (assumed 2 March 2027); funding (none assumed).

## 9. Sources
- https://businessday.ng/news/article/nigerian-ports-record-slower-vessel-turnaround-in-h1-2026/
- https://www.wartsila.com/insights/article/routine-losses-ships-spend-up-to-9-percent-time-at-anchorage
- https://maritime-executive.com/article/study-just-in-time-arrival-could-improve-fuel-efficiency-10-25-percent
- https://www.marketsandmarkets.com/Market-Reports/smart-ports-market-165784113.html
- https://port-xchange.com/?p=3824 (PortXchange Synchronizer)
- https://www.wartsila.com/marine/voyage/ship-traffic-control-solutions/navi-port (Wärtsilä Navi-Port)
- https://businessturku.fi/en/awake-ai-launches-smart-port-as-a-service/ (Awake.AI)
- https://www.kpler.com/lp/predictive-maritime-analytics (Kpler)
- https://blogs.sw.siemens.com/digital-logistics/2025/09/05/when-sea-freight-gets-smarter/ (Portcast)

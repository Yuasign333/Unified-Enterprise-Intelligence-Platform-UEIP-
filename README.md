# Unified Enterprise Intelligence Platform (UEIP)

**Proposal to the Board of Directors of Corvane Global Holdings**
Prepared by **Yujic Insight Group** · 16 December 2026

> One group view. Nine independent companies.

<img width="1917" height="1030" alt="image" src="https://github.com/user-attachments/assets/f4148236-b023-468f-8bfb-f77639968f37" />

<img width="1917" height="1038" alt="image" src="https://github.com/user-attachments/assets/0fbfe144-8968-439c-890c-bd8f2c71eac1" />



Live Output Link via Base44: https://corvane-ueip-dashboards-8892373f.base44.app 


## Overview

Corvane Global Holdings owns nine independently managed subsidiaries across 14 countries, yet the Board only receives a quarterly financial package. This project answers the Board's question:

> *"How can Corvane deliver timely group-wide decision support while preserving each subsidiary's autonomy?"*

UEIP is our advisory proposal: a **governed data foundation** plus one **Manager Agent** that shares only approved information between companies. Raw data never leaves a company, existing agents stay unchanged, and people make every decision.

This repository contains the Board deck and the full proposal. It is a **strategy and architecture** deliverable: diagrams, standards and a roadmap. There is **no code and no software build**.

## The problem

Six bottlenecks stop the Board from acting in time:

| Bottleneck | Example |
|---|---|
| Thin group visibility | Only a quarterly package reaches the Board |
| Slow reporting | Cycles of 8 to 14 days |
| No shared KPI definitions | Measures differ between countries and agents |
| Unlinked systems | Halvorn reconciles ERP and MES figures by hand |
| Manual, offline records | Mwangaza moves delivery weights by book, SMS and spreadsheet |
| Agents do not coordinate | Conclusions are not shared or reconciled |

## The solution

### 1. Federated data foundation
Raw data stays in each company's local zone. A shared semantic layer gives every number one meaning, and only approved results travel to the group. We compared centralized, decentralized and federated designs and recommend **federated**. The accepted trade-off is slower access while local owners validate and authorize releases.

### 2. Two sets of criteria before anything leaves a company
- **ACC, ETL Automatic Check Criteria (C1 to C4):** Complete, Valid, Consistent, Masked.
- **Sharing criteria (D1 to D7):** Allowed, Safe form, Same meaning, Quality, Fresh, Approved, Right audience. All seven must pass. If a check fails, the information stays inside the company.

### 3. Four Board KPIs, each calculated the same way
On-Time In-Full (OTIF), Scrap Rate, Churn Rate and Gross Margin, each traced to two underlying measures and applied only where figures are comparable.

### 4. One Manager Agent
It checks the sharing rules, finds who needs each signal, chooses a reasoning method, verifies the result and routes an alert with a reason. It **recommends, never orders**. It never touches raw records and does not train itself. Reasoning methods are chosen using the **RMC (Agent Reasoning Method Criteria)**:

| ID | Method |
|---|---|
| R1 | Data analytics |
| R2 | Rules, search and planning |
| R3 | Reasoning under uncertainty |
| R4 | Competitive reasoning |

Six of the group's 15 agents send approved signals. Companies never connect to each other directly. Everything goes through the platform.

### 5. Four ways to join
| Tier | Starting point | Companies |
|---|---|---|
| 1 | No AI | Kazehana, Mwangaza |
| 2 | One rule-based agent | Halvorn, Calderon |
| 3 | Two AI agents | Transvale, Havstrand |
| 4 | Three AI agents | Aldervane, Northgate, Nivaara |

## Roadmap

Durations are indicative planning ranges, not commitments.

| Phase | When | Focus |
|---|---|---|
| 1 | First 30 days | Governance: Data Governance Office, data owners, KPI definitions |
| 2 | Months 1 to 3 | Quick wins: simple inputs and the first Board dashboard |
| 3 | Months 3 to 9 | Integrations: extracts and summary feeds from Tier 2 and 3 |
| 4 | Months 9 to 18 | Shared intelligence: cross-company dashboards and agent signals |

**Our ask:** approve Phase 1. Fund the Data Governance Office, name data owners and approve the KPI definitions.

## Repository contents

```
.
├── README.md
└── docs/
    ├── Corvane_UEIP_Board_Deck.pdf   # Board presentation (main slides and appendix)
    └── Corvane_UEIP_Proposal.pdf     # Full proposal (merged DSBA and Fundamentals of AI)
```

## Team (Yujic Insight Group)

- Yuan Miguel V. Mendoza
- Sharif Justin B. Fabiculanan
- Chris Boen I. Magbuhos
- Ivan Junix V. Gaspar

## Notes

- This is an academic case study. Corvane Global Holdings, its subsidiaries and all figures shown on dashboards are illustrative.
- Yujic advises on strategy. The Board makes the final decision.



Overview Architecture: 

<img width="1470" height="1165" alt="AI AND DSBA-Unified Enterprise Intelligence Platform_ Overview Architecture" src="https://github.com/user-attachments/assets/ac40061d-7e57-492a-865d-5ee9c16f882c" />

Company-to-Company Connection Diagram:

<img width="2148" height="973" alt="AI AND DSBA-How the Platform Connects the Nine Companies" src="https://github.com/user-attachments/assets/21bad8b8-1177-4bbe-98e6-4b1f8fb40e3b" />


Data Pipelines:

Ingestion Pipeline: 

<img width="1713" height="940" alt="AI AND DSBA-Ingestion Pipeline" src="https://github.com/user-attachments/assets/cb8f85f4-5bca-4629-8292-1083a6785d9e" />

ETL/ELT Pipeline: 

<img width="2007" height="722" alt="AI AND DSBA-ETL_ELT Pipeline" src="https://github.com/user-attachments/assets/dd409a3a-6f9c-4c0b-9b46-175f5becedab" />

MDM and Semantic Layer:

<img width="1749" height="1808" alt="AI AND DSBA-MDM and Semantic Layer" src="https://github.com/user-attachments/assets/596568ff-4c62-473f-8494-e4fb581c1814" />

Executive KPI Metric Tree:

<img width="1594" height="1091" alt="AI AND DSBA-EXECUTIVE KPI Metric Tree" src="https://github.com/user-attachments/assets/268818ea-d0c2-4835-9988-f3d148f91a49" />

Operational KPI Metric Tree:

<img width="1542" height="1423" alt="AI AND DSBA-Operational KPI Metric Tree" src="https://github.com/user-attachments/assets/cae99de2-6b69-4508-a9cc-04e709a0e706" />

AI Pipeline:

AI Manager Agent Pipeline:

<img width="2399" height="1704" alt="AI AND DSBA-Manager Agent Pipeline_ How a Signal Becomes a Recommendation" src="https://github.com/user-attachments/assets/8bf254be-3391-4026-b05d-f5302ff39d3a" />

Other Operational Dashboards: 

<img width="1917" height="1032" alt="image" src="https://github.com/user-attachments/assets/87de5c32-3fdc-49ff-a526-a6dfaf609f6e" />

<img width="1917" height="1042" alt="image" src="https://github.com/user-attachments/assets/929927df-bf65-4d4e-a491-a2cff2cd0a7d" />

<img width="1917" height="1026" alt="image" src="https://github.com/user-attachments/assets/c7f04456-7a65-490d-bdc9-90333d438665" />

<img width="1917" height="1037" alt="image" src="https://github.com/user-attachments/assets/2350576a-66e0-47f7-b6bb-618cb50dea98" />

<img width="1917" height="1031" alt="image" src="https://github.com/user-attachments/assets/16321579-4c6e-4e39-81f5-13412f0d206b" />

<img width="1917" height="1032" alt="image" src="https://github.com/user-attachments/assets/6503fedb-855c-4e80-a419-a1867e652df8" />

<img width="1917" height="1031" alt="image" src="https://github.com/user-attachments/assets/f380611b-635b-41bf-af2a-55ef29a793fd" />

<img width="1917" height="1038" alt="image" src="https://github.com/user-attachments/assets/5a9d872e-0429-46b9-9501-c788f28ead45" />

Note: All data and numbers are fixed in the dashboard. It is only for demonstration purposes.















# AI & LLM Software Development Regulations - New Zealand

**Last Updated:** 2026-12-01
**Tags:** #ai-regulation #new-zealand #privacy-act-2020 #software-development

---

## Overview

New Zealand takes a deliberately **light-touch, principles-based approach** to AI regulation. It was the last OECD country to publish a national AI strategy (July 2025) and has stated it will **not** introduce AI-specific legislation; that position held through 2026. The general election of 7 Nov 2026 left the outgoing coalition one seat short of a majority (official count 27 Nov 2026) and no government had formed as of 1 Dec 2026, so the position of the next government is not yet known. Existing technology-neutral laws, primarily the Privacy Act 2020 and consumer protection frameworks, carry the load. Two binding privacy changes landed in 2026: **IPP 3A** (notification when personal information is collected indirectly) in force 1 May 2026, and the **Biometric Processing Privacy Code** whose grace period for pre-existing uses ended 3 Aug 2026.

---

## Key Policy Documents

### New Zealand's Strategy for Artificial Intelligence (July 2025)
- Title: "Investing with Confidence"
- Confirms the light-touch regulatory approach
- Focuses on AI adoption over AI development
- Aligns with OECD AI Principles (adopted by Cabinet June 2024)
- Estimates AI could add **NZD 76 billion** to GDP by 2038

### Responsible AI Guidance for Businesses (July 2025)
- Voluntary, practical guide for all NZ businesses regardless of size or industry
- Covers organizational considerations, AI governance, and AI system-specific risks
- Addresses cybersecurity, intellectual property, transparency, and risk management
- A further government "regulatory guidance" on AI was reported in June 2026 (unverified)

### Public Service AI Framework (January 2025)
- Guides responsible AI use across government agencies
- Led by the Government Chief Digital Officer (GCDO); a 2026 cross-agency survey is the only update found

### Responsible AI Guidance for the Public Service: GenAI (February 2025)
- Covers governance, security, procurement, staff capabilities, misinformation
- Incorporates ethics, bias/fairness, accessibility (including Maori and Pacific peoples), and transparency

---

## Existing Laws Applying to AI

### Privacy Act 2020
- The primary legal safeguard for AI systems in New Zealand; principles-based and technology-neutral
- **IPP 3A (Privacy Amendment Act 2025), in force 1 May 2026:** agencies that collect personal information indirectly (for example by scraping or from third parties, including for AI training) must notify the individual unless an exception applies
- **Biometric Processing Privacy Code 2025:** in force 3 Nov 2025; grace period for pre-existing biometric processing ended 3 Aug 2026; requires proportionality assessment, notice and limits on certain uses (binding code)
- The Privacy Commissioner has joined international joint statements on trustworthy AI data governance

### Customer and Product Data Act 2025
- Open banking regulations in force; ANZ, ASB, BNZ and Westpac designated first; electricity sector next
- Affects AI products that consume consumer data through designated data holders

### Consumer Protection (Fair Trading Act 1986)
- Prohibits misleading and deceptive conduct; applies to AI-generated content and recommendations
- Commerce Commission oversight extends to AI-powered business practices
- **Commerce Commission AI guidance (18 Nov 2026):** explains how the Fair Trading Act and the Commerce Act apply when businesses use AI, including claims made about or by AI systems and pricing algorithms. Guidance on existing law, not a new rule

### Human Rights Act 1993
- Discrimination protections apply to AI-driven decisions in employment, services, and government

### Copyright Act 1994
- No specific AI provisions
- AI-generated content copyright status is unsettled
- Text and data mining for AI training is legally ambiguous

---

## Executive Instruments to Watch

| Instrument class | Issuer | Where published | Current mandate ends |
|------------------|--------|-----------------|----------------------|
| Cabinet decisions, AI Strategy updates, regulatory guidance | Prime Minister Christopher Luxon; Minister for Science, Innovation and Technology | beehive.govt.nz, mbie.govt.nz | Caretaker since the Nov 7, 2026 election; government formation pending (official result Nov 27, 2026) |
| Privacy codes of practice (Biometric Processing Privacy Code) and commencement orders | Privacy Commissioner; Governor-General in Council | privacy.org.nz, legislation.govt.nz | Not tied to the parliamentary term |
| Public Service AI Framework and GCDO guidance | Government Chief Digital Officer | digital.govt.nz | Not tied to the parliamentary term |

The 7 Nov 2026 election has been held. Official count (27 Nov 2026): National 40, Labour 36, Green 17, ACT 13, NZ First 12, Opportunity 7, Te Pati Maori 5, of 130 seats. The outgoing National, ACT and NZ First coalition has 65, one short of a majority; talks with Opportunity (leader Qiulae Wong) were beginning and Christopher Luxon remains caretaker Prime Minister. Existing instruments stay in force. Re-verify the light-touch position and every instrument above once a government forms and publishes its coalition agreement.

Executive instruments (orders, decrees, cabinet decisions, ministry measures, guidelines) do not expire when the issuing leader leaves office; they stay in force until revoked or superseded. The mandate-end date is the point at which revocation risk rises and is the date to re-verify every instrument listed above.

---

## OECD AI Principles Alignment

New Zealand formally adopted the OECD AI Principles in June 2024. These guide how existing legal frameworks apply to AI:

1. **Inclusive growth, sustainable development, and well-being**
2. **Human-centered values and fairness**
3. **Transparency and explainability**
4. **Robustness, security, and safety**
5. **Accountability**

The principles do not create an additional regulatory overlay; they shape interpretation of existing law.

---

## Institutional Developments

### New Zealand Institute for Advanced Technology (Announced July 2025)
- NZD 231 million initiative (2025-2029), Auckland-based
- Incubated within MBIE with independence targeted for July 2026 (whether achieved is unverified)
- NZD 70 million AI research platform announced 10 Dec 2025
- Covers AI, quantum computing, and other advanced technologies

### AI Expert Advisory Panel
- Appointed by the GCDO on 30 June 2025
- Advises on responsible AI use in the public service

### Five Eyes Collaboration
- New Zealand participates in collective AI governance efforts as part of the Five Eyes nations

---

## Treaty of Waitangi Considerations

New Zealand's AI strategy incorporates **Treaty of Waitangi obligations**:
- AI guidance for the public service explicitly addresses Maori and Pacific peoples' perspectives
- Emphasis on fairness, equity, and accessibility in AI systems
- Ensures AI development respects indigenous rights and perspectives

---

## Public Trust Deficit

- New Zealand ranks **third to last of 47 nations** in KPMG's global AI trust study
- The Privacy Commissioner, academics, and civil society have called for stronger regulatory action
- The government has reaffirmed the existing-law approach rather than legislating

---

## What This Means for Developers

1. **No AI-specific compliance obligations** - but the Privacy Act 2020, IPP 3A and the Biometrics Code apply in full; policy could change once a government forms after the Nov 2026 election
2. **Indirect collection now needs notice** - if your model or product ingests personal information from third parties or scraping, IPP 3A applies since 1 May 2026
3. **Biometric AI** (face, voice, gait) must meet the Code; the grace period is over
4. **Voluntary guidance is the primary framework** - aligning with the Responsible AI Guidance for Businesses demonstrates good practice
5. **Transparency matters** - if deploying AI in customer-facing roles, disclose its use; the Commerce Commission's Nov 2026 guidance sets out how misleading-conduct rules apply to AI claims
6. **Bias and fairness** - discrimination laws apply to AI-driven decisions, especially in employment and services
7. **Maori data sovereignty** considerations are relevant for public sector work
8. **Copyright is ambiguous** - exercise caution with NZ-sourced training data

---

## Comparison with Australia

| Aspect | New Zealand | Australia |
|--------|------------|-----------|
| AI-specific legislation | None planned (government formation pending) | Australian Standards for AI bill expected early 2027, with frontier-AI obligations and a new regulator |
| Regulatory approach | Light-touch, voluntary guidance | Existing laws, voluntary guidance, AI Safety Institute, mandatory standards coming |
| National AI Strategy | July 2025 | National AI Plan Dec 2025; policy shift Jul 2026 |
| Safety Institute | No equivalent | Operational 2026 |
| Key law | Privacy Act 2020 (IPP 3A from 1 May 2026) | Privacy Act 1988 (ADM transparency 10 Dec 2026) |
| Indigenous considerations | Treaty of Waitangi integrated | Less prominent in AI policy |

---

## Resources

- [NZ AI Strategy: Investing with Confidence](https://www.mbie.govt.nz/about/news/artificial-intelligence-strategy-and-business-guidance-now-available)
- [Responsible AI Guidance for Businesses](https://www.mbie.govt.nz/)
- [Bell Gully on IPP 3A](https://www.bellgully.com/insights/preparing-for-ipp-3a-new-requirements-effective-1-may-2026/)
- [Office of the Privacy Commissioner - Biometric Processing Privacy Code](https://www.privacy.org.nz/)
- [Commerce Commission AI guidance (18 Nov 2026)](https://www.comcom.govt.nz/news-and-media/news-and-events/2026/commerce-commission-issues-ai-guidance-for-new-zealand-businesses/)
- [MBIE: open banking regulations in force](https://www.mbie.govt.nz/about/news/open-banking-regulations-now-in-force)
- [Public Service AI Framework](https://www.digital.govt.nz/standards-and-guidance/technology-and-architecture/artificial-intelligence/public-service-artificial-intelligence-framework)
- [OECD AI Principles](https://oecd.ai/en/ai-principles)

---

*This document is research, not legal advice.*

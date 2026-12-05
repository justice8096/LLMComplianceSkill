---
description: Look up applicable AI regulations, deadlines, and requirements for a specific jurisdiction
argument-hint: "<jurisdiction code, e.g. EU or US-CO>"
---
# Jurisdiction Lookup

Look up AI regulations and deadlines for one jurisdiction. Use the ai-compliance skill.

## Parameters

- **jurisdiction** (required): Target jurisdiction code
- **include_deadlines** (optional): Include upcoming deadlines (default: true)

## Covered Jurisdictions

The codes come from `references/data/jurisdiction-matrix.json` in the ai-compliance skill.

| Region | Codes |
|--------|-------|
| Europe | EU, UK |
| United States | US-CA, US-NY, US-IL, US-CT, US-WA, US-CO, US-TX, US-UT, US-NYC |
| Americas | CA (Canada), BR, MX, PE |
| Asia-Pacific | CN, JP, KR, IN, SG, VN, AU, NZ |
| Africa | NG, ZA |

## Process

1. Read the regulation file for the jurisdiction in `references/regulations/`.
2. Read `references/data/jurisdiction-matrix.json` for the templates it requires.
3. If deadlines are wanted, read `references/data/deadline-data.json` and list the entries for that code, earliest first.

## Output

Applicable regulations, current status (enacted, proposed or voluntary), key requirements, required evidence templates and upcoming deadlines. End with the note that this is research output, not legal advice.

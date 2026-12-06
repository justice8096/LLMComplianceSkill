# Template Filling Guide

Fill copies of the templates in `templates/` from `compliance-config.json`. Write the copies to the user's output folder. The default folder is `output` in their project.

## Before you start

1. The config must have `organization`, `system` and `jurisdictions`. If one is missing, stop and ask.
2. Read `jurisdiction-matrix.json` and `deadline-data.json` from the ai-compliance skill (`references/data/`).
3. A template is **required** when `templateRequirements` in the matrix lists one of the config's jurisdictions for it. Fill the required templates unless the user names others.

## How to fill

- A table field is a row of the form `| Field name | value |`. Fill it only when the value is empty or is a placeholder in square brackets.
- Never overwrite a value that a person wrote.
- A checkbox is `[ ]`. Tick it as `[x]` only when a rule below says so.
- Write values on one line. Replace a `|` inside a value with `\|`.
- Leave every field with no rule below blank. Do not guess.

## Fields for every template

Fill these wherever the field name appears.

| Field name | Value from the config |
|------------|-----------------------|
| AI System Name; AI System / Model Name; AI System / Decision Name | `system.name` |
| Organization | `organization.name` |
| Document owner | `organization.documentOwner` |
| Session/GitHub ref | `organization.sessionRef` |
| Date created | today's date as YYYY-MM-DD |
| Author | "Filled by Claude (review and add human author)" |
| Model version; Version / Release | `system.version` |
| Model type | `system.modelType` |
| Foundation model (if any) | `system.foundationModel` |
| Input types | `system.inputTypes`, joined with commas |
| Output types | `system.outputTypes`, joined with commas |
| Deployment environment | `system.deploymentEnvironment` |
| What the system does; System purpose | `system.description` |
| Intended users | `system.intendedUsers`, joined with commas |
| Target jurisdictions; Deployment jurisdictions; Jurisdictions covered; Jurisdictions | jurisdiction names from the matrix, joined with commas |
| Sector(s); Decision domain | `system.sector`, joined with commas |
| Assigned risk level; Risk classification assigned; Classification | `riskClassification.euAiAct`, when set |

## Template 21: Jurisdiction Selector

- Tick the checkbox for each selected jurisdiction. Match the whole name. "United States - New York" must not tick "United States - New York City".
- Replace the empty priority rows with one row per required template: priority number, template number and name, the selected jurisdictions that require it, and an empty checkbox.

## Template 22: Deadline Tracker

- A deadline is **relevant** when its jurisdiction is selected, or starts with a selected code.
- If `dates.targetLaunch` is set, add a warning above section 4. List each relevant deadline that falls on or before the launch date and is not yet in force.
- Leave the status checkboxes for a person.

## Template 23: Supply Chain Risk

Use `interactiveToolResults.llmSelector` when it names models.

- Replace the foundation model row with one row per model: name, "Model", provider, size, country of origin, license and risk tier.
- Risk tier: Critical for a model with systemic risk under the EU AI Act. High for a model from China. Medium for the rest.
- Tick "License compatibility confirmed" only when the user confirmed it.

## Fields from the model selection

When `llmSelector` names models, fill these from the first model and the user's answers.

| Field name | Value |
|------------|-------|
| Model hosting | "Local / on-device", "Cloud API (provider)" or "Self-hosted cloud (provider region)" |
| Data residency | Where the data goes for that hosting type |
| Role | "Deployer (using third-party model)" or "Provider and Deployer" |
| Cross-border compliance note | Add when a model from China is deployed in the EU or a US state |
| China filing requirement | Add when CN is a selected jurisdiction |
| GPAI open-source exemption | Add when every model is open-weight and EU is selected |

## Fields from extracted evidence

Use `extractedEvidence` from the extraction step.

| Field or checkbox | Fill when | Value |
|-------------------|-----------|-------|
| Code review process | `git-evidence.codeReview.prBasedWorkflow` is true | "PR-based workflow (N% of commits via merge/PR)" |
| Reviewers | reviewers were found | the names, joined with commas |
| Release history | release tags exist | "N releases; avg interval: N days" |
| Commit convention | conventional share is above 50% | "Conventional Commits (N% compliance)" |
| AI code generation | AI-attributed commits exist | "N% of commits AI-attributed: tool (count)" |
| Project license | license found | the license name |
| Contributors | always | "N unique contributors" |
| Total dependencies | inventory exists | "N direct, N transitive" |
| License risk | copyleft packages exist | "N copyleft package(s): names" (first 5) |
| AI API dependencies | cloud AI clients exist | names and versions |
| Test framework; Coverage tool | CI names them | the tool names |
| [x] Commit signing enabled | signed share is above 50% | |
| [x] Pre-commit hooks configured | hooks found | |
| [x] Lock file present | lock file found | |
| [x] SBOM generated | an SBOM file exists | |
| [x] Secret scanning; License scan; Dependency verification | CI runs that scan | |
| [x] SAST scan on all AI-generated code | CI runs SAST | |
| [x] Build process documented | SLSA level is 1 or more | |

## Templates 15 and 24: scan report

Only when `sast-dast-evidence.scanReport.detected` is true.

| Template | Field or checkbox | Value |
|----------|-------------------|-------|
| 15 | Last assessment date | `scanDate` |
| 15 | [x] Vulnerability assessment completed | |
| 24 | Scan tool; Scan date; Files scanned; Overall assessment | from the report |
| 24 | [x] SAST scan completed | |
| 24 | [x] CWE inventory documented | when `cweMapping.detected` is true |
| 24 | [x] DAST scan completed (or N/A documented) | when `dastStatus` is `completed` or `not-applicable` |
| 24 | [x] No critical or high findings remain open | when `severityCountsParsed` is true and both counts are 0 |

## Fields from the user's assessment answers

Each key sits under `interactiveToolResults` in the config. Fill the field when the key has a value.

| Template | Key | Fields |
|----------|-----|--------|
| 01 | `humanOversight`, `transparencyDocumentation` | Oversight model; Explainability method; AI notification method |
| 02 | `disclosureToolkit` | Disclosure language; Disclosure placement |
| 03 | `contentLabeling` | Labeling method; Watermark method |
| 05 | `trainingDataDisclosure` | Data governance method |
| 06 | `impactRiskScoring` | Overall risk level; Risk classification |
| 07 | `piaAssessment` | Overall risk level after mitigation; Decision |
| 08 | `biasTesting` | Testing methodology; Last test date |
| 09 | `humanOversight` | Oversight model; Override mechanism; Escalation path |
| 10 | `consentDesign` | Consent language; Granularity; Withdrawal method(s) |
| 11 | `dsrRightsImplementation` | Standard response time; Request submission method |
| 12 | `governanceFramework` | Governance structure; Review cycle |
| 13 | `incidentManagement` | Primary escalation contact; Response time target |
| 15 | `securityAssessment` | Last assessment date; Security posture |
| 17 | `riskClassification` | EU AI Act; Colorado SB 26-189; Assigned risk level; Classification justification |

## Files to write at the end

1. **`MANIFEST.md`** with:
   - the date, organization, AI system and jurisdictions
   - a table of required templates: number, name, and the selected jurisdictions that require it
   - a table of relevant deadlines: date, jurisdiction, law, and an alert date 90 days before
   - a list of deadlines that fall before the target launch date
2. **`compliance-config-snapshot.json`**: a copy of the config as used.

Then tell the user which fields are still blank and need a person.

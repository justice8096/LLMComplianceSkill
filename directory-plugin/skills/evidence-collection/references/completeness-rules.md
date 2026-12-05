# Completeness Rules

Check the filled templates in the user's output folder. Report gaps by severity. You only read the templates and write one report.

## Which templates to check

A template is **required** when `templateRequirements` in `jurisdiction-matrix.json` lists one of the config's jurisdictions for it. Check every required template, or only the ones the user names.

A required template with no file in the output folder is one CRITICAL finding: "Not found".

## What counts as empty

A table cell is empty when it is blank, holds only a placeholder in square brackets, or holds the word "Value". A checkbox is unchecked when it reads `[ ]`.

## Completeness estimate

For each template, count the table cells and checkboxes.

- Filled items: cells with real content, plus ticked checkboxes.
- Total items: all cells, plus all checkboxes.
- Completeness: filled items divided by total items, as a whole percent.

Header cells count as filled. Your count is an estimate. Say so in the report.

## Metadata rule for every template

Each of these fields that the template defines must be filled: AI System Name (or its two variants), Organization, Document owner, Session/GitHub ref, Date created. Each empty one is a MEDIUM finding. Skip a field the template does not define.

## Checklist rule

Templates 01 to 09, 11 to 13 and 15 share this rule. If the Evidence Checklist section has more than 3 unchecked boxes, add a MEDIUM finding with the counts. Template 10 has its own stricter rule below.

## Rules per template

Each row is one check. "Rows empty" means table rows where every cell after the first is empty.

| Template | Check | Severity |
|----------|-------|----------|
| 01 | "What the system does" or "System purpose" is empty | CRITICAL |
| 01 | "Target jurisdictions" or "Deployment jurisdictions" is empty | HIGH |
| 01 | Section 2 (Explainability) has more than 2 rows empty | HIGH |
| 02 | Section 1 (Disclosure) has more than 2 rows empty | CRITICAL |
| 03 | Section 1 (Content) has more than 2 rows empty | HIGH |
| 03 | Section 2 has more unchecked than checked labeling items | HIGH |
| 04 | Section 1 (Decision) has more than 1 row empty | CRITICAL |
| 04 | Human Review has more unchecked than checked items | HIGH |
| 05 | Section 1 (Data) has more than 2 rows empty | CRITICAL |
| 05 | Copyright or Licensing section has no checked item | HIGH |
| 06 | More than 2 risk rows lack a likelihood or severity score | CRITICAL |
| 06 | "Overall risk level" and "Risk classification" are both empty | CRITICAL |
| 07 | Section 1: personal data types, legal basis or data subjects is empty (one finding each) | CRITICAL |
| 07 | Section 2: any necessity question is unanswered | HIGH |
| 07 | Section 3.1 or 3.2: any risk lacks a score | CRITICAL |
| 07 | Section 3.1: a high or critical risk has no mitigation | HIGH |
| 07 | Section 4: any right is not implemented | HIGH |
| 07 | Section 5: encryption at rest, encryption in transit or breach notification is unchecked | HIGH |
| 07 | Section 7: no Data Protection Officer consultation is recorded | CRITICAL |
| 07 | Section 8: "Overall risk level after mitigation" or "Approved by" is empty | CRITICAL |
| 08 | No protected characteristic is checked | CRITICAL |
| 08 | Testing section has more than 2 rows empty | HIGH |
| 09 | "Oversight model" is empty | CRITICAL |
| 09 | Override section has no checked item | HIGH |
| 10 | Section 1: any activity has an empty legal basis | CRITICAL |
| 10 | Section 5: "Withdrawal method" is empty | CRITICAL |
| 10 | Section 7: no sample consent record before the withdrawal log | CRITICAL |
| 10 | Section 8: more than 3 checklist boxes are unchecked | CRITICAL |
| 11 | Rights section has fewer than 5 rights checked | HIGH |
| 12 | Section 1 (Governance) has more than 2 rows empty | CRITICAL |
| 12 | Roles section has more than 2 rows empty | HIGH |
| 13 | Section 1 (Incident) has more than 2 rows empty | CRITICAL |
| 13 | Notification section has more than 1 row empty | HIGH |
| 14 | Section 1 (Registration) has more than 1 row empty | HIGH |
| 14 | Filing section has no checked item | CRITICAL |
| 15 | Fewer than half of the security controls are checked | CRITICAL |
| 16 | Section 1 (Content) has more than 2 rows empty | HIGH |
| 16 | Moderation section has no checked item | HIGH |
| 17 | No risk classification is assigned | CRITICAL |
| 17 | EU AI Act section has no checked item | HIGH |
| 18 | Section 1 (Training) has more than 2 rows empty | HIGH |
| 18 | Competency section has no checked item | HIGH |
| 19 | Section 1 (Standards or Conformity) has more than 2 rows empty | HIGH |
| 19 | Assessment section has no checked item | HIGH |
| 20 | Section 1 (Sector) has more than 2 rows empty | HIGH |
| 22 | More than 3 deadline rows have no status | HIGH |

Templates 21, 23 and 24 have only the metadata rule and the completeness estimate.

## Cross-template rules

- For each assessment key in `interactiveToolResults`, note whether it is done. The keys and their templates are in `template-filling.md`.
- If template 07 gives consent as the legal basis, template 10 section 7 must hold consent records. If not, report: "PIA basis is consent but T10 has no records".
- If `riskClassification` is done and `impactRiskScoring` is not, report: "Risk classified but impact scoring not done".

## Result

- **Pass**: no CRITICAL finding.
- **Fail**: one or more CRITICAL findings.
- **Strict mode** also fails on any HIGH finding, or any checked template below 100%.

## Report

Write `evidence-check-report.txt` to the output folder with these parts, in this order:

1. Date, organization and AI system.
2. One line per template: number, name, completeness, and counts of CRITICAL, HIGH and MEDIUM findings.
3. Findings per template, CRITICAL first, each with its section.
4. Cross-template results.
5. Totals, the result, and up to 10 CRITICAL items as next steps.
6. This note: "Checked by Claude from written rules. Completeness figures are estimates. Research output, not legal advice."

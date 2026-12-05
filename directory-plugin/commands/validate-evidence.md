---
description: Check filled compliance evidence templates for completeness and list the gaps by severity
argument-hint: "[output_dir] [strict]"
---
# Validate Evidence

Check the completeness of collected compliance documentation. You do this yourself by reading the filled templates. No script is run.

## Parameters

- **output_dir** (optional): Path to filled templates (default: output)
- **strict** (optional): Also fail on HIGH findings and on any template below 100% complete (default: false)
- **config_path** (optional): Path to compliance-config.json (default: compliance-config.json)

## Process

Follow `references/completeness-rules.md` in the evidence-collection skill.

1. Work out the required templates from the config and `jurisdiction-matrix.json`.
2. For each required template, report a missing file as CRITICAL.
3. Estimate how complete each template is.
4. Apply the per-template rules and the cross-template rules.
5. Sort findings by severity: CRITICAL, HIGH, MEDIUM.

## Output

Write `evidence-check-report.txt` to the output directory. It holds one line per template with its completeness, the findings by severity and the next steps. State the overall result:

- **Pass**: no CRITICAL findings.
- **Fail**: one or more CRITICAL findings. In strict mode, also any HIGH finding or any template below 100%.

Your completeness figures are estimates. Say so in the report.

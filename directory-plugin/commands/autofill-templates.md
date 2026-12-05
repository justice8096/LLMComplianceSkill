---
description: Populate compliance evidence templates with extracted data and configuration values
argument-hint: "[config_path] [templates] [output_dir]"
---
# Autofill Templates

Fill the compliance evidence templates from the config. You do this yourself by editing copies of the templates. No script is run.

## Parameters

- **config_path** (required): Path to compliance-config.json
- **templates** (optional): Template numbers to fill, comma-separated, e.g. `07,08` (default: every template the selected jurisdictions require)
- **output_dir** (optional): Output directory (default: output)

## Process

Follow `references/template-filling.md` in the evidence-collection skill.

1. Load the config and check that it has `organization`, `system` and `jurisdictions`.
2. Work out the required templates from `jurisdiction-matrix.json` in the ai-compliance skill.
3. Copy each blank template from `references/templates/` in the evidence-collection skill.
4. Fill the fields that the guide maps to config values and extracted evidence.
5. Leave every other field blank for a person to complete. Do not invent values.
6. Write `MANIFEST.md` and `compliance-config-snapshot.json`.

## Output

Filled Markdown templates, `MANIFEST.md` and a config snapshot in the output directory. Tell the user which fields still need a person.

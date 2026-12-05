# AI Law Evidence (directory edition)

This folder is the version of the plugin that is submitted to the Anthropic plugin directory. It holds Markdown, JSON and one icon. It holds no scripts.

## What it does

- Answers AI-regulation questions for 25 jurisdictions from the bundled regulation files.
- Classifies risk and lists dated deadlines.
- Guides Claude through an evidence workflow: collect evidence from a project, fill 24 evidence templates, and check them for gaps.

The output is research material. It is not legal advice.

## What is inside

| Folder | Contents |
|--------|----------|
| `skills/ai-compliance/` | The regulation knowledge: 12 regulation files, the jurisdiction matrix and the deadline list |
| `skills/evidence-collection/` | The evidence workflow: 3 guides, the example config and the blank templates |
| `commands/` | 5 commands: `jurisdiction-lookup`, `compliance-assessment`, `extract-evidence`, `autofill-templates`, `validate-evidence` |

## How it differs from the full plugin

The full plugin in the repository root runs Node.js scripts for extraction, autofill and checking. It also has 21 browser tools and 7 languages.

In this edition Claude does those three steps itself from written rules. The results are less exact than the scripts. Completeness figures are estimates.

For the scripted pipeline, install from GitHub: https://github.com/justice8096/LLMComplianceSkill

## For maintainers

Most files here are generated from the repository root. Do not edit them here. The steps are in `CONTRIBUTING.md` in the repository, under "Directory edition".

These files are written by hand in this folder: this README, `commands/`, `skills/evidence-collection/SKILL.md`, and the three guides in `skills/evidence-collection/references/`.

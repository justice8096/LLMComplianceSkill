# Gate check summary, 2026-12-06 at 2e80015 (v1.8.1)

Tool: `gate_check.py` from the Plugins and Skills project. It was run on the repository root and on `directory-plugin/`. The full output is not kept here because it runs to 280 KB.

The dyslexia and dyscalculia checks are the fast rules inside `gate_check.py`. They are not the full audits from the two support skills.

## Result

| Check | Repository root | directory-plugin |
|-------|-----------------|------------------|
| structure | ok | ok |
| secrets | ok, 0 lines | ok, 0 lines |
| endings | warn, 16 files with CRLF | ok |
| ascii | **FAIL**, 388 lines in code and data | **FAIL**, 9 lines in one data file |
| dyslexia | warn, 181 notes | warn, 52 notes |
| dyscalculia | warn, 148 notes | warn, 49 notes |
| samples | warn, no `samples/` folder | warn, no `samples/` folder |
| audits | ok | warn, no summary in that folder |
| tests | warn, no Python tests (the suite is Node) | warn |

**Overall: FAIL on the ascii rule. Every other check is ok or advice.**

## ascii (the failing check)

The rule fails on an em-dash or a smart quote in code or data. All 388 lines are older than this release.

- 267 lines are in the seven locale files under `tools/i18n/locales/`.
- 27 lines are in the three copies of `jurisdiction-matrix.json`. One copy ships in `directory-plugin/`.
- 29 lines are in `tools/autofill.js`. 13 are in `tools/interactive/shared.js`.
- The rest are spread over the extractors, `generate_poster.py`, `build.ts` and six test files.

The files added in 1.8.0 and 1.8.1 are clean.

Many of these are text shown to users, so replacing them changes what users see. That is a decision for the owner: fix them, or waive the rule for this repository with a `gate-check.json`.

## dyslexia

- 177 notes are sentences over 35 words. 4 notes are files whose average sentence is over 20 words.
- Most are in the regulation files, which come from the knowledge base and are counted three times (root, skill copy, directory copy). `CHANGELOG.md` has 19.
- The hand-written files in `directory-plugin/` have no notes.

## dyscalculia

- 82 notes are ratios in prose. 66 are percentages in prose.
- Nearly all are figures quoted in the regulation files, such as vote counts and penalty rates.

## endings

16 files have CRLF line endings. Nine are JSON data files and seven are Markdown. None is a shell or Python script, so nothing breaks on Linux.
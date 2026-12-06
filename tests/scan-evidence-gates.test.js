// SPDX-License-Identifier: CC0-1.0
/**
 * Two template 24 boxes must only be ticked on real scan evidence
 * (Codex review notes on PR 43, 2026-12-06):
 * - "No critical or high findings remain open" needs severity counts that
 *   were actually read, not the extractor's default of 0.
 * - "DAST scan completed (or N/A documented)" needs a finished DAST result
 *   or an explicit N/A, not a pending, "not run" or placeholder section.
 */

'use strict';

var test = require('node:test');
var assert = require('node:assert/strict');
var path = require('path');
var fs = require('fs');
var os = require('os');
var { spawnSync } = require('child_process');

var ROOT = path.join(__dirname, '..');
var EXTRACTOR = path.join(ROOT, 'tools', 'extractors', 'sast-dast-evidence.js');
var AUTOFILL = path.join(ROOT, 'tools', 'autofill.js');
var { scanEvidenceBoxes } = require(AUTOFILL);

var NO_CRIT = 'No critical or high findings remain open';
var DAST = 'DAST scan completed (or N/A documented)';

function tmpDir(tag) {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'scan-gates-' + tag + '-'));
}

function report(severityBlock, dastBlock) {
  return [
    '# SAST/DAST Scan',
    '',
    '**Scan Date:** 2026-12-06',
    '**Scanner:** semgrep',
    '',
    '## Severity Summary',
    '',
    severityBlock,
    '',
    '## DAST Findings',
    '',
    dastBlock,
    '',
    '## Notes',
    '',
    'End of report.',
    ''
  ].join('\n');
}

var GOOD_SEVERITY = [
  '| Severity | Count |',
  '|----------|-------|',
  '| Critical | 0 |',
  '| High | 0 |',
  '| Medium | 2 |'
].join('\n');

var GOOD_DAST = 'OWASP ZAP baseline scan against staging: 0 high, 0 medium, 3 informational alerts.';

function extract(md) {
  var repo = tmpDir('repo');
  fs.mkdirSync(path.join(repo, 'audits'));
  fs.writeFileSync(path.join(repo, 'audits', 'sast-dast-scan.md'), md, 'utf8');
  var out = path.join(repo, 'evidence.json');
  var r = spawnSync(process.execPath, [EXTRACTOR, '--repo', repo, '--output', out], { encoding: 'utf8', timeout: 60000 });
  assert.equal(r.status, 0, 'extractor failed: ' + r.stderr);
  return JSON.parse(fs.readFileSync(out, 'utf8'));
}

// Runs autofill on template 24 with the given evidence and returns the
// filled markdown.
function fill24(evidence) {
  var dir = tmpDir('fill');
  var cfgPath = path.join(dir, 'config.json');
  fs.writeFileSync(cfgPath, JSON.stringify({
    organization: { name: 'Test Org' },
    system: { name: 'Test System' },
    jurisdictions: [],
    extractedEvidence: { 'sast-dast-evidence': evidence }
  }), 'utf8');
  var outDir = path.join(dir, 'out');
  var r = spawnSync(process.execPath, [AUTOFILL, '--config', cfgPath, '--output', outDir, '--template', '24'],
    { encoding: 'utf8', timeout: 60000 });
  assert.equal(r.status, 0, 'autofill failed: ' + r.stderr);
  return fs.readFileSync(path.join(outDir, '24-SAST-DAST-Scan.md'), 'utf8');
}

function ticked(md, label) {
  return md.includes('[x] ' + label);
}

// --- Severity counts ---

test('blank Critical and High cells are not read as zero', function () {
  var ev = extract(report([
    '| Severity | Count |',
    '|----------|-------|',
    '| Critical | |',
    '| High | |'
  ].join('\n'), GOOD_DAST));
  assert.equal(ev.scanReport.severityCountsParsed, false);
  assert.equal(ticked(fill24(ev), NO_CRIT), false);
});

test('a report with no severity table does not tick the clean-scan box', function () {
  var ev = extract(report('Severity table to follow.', GOOD_DAST));
  assert.equal(ev.scanReport.severityCountsParsed, false);
  assert.equal(ticked(fill24(ev), NO_CRIT), false);
});

test('a severity table with an unrecognized count column is not read', function () {
  var ev = extract(report([
    '| Severity | Number |',
    '|----------|--------|',
    '| Critical | 0 |',
    '| High | 0 |'
  ].join('\n'), GOOD_DAST));
  assert.equal(ev.scanReport.severityCountsParsed, false);
});

test('a dash or TBD in the High row is not read as zero', function () {
  ['-', 'TBD', 'n/a'].forEach(function (cell) {
    var ev = extract(report([
      '| Severity | Count |',
      '|----------|-------|',
      '| Critical | 0 |',
      '| High | ' + cell + ' |'
    ].join('\n'), GOOD_DAST));
    assert.equal(ev.scanReport.severityCountsParsed, false, 'High cell "' + cell + '"');
  });
});

test('real zero counts still tick the clean-scan box', function () {
  var ev = extract(report(GOOD_SEVERITY, GOOD_DAST));
  assert.equal(ev.scanReport.severityCountsParsed, true);
  assert.equal(ev.scanReport.findings.medium, 2);
  assert.equal(ticked(fill24(ev), NO_CRIT), true);
});

test('an open high finding leaves the clean-scan box unticked', function () {
  var ev = extract(report(GOOD_SEVERITY.replace('| High | 0 |', '| High | 1 |'), GOOD_DAST));
  assert.equal(ev.scanReport.severityCountsParsed, true);
  assert.equal(ticked(fill24(ev), NO_CRIT), false);
});

test('a "This Audit (commit)" column is read, as in this repo\'s own report', function () {
  var ev = extract(report([
    '| Severity | Prior (2acfc1e) | This Audit (c6afa61) | Delta |',
    '|----------|-----------------|----------------------|-------|',
    '| Critical | 0 | 0 | - |',
    '| High     | 1 | 0 | -1 |',
    '| Medium   | 1 | 1 | 0 |',
    '| **Total**| **2** | **1** | **-1** |'
  ].join('\n'), GOOD_DAST));
  assert.equal(ev.scanReport.severityCountsParsed, true);
  assert.equal(ev.scanReport.findings.high, 0, 'reads This Audit, not Prior');
  assert.equal(ev.scanReport.findings.medium, 1);
  assert.equal(ev.scanReport.findings.total, 1);
});

// --- DAST section ---

var NOT_EVIDENCE = {
  pending: 'DAST scan pending, to be run after the staging deploy.',
  'not run': 'DAST was not run in this audit.',
  'not yet': 'Dynamic testing has not yet been performed.',
  scheduled: 'ZAP scan scheduled for next sprint.',
  'N/A but deferred': 'N/A for now, pending the public API launch.',
  TBD: 'TBD',
  'bracket placeholder': '[Describe DAST findings here]',
  'mustache placeholder': '{{dast_findings}}',
  'empty template table': [
    'Add one row per finding, with severity, endpoint, status and remediation.',
    '',
    '| Finding | Severity | Endpoint | Status | Remediation |',
    '|---------|----------|----------|--------|-------------|',
    '| | | | | |'
  ].join('\n')
};

Object.keys(NOT_EVIDENCE).forEach(function (name) {
  test('DAST box stays unticked for a ' + name + ' section', function () {
    var ev = extract(report(GOOD_SEVERITY, NOT_EVIDENCE[name]));
    assert.ok(ev.scanReport.dastStatus !== 'completed' && ev.scanReport.dastStatus !== 'not-applicable',
      'status was ' + ev.scanReport.dastStatus);
    assert.equal(ticked(fill24(ev), DAST), false);
  });
});

test('an explicit N/A ticks the DAST box', function () {
  var ev = extract(report(GOOD_SEVERITY, 'N/A - CLI tool with no web-facing components.'));
  assert.equal(ev.scanReport.dastStatus, 'not-applicable');
  assert.equal(ticked(fill24(ev), DAST), true);
});

test('"not run" with an N/A reason ticks the DAST box', function () {
  var ev = extract(report(GOOD_SEVERITY, 'Not run: not applicable, there are no web-facing components.'));
  assert.equal(ev.scanReport.dastStatus, 'not-applicable');
});

test('a completed DAST result ticks the DAST box', function () {
  var ev = extract(report(GOOD_SEVERITY, GOOD_DAST));
  assert.equal(ev.scanReport.dastStatus, 'completed');
  assert.equal(ticked(fill24(ev), DAST), true);
});

test('a filled DAST findings table counts as a completed scan', function () {
  var ev = extract(report(GOOD_SEVERITY, [
    '| Finding | Severity | Endpoint | Status | Remediation |',
    '|---------|----------|----------|--------|-------------|',
    '| Missing CSP header | Low | /login | Open | Add CSP |'
  ].join('\n')));
  assert.equal(ev.scanReport.dastStatus, 'completed');
});

// --- Older evidence files ---

test('evidence written before the new fields existed ticks neither box', function () {
  var old = {
    detected: true,
    findings: { critical: 0, high: 0, medium: 0, low: 0, info: 0, total: 0 },
    dastFindings: 'DAST scan pending'
  };
  assert.deepEqual(scanEvidenceBoxes(old), { dastDone: false, noCriticalOrHigh: false });
  assert.deepEqual(scanEvidenceBoxes(undefined), { dastDone: false, noCriticalOrHigh: false });
});

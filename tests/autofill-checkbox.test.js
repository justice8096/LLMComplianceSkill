// SPDX-License-Identifier: CC0-1.0
const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const AUTOFILL = path.join(__dirname, '..', 'tools', 'autofill.js');
const { fillCheckbox } = require(AUTOFILL);

test('fillCheckbox ticks the box when the third argument is omitted', () => {
  const md = '- [ ] SAST scan completed\n- [ ] CWE inventory documented\n';
  const out = fillCheckbox(md, 'SAST scan completed');
  assert.match(out, /- \[x\] SAST scan completed/);
  assert.match(out, /- \[ \] CWE inventory documented/, 'other boxes are left alone');
});

test('fillCheckbox leaves the box alone when passed false', () => {
  const md = '- [ ] SAST scan completed\n';
  assert.strictEqual(fillCheckbox(md, 'SAST scan completed', false), md);
});

test('fillCheckbox still ticks when passed true', () => {
  assert.match(fillCheckbox('- [ ] PIA/DPIA completed\n', 'PIA/DPIA completed', true), /\[x\] PIA\/DPIA completed/);
});

test('autofill does not tick penetration testing from a SAST result', () => {
  const src = fs.readFileSync(AUTOFILL, 'utf8');
  assert.ok(!/fillCheckbox\([^)]*Penetration testing completed/.test(src));
});

test('every fillCheckbox label used for templates 15 and 24 exists in those templates', () => {
  const tpl = ['15-Security-Assessment.md', '24-SAST-DAST-Scan.md']
    .map((f) => fs.readFileSync(path.join(__dirname, '..', 'templates', f), 'utf8')).join('\n');
  for (const label of ['Vulnerability assessment completed', 'SAST scan completed', 'DAST scan completed (or N/A documented)',
    'CWE inventory documented', 'Compliance framework cross-references verified', 'Test suite coverage matrix validated',
    'No critical or high findings remain open']) {
    assert.ok(tpl.includes('[ ] ' + label), 'template is missing the box: ' + label);
  }
});
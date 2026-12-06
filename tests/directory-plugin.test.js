// @ai-generated - Claude Fable 5.2 (Anthropic)
/**
 * directory-plugin/ is the folder submitted to the Anthropic plugin directory.
 * A publisher that is not a Verified organization may submit only documents,
 * data and images there, and only a short list of manifest fields.
 * These tests fail when the folder would be refused or has drifted from the root.
 */

'use strict';

var test = require('node:test');
var assert = require('node:assert/strict');
var fs = require('fs');
var path = require('path');

var ROOT = path.join(__dirname, '..');
var OUT = path.join(ROOT, 'directory-plugin');
var sync = require('../tools/sync-directory-plugin.js');

function walk(dir, base, acc) {
  fs.readdirSync(dir).forEach(function(name) {
    var full = path.join(dir, name);
    var rel = base ? base + '/' + name : name;
    if (fs.statSync(full).isDirectory()) walk(full, rel, acc);
    else acc.push(rel);
  });
  return acc;
}

var files = walk(OUT, '', []);
function read(rel) { return fs.readFileSync(path.join(OUT, rel), 'utf8'); }

// Files a person writes in the folder; everything else is generated.
var HAND_WRITTEN = files.filter(function(rel) {
  return rel === 'README.md' || /^commands\//.test(rel) ||
    rel === 'skills/evidence-collection/SKILL.md' ||
    /^skills\/evidence-collection\/references\/[^/]+\.md$/.test(rel);
});

test('directory-plugin holds only file types the directory accepts', function() {
  var refused = files.filter(function(rel) { return !sync.isAllowedFile(rel); });
  assert.deepEqual(refused, []);
});

test('directory-plugin has no package manifest, lockfile or dependency folder', function() {
  var bad = files.filter(function(rel) {
    return /(^|\/)(package|package-lock|npm-shrinkwrap)\.json$/.test(rel) || /(^|\/)node_modules\//.test(rel);
  });
  assert.deepEqual(bad, []);
});

test('plugin manifest uses only fields the directory allows', function() {
  var manifest = JSON.parse(read('.claude-plugin/plugin.json'));
  var allowed = ['name', 'version', 'description', 'author', 'license', 'homepage', 'repository', 'keywords',
    'categories', 'tags', 'contributors'];
  Object.keys(manifest).forEach(function(k) {
    assert.ok(allowed.indexOf(k) !== -1, 'field not on the allowed list: ' + k);
  });
  assert.deepEqual(Object.keys(manifest.author), ['name']);
  assert.equal(manifest.name, 'ai-law-evidence');
});

test('directory manifest version and license match the root manifest', function() {
  var root = JSON.parse(fs.readFileSync(path.join(ROOT, '.claude-plugin', 'plugin.json'), 'utf8'));
  var dir = JSON.parse(read('.claude-plugin/plugin.json'));
  assert.equal(dir.version, root.version);
  assert.equal(dir.license, root.license);
});

test('generated files match the repository root', function() {
  var stale = sync.plan().filter(function(f) {
    var dest = path.join(OUT, f.rel);
    return !fs.existsSync(dest) || !fs.readFileSync(dest).equals(f.data);
  }).map(function(f) { return f.rel; });
  assert.deepEqual(stale, [], 'run: node tools/sync-directory-plugin.js');
});

test('hand-written files do not send the reader to a script', function() {
  assert.ok(HAND_WRITTEN.length >= 10, 'expected the README, 5 commands, the skill and 3 guides');
  HAND_WRITTEN.forEach(function(rel) {
    read(rel).split('\n').forEach(function(line) {
      assert.ok(!/\btools\/|(?<!Node)\.js\b|\bnode\s+\S+\.|```bash/.test(line), rel + ': ' + line.trim());
    });
  });
});

test('every reference path named in a hand-written file exists', function() {
  var skillOf = { 'ai-compliance': 'skills/ai-compliance/', 'evidence-collection': 'skills/evidence-collection/' };
  var known = files.concat(files.map(function(f) { return path.posix.dirname(f) + '/'; }));
  HAND_WRITTEN.forEach(function(rel) {
    var re = /`(references\/[A-Za-z0-9_./-]+)`/g, m;
    var text = read(rel);
    while ((m = re.exec(text)) !== null) {
      var target = m[1];
      var found = Object.keys(skillOf).some(function(s) { return known.indexOf(skillOf[s] + target) !== -1; });
      assert.ok(found, rel + ' names ' + target + ', which is not in either skill');
    }
  });
});

test('all 24 templates and the kit README ship in the evidence-collection skill', function() {
  var tpl = files.filter(function(rel) { return /^skills\/evidence-collection\/references\/templates\/\d{2}-.+\.md$/.test(rel); });
  assert.equal(tpl.length, 25);
});

test('the kit README lists every template and names only files that ship beside it', function() {
  var dir = 'skills/evidence-collection/references/templates/';
  var readme = read(dir + '00-Evidence-Collection-Kit-README.md');
  files.filter(function(rel) { return rel.indexOf(dir) === 0 && /\/\d{2}-.+\.md$/.test(rel); })
    .map(function(rel) { return rel.slice(dir.length); })
    .filter(function(f) { return f.indexOf('00-') !== 0; })
    .forEach(function(f) { assert.ok(readme.indexOf('`' + f + '`') !== -1, 'kit index leaves out ' + f); });
  var re = /`([A-Za-z0-9_.-]+\.md)`/g, m;
  while ((m = re.exec(readme)) !== null) {
    assert.ok(files.indexOf(dir + m[1]) !== -1, 'kit README names ' + m[1] + ', which does not ship beside it');
  }
});

test('hand-written files are plain ASCII', function() {
  HAND_WRITTEN.forEach(function(rel) {
    assert.ok(/^[\x09\x0A\x20-\x7E]*$/.test(read(rel)), rel + ' has a non-ASCII character');
  });
});

test('the stale-file sweep refuses a link instead of following it', () => {
  const { listFiles } = require(path.join(ROOT, 'tools', 'sync-directory-plugin.js'));
  const os = require('node:os');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'llmc-link-'));
  const outside = fs.mkdtempSync(path.join(os.tmpdir(), 'llmc-outside-'));
  fs.writeFileSync(path.join(outside, 'keep.md'), 'keep');
  fs.mkdirSync(path.join(dir, 'owned'));
  fs.writeFileSync(path.join(dir, 'owned', 'a.md'), 'a');
  assert.deepStrictEqual(listFiles(path.join(dir, 'owned'), 'owned', []), ['owned/a.md']);
  try {
    fs.symlinkSync(outside, path.join(dir, 'owned', 'link'), 'junction');
  } catch (e) {
    return; // links cannot be made on this machine; nothing to test
  }
  assert.throws(() => listFiles(path.join(dir, 'owned'), 'owned', []), /link found/);
  assert.ok(fs.existsSync(path.join(outside, 'keep.md')));
});

test('the directory allow-list has no .ico', () => {
  const { ALLOWED_EXT } = require(path.join(ROOT, 'tools', 'sync-directory-plugin.js'));
  assert.ok(!ALLOWED_EXT.includes('.ico'));
});
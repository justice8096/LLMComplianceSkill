#!/usr/bin/env node
// @ai-generated - Claude Fable 5.2 (Anthropic)
/**
 * Builds the shared parts of directory-plugin/, the folder submitted to the
 * Anthropic plugin directory.
 *
 * The directory takes only Markdown, text, JSON, YAML and image files from a
 * publisher that is not a Verified organization. The repository root holds
 * scripts, so the root cannot be submitted. directory-plugin/ holds the same
 * knowledge and templates with no scripts.
 *
 * Hand-written there (this script never touches them):
 *   README.md, commands/, skills/evidence-collection/SKILL.md and the three
 *   guides in skills/evidence-collection/references/.
 * Generated here from the repository root:
 *   the manifest, the icon, LICENSE, the ai-compliance skill, the regulation
 *   and data files, the blank templates, the law-evidence matrix and the
 *   example config.
 *
 * Usage: node tools/sync-directory-plugin.js [--check]
 *   --check  write nothing; exit 1 if directory-plugin/ is out of date.
 * Zero dependencies (Node.js built-ins only).
 */

'use strict';

var fs = require('fs');
var path = require('path');

var ROOT = path.join(__dirname, '..');
var OUT = path.join(ROOT, 'directory-plugin');
var CHECK = process.argv.indexOf('--check') !== -1;

var REPO_URL = 'https://github.com/justice8096/LLMComplianceSkill';

// File types the directory accepts from a publisher that is not Verified.
var ALLOWED_EXT = ['.md', '.txt', '.json', '.yml', '.yaml', '.png', '.jpg', '.jpeg', '.gif', '.webp'];
// Usual repository files that may keep a name with no accepted extension.
var ALLOWED_NAMES = ['LICENSE', '.gitignore', '.gitattributes', '.gitkeep'];

function readText(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8').replace(/\r\n/g, '\n');
}

function fail(msg) {
  console.error('sync-directory-plugin: ' + msg);
  process.exit(1);
}

// Replace one exact piece of text. A missing anchor means the root file
// changed shape, so stop instead of shipping a half-converted skill.
function swap(text, from, to, label) {
  if (text.indexOf(from) === -1) fail('anchor not found: ' + label);
  return text.replace(from, function() { return to; });
}

// Replace everything from a heading line up to the next horizontal rule.
function swapSection(text, heading, body) {
  var start = text.indexOf('\n' + heading + '\n');
  if (start === -1) fail('section not found: ' + heading);
  var end = text.indexOf('\n---\n', start);
  if (end === -1) fail('no rule after section: ' + heading);
  return text.slice(0, start + 1) + heading + '\n\n' + body + '\n' + text.slice(end);
}

function buildManifest() {
  var src = JSON.parse(readText('.claude-plugin/plugin.json'));
  var description = swap(
    src.description,
    'In Claude Code it also drives a 24-template compliance evidence pipeline (config, interactive tools, autofill, checker).',
    'It also guides Claude through collecting evidence and filling and checking 24 compliance evidence templates, with no scripts.',
    'plugin.json pipeline sentence'
  );
  var out = {
    name: src.name,
    version: src.version,
    description: description,
    author: src.author,
    license: src.license,
    homepage: src.homepage,
    repository: src.repository,
    keywords: src.keywords
  };
  return JSON.stringify(out, null, 2) + '\n';
}

function buildComplianceSkill() {
  var md = readText('skills/ai-compliance/SKILL.md');

  // Where each part runs + Paths: two paragraphs that describe the scripts.
  var a = md.indexOf('**Where each part runs.**');
  var b = md.indexOf('\n---\n', a);
  if (a === -1 || b === -1) fail('anchor not found: where each part runs');
  md = md.slice(0, a) +
    '**Where each part runs.** Jurisdiction lookup, risk classification, disclosure and deadline\n' +
    'guidance work anywhere this skill loads, including claude.ai: the regulation files and data\n' +
    'files ship inside this skill under `references/`. This version of the plugin holds no scripts.\n' +
    'Claude collects evidence, fills the templates and checks them by following the\n' +
    'evidence-collection skill. Reading a project needs file access, for example in Claude Code.\n' +
    '\n' +
    '**Scripted pipeline.** The scripted version and the 21 browser tools are in the GitHub\n' +
    'repository: ' + REPO_URL + '\n' +
    md.slice(b);

  md = swapSection(md, '## Workflow Overview',
    '```\n' +
    '1. Configure   ->  Create compliance-config.json with system, org, and jurisdiction details\n' +
    '2. Assess      ->  Answer the human-judgment questions for each template\n' +
    '3. Extract     ->  Claude reads the project for git, package, CI and scan evidence\n' +
    '4. Autofill    ->  Claude fills the required templates from the config\n' +
    '5. Validate    ->  Claude checks the filled templates for gaps\n' +
    '6. Hand off    ->  Deliver the output folder to the legal or compliance team\n' +
    '```');

  md = swap(md,
    ' (mirrored to the repo root for the site and\nolder tooling; `node tools/sync-kb.js` keeps both copies identical to ai-regulatory-knowledge-base).',
    '.',
    'knowledge base mirror note');
  md = swap(md,
    '| `references/regulations/AI-Regulations-World-Map.html` | Interactive D3.js global regulatory status visualization |\n',
    '',
    'world map row');

  md = swapSection(md, '## Evidence Collection Pipeline',
    'The evidence-collection skill holds the six steps, the 24 blank templates and three guides:\n' +
    'what to read in a project, how to fill each template, and how to check the result.\n' +
    'The matching commands are `extract-evidence`, `autofill-templates` and `validate-evidence`.\n' +
    '\n' +
    'Claude does each step by reading files and editing Markdown. Nothing is installed or run.\n' +
    'Fill a field only from the config, from evidence that was checked, or from the user. Leave\n' +
    'the rest blank for a person.');

  md = md.split(' (copy of `tools/data/`)').join('');
  md = swap(md,
    '| `tools/data/llm-registry.json` | Index for the 64-model LLM registry (chunked across 6 files) |\n',
    '', 'llm registry index row');
  md = swap(md,
    '| `tools/data/llm-registry-*.json` | Per-provider model registry chunks (Meta, Mistral, Google/Microsoft, China, API-only, other open) |\n',
    '', 'llm registry chunk row');

  // Nothing in the converted skill may still point at a script or a web page file.
  md.split('\n').forEach(function(line) {
    var script = /tools\/|\bnode\s|\.js\b/.test(line);
    var page = /\.html\b/.test(line) && line.indexOf('http') === -1;
    if (script || page) fail('converted ai-compliance skill still points at a script or page: ' + line.trim());
  });
  return md;
}

function buildQuickRef() {
  var md = readText('skills/ai-compliance/references/jurisdiction-quick-ref.md');
  return swap(md, '`tools/data/deadline-data.json`', '`data/deadline-data.json`', 'quick reference data path');
}

// Collect every generated file as { rel, data } where data is a Buffer.
function plan() {
  var files = [];
  function text(rel, content) { files.push({ rel: rel, data: Buffer.from(content, 'utf8') }); }
  function copy(rel, from) { files.push({ rel: rel, data: fs.readFileSync(path.join(ROOT, from)) }); }
  function copyText(rel, from) { text(rel, readText(from)); }

  text('.claude-plugin/plugin.json', buildManifest());
  copy('.claude-plugin/icon.png', '.claude-plugin/icon.png');
  copyText('LICENSE', 'LICENSE');

  var skill = 'skills/ai-compliance/';
  text(skill + 'SKILL.md', buildComplianceSkill());
  text(skill + 'references/jurisdiction-quick-ref.md', buildQuickRef());
  // The marker has no extension at the root; the directory needs one.
  copyText(skill + 'references/KB-SOURCE.txt', skill + 'references/KB-SOURCE');
  fs.readdirSync(path.join(ROOT, skill, 'references', 'regulations')).sort().forEach(function(f) {
    if (/\.md$/.test(f)) copyText(skill + 'references/regulations/' + f, skill + 'references/regulations/' + f);
  });
  fs.readdirSync(path.join(ROOT, skill, 'references', 'data')).sort().forEach(function(f) {
    if (/\.json$/.test(f)) copyText(skill + 'references/data/' + f, skill + 'references/data/' + f);
  });

  var ev = 'skills/evidence-collection/references/';
  copyText(ev + 'compliance-config.example.json', 'tools/compliance-config.example.json');
  fs.readdirSync(path.join(ROOT, 'templates')).sort().forEach(function(f) {
    if (/^\d{2}-.+\.md$/.test(f)) copyText(ev + 'templates/' + f, 'templates/' + f);
  });
  // The kit README's hand-off step packages the templates with this matrix,
  // so it ships beside the README.
  copyText(ev + 'templates/Law-Evidence-Matrix.md', 'Law-Evidence-Matrix.md');
  return files;
}

// Folders that this script owns completely: a file there that is not in the
// plan is stale and is reported (or removed).
var OWNED_DIRS = [
  'skills/ai-compliance',
  'skills/evidence-collection/references/templates'
];

function listFiles(dir, base, acc) {
  if (!fs.existsSync(dir)) return acc;
  fs.readdirSync(dir).forEach(function(name) {
    var full = path.join(dir, name);
    var rel = base ? base + '/' + name : name;
    // lstat does not follow links. A link here could point outside the
    // folder, and the stale-file sweep deletes what it lists (CWE-59).
    var st = fs.lstatSync(full);
    if (st.isSymbolicLink()) throw new Error('link found in directory-plugin, remove it: ' + rel);
    if (st.isDirectory()) listFiles(full, rel, acc);
    else acc.push(rel);
  });
  return acc;
}

function isAllowedFile(rel) {
  var name = rel.split('/').pop();
  if (ALLOWED_NAMES.indexOf(name) !== -1) return true;
  return ALLOWED_EXT.indexOf(path.extname(name).toLowerCase()) !== -1;
}

function main() {
  var files = plan();
  var planned = {};
  var changed = [];

  files.forEach(function(f) {
    planned[f.rel] = true;
    var dest = path.join(OUT, f.rel);
    var same = fs.existsSync(dest) && fs.readFileSync(dest).equals(f.data);
    if (same) return;
    changed.push(f.rel);
    if (!CHECK) {
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, f.data);
    }
  });

  var stale = [];
  OWNED_DIRS.forEach(function(d) {
    listFiles(path.join(OUT, d), d, []).forEach(function(rel) {
      if (!planned[rel]) stale.push(rel);
    });
  });
  if (!CHECK) stale.forEach(function(rel) { fs.unlinkSync(path.join(OUT, rel)); });

  var refused = listFiles(OUT, '', []).filter(function(rel) { return !isAllowedFile(rel); });

  if (CHECK) {
    changed.forEach(function(rel) { console.log('out of date: directory-plugin/' + rel); });
    stale.forEach(function(rel) { console.log('stale: directory-plugin/' + rel); });
  } else {
    console.log('directory-plugin: ' + files.length + ' generated files, ' + changed.length + ' written, ' + stale.length + ' stale removed');
  }
  refused.forEach(function(rel) { console.log('file type the directory refuses: directory-plugin/' + rel); });

  if (refused.length > 0) process.exit(1);
  if (CHECK && (changed.length > 0 || stale.length > 0)) {
    console.log('Run: node tools/sync-directory-plugin.js');
    process.exit(1);
  }
}

if (require.main === module) {
  try { main(); } catch (err) { fail(err.message); }
}

module.exports = { plan: plan, listFiles: listFiles, isAllowedFile: isAllowedFile, ALLOWED_EXT: ALLOWED_EXT, ALLOWED_NAMES: ALLOWED_NAMES };

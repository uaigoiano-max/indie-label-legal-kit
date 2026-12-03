#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(__dirname, '..');
const plugin = path.join(repo, 'indie-label-legal-kit', 'plugins', 'indie-label-legal-kit');
const templatesDir = path.join(plugin, 'skills', 'legal-kit', 'templates');
const manifestPath = path.join(plugin, 'skills', 'legal-kit', 'references', 'legal_library', 'sources_manifest.json');

function usage() {
  console.log(`indie-label-legal-kit CLI (MVP)\n\nUsage:\n  node scripts/kit_cli.mjs list\n  node scripts/kit_cli.mjs validate\n  node scripts/kit_cli.mjs check-sources\n`);
}

function listTemplates() {
  const files = fs.readdirSync(templatesDir).filter(f => f.endsWith('.md')).sort();
  const en = new Set(fs.readdirSync(path.join(templatesDir, 'en')).filter(f => f.endsWith('.md')));
  console.log('Templates (PT/EN):');
  for (const f of files) {
    const hasEn = en.has(f) ? 'EN:ok' : 'EN:missing';
    console.log(`- ${f.replace('.md','')}  [PT:ok, ${hasEn}]`);
  }
  console.log(`\nTotal: ${files.length} templates PT`);
}

function validate() {
  const r = spawnSync('python', [path.join(repo, 'scripts', 'validate_plugin.py')], { cwd: repo, stdio: 'inherit', shell: process.platform === 'win32' });
  process.exit(r.status ?? 1);
}

function checkSources() {
  const m = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const counts = { verified: 0, pending: 0, blocked: 0, other: 0 };
  for (const s of m.sources || []) {
    const st = s.verification_status || 'other';
    counts[st] = (counts[st] || 0) + 1;
  }
  console.log('Source status:');
  for (const [k, v] of Object.entries(counts)) if (v) console.log(`- ${k}: ${v}`);
  const problems = (m.sources || []).filter(s => s.verification_status !== 'verified');
  if (problems.length) {
    console.log('\nNon-verified sources:');
    for (const s of problems) console.log(`- ${s.id}: ${s.verification_status}`);
  } else {
    console.log('\nAll sources verified.');
  }
}

const cmd = process.argv[2];
if (!cmd || cmd === '--help' || cmd === '-h') usage();
else if (cmd === 'list') listTemplates();
else if (cmd === 'validate') validate();
else if (cmd === 'check-sources') checkSources();
else { console.error('Unknown command:', cmd); usage(); process.exit(2); }

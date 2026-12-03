#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

type SourceStatus = 'verified' | 'pending' | 'blocked' | string;
interface Source { id: string; verification_status?: SourceStatus; [k: string]: unknown }
interface Manifest { sources?: Source[] }

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(__dirname, '..', '..');
const plugin = path.join(repo, 'indie-label-legal-kit', 'plugins', 'indie-label-legal-kit');
const templatesDir = path.join(plugin, 'skills', 'legal-kit', 'templates');
const manifestPath = path.join(plugin, 'skills', 'legal-kit', 'references', 'legal_library', 'sources_manifest.json');

function usage(): void {
  console.log(`indie-label-legal-kit CLI

Usage:
  indie-legal-kit list [--json]
  indie-legal-kit validate [--strict]
  indie-legal-kit check-sources [--json]

Commands:
  list           List PT/EN templates
  validate       Run Python plugin validator
  check-sources  Summarize legal source verification status
`);
}

function readManifest(): Manifest {
  return JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as Manifest;
}

function listTemplates(json: boolean): void {
  const files = fs.readdirSync(templatesDir).filter(f => f.endsWith('.md')).sort();
  const en = new Set(fs.readdirSync(path.join(templatesDir, 'en')).filter(f => f.endsWith('.md')));
  const rows = files.map(f => ({ id: f.replace(/\.md$/, ''), pt: true, en: en.has(f) }));
  if (json) {
    console.log(JSON.stringify({ total: rows.length, templates: rows }, null, 2));
    return;
  }
  console.log('Templates (PT/EN):');
  for (const r of rows) console.log(`- ${r.id}  [PT:ok, EN:${r.en ? 'ok' : 'missing'}]`);
  console.log(`\nTotal: ${rows.length} templates PT`);
}

function validate(strict: boolean): never {
  const args = [path.join(repo, 'scripts', 'validate_plugin.py')];
  if (strict) args.push('--strict');
  const r = spawnSync('python', args, { cwd: repo, stdio: 'inherit', shell: process.platform === 'win32' });
  process.exit(r.status ?? 1);
}

function checkSources(json: boolean): void {
  const m = readManifest();
  const sources = m.sources || [];
  const counts: Record<string, number> = {};
  for (const s of sources) {
    const st = s.verification_status || 'other';
    counts[st] = (counts[st] || 0) + 1;
  }
  const problems = sources.filter(s => s.verification_status !== 'verified');
  if (json) {
    console.log(JSON.stringify({ counts, problems: problems.map(s => ({ id: s.id, status: s.verification_status })) }, null, 2));
    return;
  }
  console.log('Source status:');
  for (const [k, v] of Object.entries(counts)) console.log(`- ${k}: ${v}`);
  if (problems.length) {
    console.log('\nNon-verified sources:');
    for (const s of problems) console.log(`- ${s.id}: ${s.verification_status}`);
  } else {
    console.log('\nAll sources verified.');
  }
}

const argv = process.argv.slice(2);
const cmd = argv[0];
const json = argv.includes('--json');
const strict = argv.includes('--strict');

if (!cmd || cmd === '--help' || cmd === '-h') usage();
else if (cmd === 'list') listTemplates(json);
else if (cmd === 'validate') validate(strict);
else if (cmd === 'check-sources') checkSources(json);
else { console.error('Unknown command:', cmd); usage(); process.exit(2); }

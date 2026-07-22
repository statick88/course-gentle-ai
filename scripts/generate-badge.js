#!/usr/bin/env node

import fs from 'fs';
import path from 'path';

const repo = process.argv[2];
const score = process.argv[3];
const result = process.argv[4];

if (!repo || !score || !result) {
  console.error('Usage: node generate-badge.js <repo> <score> <result>');
  process.exit(1);
}

const student = repo.split('/')[1] || repo;
const date = new Date().toISOString().split('T')[0];
const hash = Buffer.from(`${repo}-${score}-${date}`).toString('base64url').slice(0, 8);

const statusColor = result === 'PASS' ? '#10b981' : result === 'DISTINCTION' ? '#6366f1' : '#ef4444';
const statusText = result === 'PASS' ? 'APPROVED' : result === 'DISTINCTION' ? 'DISTINCTION' : 'FAILED';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="280" height="60" viewBox="0 0 280 60">
  <rect width="280" height="60" rx="8" fill="#11141f" stroke="#21263a" stroke-width="1"/>
  <rect x="4" y="4" width="272" height="52" rx="6" fill="#11141f"/>
  <circle cx="32" cy="30" r="12" fill="${statusColor}"/>
  <text x="32" y="34" text-anchor="middle" fill="white" font-family="Inter, sans-serif" font-size="12" font-weight="bold">${statusText === 'APPROVED' ? '✓' : statusText === 'DISTINCTION' ? '★' : '✗'}</text>
  <text x="60" y="24" font-family="Inter, sans-serif" font-size="11" font-weight="bold" fill="#e2e8f0">Gentle-AI Certified</text>
  <text x="60" y="38" font-family="Inter, sans-serif" font-size="9" fill="#94a3b8">${student} · ${date} · ${score}/100</text>
  <text x="260" y="38" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="8" fill="#6366f1">#${hash}</text>
</svg>`;

const outDir = path.join(process.cwd(), 'dist', 'badges');
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, `${student}-certification.svg`);
fs.writeFileSync(outFile, svg);

console.log(`Badge generated: ${outFile}`);
console.log(`Hash: ${hash}`);
console.log(`Status: ${statusText}`);
console.log(`Score: ${score}/100`);

#!/usr/bin/env node
// Copies the status line into the Claude Code folder and turns it on in settings.json.
// Every other setting stays as it is. Running it again updates the script.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const folder = process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude');
const script = path.join(folder, 'statusline.mjs'), file = path.join(folder, 'settings.json');
const command = `node "${script.replaceAll('\\', '/')}"`; // with these slashes it works in Git Bash and in PowerShell too

const text = fs.existsSync(file) ? fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '') : '';
let settings;
try { settings = JSON.parse(text.trim() || '{}'); } catch { /* reported below */ }
if (settings?.constructor !== Object) {
  console.error(`Non riesco a leggere ${file}: non è un JSON valido. Correggilo e riprova, non ho cambiato niente.`);
  process.exit(1);
}

fs.mkdirSync(folder, { recursive: true });
fs.copyFileSync(new URL('statusline.mjs', import.meta.url), script);
const before = settings.statusLine;
if (before?.command?.replaceAll('"', '') !== command.replaceAll('"', '')) {
  settings.statusLine = { type: 'command', command };
  fs.writeFileSync(file, JSON.stringify(settings, null, /^[ \t]+(?=")/m.exec(text)?.[0] ?? 2) + '\n');
  if (before) console.log(`Ho sostituito la barra di stato che c'era prima: ${JSON.stringify(before)}`);
}
console.log(`Barra di stato installata in ${folder}. La vedi in Claude Code dalla prossima risposta.`);

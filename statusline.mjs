// Claude Code status line, in thin lines: how much of the 5-hour and 7-day limits is used, the cost of the session
// (with the current task in brackets), and the model with its effort.
// Claude Code runs this after every reply and sends the session data on stdin as JSON.
// The fields are described on https://code.claude.com/docs/en/statusline
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

let input = '', data = {};
for await (const part of process.stdin.setEncoding('utf8')) input += part;
try { data = JSON.parse(input); } catch { /* nothing readable: shown as "no limits yet" */ }

const room = (Number(process.env.COLUMNS) || 80) - 4; // Claude Code cuts longer lines
const COLOR = { orange: '255;107;26', amber: '255;186;48', red: '235;55;55', cream: '255;241;228', grey: '178;171;164', track: '58;50;45' };
const paint = (text, color, bold) => `\x1b[0${bold ? ';1' : ''};38;2;${COLOR[color]}m${text}\x1b[0m`;
const size = text => text.replace(/\x1b\[[\d;]*m/g, '').length;
const money = usd => (usd > 0 && usd < 0.01 ? '<0,01' : usd.toFixed(2).replace('.', ',')) + ' $';

// The time a limit starts again is always shown for the 5 hours, and from 70% for the 7 days.
function limit(name, window, always) {
  if (typeof window?.used_percentage !== 'number') return null;
  const used = Math.min(100, Math.max(0, Math.round(window.used_percentage))), end = window.resets_at && new Date(window.resets_at * 1000);
  const reset = !end || !(always || used >= 70) ? '' : end - Date.now() < 20 * 3600e3
    ? end.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })
    : end.toLocaleDateString('it-IT', { weekday: 'short', day: 'numeric' });
  return { name, used, reset, color: used >= 90 ? 'red' : used >= 70 ? 'amber' : 'orange' };
}

function bar({ used, color }, width) {
  const halves = Math.min(width * 2, Math.max(used ? 1 : 0, Math.round(used / 50 * width))), full = halves >> 1, half = halves % 2;
  return paint('━'.repeat(full) + (half ? '╸' : ''), color) + paint('━'.repeat(width - full - half), 'track') + ' ';
}

// What the current task has cost: the session total, less the total at the end of the task before it.
// That number is kept in a small temporary file, one for each session. null when it cannot be known.
function taskCost({ session_id, prompt_id = null, cost: { total_cost_usd: total } }) {
  const file = path.join(os.tmpdir(), `claude-statusline-${session_id}.json`);
  let before = null, start = null; // null: this line was turned on halfway through a task
  try { before = JSON.parse(fs.readFileSync(file, 'utf8')); } catch { /* first run in this session */ }
  if (!prompt_id) start = total; // nothing asked yet
  else if (before) start = total < before.total ? 0 : prompt_id === before.prompt ? before.start : before.total;
  try { fs.writeFileSync(file, JSON.stringify({ prompt: prompt_id, start, total })); } catch { /* only the session cost, then */ }
  return prompt_id && start !== null ? total - start : null;
}

const { five_hour: hours, seven_day: days } = data.rate_limits ?? {}, limits = [limit('5h', hours, true), limit('7g', days)].filter(Boolean);
const known = data.session_id && typeof data.cost?.total_cost_usd === 'number', task = known ? taskCost(data) : null;
const cost = known ? paint(money(data.cost.total_cost_usd), 'cream', true) + (task === null ? '' : paint(` (${money(task)})`, 'grey')) : '';
const name = data.model?.display_name?.replace(/ \(.*\)$/, ''), effort = data.effort?.level; // "Opus 5.6 (1M context)" -> "Opus 5.6"
const model = name ? paint(name, 'cream') + (effort ? paint(` ${effort}`, 'grey') : '') : '';
const rest = [cost, model].filter(Boolean);
const cells = (width, times = true) => limits.length
  ? limits.map(l => paint(`${l.name} `, 'grey') + (width ? bar(l, width) : '') + paint(`${l.used}%`, l.color, true) + (times && l.reset ? paint(` ${l.reset}`, 'grey') : ''))
  : [paint('limiti dopo la prossima risposta', 'grey')];

// One row in a wide window; otherwise cost and model go below, the model right under the 7 days if it fits there.
// The bars share the room that is left, up to 12 cells each. When it is too little they go first, then the times.
const wide = room >= 80, needed = size([...cells(0), ...(wide ? rest : [])].join('  '));
const width = Math.min(12, Math.floor((room - needed) / Math.max(1, limits.length)) - 1);
const top = width >= 3 ? cells(width) : cells(0, needed <= room);
const gap = ' '.repeat(limits.length > 1 ? Math.max(0, size(top[0]) - size(cost)) : 0);
const below = [rest.join(`${gap}  `), rest.join('  ')].find(row => size(row) <= room);
console.log(wide ? [...top, ...rest].join('  ') : [top.join('  '), ...(below === undefined ? rest : [below])].filter(Boolean).join('\n'));

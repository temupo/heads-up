#!/usr/bin/env node
// heads-up: has Claude say what it is about to do, in a sentence or two, before it does it.
// Usage by hand: hook.mjs set tell|wait|off     hook.mjs show
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';

const file = path.join(process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude'), 'heads-up.json'), MODES = { tell: 'says the plan, then starts', wait: 'says the plan, then waits for your yes', off: 'does nothing' };
const mode = () => { try { const m = JSON.parse(fs.readFileSync(file, 'utf8')).mode; return Object.hasOwn(MODES, m) ? m : 'tell'; } catch { return 'tell'; } };
const RULE = `heads-up is on. When the person gives you a task, begin your reply with the plan before you use any tool: one or two plain sentences, at most about 45 words. Say what you will do and what they will have at the end. If you will install, delete, post, pay for or send something, say so there. Write it as normal text, like "I'll read your two config files, merge them, and run the tests. You'll end up with one file, and nothing gets deleted." No heading, no list, no file-by-file detail, and nothing they already told you.
Skip it for questions, chat, thanks, and anything you can finish in one small step. If the plan changes a lot along the way, say so in one sentence. This does not replace plan mode: if plan mode is on, follow that.`;
const WAIT = ' Then stop and wait for a yes before you change anything. Looking at files to make the plan is fine.';

const [cmd, value] = process.argv.slice(2);
if (cmd === 'set') { if (!Object.hasOwn(MODES, value ?? '')) { console.log('Use: tell, wait or off'); process.exit(1); } fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, JSON.stringify({ mode: value }) + '\n'); console.log(`heads-up is set to "${value}": ${MODES[value]}.`); }
else if (cmd === 'show') console.log(`heads-up is set to "${mode()}": ${MODES[mode()]}. Others: ${Object.keys(MODES).filter((m) => m !== mode()).join(', ')}.`);
else {
  let i = {}; try { i = JSON.parse(fs.readFileSync(0, 'utf8')); } catch { /* run without input */ }
  const m = mode(), say = (e, t) => console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: e, additionalContext: t } }));
  if (m === 'off') process.exit(0);
  if (i.hook_event_name === 'SessionStart') say('SessionStart', RULE + (m === 'wait' ? WAIT : ''));
  else if (i.hook_event_name === 'UserPromptSubmit') { const p = String(i.prompt ?? '').trim(); if (p.length > 12 && !p.startsWith('/') && !/^(yes|yeah|yep|ok(ay)?|sure|thanks?|no|nope|go( ahead)?|do it|continue)\b.{0,20}$/i.test(p)) say('UserPromptSubmit', `heads-up: if this is a task, open with a one or two sentence plan before any tool.${m === 'wait' ? WAIT : ''} If it is a question or a tiny step, just answer.`); }
}

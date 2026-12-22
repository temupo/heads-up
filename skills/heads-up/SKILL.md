---
name: heads-up
description: Changes how heads-up works - tell (say the plan, then start), wait (say the plan, then wait for a yes) or off. Use when the user says "wait for my OK before you start", "stop telling me the plan", "turn heads-up on/off", or asks what heads-up is doing.
argument-hint: "[tell | wait | off]"
---

The user typed: $ARGUMENTS

Pick what they want: `tell`, `wait` or `off`. Then run `node "${CLAUDE_SKILL_DIR}/../../scripts/hook.mjs" set <choice>`. If they did not say, run it with `show` instead and tell them the three choices in one sentence.

Follow the new setting from now on in this chat, and tell them in one sentence what will happen. The setting stays for later chats too.

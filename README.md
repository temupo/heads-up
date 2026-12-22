# heads-up

**Claude tells you what it is about to do before it does it.** One or two plain sentences at the start of each task:

> I'll read your two config files, merge them, and run the tests. You'll end up with one file, and nothing gets deleted.

It skips the plan for questions, chat and tiny jobs. It is lighter than Claude Code's plan mode, which writes a full plan and stops for approval.

## Install

You need [Node.js](https://nodejs.org) 18 or newer.

```
/plugin marketplace add temupo/heads-up
/plugin install heads-up@heads-up
```

## Change it

| Type | What happens |
|---|---|
| `/heads-up:mode tell` | says the plan, then starts (this is the default) |
| `/heads-up:mode wait` | says the plan, then waits for your yes |
| `/heads-up:mode off` | nothing |

It works by reminding Claude, so now and then Claude may forget. If you need a firm stop before any change, use plan mode.

Tested on Windows only so far. Everything runs on your computer. Test it with `npm test`. MIT license.

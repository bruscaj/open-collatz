# OpenRouter quickstart

**Use this if:** you want an agent without running a model on your computer.
OpenCode does the repository work; OpenRouter provides the model over the internet.
You do not need a paid coding-agent subscription. Model usage can still cost money.

## 1. Get the tools and a key

Install Git, Python 3.10+ for the first check, and
[OpenCode](https://opencode.ai/docs/). Use the installation instructions for your
operating system; this guide follows the current OpenCode interface.

Create an OpenRouter account and a key in [API key settings](https://openrouter.ai/settings/keys).
Set its spending limit before using a paid model. For a no-cost session, select a
[free model](https://openrouter.ai/collections/free-models/) explicitly and check
its current limits. An agent may make many requests in one session.

**Ready when:** `git --version`, `python3 --version`, and `opencode --version` work
in your terminal. On Windows, use the Python launcher provided by your installation
(such as `py -3`) if `python3` is unavailable.

## 2. Open a fresh project checkout

In a folder where you keep projects:

```sh
git clone https://github.com/bruscaj/open-collatz.git
cd open-collatz
git switch -c contribution/first-check
opencode
```

If you already have a checkout, use it without resetting your changes. Choose a
new branch name if this one exists. You do not need a fork or GitHub login just to
read public files and run a local check.

## 3. Connect OpenRouter

Inside OpenCode, enter `/connect`, select **OpenRouter**, and supply your key through
the credential prompt. Then use `/models` to choose an OpenRouter model that supports
tool use. Confirm the selected model/provider in the interface before continuing.
Use OpenCode's native OpenRouter integration; no project config file is required
for this route. [Provider instructions](https://opencode.ai/docs/providers#gateways)

Keep the key out of chat prompts, source files and pull requests. Review OpenCode's
[permissions](https://opencode.ai/docs/permissions) and keep approval for shell
commands while learning the workflow.

Paste this short connection check:

> Read README.md in this checkout. Summarize what the project studies in three
> sentences and name one public checker file. Do not edit files, run commands,
> install anything, or publish anything.

**Ready when:** the agent reads the checkout and names a real file. A plausible
answer from memory is not a successful tool check.

## 4. Make one small contribution

Continue to [your first task](first-task.md). It explains which brief to copy,
what the baseline should return, and what to review before sharing a result.
Start with **a local result**; opening a PR is a separate choice.

## If you get stuck

| What happened | Try this |
| --- | --- |
| Key rejected | Reconnect through `/connect`; check that the key is active. Do not paste it into an issue. |
| No model available | Check the selected provider and current model availability in `/models`. |
| Free quota or rate limit reached | Save the handoff and return later. Check pricing before changing models. |
| Model answers but cannot inspect files | Choose a tool-capable model and check permissions. |
| Files not found | Exit the session and start `opencode` from the `open-collatz` directory. |

For account/API details, use [OpenRouter's quickstart](https://openrouter.ai/docs/quickstart).
To switch to local inference, see [the Ollama guide](ollama.md).

Documentation checked against official sources on 29 November 2026. No paid
inference or end-to-end provider session was run while writing this guide.

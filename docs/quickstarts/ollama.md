# Ollama quickstart

**Use this if:** you want the model to run on your own computer. Ollama serves the
model; OpenCode reads the repository and uses it as a coding agent. Local inference
uses your memory, disk and electricity instead of per-request API credits.

## 1. Check your setup

Install Git, Python 3.10+ for the first check,
[Ollama](https://ollama.com/download), and [OpenCode](https://opencode.ai/docs/).
This guide uses the current OpenCode Ollama discovery flow, not an older copied
JSON configuration.

You need enough memory for both the model and its context. For example,
[qwen3.5:9b](https://ollama.com/library/qwen3.5:9b) supports tools and a context
window above 64k. Its download takes several GB; runtime memory is higher.
It is an example to try, not a guarantee that it will handle a proof task well.
If your machine struggles, [OpenRouter](openrouter.md) is another option.

**Ready when:** `ollama --version` and `opencode --version` work in your terminal.

## 2. Start Ollama and download a local model

Open the Ollama app, or run `ollama serve` in a separate terminal if it is not
already running. Do not start a second server if the app already owns the port.
Then, in your working terminal:

```sh
ollama pull qwen3.5:9b
ollama list
```

The download needs internet access and several GB of disk space. Choose a downloaded
local model, not a cloud model, if you want inference to stay on your machine.
A local model does not require a cloud API key or cloud account.

Set context length to at least 64k in the Ollama app settings for OpenCode. Larger
context uses more memory. For a CLI-managed server, follow the
[context-length instructions](https://docs.ollama.com/context-length); do not run
another server on top of the app. Use `ollama ps` during inference to inspect the
active model and context allocation.

## 3. Open the project and select the model

```sh
git clone https://github.com/bruscaj/open-collatz.git
cd open-collatz
git switch -c contribution/first-check
opencode
```

For an existing checkout, preserve your changes and use a new branch. In OpenCode,
open `/models` and select the **Ollama** model you downloaded. Current OpenCode
can discover a running local Ollama server; you should not need `/connect` or an
API key for this local route. [Provider instructions](https://opencode.ai/docs/providers#ollama)

Paste this connection check:

> Read README.md in this checkout. Summarize what the project studies in three
> sentences and name one public checker file. Do not edit files, run commands,
> install anything, or publish anything.

**Ready when:** OpenCode shows the Ollama model, `ollama ps` shows it running locally,
and the agent reads a real file. Keep command approvals enabled for the next step.

## 4. Make one small contribution

Continue to [your first task](first-task.md). Use a local result and a small time
budget. Stop and save a partial handoff if the model keeps repeating itself.
Successful model setup is not evidence that its mathematics is correct.

## If you get stuck

| What happened | Try this |
| --- | --- |
| No Ollama models in OpenCode | Confirm the app/server is running and `ollama list` includes the downloaded model. Restart OpenCode afterward. For CLI runs, use the exact model tag, including `:latest` when listed. |
| Port already in use | The app may already be serving Ollama; use that instance. |
| Out of memory or very slow inference | Stop the session; choose a smaller tool-capable model or use the hosted route. Account for context memory, not just download size. |
| Chat works but tools fail | Check model tool support, context allocation and OpenCode permissions. |
| Instructions refer to different config keys | Check the installed OpenCode version against its current docs. Do not combine v1 and v2 JSON examples. |

Ollama also documents its own [OpenCode launcher](https://docs.ollama.com/integrations/opencode)
if you prefer that integration. Keep personal configuration outside the repository.
## What we have actually tested

On 29 November 2026, OpenCode 2.4.3 connected to Ollama 0.20.5 and a cached
`qwen3:1.7b` model read a repository file through a tool. A subsequent contribution
attempt failed: it proposed incorrect arithmetic and invalid edit calls. No
research source changed. The run used CPU inference with 4k, then 8k context;
it was slow and below the recommended setup above.

The [trial log and receipts](https://github.com/bruscaj/open-collatz/blob/1d935fa2a45b425b634691490f08a354900a70ce/verification/agent_trials/ollama-20261129/PROGRESS.md)
separate connection success from contribution quality. The larger `qwen3.5:9b`
example in this guide has **not** been tested end to end here. Start with the
file-reading check, then verify one small result before giving an agent a larger
task. Successful installation alone is not a readiness test.

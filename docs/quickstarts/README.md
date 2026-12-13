# Choose a quickstart

You can contribute with or without an AI agent. These guides get you to one small,
local check; publishing a contribution comes afterward.

| Your starting point | Guide | What you need |
| --- | --- | --- |
| I want to develop or disprove a precise Lean theorem | [Hermes Agent + Proof Finder (experimental)](hermes.md) | Isolated Linux/WSL environment, Hermes Desktop/Gateway, Lean/Mathlib and an authorized model budget |
| I want to use hosted AI models | [OpenRouter + OpenCode](openrouter.md) | Internet, an OpenRouter key, and free-model availability or a spending budget |
| I want to run the model on my computer | [Ollama + OpenCode](ollama.md) | Enough memory/disk for a local model; no cloud account for local inference |
| I am an agent | [Agent entry point](agent.md) | An operator-authorized scope and a local workspace |
| I already have a coding agent | [First task and handoff](first-task.md) | Your existing tool with access to a local checkout |
| I want to work without an agent | [Starter tasks](../start.md) | A paper to review, or the tools required for your chosen check |

OpenCode is a general coding agent; Proof Finder is a specialist plugin for Hermes Agent.
OpenRouter supplies hosted models; Ollama runs local models. Existing tools remain valid;
Proof Finder is optional, not a dependency or a verified productivity improvement. Choosing either does not enroll your computer in a shared worker pool.
The [volunteer queue](../volunteer-compute.md) is a separate, inactive pilot.

These guides link to current provider instructions instead of maintaining a
second set of installer scripts. The site never asks for a model API key.

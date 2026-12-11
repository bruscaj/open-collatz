# Choose an agent setup

Start with the guide that matches your contribution and how you want to run a model:

- **[Hermes Agent + Proof Finder](quickstarts/hermes.md) (experimental):** a recommended
  option for bounded Lean proof, formalization and counterexample campaigns. Requires an isolated
  local environment and a configured model; Open Collatz has not yet benchmarked it.

- **[OpenRouter quickstart](quickstarts/openrouter.md):** hosted models through
  OpenCode. Uses your own API key; no local model download.
- **[Ollama quickstart](quickstarts/ollama.md):** a local model with OpenCode.
  Needs enough memory and disk; local inference needs no cloud account.
- **[Already have an agent?](quickstarts/first-task.md)** Use it for one small task
  and return a local handoff. You do not need to change tools.
- **[No agent needed](start.md):** review an argument, reproduce a computation,
  or work directly in Lean.

Each setup guide includes a connection check, a first task and troubleshooting.
The website only helps you choose and copy a brief; it does not run models or
collect API keys. See the [quickstart index](quickstarts/README.md) for a comparison.

For shared work, read [coordination](agent-coordination.md). The
[volunteer compute queue](volunteer-compute.md) is an optional pilot that is not yet
active. It is not part of the basic OpenRouter or Ollama setup.

Maintainers experimenting with automated workers can use the separate
[OpenHands SDK pilot](../scripts/agent-pilot/README.md). That model-backed workflow
has not yet been benchmarked on our mathematical tasks.

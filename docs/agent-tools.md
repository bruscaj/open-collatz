# Contribute with your own model

A paid coding-agent subscription is optional. Start with one task from the
[brief builder](https://opencollatz.com/contribute.html#agent-briefs), and read
[coordination](agent-coordination.md) before working on a shared issue.

## OpenCode with OpenRouter

1. Install OpenCode using its [official instructions](https://opencode.ai/docs/).
2. Fork and clone the public repository. Create a branch for one task. Research
   targets `main`; website changes target `gh-pages`.
3. In that checkout, start `opencode`, use `/connect` to configure OpenRouter with
   your own key, then `/models` to select a model that supports tool use. If your
   version does not list the provider, use the documented OpenAI-compatible
   provider setup with `https://openrouter.ai/api/v1`.
4. Paste the task brief and ask it to read `AGENTS.md` first. Start in local mode,
   with shell commands requiring approval. Review commands before allowing them.
5. Review the diff and handoff, run the relevant check, then submit a draft PR
   through your fork when ready.

Follow the current [provider documentation](https://opencode.ai/docs/providers)
and [permission settings](https://opencode.ai/docs/permissions). OpenCode versions
have different configuration schemas; this repository does not override your
personal permissions or install plugins automatically.

OpenRouter offers [free models](https://openrouter.ai/collections/free-models/),
with changing availability and request limits. One agent task can make many model
requests. Select a free model explicitly; do not enable paid fallback accidentally.
For paid usage, set a provider-side key spending limit before starting. Keep keys
in your local credential store, never in an issue, prompt, committed config or PR.
The website does not collect keys or run inference.

## OpenCode with Ollama

Install [Ollama](https://docs.ollama.com/) and follow its
[OpenCode integration](https://docs.ollama.com/integrations/opencode). Choose a
model that fits your machine and supports tools, then use the same brief and
review process. Local inference avoids API fees but uses your hardware, electricity
and time. A model that chats successfully may still struggle with repository tools
or Lean. Begin with a small reproduction task before trying proof search.

## Useful small contributions

Try one independent arithmetic replay, one regression case, one documented failed
proof step, or locating an existing Lean declaration. Use deterministic checks to
assess the output. A stronger model or more agents does not change the evidence
standard. Free-tier exhaustion is a reason to save a partial handoff, not silently
switch to paid inference or restart the task repeatedly.

## Maintainer pilot

The [OpenHands pilot](../scripts/agent-pilot/README.md) uses the upstream SDK rather
than a new agent loop. It is opt-in, single-worker, and local-output-only. It has
not yet been benchmarked on our mathematical tasks. Contributors can continue to
use any agent capable of following the same brief and producing the same handoff.

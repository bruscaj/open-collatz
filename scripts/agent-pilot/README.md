# OpenHands single-task pilot

Optional maintainer experiment, not a hosted service or a scheduler. Uses
[OpenHands SDK](https://github.com/OpenHands/software-agent-sdk) 1.65.0 (MIT) and
its [Docker workspace](https://docs.openhands.dev/sdk/guides/agent-server/docker-sandbox).
The research build does not depend on these packages.

## Setup

Use Python 3.12+, Docker, and a clean clone of the **public** repository. Create a
separate virtual environment and install `requirements.txt`. The direct SDK
packages are pinned; transitive dependencies are resolved by pip. Save `pip freeze`
with your run evidence. For upgrades, update all three versions together, inspect
upstream changes and rerun the preview and a disposable sandbox trial.

Obtain an official agent-server image compatible with SDK 1.65.0, pull it using
Docker, and use its immutable RepoDigest (`docker image inspect`) in `--image`.
Do not use a floating `latest` image for a recorded run. Confirm the selected
image supports your architecture. This pilot does not download an image in preview.

Save one reviewed local-only task brief outside the repository. Choose an explicit
LiteLLM-compatible model ID supported by OpenHands. Configure a provider-side
spending limit; SDK cost accounting depends on model pricing and cannot guarantee
that a final in-flight request stays below the limit. Free models can exhaust quotas.

```sh
python3 scripts/agent-pilot/run.py \
  --repo /path/to/public/open-collatz \
  --brief /path/to/task.txt \
  --output /path/to/new-attempt \
  --model openrouter/YOUR_SELECTED_MODEL \
  --image ghcr.io/openhands/agent-server@sha256:YOUR_VERIFIED_DIGEST \
  --minutes 30 --iterations 20 --dollars 1
```

Replace the model, paths and digest. This previews the configuration without model
calls or output creation. To execute, set `LLM_API_KEY` locally and add `--execute`.
Do not put keys on the command line or in the brief. The script is POSIX-only
because it uses a wall-clock alarm. Container startup counts toward that budget.

## Boundaries and outputs

The worker receives an archive of tracked files at the recorded source commit.
Uncommitted files and `.git` are excluded. Only the new output workspace is mounted;
no host home or Docker socket is mounted into the worker. Use public source only,
inspect tracked files for secrets, and keep Docker patched. The container can
access the network; this is not an offline or hardened hostile-code sandbox.
Publication is prohibited by the brief and no GitHub credentials are supplied.
That instruction is not a network enforcement mechanism.

OpenHands supplies tools and the agent loop. The adapter sets iteration/cost limits
and a wall-clock alarm, then cleans up the container on normal exit or interruption.
A killed host process may require manual Docker cleanup. Treat all generated output
as untrusted, including shell commands suggested in HANDOFF.md. No tests execute
on the host automatically.

`run.json` records the source, model, image and limits. `workspace/` contains the
result, and `status.txt` distinguishes an interrupted run from a returned one.
A returned run is not evidence of success; reaching an SDK limit may also return.
If interrupted before a handoff is written, preserve the partial files and record
the interruption yourself. Review the diff against the recorded source, transfer
only intended changes to a branch, rerun relevant checks, and submit one draft PR.
Do not automatically add generated files or logs to the research manifest.

Start with an independent replay for issue #5. Accept it only when its exact scope,
command and evidence can be checked. Try one worker before parallelizing distinct
tasks. No recurring jobs, public model endpoint, issue-claim bot or auto-merge are
installed.

## Validation status

The CLI preview, input rejection and Python syntax are checked locally. Parameter
names were checked against the published 1.65.0 wheels. A Docker/model-backed run
is still required before treating this pilot as operational: this development
environment has no Docker executable, and no inference credentials were requested
or used. No mathematical result is claimed by installing this pilot.

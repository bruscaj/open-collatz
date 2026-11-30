# Volunteer compute and agents

This pilot coordinates people who want to lend a machine or an agent to a small
piece of Open Collatz. You choose the kind of work and your limits. Maintainers
choose priorities and dependencies; they do not get control of your computer.

**Status: disabled pilot.** The coordinator is on the default branch; its empty
state and [coordination issue #37](https://github.com/bruscaj/open-collatz/issues/37)
are initialized, but the enable flag is false and the participant roster is empty.
The Python and full legacy Lean container replays, output boundaries and deadline
cleanup have passed GitHub-hosted CI. The deployed coordination workflow and a real
volunteer session remain activation checks. The
current catalogue is deliberately small; the concurrency tests use synthetic
work, not fifteen invented research contributions.

## What you can offer

| Mode | Useful work | Model required? |
| --- | --- | --- |
| Compute | Reproduce a pinned certificate or exact check | No |
| Lean | Clean builds, theorem inventory comparison and axiom audits | No |
| Agent | A scoped derivation, missing lemma, or independently written check | Your choice of local or hosted model |

Elan installs Lean toolchains; Lean checks proofs. Repeating the same Lean build
on another machine is reproducibility evidence, not an independent kernel or
human review. An independent implementation is a separate task with its own scope.

The initial [catalogue](../scripts/volunteer/tasks.json) includes a pair-transition
replay, a later replay by a different contributor, a full legacy Lean audit, and
two small agent tasks. The public source is pinned to a historical commit. These
runs reproduce that revision, not every subsequent main revision. `client.py list` reads
the local catalogue: a `ready` label describes the task definition, not whether
the public pilot is enabled or the task is currently available.

## How a session works

1. **Offer a kind of work and a budget.** Read the task catalogue and your local
   configuration. The coordinator considers your available minutes and RAM.
2. **Receive a temporary reservation.** The queue selects the highest-priority
   eligible task, respecting dependencies and other reservations. Wait for its
   response before running anything.
3. **Review and run locally.** Compute defaults to a preview. An explicit execution
   flag runs only the selected built-in checker inside your Docker installation.
   Agent work exports a brief for your chosen agent instead.
4. **Keep or share the result.** A receipt records the source, task definition,
   image, limits, exit status and log hash. Review it before publishing it in a
   draft PR or issue. Partial results and failed checks are useful.
5. **Request review.** Submission holds the task in `submitted`; only a maintainer
   can accept it or reopen it. An accepted queue item never changes a theorem's
   evidence tier automatically.

The static website supplies navigation; GitHub issues carry requests and public
results. A short GitHub-hosted Action updates one JSON state file using the Contents
API's expected SHA. Conflicting writes retry against fresh state, so two workers
cannot both acquire the same current reservation. Task code runs on volunteers'
computers, never in that privileged coordination job.

## Contributor commands

Requirements: macOS, Linux or WSL; Python 3.12+, Git, and [GitHub CLI](https://cli.github.com/).
Authenticate with `gh auth login`; use your normal account, not a maintainer token.
Use a public clone containing the pilot scripts and the pinned source history.
The examples below remain inactive until a maintainer enables the pilot and enrolls a consenting roster. The designated coordination issue is #37. Reading `status` does not reserve a task; confirm activation before requesting work.

```sh
python3 scripts/volunteer/client.py list
python3 scripts/volunteer/client.py status

# Issue 37 is the designated coordination issue; requests work only after activation.
# Without --publish, this only previews the comment.
python3 scripts/volunteer/client.py request '/oc claim compute 30 512' --issue 37
python3 scripts/volunteer/client.py request '/oc claim compute 30 512' --issue 37 --publish

# Use the request ID printed by the preceding command.
python3 scripts/volunteer/client.py status --request 456
```

A successful response gives a task ID, lease ID and expiry. One participant may
hold one active task. The pilot roster is opt-in and maintainer-managed; requests
from accounts outside the roster are ignored. A posted request is not a reservation.
If Actions is delayed, the client reports that the request has not been processed.
Do not start competing work based on an empty response.

For computation, install Docker and explicitly pull/review a suitable image. Use
`docker image inspect` to find its immutable RepoDigest. The basic recurrence
checker needs Python 3.12+ and GNU `timeout` (provided by the tested Debian-based
official Python image). Lean needs an image containing Python plus the
pinned 4.19.0 and 4.24.0 toolchains already installed; the worker is offline and
will not download them. Toolchains must be readable by a non-root user, such as
the prepared image exposes distribution roots at `/opt/lean419` and `/opt/lean424`.
The verifier uses these directly so elan does not try to update settings during
the read-only run. Follow [Lean reproduction](../lean/README.md) when preparing
that image. Image setup is a contributor decision; the client never pulls implicitly.

```sh
# Replace task, lease, paths and digest with the actual reservation and image.
python3 scripts/volunteer/client.py run \
  --task pair-transition-replay --lease 456 \
  --output /path/outside/checkout/attempt-456 \
  --image python@sha256:YOUR_REVIEWED_IMAGE_DIGEST \
  --minutes 30 --memory-mb 512 --cpus 1
```

For a local Lean image, reuse the repository's existing elan installation method:

```sh
docker build --iidfile /tmp/oc-lean-image -f scripts/volunteer/Dockerfile.lean .
# Supply the resulting sha256 image ID as --image, with --minutes 120 --memory-mb 4096.
cat /tmp/oc-lean-image
```

This setup step downloads the two pinned toolchains. The actual worker remains
offline. A local image ID is accepted as well as a registry RepoDigest; both are
immutable references. Rebuild deliberately for OS/security updates and record the
new ID. The base image is pinned, while apt and elan resolve their packages during
setup, as in the existing CI; this is not a fully reproducible image build.

Read the preview, then add `--execute` when ready. It rechecks the lease against
GitHub and requires your authenticated account to own it. The source snapshot
excludes `.git` and untracked files, and is mounted read-only. Only the new results
directory is writable. The host writes its receipt and captured stdout log outside
that mounted directory, so task code cannot overwrite them. No host home, credential store or Docker socket is mounted.
The container runs as your numeric user/group, with no network, no extra Linux capabilities, a read-only root, and
CPU/RAM/process limits. A patched Docker installation is still part of the trust
boundary. GNU `timeout` runs inside the container, so the computation deadline survives a
client crash, with up to ten seconds of termination grace. Stopping the client
also attempts to remove its named container; after a host
crash, inspect Docker for a leftover `oc-volunteer-*` container and remove it.

For agent tasks, use `run --task TASK --output /path/to/new-attempt --memory-mb 1024` to print the
brief to the terminal; it does not create the supplied output directory. Save
the text yourself if you want a file. Printing a brief does not reserve the task,
start a model or enforce the model's budget. Use the
[agent guide](agent-tools.md) and your tool/provider's own limits. Keep publication
local-only until you authorize a submission. A disconnected agent must save a
handoff and stop at lease expiry; the coordinator cannot kill someone else's agent.

## Renew, release or submit

Post these commands on the same coordination issue, manually or with the client's
explicit `request ... --publish` mode. Replace the task and lease identifiers.

```text
/oc heartbeat TASK LEASE
/oc release TASK LEASE
/oc submit TASK LEASE https://github.com/OWNER/REPO/pull/NUMBER
```

Leases last two hours and may be renewed up to eight hours from the original claim.
There is no background heartbeat process. Check the reservation before each new
chunk of work; renew only while actively working. After expiry the task may be
reassigned. A stale lease cannot submit or alter the new worker's reservation.
Paused/offline contributors should release and preserve their partial work.

A public PR, issue or commit link is accepted as an artifact location; the bot does
not fetch it or execute its contents. Include `receipt.json`, selected logs,
and any Lean report, with clear scope and AI disclosure. Large logs belong in an
artifact attachment, not the manuscript. Review your files for accidental private
information before sharing. Never commit model keys or personal configuration.

Maintainers use `/oc accept TASK LEASE REVIEW_URL` or
`/oc reopen TASK LEASE REVIEW_URL` after inspecting the source, receipt and evidence.
A GitHub write/maintain/admin permission check protects these operations. Reopening
accepted work is available when a review is corrected. Dependency readiness is
checked against the exact task definition; changing scope does not inherit an old
acceptance silently. Prefer a new task ID for a new revision or mathematical scope.

## Maintainer activation

1. **Done:** the coordinator, catalogue, client, tests and documentation are on
   the default branch, where GitHub can run the `issue_comment` workflow.
2. **Done:** the `volunteer-state` branch and empty `queue.json` were initialized.
   Do not reset them. `python3 scripts/volunteer/initialize.py` previews initialization
   and refuses to overwrite an existing state branch. Restrict direct writes to maintainers.
3. **Done:** [issue #37](https://github.com/bruscaj/open-collatz/issues/37) is the
   coordination issue. Still needed: enroll a few consenting contributors, including a maintainer.
4. The issue variable is set; the participant list is empty and the enable flag is
   `false`. Set `VOLUNTEER_PARTICIPANTS` to a JSON array of consenting GitHub logins, then set
   `VOLUNTEER_QUEUE_ENABLED` to `true` only when the trial is ready.
5. Test claim → preview → execution → submit → human review with one compute task.
   Then test another machine, expiry/reassignment, and one Lean image. Increase the
   roster only when these work. Do not advertise the full queue as production-ready
   based solely on the simulated race tests.

Disable new coordination by setting `VOLUNTEER_QUEUE_ENABLED` to `false`. This stops
new bot updates; it cannot remotely stop an already running local job. Notify active
volunteers and let their local deadlines stop them. Preserve state and public result
links. Never empty the state file to clear one reservation.

For a changed task, review `tasks.json` through a PR. Priority is descending, ties
use task ID, and only ready tasks fitting the offered resources are selected.
Dependencies require maintainer acceptance. `independent_of` requires a different
GitHub account from the accepted predecessor; that does not certify independence
of reasoning or human review. Keep tasks immutable once results refer to them.
Missing baselines stay blocked. Time/RAM entries are estimates, while the local
container's limits are enforced and can still cause a legitimate run to time out.

## Why this implementation

[BOINC](https://boinc.berkeley.edu/boinc_a_platform_for_volunteer_computing.pdf) is an
established model for volunteer computation, but brings a project server and an
application distribution lifecycle. A dedicated job queue such as Celery or a
workflow engine would also need a running service. For this small pilot, GitHub
already provides identity, durable storage, an API and hosted event processing.

We reuse GitHub CLI, Actions, the [Contents API](https://docs.github.com/en/rest/repos/contents),
Docker and our existing exact checkers. The small custom module implements only
project task selection and lease policy. Volunteers are **not** registered as
self-hosted runners on the public repo: GitHub
[warns against that configuration](https://docs.github.com/en/actions/reference/security/secure-use).
There is no custom login, model gateway, central agent runtime or inbound endpoint
on participants' machines.

This pilot has Actions startup latency, finite API quotas, and no guaranteed FIFO
fairness. The request journal stops at 5,000 entries so a maintainer can archive it
under a new epoch without silently losing idempotency. Keep the coordinator disabled
while doing that migration. This is suitable for a small opt-in trial, not thousands
of unattended workers. If usage outgrows it, migrate the queue policy to an established
service instead of growing a home-made scheduler.

## Validation

Run `python3 -m unittest discover -s scripts/volunteer -p 'test_*.py'`.
Tests cover 15 simultaneous synthetic workers, conflicts, duplicate delivery,
lease expiry, ownership, resource matching, dependent independent replay,
withdrawn scope, untrusted links, container flags and clean source snapshots.
The pinned arithmetic command was also run against a fresh archive and returned
12,166. A live Contents API race is checked separately on a disposable branch.
The Python Docker trial also checks a real deadline and container cleanup. The full
legacy Lean replay also passed; the deployed issue-comment event remains a separate
activation check.
See [the progress record](volunteer-pilot-progress.md) for exact runs and limits.

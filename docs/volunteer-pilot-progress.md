# Volunteer pilot progress — 29 November 2026

## Implemented

- Trusted default-branch coordinator; opt-in roster and enable flag.
- GitHub Contents API compare-and-swap reservations, durable request IDs, expiry,
  renewal, one active task per participant, explicit priorities and dependencies.
- Maintainer-only acceptance/reopening; different-account replay tasks.
- Local previews, explicit publication/execution flags, source-pinned snapshots,
  bounded offline Docker checks and exported briefs for contributors' own agents.
- Existing Lean verifier reused unchanged; optional image reuses release CI's elan
  toolchain installation method. No mathematical evidence gate was weakened.

## Evidence

- Unit tests exercise 15 simultaneous synthetic workers against competing writes,
  ownership, stale leases, resource budgets, source changes, event authorization,
  artifact URL restrictions and source snapshot boundaries.
- Two synthetic workers competed using the actual GitHub Contents API on a temporary
  branch. Both received distinct tasks; the test branch was removed afterward.
  This tests the storage transport, not the deployed issue-comment workflow.
- A fresh archive of `bc757b01e18151e5c9705d54b478d9c2c0b62f3d` returned 12,166 from
  the existing transition audit. This is a finite reproduction, not new theory.
- [Python container, containment and timeout CI](https://github.com/bruscaj/open-collatz/actions/runs/46349563955)
  passed on `aacc6c29ddcaf17d02467882a66b0e07b674e3d2`. A first Docker trial caught
  an output-directory permission problem; running as the contributor's numeric
  user fixed it. Host receipts/logs stay outside the untrusted writable mount.
- [Full offline legacy Lean container replay](https://github.com/bruscaj/open-collatz/actions/runs/46350028718)
  passed on `7549f2c41bfae8fc22087bfb2d38f2ea2483ff14`: all four pinned projects,
  clean builds, theorem inventory comparisons and axiom audits. Elan initially
  attempted to write settings inside the read-only image; the existing verifier's
  direct-distribution options fixed that without relaxing isolation. This replays
  historical source `bc757b01e18151e5c9705d54b478d9c2c0b62f3d`; it is not new
  mathematical evidence for later source revisions or independent kernel checking.

## Activation still needed

Merge the reviewed code; initialize the state branch without overwriting existing
state; create the coordination issue; enroll a small consenting roster; then enable
it and run a real claim → execution → submitted result → human review cycle.
Nothing currently registers volunteers' computers as public self-hosted runners.
No central agent/model service, recurring worker, or auto-merge is enabled.

The client supports one explicit session at a time. Agent executors retain their
own permissions and spend limits; a queue reservation cannot remotely control them.
The pilot's small catalogue is not a claim that fifteen useful tasks are ready now.

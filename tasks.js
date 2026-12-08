"use strict";

// Shared historical example metadata for the issue view and the agent brief.
// Live issue and PR records own availability; this is not a task queue.
const repo = "https://github.com/bruscaj/open-collatz";
const baselineRevision = "bc757b01e18151e5c9705d54b478d9c2c0b62f3d";
const starterTasks = {
  "3": {
    "title": "Review the existing phase-two all-shrink identity",
    "sources": [
      "certificates/frontier/basin_frontier/PROOF.md",
      "lean/frontier/lean-toolchain",
      "lean/frontier/Collatz/SevenStepCertificate"
    ],
    "acceptance": "Review the exact declaration and assumptions in integrated candidate #30, and compare its normalized statement with the signed proof and domain-safety contract in component #33. The normalized statement is run (.p2, 128*q+19) 7 = (.p2, q+1) for q : Nat. A source-only correspondence report is useful; Lean 4.24.0 reproduction is optional for review. If the proof is absent from main but present in the draft, do not create a duplicate implementation. Report the actual revision, scope, and agreement or first gap.",
    "limit": "No sorry, admitted statements, or new axioms in proposed proof changes. Do not weaken the target silently. Repeated laps and global capture are outside this task. Do not claim independent human review.",
    "requirements": "Lean 4.24.0 · 1–2 hours with Lean experience",
    "command": "cd lean/frontier && lake build",
    "expected": "At q = 0 the phase-two trace is 19 → 10 → 5 → 3 → 2 → 1 → 1 → 1.",
    "relatedPulls": [
      30,
      33
    ]
  },
  "4": {
    "title": "Check one two-clock basin reduction",
    "sources": [
      "certificates/frontier/basin_frontier/PROOF.md",
      "certificates/frontier/basin_frontier/two_clock.py"
    ],
    "acceptance": "Review the existing signed-affine replay in integrated #30 / component #31. For t = 268435456v + 19 and u = 204073344v + 16, verify one precise obligation of the 28-step and 7-step affine paths for integers v >= 0: parity guards, positivity, common endpoint and phase, signed/normalized conversion, or u < t at the original launches. Checking v = 0 alone is only an example. Record the actual scope and first gap or agreement; no new checker is required.",
    "limit": "Label this an agent-assisted derivation or review. It does not satisfy the standing independent HUMAN review request, and does not settle global capture.",
    "requirements": "Python 3.10+ · 30–60 minutes",
    "command": "python3 certificates/frontier/basin_frontier/two_clock.py",
    "expected": "At lift v = 0, B1 parameters 19 and 16 reach normalized height 183 in phase one after 28 and 7 steps respectively.",
    "relatedPulls": [
      30,
      31
    ]
  },
  "5": {
    "title": "Independently check one perturbation recurrence case",
    "sources": [
      "certificates/frontier/paired_recurrence/PROOF.md",
      "certificates/frontier/paired_recurrence/verify.py"
    ],
    "acceptance": "Review the existing direct-physical checker and corruption controls in integrated #30 / component #32. Derive one chosen signed transition without copying the baseline recurrence, or inspect one hostile test. Give phase, input heights, parity, exponent, offset, any arm swap, predicted and observed outputs, and the actual revision. A finite check supports only the cases checked. An agreement or specific gap can be a local review report; do not duplicate the checker.",
    "limit": "Do not infer all-seed capture or independence of trajectory arms. Do not submit only the unchanged baseline output as a new result.",
    "requirements": "Python 3.10+ · 15–30 minutes",
    "command": "python3 -c \"import runpy; print(runpy.run_path('certificates/frontier/paired_recurrence/verify.py')['transition_audit']())\"",
    "expected": "Expect 12166 exact baseline transitions. On the seven-phase schedule try phase 0, exponent 1, offset −2 and parity 0. Predict the next state before comparing with (1, 1, −3).",
    "relatedPulls": [
      30,
      32
    ]
  },
  "17": {
    "title": "Review one existing three-arm common-cylinder recurrence",
    "sources": [
      "certificates/frontier/paired_recurrence/PROOF.md",
      "certificates/frontier/paired_recurrence/verify.py"
    ],
    "acceptance": "Inspect the existing parked #90 draft before selecting a distinct review. For one documented common binary cylinder, check BOTH vector children directly from the physical updates or identify a precise gap; state their legal parity and positivity conditions and an example of dependence. Compare the two-arm restriction with the public pair baseline; do not present the pair checker as verification of three arms. Do not restart the parked implementation.",
    "limit": "Do not claim a general multi-arm theorem, statistical independence, or global capture. A useful partial result can be one correct child formula plus the precise obstruction to the other.",
    "requirements": "Python 3.10+ and symbolic derivation · 1–2 hours",
    "command": "python3 -c \"import runpy; print(runpy.run_path('certificates/frontier/paired_recurrence/verify.py')['transition_audit']())\"",
    "expected": "Expect 12166 cases in the PAIR baseline. This is a starting check, not evidence for a three-arm extension.",
    "relatedPulls": [
      90
    ]
  }
};

"use strict";

const repo = "https://github.com/bruscaj/open-collatz";
const baselineRevision = "bc757b01e18151e5c9705d54b478d9c2c0b62f3d";
const starterTasks = {
  "17": [
    "Python 3.10+ and symbolic derivation · 1–2 hours",
    "python3 -c \"import runpy; print(runpy.run_path('certificates/frontier/paired_recurrence/verify.py')['transition_audit']())\"",
    "Expect 12166 cases in the PAIR baseline. This is a starting check, not evidence for a three-arm extension.",
    "Derive both children for one specified three-arm common cylinder. State parity assumptions and show an example of dependence between the arms."
  ],
  "5": [
    "Python 3.10+ · 15–30 minutes",
    "python3 -c \"import runpy; print(runpy.run_path('certificates/frontier/paired_recurrence/verify.py')['transition_audit']())\"",
    "Expect 12166 exact baseline transitions. On the seven-phase schedule try phase 0, exponent 1, offset −2 and parity 0. Predict the next state before comparing with (1, 1, −3).",
    "Derive both updates independently. Report inputs, predicted and observed outputs, and any discrepancy on issue #5."
  ],
  "4": [
    "Python 3.10+ · 30–60 minutes",
    "python3 certificates/frontier/basin_frontier/two_clock.py",
    "At lift v = 0, B1 parameters 19 and 16 reach normalized height 183 in phase one after 28 and 7 steps respectively.",
    "Check the affine identities, parity conditions, common phase, and strict decrease for all lifts v ≥ 0. Report your derivation or the first gap on issue #4."
  ],
  "3": [
    "Lean 4.24.0 · 1–2 hours with Lean experience",
    "cd lean/frontier && lake build",
    "At q = 0 the phase-two trace is 19 → 10 → 5 → 3 → 2 → 1 → 1 → 1.",
    "Find or prove the exact seven-shrink identity for z = 128q + 19, ending at q + 1 in phase two. Report the declaration, build and #print axioms output on issue #3."
  ]
};

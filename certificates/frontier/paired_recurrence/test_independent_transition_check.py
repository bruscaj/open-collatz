#!/usr/bin/env python3
"""Corruption controls for the paired replay; also run under python -O."""
import unittest
from unittest.mock import patch

import independent_transition_check as checker


class IndependentTransitionRejectionTests(unittest.TestCase):
    def test_rejects_corrupt_comparator(self):
        with patch.object(checker, "tr", return_value=((99, 99, 99), 0, 0)):
            with self.assertRaisesRegex(ValueError, "transition mismatch"):
                checker.main()

    def test_rejects_corrupt_physical_update(self):
        signed_step = checker.signed_step
        with patch.object(checker, "signed_step",
                          side_effect=lambda n, p: signed_step(n, p) + 1):
            with self.assertRaisesRegex(ValueError, "transition mismatch"):
                checker.main()


if __name__ == "__main__":
    unittest.main()

#!/usr/bin/env python3
"""Hostile controls for the independently contributed affine-root reviewers."""
import unittest
from unittest.mock import patch

import block_partition as bp
import full_review as fr
import independent_review as ir


class ReviewControls(unittest.TestCase):
    def test_link_guards(self):
        row = ir.LINKS[0]
        ir.check_link_guards(*row)
        r, A, B, E, L, K = row
        for bad in (
            (r, A + 2, B, E, L, K),
            (r, 0, B, E, L, K),
            (r, A, -1, E, L, K),
            (r, A, B, 0, L, K),
            (r, A, B, E, -7, K),
            (r, A, B, E, L, 1),
        ):
            with self.subTest(bad=bad), self.assertRaises(ValueError):
                ir.check_link_guards(*bad)

    def test_boundary_capture(self):
        bp.require_boundary_capture(1)
        with self.assertRaises(ValueError):
            bp.require_boundary_capture(0)
        with patch.object(ir, "captures", return_value=ir.CAPTURED) as capture:
            bp.require_boundary_capture(17)
            capture.assert_called_once_with(16)
        for status in (ir.UNRESOLVED, ir.NOT_CAPTURED):
            with self.subTest(status=status):
                with patch.object(ir, "captures", return_value=status):
                    with self.assertRaises(ValueError):
                        bp.require_boundary_capture(17)

    def test_bridge_guards(self):
        known, _ = ir.check_links(1)
        key = next(iter(bp.BRIDGES))
        s, steps = bp.BRIDGES[key]
        L, A, B, E, K = steps[0]
        for bad in (
            (L, A + 2, B, E, K),
            (L, A, B, -1, K),
            (-7, A, B, E, K),
        ):
            with self.subTest(bad=bad):
                with patch.object(bp, "BRIDGES", {key: (s, [bad, *steps[1:]])}):
                    with self.assertRaises(ValueError):
                        fr.verify_bridge_steps(known)
                with self.assertRaises(ValueError):
                    bp.check_bridge(known, key, (s, [bad, *steps[1:]]))

    def test_phase_control(self):
        self.assertTrue(fr.phase_control())

    def test_unresolved_is_not_noncapture(self):
        self.assertEqual(ir.captures(0, cap=0), ir.CAPTURED)
        self.assertEqual(ir.captures(2, cap=0), ir.UNRESOLVED)


if __name__ == "__main__":
    unittest.main()

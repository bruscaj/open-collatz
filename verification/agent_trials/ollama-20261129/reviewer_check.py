"""Reviewer-authored finite check of the agent's two phase-zero worked cases.

Uses the signed physical map and normalization, not the recurrence implementation.
This checks 512 concrete pairs; it is not a global capture proof or a Lean proof.
"""
H = (0, 0, 0, 1, 0, 0, 1)


def physical_step(z, phase):
    n = z - 1 + H[phase]
    assert n >= H[phase]
    next_phase = (phase + 1) % len(H)
    impulse = H[next_phase] - H[phase]
    next_n = (3 * n + 1) // 2 + impulse if n % 2 else n // 2 + impulse
    return next_n + 1 - H[next_phase], next_phase


def verify():
    count = 0
    examples = []
    for parity in (0, 1):
        for v in range(1, 257):
            x = 2 * v + parity
            y = 3 * x - 1
            left, phase_left = physical_step(x, 0)
            right, phase_right = physical_step(y, 0)
            assert phase_left == phase_right == 1
            if parity == 0:
                assert (left, right) == (3 * v, 3 * v)
                assert right == left  # canonical exponent 0, offset 0
            else:
                assert (left, right) == (v + 1, 9 * v + 3)
                assert right == 9 * left - 6  # exponent 2, offset -6
            if v == 2:
                examples.append({'parity': parity, 'inputs': [x, y], 'outputs': [left, right]})
            count += 1
    return {'checked_pairs': count, 'phase': 0, 'v_range': [1, 256], 'examples': examples}


if __name__ == '__main__':
    import json
    print(json.dumps(verify(), indent=2))

# Exact four-lap screen for the phase-two affine root (Issue #13)

**Scope:** written elementary argument plus exact exhaustive integer computation, extending the synchronized whole-ray screen of [PROOF.md](PROOF.md), Section 3 (REL-23 supporting certificate). Base revision: `de3d64a09fa3031ec3ce967fe72804fd4cf0cea5`. Neither the universal residual nor global capture is proved here. No claim of ordinary Collatz progress. No Lean formalization or independent human review.

## Model and rank

Keep the existing signed physical update `n -> T(n)+D[p]`, phase advancing modulo 7, with shortcut T, D=(0,0,1,-1,0,1,-1) and safe heights H=(0,0,0,1,0,0,1). In positive normalized coordinates z=n+1-H[p], the phase-indexed word is UUUTUUT, where U sends even z to 3z/2 and odd z to (z+1)/2, and T sends even z to z/2 and odd z to (3z+1)/2. All launches are phase 2. Write P for the existing target-cycle capture predicate and R(n) for P(n) iff P(27n-22), with n>=1.

For synchronized clocks j=7,14,21,28, partition all positive n using n=2^j v+r, 1<=r<=2^j, integer v>=0. If the two endpoint rays are av+b and cv+d, the following tests suffice:

* Merge: a=c and b=d. R(n) follows because capture status is invariant along a finite forward path.
* Same orientation: c=27a and d=27b-22, with a<=2^j and 1<=b<r.
* Reversed orientation: a=27c and b=27d-22, with c<=2^j and 1<=d<r.

For the last two cases R(n) is equivalent to R(m), where m is the smaller *root parameter* av+b or cv+d respectively. Strict inequality of the intercept and nonincrease of the slope prove m<n for every v>=0, not only at large v. Positivity is checked. At 21 and 28 ticks additionally require the smaller intercept >=2: the new recursive guards have 1<m<n on the whole ray, as requested in the milestone. The 7/14-tick baseline is preserved with its original m>=1 convention. We do not count new recursive rays with m=1 at v=0 unless already covered by an earlier guard.

All tests are on whole affine rays, not sampled endpoints. They are exhaustive for these synchronized clocks, whole residue classes, and stated guard conditions only. Unequal clocks, arbitrary subrays and pointwise returns need not be captured by this screen.

## Enumeration and proof of legality

At depth zero the two normalized rays are (a,b)=(1,1) and (c,d)=(27,5). Recursively substitute v=2w+e for e=0,1. At depth j the source residue becomes r+e*2^j. Both current slopes double before the next tick, so parity is fixed by the new intercept b+e*a (and d+e*c). Apply the prescribed branch to each affine expression, dividing its doubled slope by 2 and multiplying by 3 on a growing branch. Every pair has exactly two child rays; the source residues remain a disjoint complete partition of positive integers. By induction, exact affine endpoints and their legality hold for every parameter w>=0. At multiples of seven both endpoint phases are 2. Keeping the first accepted guard along each branch and refining it to the next modulus gives the disjoint new-coverage counts below.

An alternate implementation uses signed physical coordinates with initial rays (1,0) and (27,4), the literal D word, and the safety bounds H. At phase 2 the physical affine root relation is y=27x+4, and strict rank is b<r-1 in the smaller physical intercept. It uses separate guard formulae, and compares its complete ordered accepted-ray stream to the normalized computation. An additional Python direct replay does not use the binary-tree recurrence.

Integer safety: at depth j<=28 the normalized intercepts and slopes in each endpoint are bounded by 27*3^j, since launch intercepts/slopes are at most 27*2^j and every tick multiplies a positive height by at most 3/2. Temporary split sums and triple products, normalized/physical affine relation tests, and counts fit signed 64-bit integers (even 729*3^28 < 2^63). The signed physical intercept differs from its normalized counterpart by at most one. The program checks positivity/safety and the expected baseline and partition at run time; it does not rely on disabled assertions.

## Results

Raw = all rays meeting a guard at that clock (without removing earlier-covered rays). New = those outside the union of the earlier accepted guards. Merge and the two recursive orientations are disjoint. The baseline matches the old one-lap r=120 guard and the old 206 merger / 38 recursive 14-tick screen.

| ticks | modulus | raw merge | raw same | raw reverse | new merge | new same | new reverse | cumulative union |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 7 | 128 | 0 | 1 | 0 | 0 | 1 | 0 | 1 |
| 14 | 16384 | 206 | 35 | 3 | 206 | 34 | 3 | 371 |
| 21 | 2097152 | 71842 | 3484 | 2757 | 45268 | 3415 | 2751 | 98922 |
| 28 | 268435456 | 14965268 | 359880 | 401792 | 5716396 | 351781 | 396077 | 19126270 |

At 21 and 28 ticks the raw screen excludes 2 and 11 additional recursive rows, respectively, because their smaller endpoint intercept is 1. These counts are not incremental coverage. At the common modulus 2^28 the old screen covers 371*2^14=6,078,464 classes. The extension covers 19,126,270, adding 13,047,806 distinct whole residue classes, including 1,537,106 classes assigned a new strictly decreasing recursive rule. The guard coverage increases from 2.2644043% to 7.1250908%. The complementary 249,309,186 classes remain outside this specific screen. These are residue-class proportions, NOT a global capture probability or proof that the remaining classes fail capture.

By strong induction on positive n, proving R on the complement of the enlarged union suffices to prove it everywhere, since a merger settles the current label equivalence and each non-merger guard transfers it to a strictly smaller n. This is a conditional reduction of the residual domain, not a discharge of the residual.

### Explicit short new recursive examples

Each line gives the clock, source n, and the two normalized end states in order; v>=0 throughout.

| clock | n | first endpoint | second endpoint |
|---:|---|---|---|
| 21 | 2097152v+679 | 6561v+3 | 177147v+59 |
| 21 | 2097152v+681 | 177147v+59 | 6561v+3 |
| 28 | 268435456v+1577 | 531441v+4 | 14348907v+86 |
| 28 | 268435456v+358 | 43046721v+59 | 1594323v+3 |

For example, n=2097152v+679 and its partner use the phase-two word UTUUTUU repeated three times. Their respective parity words (0 even, 1 odd) are `100100000001110011011` and `100101101000111101111`. Their exact endpoints are m=6561v+3 and 27m-22=177147v+59. Thus 1<m<n on the entire positive ray. For the reversed 28-tick example n=268435456v+358, the word UTUUTUU repeats four times and the parity words are `0101100101000000001011111111` and `0011101001001100001110011011`; the endpoints are 27m-22 and m=1594323v+3. The direct checker verifies both orientations and tests every earlier clock on the corresponding coarse ray, confirming all four examples are new to the synchronized screen.

## Reproduction

From this directory, with a C++17 compiler and Python 3:

```sh
g++ -O3 -std=c++17 -Wall -Wextra -Werror extended_screen.cpp -o /tmp/extended-screen
/tmp/extended-screen normalized /tmp/root-normalized.rows > /tmp/root-normalized.txt
/tmp/extended-screen physical /tmp/root-physical.rows > /tmp/root-physical.txt
cmp /tmp/root-normalized.txt /tmp/root-physical.txt
cmp /tmp/root-normalized.rows /tmp/root-physical.rows
wc -l /tmp/root-normalized.rows
sha256sum /tmp/root-normalized.rows
python3 extended_screen_check.py
python3 -O extended_screen_check.py
```

The optional row files are about 295 MiB each, not committed. Each records (ticks, r, type, a, b, c, d) in normalized coordinates; type 1/2/3 means merge/same/reverse. Omit the output path to reproduce the compact counts only. The 6,515,932 rows (including the earlier guards) are in low-bit-first tree order, and represent disjoint guards after lifting to the common modulus. [Receipt](extended_screen_receipt.txt) records the actual output, SHA-256 and checks. Both complete row streams and summaries matched byte for byte. The baseline and example checks are separately executable and do not depend on Python optimization settings.

## Credit and limits

This follows the [maintainer's requested exact-ray milestone](https://github.com/bruscaj/open-collatz/issues/13#issuecomment-7572501672) and Gabriel Lignelli's corrected bounded search in [PR #119](https://github.com/bruscaj/open-collatz/pull/119#issuecomment-7516273889), with his disclosed Claude/Freehand assistance. His finite candidate counts are not claimed as new here. The model, affine-root reduction and preceding screen are from the existing project proof and contributor review; see [REVIEW.md](REVIEW.md) for the original attribution (review source revision 8830a48c395e9235a73bb07979f9e7a3cf941690). The new simultaneous whole-ray census, proof and checker were generated by ChatGPT at the direction of submitter soRaX-dot-curiou5; no independent human review has been performed. This is an AI-assisted contribution to open research, not a priority claim or an assertion that no unpublished overlap exists. No change to existing theorem statements, Lean inventory, or the status of REL-23 is proposed. Next, study unequal-clock and variable-length reductions on the complement, rather than treating a larger finite screen as universal capture.

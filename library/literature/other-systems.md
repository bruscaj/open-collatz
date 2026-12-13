# Independent results in other dynamical systems

These are source-linked reading cards, not local claim records. Statements are restated in our notation and should be checked against the cited versions before use. Source-statement inspection is not a full proof audit, independently reproduced computation, or a Lean verification. No source papers or scans are redistributed.

This reading route is intentionally not organized around periodic forcing. A successful theorem about a different ring, symbolic system, or generalized affine function does not imply ordinary positive-integer convergence without a precise transfer theorem.

## 2-adic conjugacy — Daniel J. Bernstein and Jeffrey C. Lagarias

[The 3x+1 conjugacy map](https://doi.org/10.4153/CJM-1996-060-x), Canadian Journal of Mathematics 48 (1996), 1154–1169; [author copy](https://websites.umich.edu/lagarias/doc/bernstein.pdf), Section 1, equations (1.3)–(1.6) and the following periodicity discussion (PDF pp. 1–3). Primary statements and formulas inspected.

Throughout these two cards use the classical **shortcut clock**: T(x) = x/2 on even x and (3x+1)/2 on odd x. On the 2-adic integers, write S(x) = (x - (x mod 2))/2 for the low-bit shift. Let Q encode the input parity sequence, so Q(x) = sum of (T^j(x) mod 2) times 2^j over j ≥ 0. Then Q T = S Q. The 1996 paper denotes the inverse of Q by Phi, so its conjugacy is Phi S Phi^(-1) = T. Its finite reductions are permutations, with order 2^(n-4) for n ≥ 6 as reported in the abstract. This order describes repeated applications of Phi_n, not the lengths of Collatz cycles.

The 2-adic series converges in the 2-adic metric, not necessarily the real metric. A rational 2-adic number has eventually periodic binary digits. The periodicity conjecture in the cited paper concerns rational 2-adic inputs and their parity coding; even the absence of divergent positive integer orbits would not itself exclude other positive cycles. The coding theorem alone does not identify which symbolic sequences are realized by positive integers.

## Residue graphs — Thijs Laarhoven and Benne de Weger

[The Collatz conjecture and De Bruijn graphs](https://doi.org/10.1016/j.indag.2013.03.003), Indagationes Mathematicae 24 (2013), 971–983; [arXiv:1209.3495v1](https://arxiv.org/abs/1209.3495v1), Section 2, Theorem 2.1, equation (4), and Section 3, Theorem 3.1, equation (7). These statements were inspected in the preprint; no final-version proof comparison is claimed.

For k ≥ 1 put m = 2^k. Vertices are residues modulo m; a directed edge r → s means that some integer representative x of r has T(x) congruent to s. Exactly two distinct successors are obtained by using r and r+m, because adding m changes the next output by an odd multiple of m/2. This graph is a relation, not a deterministic map on residues.

Theorem 2.1 identifies this graph with binary words of length k under deletion of the first bit and appending a freely chosen last bit. The relabeling Q_k records the first k input parities as an integer with the earliest parity as its low bit. Theorem 3.1 gives the infinite 2-adic version. **Notation warning:** these authors call Q (not its inverse) Phi. Do not substitute one paper's Phi for the other's. At k=6, Q_6(5)=17 and Q_6(17)=37, so the encoding need not equal its inverse.

### Worked example and why finite graphs do not settle Collatz

At k=3 the parity encoding of residues 0 through 7 is respectively 0, 5, 2, 3, 4, 1, 6, 7. For residue 0, T(0)=0 and T(8)=4; the same residue has two possible successors, even though each concrete integer has only one. On the binary graph a walk of exactly k steps can join any ordered pair of vertices: simply append the k bits of the desired destination. This provides no bound on integer stopping time. For example, the finite graph admits an infinite walk with every parity bit zero, but a positive integer cannot stay even forever under halving. The only 2-adic start with that full parity sequence is zero.

There is also a precise finite realization statement: every length-L parity word fixes one class modulo 2^L, hence has positive integer representatives. Compatibility for **all** L selects a 2-adic start; the finite representatives need not stabilize at a positive integer. Compare the existing [finite parity word derivation](../topics/finite-parity-words.md#4-why-every-word-occurs-on-exactly-one-residue-class), which works for a broader fixed forcing word. The present classical example does not depend on that forcing program.

### Small exact reproduction activity

The following standard-library Python example constructs the arithmetic edges separately from the parity-word edges, checks that the labels are a permutation, then compares the complete successor sets. It illustrates the finite theorem and the notation trap without attempting to prove convergence.

```python
def T(n):
    return (3*n + 1)//2 if n % 2 else n//2

def Q(n, k):
    q = 0
    for j in range(k):
        q += (n % 2) << j
        n = T(n)
    return q

vertices = edges = 0
for k in range(1, 13):
    m = 1 << k
    labels = [Q(r, k) for r in range(m)]
    if len(set(labels)) != m:
        raise ValueError("not a permutation")
    for r in range(m):
        arithmetic = {labels[T(r) % m], labels[T(r+m) % m]}
        shift = labels[r] >> 1
        if arithmetic != {shift, shift + m//2}:
            raise ValueError((k, r))
        vertices += 1
        edges += len(arithmetic)
if Q(5, 6) != 17 or Q(17, 6) != 37:
    raise ValueError("orientation control failed")
if T(0) % 8 == T(8) % 8:
    raise ValueError("residue ambiguity control failed")
print(vertices, edges)  # 8190 16380
```

Evidence: equivalent exact-integer BigInt arithmetic was executed in an independent review session for k=1 through 12: 8,190 vertices and 16,380 edges agreed, including both controls. The included Python example was subsequently executed and printed 8190 16380, agreeing with that replay. This is an AI-assisted finite replay and source-statement reading, not a new theorem, human review, Lean verification or a bound on integer trajectories.

Optional first contribution: derive the two-successor formula, explain the 2-adic versus positive integer distinction in your own words, or locate an existing formal proof of the finite statement before proposing new Lean work. No submission or tool installation is required to try the example.

## Computational barriers — Stuart A. Kurtz and Janos Simon

[The undecidability of the generalized Collatz problem](https://doi.org/10.1007/978-3-540-72504-6_49), TAMC 2007, 542–553; publisher abstract inspected.

The authors show Pi^0_2-completeness for their specified generalized decision problem. This is a classification of a family of instances; it says nothing by itself about the truth or provability of the single fixed classical map. Review the actual generalization and reduction before using it as a limitation on a proposed algorithm.

## String rewriting — Emre Yolcu, Scott Aaronson and Marijn J. H. Heule

[An automated approach to the Collatz conjecture](https://doi.org/10.1007/s10817-022-09658-8), Journal of Automated Reasoning 67 (2023), Article 15; published abstract inspected.

They construct a mixed binary/ternary string-rewriting system whose termination is equivalent to Collatz convergence. They also prove that a particular earlier unary rewriting system cannot have a natural matrix-interpretation termination proof, including dependency pairs. Automated proofs of several weakened problems are established, but the original conjecture is not. The barrier is restricted to the specified proof method and representation; it is not a universal impossibility of ranking functions.

For an exact source-pinned proof replay, see the [mixed-base rewriting certificate lab](rewriting-certificate-lab.md). It checks ten published natural/arctic matrix witnesses and distinguishes relative-top termination from full termination.

## Polynomial analogues — Gil Alon, Angelot Behajaina and Elad Paran

[On the stopping time of the Collatz map in F_2[x]](https://doi.org/10.1016/j.ffa.2024.102473), Finite Fields and Their Applications 99 (2024), Article 102473; preprint [arXiv:2401.03210](https://arxiv.org/abs/2401.03210). Published bibliographic metadata and preprint v1 Theorem 1.1 inspected.

For the polynomial map of that paper the authors improve the general stopping-time upper bound to order degree^(3/2). They also exhibit arbitrarily long arithmetic progressions in certain sequences of stopping times. No corresponding integer bound follows.

Angelot Behajaina and Elad Paran, [The Collatz map analogue in polynomial rings and in completions](https://doi.org/10.1016/j.disc.2024.114273), Discrete Mathematics 348 (2025), Article 114273. Preprint v2 Theorems 1.1, 1.2 and 1.4 were inspected. The positive-characteristic polynomial result and the cycle-count results in completions are distinct statements. It additionally describes eventually periodic formal power series and cycle counts over finite coefficient rings. This is eventual periodicity in the named algebraic domain, not reachability of 1 for arbitrary positive integers or arbitrary ring maps.

## Generalized almost-bounded orbits

Felipe Gonçalves, Rachel Greenfeld and Jose Madrid, [Indiana University Mathematics Journal 74 (2025), 1–46](https://doi.org/10.1512/iumj.2025.74.60034): the exact parameters and logarithmic-density conclusion in the [preprint v2 Theorem 1.3](https://arxiv.org/abs/2111.06170v2) are now summarized in [Polynomial and generalized maps](polynomial-and-generalized.md). Do not extend the theorem to arbitrary multipliers or replace its measure by natural density. The full final-version proof remains to be audited. See [current work](current-work.md) for related 2026 manuscript leads.

## Review tasks not dictated by local research

Reconstruct the exact congruence-graph definition and the Phi orientation; compare the finite graph and the positive integer realization constraint. Read the actual polynomial-map definitions and compare their termination arguments with integer arguments, without assuming equivalence. Recover the full generalized-map parameter conditions and rewriting theorem statements in their final versions. Identify existing external formalization artifacts before proposing new proof-assistant work. 

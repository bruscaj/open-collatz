# Exact short-period all-phase reset census (Issue #16)

**Status:** AI-assisted written reduction and exhaustive exact-integer computation; not Lean-formalized or independently human-reviewed. This is a bounded contribution to [#16](https://github.com/bruscaj/open-collatz/issues/16), based on upstream commit `de3d64a09fa3031ec3ce967fe72804fd4cf0cea5`. It is independent of the seven-step capture, modulo-9 hitting-time and classical ternary mixing contributions.

## Model and result

Use the shortcut map S(n)=n/2 for even n and (3n+1)/2 for odd n. At phase i the update is n' = S(n)+d_i, with cyclic phase advancement. Consider all nonzero conservative admissible integer forcing words of **primitive period** p. The existing [foundations, Proposition "Binary height and positive coordinates"](../../papers/periodic_forcing/tex/foundations.tex) give the unique nonconstant cyclic binary height h with d_i=h_(i+1)-h_i, the same primitive period, safe domain n>=h_i, and positive-coordinate conjugacy. We use the exact reset criterion in the [all-phase synchronization theorem](../../papers/periodic_forcing/tex/synchronization.tex): a phase-indexed closed response b_i in {0,1,2} containing zero, and one full lap from every positive seed 1..N and from zero when safe at every phase, ending at b_i. We do not restrict p to odd primes unless explicitly stated.

The following are exact minima, **within this criterion**, not just upper bounds.

| N (positive seeds 1..N, plus safe zeros) | Least primitive p | Least odd prime primitive p |
|---:|---:|---:|
| 1 | 12 | 17 |
| 2 | 12 | 17 |
| 3 | 19 | 19 |
| 4 | 19 | 19 |
| 5 | 21 | 23 |
| 6 | 23 | 23 |

No qualifying primitive period p<=24 resets N=7. The extension below settles N=7 through 10. These are one-lap reset minima with the specified base response, **not** minima for eventual synchronization, a different reference set, unsafe zero launches or unrestricted forcing.

## Why the finite search is complete

1. The cited height theorem identifies every eligible forcing word with exactly one nonconstant binary cyclic word and preserves primitive period. Rotation just relabels phases, so checking one lexicographically least representative of each primitive rotation class is exhaustive. Period 1 is impossible for nonconstant heights. The literal C++ checker scans every binary word with a leading zero, excluding the zero word, and retains a word exactly when all its p-1 nonidentity rotations are strictly larger. This rejects every nonprimitive word and duplicate rotation.
2. For any fixed height word and N>=1 the required launch set at phase i is precisely the finite integer interval [h_i,N]. In particular, the minimal safe input h_i is always included. Thus the only possible target at phase i is b_i=F_i^p(h_i), uniquely determined with no search over responses. Check b_i in {0,1,2}, at least one b_i=0, the phase-correct cycle equation S(b_i)+d_i=b_(i+1), and equality for every launch. Safety follows from the invariant n>=h_i: for h_i=0 the ordinary shortcut map is nonnegative; for h_i=1 it maps positive inputs to positive outputs. Consequently n'=S(n)+h_(i+1)-h_i>=h_(i+1).
3. If the cycle conditions fail or a seed in [h_i,1] fails, no N>=1 works. Output capacity 0 in this case (sentinel, not a statement about N=0). Otherwise test successive physical seeds n=2,3,... at every phase. At the first failed seed n, the capacity is exactly n-1, because the intervals are nested. This is a finite algorithm: a height-zero phase exists, and each forced step has at most two integer preimages (at most one for each parity). Hence a p-lap has at most 2^p preimages of one target, so N+1<=2^p. Failure must occur at or before n=2^p.
4. The C++ implementation uses direct physical arithmetic. For its allowed p<=25 and tested n<=2^p, nonnegative steps obey n'+2<=2(n+2). Hence n_j+2<=2^p(2^p+2)<2^51+1 and forming 3n+1 fits signed 64 bits with ample room. The Python implementation independently enumerates primitive binary necklaces by prefix-period recursion, evaluates the conjugate maps T(z)=S(z) and U(z)=S(z-1)+1, checks closures in that coordinate, and uses unbounded integers. For each p, it also checks that the number of necklaces times p equals the number of primitive rooted binary words, computed by subtracting shorter periods from 2^p.

## Exact census

The maximum feasible N at each length is recorded below; 0 means no N>=1 satisfies the criterion. The nonmonotonicity of the per-period maxima is real because primitive period is prescribed. Each row counts rotation classes, not displayed rooted words.

| p | Primitive rotation classes | Max N | Classes attaining maximum |
|---:|---:|---:|---:|
| 2 | 1 | 0 | — |
| 3 | 2 | 0 | — |
| 4 | 3 | 0 | — |
| 5 | 6 | 0 | — |
| 6 | 9 | 0 | — |
| 7 | 18 | 0 | — |
| 8 | 30 | 0 | — |
| 9 | 56 | 0 | — |
| 10 | 99 | 0 | — |
| 11 | 186 | 0 | — |
| 12 | 335 | 2 | 2 |
| 13 | 630 | 0 | — |
| 14 | 1,161 | 2 | 5 |
| 15 | 2,182 | 2 | 2 |
| 16 | 4,080 | 2 | 25 |
| 17 | 7,710 | 2 | 16 |
| 18 | 14,532 | 2 | 78 |
| 19 | 27,594 | 4 | 1 |
| 20 | 52,377 | 4 | 4 |
| 21 | 99,858 | 5 | 1 |
| 22 | 190,557 | 4 | 18 |
| 23 | 364,722 | 6 | 1 |
| 24 | 698,870 | 6 | 5 |

The full capacity histogram and lexicographically first maximizing height in each row are in [expected.txt](expected.txt). Both implementations produced the same 23 rows, totaling 1,465,018 distinct primitive rotation classes.

Representative witnesses (heights and physical response in chronological phase order; d_i is obtained by cyclic differencing):

| p | N | Height h | Response b |
|---:|---:|---|---|
| 12 | 2 | `000010100101` | `121220112201` |
| 17 | 2 | `00000010100101101` | `12121220112201201` |
| 19 | 4 | `0000101000010110111` | `1212201121220120121` |
| 21 | 5 | `001011100101111111101` | `122012112201212121201` |
| 23 | 6 | `00000010001000011101101` | `12121220001121221201201` |

For example for p=12, N=2 the impulse word is (0,0,0,1,-1,1,-1,0,1,-1,1,-1); at phase 1 the next seed 3 ends at 8 instead of b_1=2, so this witness cannot reset N=3. The checkers verify all launch phases and all safe inputs, not only the listed witnesses. Each nonzero word is primitive by enumeration; since d_i=b_(i+1)-S(b_i), a scalar response of smaller period would imply a smaller period for d, so each witness has least scalar period p. The exhaustive rows below the first success for each N establish the stated minima, including the restriction to odd primes when applicable.

## Reproduce

From repository root, with Python 3.10+ and a C++17 compiler:

```sh
mkdir -p /tmp/oc-sync16
g++ -std=c++17 -O3 -Wall -Wextra -Werror certificates/all_phase_reset_census/census.cpp -o /tmp/oc-sync16/census
/tmp/oc-sync16/census 24 > /tmp/oc-sync16/cpp.txt
python3 certificates/all_phase_reset_census/check.py --max-period 24 > /tmp/oc-sync16/python.txt
diff -u /tmp/oc-sync16/cpp.txt /tmp/oc-sync16/python.txt
diff -u certificates/all_phase_reset_census/expected.txt /tmp/oc-sync16/cpp.txt
```

Both commands were executed in an isolated Linux workspace with Python 3.12.16 and GCC 14.2.0; both diffs were empty. The Python recursion's count check passed at all lengths. A separate literal phase-by-phase simulation also checked the response and every required input of the five table witnesses and found a failing seed N+1 for each. No floating-point values or probabilistic samples enter the census. The complete repository build, full release CI, Lean verification and third-party mathematical review have not been performed for this result.

## Attribution and next step

- Prior work: Open Collatz contributors, the cited foundations and synchronization theorem, source pinned above. The finite census is an extension of the question explicitly posed in #16; it does not re-prove the source's asymptotic existence result. We checked the current issue, its comments, relevant PR titles and the public repository manifest for overlap; this is not a comprehensive literature novelty claim.
- Submitter: soRaX-dot-curiou5. OpenAI ChatGPT assisted with the reduction, both programs, tests and drafting; no separate human reproduction or review is claimed. Proposed evidence for review, not a status change to an accepted theorem.
- Remaining work: improve the exact search or use a structural lower bound for N>=11, and independently review the enumeration and target criterion. The parent issue remains open; ordinary Collatz convergence and the seven-step capture problem are unaffected.


## Extension: five exact capacity problems for periods 25 through 29

Using the same launch set, phase convention and closed response as above,
maximize capacity separately for each primitive period. Counts are up to
rotation. The earlier expected.txt covers periods 2 through 24 only.

| Period | Primitive classes | Maximum N | Maximizers |
|---:|---:|---:|---:|
|25|1,342,176|6|9|
|26|2,580,795|8|1|
|27|4,971,008|8|10|
|28|9,586,395|10|4|
|29|18,512,790|10|2|

Consequently the least primitive periods for N=7,8,9,10 are respectively
**26,26,28,28**. If restricted to odd primes all four minima are **29**.
Indeed, capacity is monotone in the required interval by inclusion.
The previous maximum through period 24 is six, and the rows above
exclude every shorter eligible period and give attaining witnesses.
No period through 29 works for N=11.

### Finite proof and reproduction

For each period the lower bound follows by replaying the displayed witness.
The upper bound uses the exhaustive rotation and forced-response argument
above. In the physical scan extend the period guard to 29. For seeds
through 2^29 the height plus three grows by at most a factor 3/2 per tick,
so even tripled intermediates fit signed 64-bit arithmetic. The 29-bit
words and shifts fit the existing types. Run from this directory:

```sh
sed 's/maxp>25/maxp>29/' census.cpp > /tmp/reset29.cpp
g++ -std=c++17 -O3 /tmp/reset29.cpp -o /tmp/reset29
/tmp/reset29 29 > /tmp/physical29
```

The extension run used a parallel outer scan for 25–29 with synchronized
histogram updates and lexicographic tie breaking. The serial command above
reproduces the same enumeration. Each line gives period, class count,
maximum, multiplicity, least maximizing height word and capacity histogram.

```text
25 1342176 6 9 0000000100100010010001001 0:1336506,1:993,2:4455,4:188,5:25,6:9,
26 2580795 8 1 00010011100110100111001001 0:2567095,1:2813,2:10348,4:424,5:53,6:61,8:1,
27 4971008 8 10 000000000100111010000101001 0:4950388,1:3664,2:15865,4:850,5:131,6:100,8:10,
28 9586395 10 4 0000000000101001110010010001 0:9539926,1:8894,2:35158,4:1794,5:270,6:325,8:24,10:4,
29 18512790 10 2 00001000100100010010011111101 0:18439495,1:12625,2:55715,4:3680,5:592,6:628,8:53,10:2,
```

A second computation uses the positive coordinate z=n+1−h and a recursive
binary necklace generator. At each position it copies the current period
or increases the copied bit and resets the candidate period to the entire
new prefix. This is the binary prenecklace recurrence, retaining only
full-period leaves. Completeness can also be checked by the primitive
word counts: p times the class count equals 2^p minus the primitive
word counts at every proper divisor, including two constant words at 1.
These identities passed through 29. The independent physical scan
directly tests every rotation without relying on that recurrence.

In the second computation a trajectory starts at z=n+1−h and a tick
sends z to (m z + z mod 2)/2 with m=3 when z mod 2 equals h and 1
otherwise, by substitution. The response test converts back via n=z+h−1.
The abort at seed 12 makes an underestimated search bound fail loudly.
No abort occurred. Save the following as /tmp/positive29.cpp and run
with GCC 14.2 or compatible C++17:

```sh
g++ -std=c++17 -O3 /tmp/positive29.cpp -o /tmp/positive29
/tmp/positive29 > /tmp/check29
diff -u /tmp/physical29 /tmp/check29
```

```cpp
#include <iostream>
#include <map>
#include <string>
#include <algorithm>
#include <cstdlib>
int h[64], p;
long long tick(long long z,int i){
    return ((z%2==h[i]?3:1)*z+z%2)/2;
}
long long lap(int i,int n){
    long long z=n+1-h[i];
    for(int j=i;j<i+p;++j) z=tick(z,j);
    return z;
}
int capacity(){
    long long b[30];
    bool zero=false;
    for(int i=0;i<p;++i){
        b[i]=lap(i,h[i]);
        if(b[i]+h[i]>3 || lap(i,1)!=b[i])return 0;
        zero |= b[i]+h[i]==1;
    }
    if(!zero)return 0;
    for(int i=0;i<p;++i)
        if(tick(b[i],i)!=b[(i+1)%p])return 0;
    for(int n=2;n<=12;++n)
        for(int i=0;i<p;++i)
            if(lap(i,n)!=b[i])return n-1;
    std::abort(); // no silent truncation
}
std::map<int,int> hist;
int total,best;
std::string witness;
void gen(int i,int d){
    if(i==p){
        if(d!=p)return;
        std::copy(h,h+p,h+p);
        int c=capacity();
        ++hist[c]; ++total;
        if(c>best){
            best=c;witness.clear();
            for(int j=0;j<p;++j)witness+=char('0'+h[j]);
        }
        return;
    }
    h[i]=h[i-d]; gen(i+1,d);
    if(!h[i-d]){h[i]=1;gen(i+1,i+1);}
}
int main(){
    for(p=2;p<=29;++p){
        total=0;best=-1;hist.clear();h[0]=0;gen(1,1);
        std::cout<<p<<" "<<total<<" "<<best<<" "<<hist[best]<<" "<<witness<<" ";
        for(auto [k,v]:hist)std::cout<<k<<":"<<v<<",";
        std::cout<<std::endl;
    }
}
```

The positive-coordinate output matched the existing 2–24 receipt and
the five new physical rows exactly, including witnesses and histograms.
AI-assisted finite proof and checks, no Lean or independent human audit.
The scope remains the stated one-lap reset criterion under #16.

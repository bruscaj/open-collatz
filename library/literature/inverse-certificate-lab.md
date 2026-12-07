# Classical inverse-tree growth: a reproducible certificate laboratory

**Purpose:** a small independent mathematics activity and a source-linked frontier reading route. It reproduces elementary instances of a classical published framework. The recent results discussed below are external reports, not verified Open Collatz claims. Material AI assistance was used for exposition, code and the review checklist; no independent human or Lean review is claimed.

## Why this direction matters

Let T(n)=(3n+1)/2 for odd n and n/2 for even n. For a positive target a, let pi_a(X) count the positive starts at most X that ever reach a under T. Krasikov and Lagarias, *Bounds for the 3x+1 problem using difference inequalities* (Acta Arithmetica 109, 2003, 237–258; [arXiv version](https://arxiv.org/abs/math/0205002v1)), Theorems 2.2 and 6.1, prove a lower bound X^0.84 for fixed a not divisible by 3 at sufficiently large X. Their Section 6 asks about the limiting optimal exponent of this particular family of finite linear programs. The lower bound is not density one or all-seed capture.

The recent computational and formalization work is an independent reason to revisit this direction. See [current external work](current-work.md) and the [source-specific comparison](inverse-frontier-review.md). The experiment here is intentionally much smaller than their large certificates.

## A small finite feasibility problem

At precision k>=2 use one positive weight c_m for each m=2 mod 3 modulo P=3^k. For a residue t modulo H=3^(k-1) with t=2 mod 3 put B(t)=min(c_t,c_(t+H),c_(t+2H)), reducing indices modulo P. Fix gamma>0 with gamma<=1 and define A=2^(-2gamma), D=(3/4)^gamma, E=(3/2)^gamma. The three principal rows of the Krasikov–Lagarias program, after replacing auxiliary variables by the largest allowed lift minima (equation (2.15)), are

    c_m <= A c_(4m) + D B((4m-2)/3),   m = 2 mod 9;
    c_m <= A c_(4m),                   m = 5 mod 9;
    c_m <= A c_(4m) + E B((2m-1)/3),   m = 8 mod 9.

All row indices are integers in the declared residue sets. The objective bound is just max(c_m) after normalizing min(c_m)>=1. At k=2 there are only three variables. Try finding weights by hand for gamma=0.4, or ask a partner to search numerically.

One useful distinction: these are inequalities for a finite weight vector, not an inductive proof that all positive integers reach 1. The original counting-function inequality has an advanced argument at residue 8 mod 9. The theorem of Krasikov and Lagarias is what justifies using a feasible vector. Do not replace its proof with naive induction in the scale argument.

## Exact certification, separate from searching

The routine below searches for a vector with a positive margin using damped normalized iteration, inspired by the monotone homogeneous formulation in M. Sharpe's [2026 manuscript](https://github.com/msharpe248/collatz/blob/ec8174b567d5cab4960024782210b5f5db02bd3a/paper/klbound.tex). It then discards all floating-point evidence: for rational gamma=p/q, obtain rational lower bounds on A,D,E with denominator V using exact integer root bisection. For example u/V<=A follows from u^q 2^(2p)<=V^q. The other two root tests compare with 3^p/2^(2p) and 3^p/2^p. Substitute these smaller positive coefficients and a scaled integer vector into every row, multiplying by V. A passing vector certifies the original feasibility inequalities. A failed search is not proof of infeasibility.

Fresh run results (deliberately below the published Table 2 levels):

| k | Principal rows | Feasible gamma | Search sweeps | Minimum scaled integer slack |
| ---: | ---: | ---: | ---: | ---: |
| 2 | 3 | 43/100 | 5 | 632568362142836130 |
| 3 | 9 | 60/100 | 19 | 20524965553119536 |
| 4 | 27 | 68/100 | 17 | 211725504687802550 |
| 5 | 81 | 73/100 | 28 | 78134040746698520 |
| 6 | 243 | 76/100 | 42 | 5775986565537740 |
| 7 | 729 | 78/100 | 37 | 4517859589670465 |
| 8 | 2,187 | 80/100 | 43 | 13420793193559139 |

All 3,279 principal rows passed. Repeating each vector on its three finer lifts checked another 9,837 rows, illustrating the published lifting property. Seven mutations that made the residue-5 row weight excessively large were correctly rejected. These are exact feasibility checks for small instances, not a replay of the entire 2003 proof or a new bound record. The numerical iteration counts can vary with implementation; the integer checks determine whether the produced vector is valid.

Run the following self-contained Node.js code. The search and exact checker share the row indexing, so a useful independent exercise is to implement the checker directly over residue representatives rather than reuse the indexing function.

```js
function experiment(){
 const V=10n**12n,scale=10n**8n,mod=(x,m)=>((x%m)+m)%m;
 function bound(num,den,q){let lo=0n,hi=2n*V,R=V**q*num;if(hi**q*den<=R)throw Error("upper bracket");while(hi-lo>1n){let t=(lo+hi)/2n;if(t**q*den<=R)lo=t;else hi=t;}if(lo**q*den>=R)throw Error("expected strict lower coefficient");return lo}
 function rows(k){let P=3**k,H=P/3;return Array.from({length:H},(_,i)=>{let m=3*i+2,r=m%9,j=(mod(4*m,P)-2)/3;let t=r===5?null:mod(r===2?(4*m-2)/3:(2*m-1)/3,H);let lifts=t===null?[]:[t,t+H,t+2*H].map(x=>(x-2)/3);if(!Number.isInteger(j)||j<0||j>=H||lifts.some(x=>!Number.isInteger(x)||x<0||x>=H))throw Error("index");return {j,r,lifts}})}
 // Verification uses only exact integers; no reference to the floating candidate history.
 function verify(rr,C,u,v,w){if(C.length!==rr.length||C.some(c=>typeof c!=="bigint"||c<scale))return null;let slack=null;for(let i=0;i<rr.length;i++){let {j,r,lifts}=rr[i],s=u*C[j]-V*C[i];if(r!==5)s+=(r===2?v:w)*lifts.map(t=>C[t]).reduce((a,b)=>a<b?a:b);if(s<0n)return null;if(slack===null||s<slack)slack=s;}return slack;}
 let out=[],lifted=0,hostile=0;
 for(let [k,p,q] of [[2,43,100],[3,60,100],[4,68,100],[5,73,100],[6,76,100],[7,78,100],[8,80,100]]){
 let rr=rows(k),g=p/q,aa=2**(-2*g),bb=(3/4)**g,cc=(3/2)**g,apply=x=>rr.map(({j,r,lifts})=>aa*x[j]+(r===5?0:(r===2?bb:cc)*Math.min(...lifts.map(t=>x[t]))));let x=Array(rr.length).fill(1),iters=0,ratio=0;
 for(;iters<12000;iters++){let y=apply(x);ratio=Math.min(...y.map((v,i)=>v/x[i]));if(ratio>1+1e-8)break;let z=x.map((v,i)=>(v+y[i])/2),m=Math.min(...z);x=z.map(v=>v/m);}
 if(iters===12000)throw Error("search failed");
 let pp=BigInt(p),qq=BigInt(q),u=bound(1n,2n**(2n*pp),qq),v=bound(3n**pp,2n**(2n*pp),qq),w=bound(3n**pp,2n**pp,qq),C=x.map(t=>BigInt(Math.max(Number(scale),Math.floor(t*Number(scale)))));
 let slack=verify(rr,C,u,v,w);if(slack===null)throw Error("certificate failed");
 let liftedC=[...C,...C,...C],rr1=rows(k+1);if(verify(rr1,liftedC,u,v,w)===null)throw Error("lift failed");lifted+=rr1.length;
 let bad=[...C];bad[1]=100n*C.reduce((a,b)=>a>b?a:b);if(verify(rr,bad,u,v,w)!==null)throw Error("hostile mutated vector accepted");hostile++;
 out.push({k,exponent:`${p}/${q}`,classes:rr.length,iterations:iters,coefficients:[u,v,w].map(String),denominator:String(V),min_slack:String(slack),max_weight:Math.max(...C.map(Number))/Number(scale),small_vector:k===2?C.map(String):undefined});}
 return {status:"PASS",out,total_rows:out.reduce((s,r)=>s+r.classes,0),lifted_rows:lifted,hostile_vectors_rejected:hostile};
}
console.log(JSON.stringify(experiment(), null, 2));
```

## What a group could actually investigate

1. Read the original equations and verify one indexing convention and the advanced-term issue.
2. Implement a second checker using literal class representatives; compare the lifted certificate and intentionally invalid vectors.
3. Try a better numerical search or smaller integer certificates at the same levels, separating efficiency from a mathematical improvement.
4. Map the small exact feasibility theorem to an existing formalization; avoid redoing a theorem already checked elsewhere. A proof of the asymptotic limit of the optimal rates would be a major result about this method, but it is not a realistic starter-task acceptance criterion.

The published limiting-rate question is interesting because a proof that the feasible rates approach 2 would give lower counts with every exponent strictly below 1. Even this would not imply natural-density-one convergence or exclude a single exceptional orbit. Check [the independent literature](README.md), [the review notes](inverse-frontier-review.md) and the [public-value portfolio](../../docs/research-priorities.md) before choosing a further target. Share only genuinely useful corrections, experiments or new results; a completed learning exercise does not require a PR.

For the next mathematical level, see the [draft finite spectral and stationary-law investigation](../../research/investigations/classical-kl-spectrum.md). It contains upper as well as lower certificates and a source-specific proof reconstruction; it does not establish the limiting conjecture.

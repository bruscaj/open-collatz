# Classical Krasikov–Lagarias finite spectra and the averaged ternary law

**Research draft for mathematical and literature review.** No proof of the limiting-rate conjecture, record exponent, new Lean proof, independent human review or priority claim. Material AI assistance was used for derivation, exposition and code. The finite spectral argument is a reconstruction using standard nonlinear Perron–Frobenius methods; the quantitative stationary comparison below is a candidate analysis to compare with independent work. This is an investigation, not an accepted local claim.

**Later literature and proof update:** read the [critical-profile continuation](classical-kl-critical-repair.md). It identifies the independent October 2026 conditional limiting-rate manuscript (and higher numerical research leads) and derives a candidate shorter critical-only implication. Do not regard the limiting-rate question as unaddressed in contemporary literature.

**Dependency continuation:** the [marginal atom-floor reconstruction](classical-kl-atom-floor.md) reviews the external premise for the critical-profile repair and supplies a written route from published mixing. This is a reconstruction of existing independent research, not priority for the limiting-rate conclusion.

## 1. Source scope and precise target

The source is I. Krasikov and J. C. Lagarias, *Bounds for the 3x+1 problem using difference inequalities*, Acta Arithmetica 109 (2003), 237–258, [arXiv v1](https://arxiv.org/abs/math/0205002v1), pp. 4–5, 17–18. The 1995 Applegate–Lagarias [second density-bound paper](https://dept.math.lsa.umich.edu/~lagarias/doc/applegateII.pdf), section 4, already discusses strict increase in precision and the limiting-rate conjecture. The 2003 source asks about attainment of the supremum and equality of principal rows; this note supplies an elementary cone-map reconstruction, not a claim of historical priority. Nonlinear eigenvalue formulations are also explicit in M. Sharpe's [2026 manuscript](https://github.com/msharpe248/collatz/blob/ec8174b567d5cab4960024782210b5f5db02bd3a/paper/klbound.tex) and P. Nikpour and M. Rabbani's [2026 preprint record](https://doi.org/10.2139/ssrn.7239062). The latter's abstract reports a link with the Syracuse random variable and a computational exponent 0.914947; its full manuscript was not retrieved, so compare the derivations before claiming any new contribution. For background see B. Lemmens and R. Nussbaum, *Nonlinear Perron–Frobenius Theory* (2012), [chapter 5](https://doi.org/10.1017/CBO9781139026079.006).

For k>=2, let S_k be the classes m=2 mod 3 modulo P=3^k, H=P/3, N=3^(k-1). For t=2 mod 3 modulo H write B(c,t)=min_(j=0,1,2)c_(t+jH). Put gamma=log_2 lambda in [0,1], A=2^(-2gamma), D=(3/4)^gamma and E=(3/2)^gamma. Eliminating the auxiliary variables as in equation (2.15) gives F=F_(k,gamma):

    F(c)_m = A c_(4m) + D B(c,(4m-2)/3)   if m=2 mod 9
             A c_(4m)                    if m=5 mod 9
             A c_(4m) + E B(c,(2m-1)/3)   if m=8 mod 9.

Use canonical representatives before the division by 3, reducing modulo H after division. Feasibility means a strictly positive c with c<=F(c) coordinatewise. Homogeneity permits rescaling min(c)=1. The target is gamma_k=sup{gamma: feasible}; the source's open asymptotic question is whether gamma_k→1. Theorem 2.2 and the conversion to orbit-ancestor counts remain external published dependencies, not new proofs in this note.

## 2. Finite eigenvalue and sharpness within this inequality system

Multiplication by 4 permutes S_k as a single cycle: v_3(4^(3^s)-1)=s+1 by the binomial identity and induction, so 4 generates the subgroup of units congruent to 1 mod 3, which acts freely transitively on S_k. F is continuous, monotone, homogeneous and dominates A times this coordinate permutation.

On the closed simplex of nonnegative vectors of sum one, normalization F(c)/sum F(c) is continuous because the denominator is at least A>0. Brouwer's fixed-point theorem yields a nonnegative eigenvector with sum one. A zero entry in it forces the entry at 4m to be zero by the shrink term; cycling gives a contradiction. Hence it is strictly positive. Denote its eigenvalue by r_k(gamma).

For every positive w, the min and max of F(w)_m/w_m enclose r_k(gamma): compare w with an eigenvector at a coordinate of maximal or minimal ratio, using monotonicity and homogeneity. This also implies uniqueness of the eigenvalue. For two positive eigenvectors of this same eigenvalue take the largest ratio R between them. At a coordinate attaining R, the two equalities and the positive shrink coefficient force equality of the ratio at 4m. The remaining min term is monotone, so cannot cancel a strict shrink inequality. Propagating around the permutation proves proportionality. The same argument shows that if w<=F(w) with one strict row then r>1: otherwise comparison at a maximizing ratio forces r=1, equality at that row and every row in the cycle. Likewise a positive supervector w>=F(w) with one strict row gives r<1.

It follows that feasibility is equivalent to r>=1. Eigenvalues are continuous in gamma: use the uniform positive coefficient A, the row-ratio bounds at the all-ones vector, and subsequences of normalized eigenvectors as gamma varies. Any limit is again a positive eigenvector, hence has the unique eigenvalue at the limit parameter.

For 0<gamma'<gamma, write t=gamma'/gamma. A feasible vector gives F_(gamma')(c^t)>=(F_gamma(c))^t>=c^t, using (a+b)^t<=a^t+b^t and the commutation of positive powers with the minimum. Strictness holds in the two-term rows. Thus feasibility at gamma implies strict feasibility below it. At gamma=0 the all-ones vector is a subsolution with strict two-term rows, so r>1.

For the upper endpoint sum the rows. For each of the two nonempty grow cases the map m→(am-b)/3 modulo H is bijective onto S_(k-1): for m=9j+2 or 9j+8 the expressions are 12j+2 or 6j+5, respectively. Also 4m permutes S_k. Thus for a probability vector c define L_k(c)=1-3 sum_(t in S_(k-1)) B(c,t). This nonnegative quantity measures the loss from replacing the average of each triple by its minimum. At any gamma,

    sum F(c) = s - ((D+E)/3) L_k(c),     s=A+(D+E)/3.

At gamma=1, s=1, and an eigenvalue r=1 would force L=0. Then c is a lift of a coarser vector, constant on each triple. More generally, no eigenvector of F at any gamma can be flat on all triples: if c lifts h, for k>=3 take the minimum of the eigen-equations over the three lifts of a fixed source m. The shrink values are identical and the grow targets run through the three lifts of the coarser divided target. This gives the eigen-equation for h at level k-1. Equality of all fine rows moreover forces h to be flat on every coarser triple, using the surjective m=2 mod 9 grow targets. Iterating reduces to k=2 and a constant vector, impossible since a one-term row and a two-term row have different ratios. Consequently r_k(1)<1. Continuity gives a feasible optimum gamma_k in (0,1) with r=1; its positive eigenvector attains all principal inequalities as equalities. All optimal feasible vectors are proportional, because strict slack would imply r>1.

Lifting the level-k eigenvector to level k+1 gives a subsolution at gamma_k. At least one grow row is strict, since the old vector cannot be flat on every triple (the same surjection argument). The comparison lemma and continuity give gamma_(k+1)>gamma_k. This proves strict finite increase, not convergence to one.

At a fixed k the exponential functions c_m 2^(gamma_k y) solve the abstract difference-inequality system (after rescaling for the positivity convention y>=0) with equality at y>=2. This supplies the optimality witness for the growth exponent extracted from that abstract positive monotone system, as suggested in the 2003 discussion. It does not bound the actual inverse-ancestor counting functions from above or imply that these are exponential functions.

## 3. A probability-law comparison independent of precision

Replace each minimum B with the arithmetic mean of the three lifts, producing a linear operator M_(k,gamma) with F(c)<=M c. Its column sums all equal s. After division by s this is a Markov operator on column probability vectors. Equivalently push each j in S_k forward with probabilities (A,D/3,E/3)/s under the three maps

    S(j)=j/4,   G(j)=(3j+2)/4,   H(j)=(3j+1)/2  (mod 3^k).

Here H(j) is a map name, not the earlier modulus H. Fractions mean multiplication by the corresponding inverse of 2 or 4 modulo 3^k. To verify the equivalence, the first map contributes only at 4m=j. The second contributes at m=2 mod 9 from the three solutions of 3j+2=4m modulo P, and the third at m=8 mod 9 from the solutions of 3j+1=2m. The maps commute with reduction to lower ternary precision, so their Markov laws do too.

At gamma=1 the probabilities are 1/4, 1/4, 1/2. Let Q_j be this Markov operator at level j, and mu_j its stationary law. The law exists by compactness of the finite simplex and Cesaro averaging. Two initial states can use exactly the same independent letter choices. They start equal modulo 3, every G or H increases their shared congruence depth by at least one, and S preserves it. After j-1 contracting letters they coincide. Hence for a signed zero-mass vector v,

    ||Q_j^t v||_1 <= Pr(Bin(t,3/4)<j-1) ||v||_1.

For example write v as its positive and negative parts of equal mass and couple their normalized initial distributions. The bound implies uniqueness of mu_j and consistency under projection. Summing the binomial tails gives the expected waiting time (j-1)/(3/4). Telescoping Q_j^t x→mu_j therefore gives for any probability vector x on S_j

    ||x-mu_j||_1 <= (4(j-1)/3) ||x-Q_j x||_1.          (A)

For a normalized feasible c at precision k and parameter gamma, M c>=c, so its excess mass is s-1>=0. With R=M/s, the triangle inequality yields ||c-Rc||_1<=2(s-1)/s. Projecting by summing all finer lifts preserves probability and cannot increase the norm. Denote the projected vector by c_j (2<=j<=k), and let

    Delta(gamma)=|A/s-1/4|+|D/(3s)-1/4|+|E/(3s)-1/2|.

Since the three pushforwards are stochastic, ||R_j c_j-Q_j c_j||_1<=Delta. Combining with (A),

    ||c_j-mu_j||_1 <= (4(j-1)/3) [2(s-1)/s+Delta(gamma)]. (B)

In particular any sequence of feasible vectors with gamma→1 must have all fixed-depth coarse marginals converge to this same compatible family of stationary laws. This is a necessary condition independent of the overall fine precision k; it does not assert existence of such a sequence. The sum identity also gives L_k(c)<=(s-1)/((D+E)/3). These bounds isolate the distinction between coarse stationary behavior and uniform control of the fine minimum. Compare the stationary law with the already reported Syracuse-random-variable connection of Nikpour and Rabbani; the exact correspondence and novelty have not been assessed.

## 4. A stationary-loss bound on the finite critical spectral gap

Let c be the normalized positive eigenvector at gamma=1 and r=r_k(1)<1. Then Q_k c>=r c and ||c-Q_k c||_1<=2(1-r). The sum identity gives L_k(c)=4(1-r)/3. On probability vectors L_k is 3-Lipschitz in l1: the difference of sums of triple minima is at most the sum of coordinatewise absolute differences. Hence (A) yields

    L_k(mu_k) <= [4/3+8(k-1)] (1-r_k(1)).             (C)

At the optimum gamma_k each of the three critical coefficients is at least its gamma_k counterpart multiplied by 2^(-2(1-gamma_k)). Testing the optimal eigenvector in the row-ratio bound gives r_k(1)>=2^(-2(1-gamma_k)). Thus

    1-gamma_k >= L_k(mu_k) / [2 ln(2) (4/3+8(k-1))]. (D)

These estimates give a conservative obstruction at finite depth, not an asymptotically uniform gap below one. No conclusion about lim gamma_k follows from (D) alone. In particular substituting the averaged operator for the minimum is not a valid lower-bound certificate.

## 5. Exact two-sided certificates and stationary-loss bounds

For a rational gamma=p/q use integer root brackets for all three coefficients. A positive integer vector with every row strictly greater than its weight using rounded-down coefficients certifies feasibility below the threshold. A vector with every row strictly smaller using rounded-up coefficients certifies infeasibility at that parameter and above (by the power argument in section 2). Floating iterations are just candidate search; an unsuccessful search proves nothing.

For mu_k start uniformly and apply Q_k for T=4k+16 steps using integer masses with denominator N*4^T. Coupling gives l1 error at most 2 Pr(Bin(T,3/4)<k-1), so the loss error is at most six times that tail, also an exact rational. The lower bound from (D) is weakened using ln(2)<1 and rounded down. It is included to make the comparison testable, not as a competitive numerical upper bound on gamma_k.

| Precision k | Classes | Strict bracket for gamma_k | Certified interval for L_k(mu_k) | Lower bound on 1-gamma_k from (D) |
| ---: | ---: | ---: | ---: | ---: |
| 2 | 3 | (0.436, 0.437) | [0.714285, 0.714286] | 0.038265 |
| 3 | 9 | (0.611, 0.612) | [0.545782, 0.545783] | 0.015743 |
| 4 | 27 | (0.689, 0.690) | [0.441335, 0.441336] | 0.008710 |
| 5 | 81 | (0.733, 0.734) | [0.367917, 0.367918] | 0.005518 |
| 6 | 243 | (0.760, 0.761) | [0.319892, 0.319893] | 0.003869 |
| 7 | 729 | (0.782, 0.783) | [0.283026, 0.283027] | 0.002868 |
| 8 | 2,187 | (0.803, 0.804) | [0.254359, 0.254360] | 0.002218 |
| 9 | 6,561 | (0.816, 0.817) | [0.231071, 0.231072] | 0.001768 |

Fresh execution: 19,680 exact lower/upper row checks, 29,520 finer-lift checks, 16 deliberately invalid-vector rejections. The values in the loss column are rational enclosures rounded outward. The exact bracket values reproduce the smaller-scale historical spectrum and do not improve a published or recent reported record. The result table is generated by the following self-contained code. Numerical search may differ across engines; each returned strict certificate must pass the separate literal-class integer verifier. The code is inline to keep this review a documentation contribution; hosted docs CI validates the file/links/manifest, not execution of this JavaScript.

```js
function klReplay(){
 const V=10n**12n,mod=(a,m)=>((a%m)+m)%m,gcd=(a,b)=>b===0n?a:gcd(b,a%b);
 function rows(k){let P=3**k,H=P/3,S=H/3;return Array.from({length:H},(_,i)=>{let m=3*i+2,r=m%9,j=(mod(4*m,P)-2)/3,u=r===5?-1:mod(r===2?(4*m-2)/3:(2*m-1)/3,H),t=u<0?-1:(u-2)/3;if(!Number.isInteger(j)||!Number.isInteger(t)||j<0||j>=H||t>=S)throw Error("index");return {m,r,j,t,S}})}
 function coeff(p,q){let g=gcd(BigInt(p),BigInt(q)),a=BigInt(p)/g,b=BigInt(q)/g;function root(num,den){let l=0n,h=2n*V,T=V**b*num;while(h-l>1n){let x=(l+h)/2n;if(x**b*den<=T)l=x;else h=x;}if(l**b*den>T||h**b*den<=T)throw Error("bracket");return [l,h]}return [root(1n,2n**(2n*a)),root(3n**a,2n**(2n*a)),root(3n**a,2n**a)]}
 function find(rr,p,q,direction){let g=p/q,A=2**(-2*g),D=(3/4)**g,E=(3/2)**g,n=rr.length,c=Array(n).fill(1),iter=0;
 for(;iter<5000;iter++){let y=rr.map(({r,j,t,S})=>A*c[j]+(t<0?0:(r===2?D:E)*Math.min(c[t],c[t+S],c[t+2*S]))),mn=Infinity,mx=0;
 for(let i=0;i<n;i++){let v=y[i]/c[i];mn=Math.min(mn,v);mx=Math.max(mx,v)}
 if(direction==="lower"?mn>1+1e-8:mx<1-1e-8)break;
 let z=y.map((v,i)=>(v+c[i])/2),s=Math.min(...z);c=z.map(v=>v/s);
 }
 if(iter>=5000)throw Error("search failed "+[rr.length,p,q,direction]);return {weights:c.map(v=>BigInt(Math.round(v*1e9))),iter}
 }
 function verify(k,W,coef,dir){let P=3**k,H=P/3;if(W.length!==H||W.some(x=>x<=0n))throw Error("positive weights");const value=m=>{let r=mod(m,P);if(r%3!==2)throw Error("class");return W[(r-2)/3]};let slack=null;
 for(let m=2;m<P;m+=3){let rhs=coef[0]*value(4*m),r=m%9;if(r!==5){let t=r===2?(4*m-2)/3:(2*m-1)/3;let mn=[value(t),value(t+H),value(t+2*H)].reduce((a,b)=>a<b?a:b);rhs+=(r===2?coef[1]:coef[2])*mn;}let d=dir==="lower"?rhs-V*value(m):V*value(m)-rhs;if(d<=0n)return null;if(slack===null||d<slack)slack=d}return slack;}
 function choose(n,k){let a=1n;for(let j=1;j<=k;j++)a=a*BigInt(n-j+1)/BigInt(j);return a}
 function station(k){const P=3**k,N=P/3,S=N/3,inv2=(P+1)/2,inv4=mod(inv2*inv2,P),T=4*k+16;let z=Array(N).fill(1n),den=BigInt(N);
 let map=Array.from({length:N},(_,i)=>{let m=3*i+2;return [mod(inv4*m,P),mod(inv4*(3*m+2),P),mod(inv2*(3*m+1),P)].map(x=>{if(x%3!==2)throw Error("markov class");return (x-2)/3})});
 for(let t=0;t<T;t++){let y=Array(N).fill(0n);for(let i=0;i<N;i++){let [s,a,b]=map[i];y[s]+=z[i];y[a]+=z[i];y[b]+=2n*z[i]}z=y;den*=4n;if(z.reduce((a,b)=>a+b,0n)!==den)throw Error("mass");}
 let loss=0n;for(let i=0;i<S;i++){let a=z[i],b=z[i+S],c=z[i+2*S],m=a<b?a<c?a:c:b<c?b:c;loss+=a+b+c-3n*m;}
 let tail=0n;for(let j=0;j<=k-2;j++)tail+=choose(T,j)*3n**BigInt(j);
 let err=6n*tail*BigInt(N),lower=loss>err?loss-err:0n,upper=loss+err<den?loss+err:den;
 if(lower<=0n)throw Error("stationary lower bound");
 let sc=1000000n,dl=lower*sc/den,du=(upper*sc+den-1n)/den;let gap=3n*lower*sc/(2n*BigInt(4+24*(k-1))*den);
 return {steps:T,loss_lower_micro:Number(dl),loss_upper_micro:Number(du),gap_lower_micro:Number(gap),mass_checks:T,tail_numerator:String(tail),tail_denominator:String(4n**BigInt(T))};
 }
 const brackets=[[2,436,437],[3,611,612],[4,689,690],[5,733,734],[6,760,761],[7,782,783],[8,803,804],[9,816,817]];
 let out=[],checks=0,liftchecks=0,mut=0;
 for(let [k,l,h] of brackets){let rr=rows(k),a=find(rr,l,1000,"lower"),b=find(rr,h,1000,"upper"),cl=coeff(l,1000).map(x=>x[0]),cu=coeff(h,1000).map(x=>x[1]),s=verify(k,a.weights,cl,"lower"),t=verify(k,b.weights,cu,"upper");if(s===null||t===null)throw Error("exact fail");checks+=2*rr.length;
 let lift=[...a.weights,...a.weights,...a.weights];if(verify(k+1,lift,cl,"lower")===null)throw Error("lift fail");liftchecks+=lift.length;
 let bad=[...a.weights];bad[1]=100n*bad.reduce((a,b)=>a>b?a:b);if(verify(k,bad,cl,"lower")!==null||verify(k,Array(rr.length).fill(1n),cu,"upper")!==null)throw Error("hostile");mut+=2;
 out.push({k,n:rr.length,lower_milli:l,upper_milli:h,lower_iterations:a.iter,upper_iterations:b.iter,min_lower_slack:String(s),min_upper_slack:String(t),lower_coeff:cl.map(String),upper_coeff:cu.map(String),stationary:station(k)});
 }
 return {status:"PASS",coefficient_denominator:String(V),brackets:out,strict_certificate_row_checks:checks,lift_row_checks:liftchecks,hostile_vectors_rejected:mut,scope:"Finite exact lower and upper feasibility certificates, exact rational bounds on averaged stationary lift loss. Proofs of finite attainment, monotonicity and stationary-coupling bounds are separate written arguments; no limiting-rate or new numerical record claim."};
}
console.log(JSON.stringify(klReplay(), null, 2));
```

## 6. A useful collaborative next target

The important missing ingredient is a constructive argument controlling the minimum-over-three-lifts, not further extrapolation of these eight brackets. The 2003 paper already identifies the averaged-minimum to average-weight ratio as a route to the limiting conjecture. Equations (B)–(D) give additional comparison targets but do not close that gap. Start by comparing the exact finite spectral and stationary results with the recent independent preprints. Identify where the top-trit losses and pointwise weight contrasts occur, and whether an explicit multiscale subsolution with a certified uniform error can be built. An aggregate stationarity estimate by itself is insufficient; a lower certificate must hold at every row, or use another separately justified counting theorem.

Contributors could independently check the short finite spectral proof, implement the rational verifier in another language, identify the exact Syracuse-law correspondence, or construct a small nontrivial multiscale lower certificate. Preserve negative results and credit prior literature. No new task queue, active group, assigned volunteers or author partnership is implied. Use [pilot #26](https://github.com/bruscaj/open-collatz/issues/26) and the [source review](../../library/literature/inverse-frontier-review.md).

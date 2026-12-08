# KL dependency reconstruction: the marginal Syracuse atom floor from Tao mixing

**Research review draft, 3 December 2026.** This is a reconstruction of an already reported result, not a new atom theorem or a priority claim. Material AI assistance used. No independent human or Lean verification of this note. The primary El Jaouhari manuscript and its formal artifact were not retrieved; the elementary selected-block mechanism is explicitly credited to N. El Jaouhari, *Uniform Syracuse atoms and exact density regularity with quantitative Collatz predecessor counts* (2026), [reported primary record](https://doi.org/10.5281/zenodo.23377671), as presented with credit in fourier_wren, [*A uniform linear lower bound for Collatz predecessor counts*, v1, Appendix A and Section 2](https://rstation.ai/problems/collatz/papers/10/v1). The proof here uses a fixed fractional total-gap tolerance and a fourth-moment estimate instead of the original block parameters. It is only a marginal-law reconstruction: it does not assume or establish joint mixing or a floor conditional on the total valuation.

The purpose is to make the dependency of the [critical-profile repair](classical-kl-critical-repair.md) independently readable. The one substantial external theorem used below is Terence Tao, *Almost all orbits of the Collatz map attain almost bounded values*, Forum of Mathematics, Pi 10 (2022), e12, [published paper, Proposition 1.14](https://doi.org/10.1017/fmp.2022.8). Its statement was inspected, not reproved. The finite-dimensional spectral results and the power transform remain in the preceding review drafts. Together the written arguments now have a proposed route with no unverified new analytic input beyond this published mixing theorem; the combined proof still requires review.

## 1. Exact law and the published input

Let A_i be independent positive integer geometric variables with P(A_i=a)=2^(-a). Write s_i=sum_(j<=i) A_j and

    X_n=sum_(i=1)^n 3^(i-1) 2^(-s_i) mod 3^n.

This has Tao's n-Syracuse offset distribution (reversal of independent gap variables preserves the law). For G_n=Z/3^n, put D_n(r)=3^n P(X_n=r). Unlike some sources we normalize to Haar mean one on all of G_n, not mean one on the units. Every D_n vanishes on multiples of 3. The projected densities satisfy D_m(r)=3^(m-n) sum_(z=r mod 3^m) D_n(z) for m<=n; the first m gap variables determine the reduced offset. Write U_(m,n)h for the lift of a function h on G_m to G_n and ||h||_(1,n)=3^(-n) sum_r |h(r)|.

Tao's Proposition 1.14, with precisely this normalization, gives for every fixed B>0 a constant C_B such that

    ||D_n-U_(m,n)D_m||_(1,n) <= C_B m^(-B),  1<=m<=n.       (T)

The target is a single ell>0 such that D_n(r)>=ell for every n>=1 and every unit r. This is stronger than an L1 approximation or positivity almost everywhere. We only use B=2 below (any B>1 suffices). No numerical value of C_B is supplied here.

## 2. Elementary transport and the key bounded kernel

For a finite gap word w=(a_1,...,a_d), let A(w)=sum_i a_i, omega_w=3^d/2^A(w), and beta_w=sum_i 3^(i-1)2^(-s_i). Write B_w=2^A(w) beta_w, a nonnegative integer. The map Phi_w(z)=omega_w z+beta_w sends G_q injectively to G_(d+q), interpreted via the inverse of the dyadic denominator. Its image consists exactly of the residues with the correct beta_w modulo 3^d.

For a function h on G_q define T_w h on G_(d+q) by (T_w h)(Phi_w(z))=omega_w h(z), zero elsewhere. This is positive, and its Haar mean is 2^(-A(w)) times that of h; injectivity proves this directly. It commutes with lifting (on the support the preimage residue reduces to the corresponding coarser preimage) and T_(uv)=T_u T_v with the appropriate depths, by composition of the affine maps. Conditioning on the first d gaps gives

    D_(d+q)=sum_(|w|=d) T_w D_q.                              (1)

For any finite set of these words the restricted sum is nonnegative and dominated by D_(d+q). Its mean equals the probability of the selected words.

We need the following kernel bound, the central weighted residue argument of El Jaouhari. Let W be a finite set of length-d words with 0<=beta_w<=B0, omega_w<=Omega, and at most L distinct totals A(w). Then

    ||sum_(w in W) T_w h||_infty
         <= L (B0+3^q Omega) ||h||_(1,q).                     (2)

For the empty word use A=0, beta=0, omega=1; the same bound holds. To see (2), fix a total A, an output representative R and an input residue z. For any contributing word its inverse real coordinate (2^A R-B_w)/3^d is integral and lies in the class z mod 3^q. Distinct words with this total have distinct B_w: subtract the final odd term 3^(d-1); its difference from B_w is 2^(a_d) B_(w without last gap) with odd last factor, so a_d is recovered by its binary valuation. Repeat, with the remaining total recovering a_1. Thus the integer inverse coordinates are distinct within an interval of length B0/omega_w. There can be at most 1+B0/(3^q omega_w) in one residue class. Multiplying this multiplicity by omega_w bounds the coefficient of |h(z)| by Omega+B0/3^q. Sum over z and then over totals to get (2). This controls all rows, including ones with many overlapping prefixes; it is not a typical-residue estimate.

## 3. Slowly growing independent blocks

Take b_0=1000, b_(i+1)=b_i+ceil(b_i/100), and k_i=floor(b_i/4). Let W_i contain all words of length b_i whose total A lies in [1.9 b_i, 2.1 b_i]. These are finite sets. Let p_i be their probabilities, d_N=sum_(i<N)b_i, Q_N=d_N+k_N, and q_N=b_N+k_(N+1). Let Gamma_N be all concatenations of one word from each W_i for i<N, including the empty word at N=0.

Here are the estimates needed in place of stronger concentration. A single gap has mean 2, variance 2 and fourth central moment 38; these follow from the geometric series or A=1+Bernoulli(1/2) A' with A' independent. The fourth moment of a centered length-b sum is 38b+12b(b-1)<=38b^2. Thus 1-p_i<=380000/b_i^2 by the fourth-moment Markov inequality. Every p_i is positive (the all-two word is selected) and sum_i(1-p_i)<infinity since the sizes grow at least geometrically. Hence p_*=inf_N prod_(i<N)p_i>0.

The increments e_i=b_(i+1)-b_i lie between b_i/100 and b_i/50. Consequently 50(b_N-b_0)<=d_N<=100(b_N-b_0), k_N>=b_N/5, and k_N<=q_N<2b_N. For selected blocks, omega<=2^(-b_i/4) since 3^5<2^8 and A>=1.9 b_i. Also beta<=2^b_i by summing the geometric progression obtained when each gap is one. Applying the affine composition rule backwards through the selected blocks, the tail starting in block i has beta<=2^(b_i+1): its next tail contributes at most 2^(-b_i/4) 2^(b_(i+1)+1)<=2^b_i because e_i+1<=b_i/4. Thus every prefix in Gamma_N has

    beta<=2^(b_0+1),  omega<=2^(-d_N/4)<=2^(-4(b_N-b_0)).

For N=0 these bounds hold for the empty word. Since q_N<2b_N, the product 3^q_N max omega is at most 2^(4b_0), by 9<16. All selected prefix totals lie in [1.9d_N,2.1d_N], so their number is at most 1+3d_N<=301 b_N. These estimates ensure the norm in (2) grows at most as K b_N for one constant K, despite the exponentially growing residue spaces. No effective small value of K is claimed.

## 4. Stabilization gives a positive cylinder

Define the selected subdensity g_N=sum_(w in Gamma_N) T_w D_(k_N) on G_(Q_N). By (1), 0<=g_N<=D_(Q_N) and its mean is prod_(i<N)p_i>=p_*. It is supported on units. Use the transport and lifting identities to compare successive generations:

    g_(N+1)-U_(Q_N,Q_(N+1))g_N
       =sum_(w in Gamma_N) T_w h_N,

where on G_(q_N),

    h_N=sum_(u in W_N) T_u D_(k_(N+1))-U_(k_N,q_N)D_(k_N).

The difference between the selected first term and D_(q_N) is nonpositive and its absolute mean is exactly 1-p_N, where p_N here denotes the probability of a single block W_N. Applying (T) with B=2, then (2) and the scale bounds, gives

    ||g_(N+1)-lift g_N||_infty
          <= K b_N [(1-p_N)+ C_2 k_N^(-2)]
          <= K' / b_N.

These errors form a convergent series. Pick N0 with its tail from N0 less than p_*/2. Since g_N0 has mean at least p_* and vanishes off the units, there is a unit y modulo 3^Q_N0 with g_N0(y)>=p_*. Along every finer lift of y, the preceding telescoping bound now gives g_M>=p_*/2 for all M>=N0. Hence D_(Q_M)>=p_*/2 on that entire cylinder. For any n>=Q_N0 (whether or not n is a selected level), take Q_M>=n and project its full density down to n. Averaging the fine lifts preserves the lower bound. We have obtained a fixed finite-depth unit cylinder on which every finer density is uniformly positive.

The fixed base generation is chosen after the entire summable tail is bounded; selecting a maximizer separately at each fine depth would not justify a positive cylinder. Nor would L1 convergence alone.

## 5. Spread the cylinder to every unit

Let Q=Q_N0. For n>=Q+1 and any unit r in G_n, choose 1<=v<=2*3^Q with 2^v r=3y+1 modulo 3^(Q+1). This is possible because 2 generates the unit group at that modulus: 2 has order 2 modulo 3 and v_3(4^j-1)=1+v_3(j) follows by repeated cubing and the geometric sum when 3 does not divide j. Taking an integral representative R of r, define z=(2^v R-1)/3 mod 3^(n-1). The numerator is divisible by 3, z reduces to y modulo 3^Q, and the one-gap map sends z to r.

The v-th summand in (1) with d=1 yields

    D_n(r) >= 3*2^(-v) D_(n-1)(z)
            >= (3 p_*/2) 2^(-2*3^Q) = ell >0.

Every unit at lower depth is an average over unit lifts at depth Q+1, so the same ell applies at every n>=1. This proves the claimed marginal floor as a written consequence of (T) and the elementary steps above. It gives existence, not a useful numerical constant. In particular it does not prove the conditional-on-total atom estimate from the independent joint-law literature.

## 6. Consequence for the previous research draft

By the [critical Syracuse identification](classical-kl-critical-repair.md#critical-syracuse-identification-rederived-not-a-new-result), the critical stationary ball masses used there satisfy V_j(m)=D_j(m)/2 on residue 2 mod 3. The floor supplies eta=ell/2 in the repaired-profile implication. Combining the drafts gives a candidate derivation of

    2-lambda_k <= (33/4)/(eta k-3/4)

for sufficiently large k, from Tao's published mixing result. This concerns the optimum of the finite Krasikov-Lagarias inequality program, not the actual basin density of all positive integers. The independent October 2026 limiting-rate manuscript already gives the conclusion by another route. Our contribution is a transparent dependency reconstruction and a potentially shorter critical-only power transform, not a new record, an accepted proof of the limiting-rate theorem, or a proof of Collatz.

## 7. Exact finite controls and review tasks

Fresh exact arithmetic replay checked the fixed-total decoder on 597 words, 1694 residue multiplicity groups, 1629 law projection rows, 810 selected increment rows, 810 kernel-norm rows, and 18408 bounded spreading comparisons. It also checked the scale inequalities for 200 successive block sizes. The small block selection used in the tests has lengths 2 and 3 and illustrative total windows, not the large-scale concentration parameters in the proof. The checks test the identities and inequalities used to compose the proof; they cannot prove (T) or a uniform asymptotic floor by themselves.

Run the following standalone Node.js code. It sums the complete geometric gap law at each tested modulus using the finite period, with exact rational common denominators. No external libraries are required.

```js
function checkFloor(){
 const mod=(a,m)=>((a%m)+m)%m;
 const gcd=(a,b)=>b===0n?a:gcd(b,a%b);
 function word(a){let A=0,B=0n;for(let i=0;i<a.length;i++){A+=a[i];B=(B<<BigInt(a[i]))+3n**BigInt(i)}return {a,A,B,d:a.length}}
 function compositions(n,s){if(n===0)return s===0?[[]]:[];let out=[];for(let j=1;j<=s-n+1;j++)for(let rest of compositions(n-1,s-j))out.push([j,...rest]);return out}
 function good(b){return [2*b-1,2*b,2*b+1].flatMap(s=>compositions(b,s)).map(word)}
 function law(n,prev){let P=3**n,H=P/3,L=2*H,inv2=(P+1)/2,y=Array(P).fill(0n),u=1;for(let a=1;a<=L;a++){u=mod(u*inv2,P);let w=2n**BigInt(L-a);for(let x=0;x<H;x++)if(prev.num[x])y[mod(u*(3*x+1),P)]+=w*prev.num[x]}let den=prev.den*((1n<<BigInt(L))-1n);if(y.reduce((a,b)=>a+b,0n)!==den)throw Error("mass");return {num:y,den}}
 let mass=[{num:[1n],den:1n}],D=[mass[0]];
 for(let n=1;n<=6;n++){mass.push(law(n,mass[n-1]));D.push({num:mass[n].num.map(x=>x*3n**BigInt(n)),den:mass[n].den});}
 function sum(x){return x.reduce((a,b)=>a+b,0n)}
 function frac(n,d){let g=gcd(n<0n?-n:n,d);return [n/g,d/g]}
 function mean(x,abs=false){return frac(sum(x.num.map(v=>abs&&v<0n?-v:v)),x.den*BigInt(x.num.length))}
 function lift(x,N){if(N%x.num.length)throw Error("lift");return {num:Array.from({length:N},(_,i)=>x.num[i%x.num.length]),den:x.den}}
 function sub(x,y){if(x.num.length!==y.num.length)throw Error("size");return {num:x.num.map((a,i)=>a*y.den-y.num[i]*x.den),den:x.den*y.den}}
 function eq(x,y){return x.num.length===y.num.length&&x.num.every((a,i)=>a*y.den===y.num[i]*x.den)}
 function trans(W,x){if(!W.length)throw Error("empty set");const d=W[0].d,H=x.num.length,M=H*3**d,Amax=Math.max(...W.map(w=>w.A)),p=BigInt(M),N=3n**BigInt(d),y=Array(M).fill(0n);for(let w of W){if(w.d!==d)throw Error("word length");let u=1n;for(let i=0;i<w.A;i++)u=u*((p+1n)/2n)%p;const coef=N*(1n<<BigInt(Amax-w.A));for(let z=0;z<H;z++){let r=Number((N*BigInt(z)+w.B)*u%p);y[r]+=coef*x.num[z]}}return {num:y,den:x.den*(1n<<BigInt(Amax))}}
 function prob(W){let max=Math.max(...W.map(w=>w.A));return frac(sum(W.map(w=>1n<<BigInt(max-w.A))),1n<<BigInt(max))}
 let wordCount=0,decodeCount=0,kernelChecks=0,transportMeans=0,liftChecks=0,compositionChecks=0,incrementChecks=0,selectedRows=0,rejectionChecks=0,kernelBoundChecks=0,spreadChecks=0,projectionChecks=0;
 for(let d=1;d<=4;d++)for(let A=d;A<=3*d;A++){
  let W=compositions(d,A).map(word),seen=new Set;
  for(let w of W){if(seen.has(String(w.B)))throw Error("fixed-total collision");seen.add(String(w.B));let b=w.B,s=w.A,out=[];for(let l=d;l>=2;l--){let z=b-3n**BigInt(l-1),v=0;if(z<=0n)throw Error("offset");while(z%2n===0n){z/=2n;v++;}out.unshift(v);s-=v;b=z;}out.unshift(s);if(out.join()!==w.a.join())throw Error("decode");wordCount++;decodeCount++;}
  for(let q=1;q<=3;q++){let M=3n**BigInt(d+q),counts=new Map,Bs=W.map(w=>w.B),lo=Bs.reduce((a,b)=>a<b?a:b),hi=Bs.reduce((a,b)=>a>b?a:b);for(let w of W){let r=String(w.B%M);counts.set(r,(counts.get(r)||0)+1);}for(let c of counts.values()){if(BigInt(c)*M>hi-lo+M)throw Error("group kernel");kernelChecks++;}}
 }
 for(let n=1;n<=6;n++)for(let m=1;m<=n;m++){let N=3**m,L=3**(n-m);for(let r=0;r<N;r++){let z=0n;for(let j=0;j<L;j++)z+=D[n].num[r+N*j];if(z*D[m].den!==D[m].num[r]*D[n].den*BigInt(L))throw Error("projection");projectionChecks++;}}
 const W0=good(2),W1=good(3),G0=[word([])],G1=W0,G2=G1.flatMap(w=>W1.map(u=>word([...w.a,...u.a])));
 let groups=[G0,G1,G2],ks=[1,2,1],gs=groups.map((g,i)=>trans(g,D[ks[i]]));
 for(let i=0;i<gs.length;i++){let g=gs[i],n=[1,4,6][i],[p,q]=prob(groups[i]),[u,v]=mean(g);if(u*q!==p*v)throw Error("selected mass");transportMeans++;for(let j=0;j<g.num.length;j++){if(g.num[j]<0n||g.num[j]*D[n].den>D[n].num[j]*g.den)throw Error("selected domination");selectedRows++;}}
 for(let i=0;i<2;i++){
  let W=[W0,W1][i],G=groups[i],b=[2,3][i],q=b+ks[i+1],sel=trans(W,D[ks[i+1]]),L=lift(D[ks[i]],3**q),h=sub(sel,L);
  if(!eq(trans(G,sel),gs[i+1]))throw Error("composition");compositionChecks++;
  if(!eq(trans(G,L),lift(gs[i],gs[i+1].num.length)))throw Error("commutes lift");liftChecks++;
  let delta=sub(gs[i+1],lift(gs[i],gs[i+1].num.length)),got=trans(G,h);if(!eq(delta,got))throw Error("increment");incrementChecks+=delta.num.length;
  let [hn,hd]=mean(h,true),[on,od]=mean(sub(D[q],L),true),[pn,pd]=prob(W);
  if(hn*od*pd>hd*((pd-pn)*od+on*pd))throw Error("rejection+oscillation");rejectionChecks++;
  let d=G[0].d,Amin=Math.min(...G.map(w=>w.A)),Amax=Math.max(...G.map(w=>w.A)),v=1n<<BigInt(Amax);
  let Bmax=G.map(w=>w.B<<BigInt(Amax-w.A)).reduce((a,b)=>a>b?a:b),O=3n**BigInt(d)*(1n<<BigInt(Amax-Amin)),n=BigInt(new Set(G.map(w=>w.A)).size);
  const boundNum=n*(Bmax+3n**BigInt(q)*O);
  for(let x of got.num){let u=x<0n?-x:x;if(u*v*hd>got.den*boundNum*hn)throw Error("kernel norm");kernelBoundChecks++}
 }
 for(let n=2;n<=6;n++)for(let q=1;q<=Math.min(3,n-1);q++){let M=3**(q+1),ord=2*3**q,logs=new Map,x=1;for(let a=1;a<=ord;a++){x=2*x%M;logs.set(x,a)}if(logs.size!==ord)throw Error("order of two");for(let r=1;r<3**n;r++)if(r%3!==0)for(let y=1;y<3**q;y++)if(y%3!==0){let a=0,z=r%M;while(z!==1+3*y){z=z*2%M;a++;if(a>ord)throw Error("inverse search")}
    if(a===0)a=ord;let R=(BigInt(r)*(1n<<BigInt(a))-1n);if(R%3n!==0n)throw Error("guard");let t=Number(R/3n%3n**BigInt(n-1));if(t%3**q!==y)throw Error("spread residue");
    if(D[n].num[r]*D[n-1].den*(1n<<BigInt(a))<3n*D[n-1].num[t]*D[n].den)throw Error("spread bound");spreadChecks++;
 }}
 let b=1000n,d=0n,scaleChecks=0;for(let j=0;j<200;j++){let e=(b+99n)/100n,k=b/4n,next=b+e,q=b+next/4n;if(e*100n<b||e*50n>b||5n*k<b||q>=2n*b||d>100n*(b-1000n)||d<50n*(b-1000n)||4n*(e+1n)>b)throw Error("scale");d+=b;b=next;scaleChecks++;}
 return {status:"PASS",fixed_total_words:wordCount,offset_decoder_checks:decodeCount,group_kernel_checks:kernelChecks,stationary_projection_checks:projectionChecks,selected_density_rows:selectedRows,transport_mean_checks:transportMeans,lift_identity_checks:liftChecks,composition_checks:compositionChecks,increment_identity_rows:incrementChecks,rejection_oscillation_checks:rejectionChecks,kernel_norm_rows:kernelBoundChecks,bounded_spreading_checks:spreadChecks,scale_checks:scaleChecks,scope:"Exact finite transport/selection/spreading controls at toy block sizes and ternary depths <=6. Not a numerical verification of Tao mixing or the infinite atom-floor proof."}
}
console.log(JSON.stringify(checkFloor(),null,2));
```

Suggested bounded independent reviews: (i) check Tao's normalization and offset orientation; (ii) rederive the fixed-total injectivity and kernel bound; (iii) verify the scale, concentration and summable-error argument; (iv) inspect the bounded spreading and all-depth projection; (v) compare the combined critical-power proof with the original atom-floor and limiting-rate papers. Cite the original sources and keep historical novelty separate from proof correctness. A useful review should identify either a verified step or a precise gap, not just repeat the finite experiment. Use the [existing independent-review issue](https://github.com/bruscaj/open-collatz/issues/22) or [contributor pilot](https://github.com/bruscaj/open-collatz/issues/26). No reviewer or volunteer is assigned.

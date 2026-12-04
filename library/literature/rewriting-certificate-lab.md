# Mixed-base rewriting: an independent certificate replay

**Learning and proof-review activity, December 2026.** Original mathematical credit: Emre Yolcu, Scott Aaronson and Marijn J. H. Heule, [An Automated Approach to the Collatz Conjecture](https://doi.org/10.1007/s10817-022-09658-8), Journal of Automated Reasoning 67, article 15 (2023), [expanded preprint v3](https://arxiv.org/abs/2105.14697v3). Their exact proof logs and rules are in [the original reproducibility repository](https://github.com/emreyolcu/rewriting-collatz/tree/8a4dfda60f97a6d33ff0a24fdfa7a172d4bec340). This is independent arithmetic replay of ten already published relative-top certificates, not discovery of those theorems or a rerun of their SAT solver. Material AI assistance used. No Lean build, independent human review, novelty or proof of the full conjecture is claimed.

## 1. Arithmetic and the rewrite rules

Write C for the ordinary map and T for the shortcut map. In the source ASCII notation a,b are binary digits 0,1; e,f,g are ternary digits 0,1,2; c is a leading 1 and d a right boundary. Read from left to right, applying x->2x+i or x->3x+j. Swapping adjacent binary i and ternary j uses the unique decomposition 3i+j=2t+s, replacing them by ternary t then binary s, preserving value. The left boundary followed by ternary j becomes the binary representation of 3+j. The six swaps and three boundary rules normalize any well-formed numeral to binary: the lexicographic pair (number of ternary digits, number of binary-before-ternary pairs) strictly decreases, and a nonempty ternary remainder always admits a swap or boundary conversion.

The unrefined dynamic rules drop a trailing binary zero or replace trailing binary one by ternary two. Together with conversions these form the eleven-rule system of Theorem 3.17. The full equivalence for arbitrary strings also uses the source's typing argument; we only need forward simulation here.

For modulus 2^s write n=2^s x+r. Ordinary even steps replace an even suffix r by s-1 binary digits of r/2. For a shortcut odd step split (3r+1)/2 into a leading ternary digit times 2^(s-1) plus the remaining s-1 binary digits. This gives exactly 3*2^(s-1)x+(3r+1)/2. Keep the complementary unrefined dynamic rule for the other parity. Deleting the selected suffix rules yields a partial simulation that can stop on encountering those residue classes. The verifier derives the complete rule sets from these formulas rather than trusting filenames.

## 2. Why the certificate works

Sections 2.2–2.3 of the preprint give the interpretation method. For natural matrices, associate to each symbol x->Mx+v on N^d with nonnegative coefficients. Compose symbol functions with the leftmost symbol outermost (this is the certificate interpretation, not the numerical digit map). A weakly oriented rule has all matrix and vector entries on the left at least those on the right. Strict top orientation additionally decreases the first constant coordinate. Arbitrary contexts preserve weak inequalities, and the strict first-coordinate order is well-founded.

For arctic matrices use maximum for addition and ordinary addition for multiplication, with minus infinity as zero. Strict comparison is entrywise strict, allowing minus infinity on both sides. The first coordinate must be finite nonnegative, ensured by a nonnegative top-left or first constant entry for each symbol. Thus strict top steps decrease a natural number. These are sufficient conditions for relative *top* termination, not for strictness in arbitrary left contexts.

The source logs reverse strings so each right-boundary dynamic rule on a well-formed numeral is a top rewrite. Check every remaining rule weakly at each stage, and remove only a listed dynamic rule when its strict inequality passes. An infinite sequence with infinitely many dynamic steps would have some removed rule recurring infinitely often; taking the first such stage and discarding earlier finite uses contradicts that stage's interpretation. With no strict rule left there is no such infinite path.

A hypothetical nonconvergent positive trajectory avoiding the deleted residue classes cannot visit any n<=7, which are directly known to converge. Normalize each numeral to binary and apply its available suffix rule: there are enough binary digits beyond the leading 1. This would give infinitely many dynamic steps. Therefore the tested relative-top certificates suffice for the orbit-hitting statements. Ordinary and shortcut maps share all odd visited values. The conclusion is the relevant direction of Proposition 4.8 and the results in Section 4.5, not new termination of the full system.

## 3. Exact source-pinned replay

| Deleted target | Matrix type and dimension | Stages | Active rows checked | Pinned log |
| --- | --- | ---: | ---: | --- |
| 0 mod 4 (C clock) | Natural, 3 | 1 | 11 | [Source](https://github.com/emreyolcu/rewriting-collatz/blob/8a4dfda60f97a6d33ff0a24fdfa7a172d4bec340/proofs/collatz-C-0mod4.log) |
| 2 mod 4 (C clock) | Natural, 2 | 1 | 11 | [Source](https://github.com/emreyolcu/rewriting-collatz/blob/8a4dfda60f97a6d33ff0a24fdfa7a172d4bec340/proofs/collatz-C-2mod4.log) |
| 1 mod 4 (T clock) | Natural, 2 | 2 | 21 | [Source](https://github.com/emreyolcu/rewriting-collatz/blob/8a4dfda60f97a6d33ff0a24fdfa7a172d4bec340/proofs/collatz-T-1mod4.log) |
| 3 mod 4 (T clock) | Natural, 3 | 2 | 21 | [Source](https://github.com/emreyolcu/rewriting-collatz/blob/8a4dfda60f97a6d33ff0a24fdfa7a172d4bec340/proofs/collatz-T-3mod4.log) |
| 2 mod 8 (C clock) | Natural, 3 | 4 | 46 | [Source](https://github.com/emreyolcu/rewriting-collatz/blob/8a4dfda60f97a6d33ff0a24fdfa7a172d4bec340/proofs/collatz-C-2mod8.log) |
| 4 mod 8 (C clock) | Natural, 3 | 4 | 46 | [Source](https://github.com/emreyolcu/rewriting-collatz/blob/8a4dfda60f97a6d33ff0a24fdfa7a172d4bec340/proofs/collatz-C-4mod8.log) |
| 6 mod 8 (C clock) | Arctic, 3 | 4 | 46 | [Source](https://github.com/emreyolcu/rewriting-collatz/blob/8a4dfda60f97a6d33ff0a24fdfa7a172d4bec340/proofs/collatz-C-6mod8.log) |
| 3 mod 8 (T clock) | Natural, 3 | 4 | 46 | [Source](https://github.com/emreyolcu/rewriting-collatz/blob/8a4dfda60f97a6d33ff0a24fdfa7a172d4bec340/proofs/collatz-T-3mod8.log) |
| 1 or 5 mod 8 (T clock) | Natural, 2 | 3 | 33 | [Source](https://github.com/emreyolcu/rewriting-collatz/blob/8a4dfda60f97a6d33ff0a24fdfa7a172d4bec340/proofs/collatz-T-1or5mod8.log) |
| 1 or 7 mod 8 (T clock) | Natural, 3 | 3 | 33 | [Source](https://github.com/emreyolcu/rewriting-collatz/blob/8a4dfda60f97a6d33ff0a24fdfa7a172d4bec340/proofs/collatz-T-1or7mod8.log) |

Fresh exact replay: ten systems, 28 stages (24 natural, four arctic), 314 active-rule orientations, 3,378 weak coefficient comparisons, 30 strict removals and corresponding reversed-inequality negative controls. All ten altered input rule sets were rejected. The verifier recomputes compositions from symbol matrices rather than trusting printed products or SAT messages. It checks domain, input-rule match, residual-rule lists and complete removal of the designated dynamic rules. No SAT search is rerun. This covers the four mod-4 targets, mod-8 targets 2,3,4,6 and unions {1,5},{1,7}. It does not settle the four conjectures in Section 4.5.

### Reproduce

Obtain the authors' original repository and check out revision `8a4dfda60f97a6d33ff0a24fdfa7a172d4bec340`. No original implementation or logs are bundled here; the usual LICENSE path was not found during inspection. Save this independently written code as `replay.mjs` outside the checkout. Run `node replay.mjs /path/to/rewriting-collatz` with Node.js 18+. The parser deliberately rejects unsupported formats. The same replay body was executed against the pinned fetched text; documentation CI checks links and manifest, not the inline JS.

```js
import { readFileSync } from "node:fs";
import { join } from "node:path";
function replayLog(input,log,mode,bits,omitted){
 const fail=s=>{throw Error(s)},rev=s=>[...s].reverse().join("");
 const rule=s=>{let m=s.trim().match(/^([a-z]+) (->=|->\||\|->|->) ([a-z]+)$/);return m?{l:m[1],r:m[3],strict:m[2]==="->|"||m[2]==="|->"}:null};
 const key=r=>r.l+" -> "+r.r,sort=a=>a.map(x=>key(x)+":"+x.strict).sort().join("\n");
 let rs=input.trim().split("\n").map(rule);if(rs.some(x=>!x))fail("input");
 const bd=(n,k)=>k===0?"":n.toString(2).padStart(k,"0").replaceAll("0","a").replaceAll("1","b");
 const td=n=>"efg"[n],expected=[];
 for(let i=0;i<2;i++)for(let j=0;j<3;j++){let x=3*i+j;expected.push({l:bd(i,1)+td(j),r:td(Math.floor(x/2))+bd(x%2,1),strict:false})}
 for(let j=0;j<3;j++)expected.push({l:"c"+td(j),r:"c"+(j+3).toString(2).slice(1).replaceAll("0","a").replaceAll("1","b"),strict:false});
 if(mode==="C"){expected.push({l:"bd",r:"gad",strict:true});for(let r=0;r<2**bits;r+=2)if(!omitted.includes(r))expected.push({l:bd(r,bits)+"d",r:bd(r/2,bits-1)+"d",strict:true})}
 else{expected.push({l:"ad",r:"d",strict:true});for(let r=1;r<2**bits;r+=2)if(!omitted.includes(r)){let t=(3*r+1)/2,b=2**(bits-1);expected.push({l:bd(r,bits)+"d",r:td(Math.floor(t/b))+bd(t%b,bits-1)+"d",strict:true})}}
 if(sort(expected)!==sort(rs))fail("arithmetic rule set differs");
 let reversed=log.startsWith("Rewriting system (reversed):");if(!reversed)fail("expected reversed suffix rules");
 if(rs.filter(x=>x.strict).some(r=>!r.l.endsWith("d")||!r.r.endsWith("d")))fail("not a suffix rule");
 rs=rs.map(x=>({...x,l:rev(x.l),r:rev(x.r)}));
 const header=log.slice(0,log.indexOf("CNF:")).split("\n").map(rule).filter(Boolean);
 if(sort(rs)!==sort(header))fail("header differs");
 const matches=[...log.matchAll(/^(Natural|Arctic): dimension (\d+),.*$/gm)];if(!matches.length||!log.trim().endsWith("QED"))fail("stage count/QED");
 let active=rs.slice(),stages=[];
 for(let i=0;i<matches.length;i++){let m=matches[i],n=+m[2],arc=m[1]==="Arctic",block=log.slice(m.index+m[0].length,matches[i+1]?.index??log.length),lines=block.split("\n"),alphabet=[...new Set(active.flatMap(x=>[...x.l,...x.r]))].sort(),I={};
   if(!Number.isInteger(n)||n<1||n>32)fail("dimension");
   const zero=arc?null:0n,one=arc?0n:1n,add=arc?((x,y)=>x===null?y:y===null?x:x>y?x:y):((x,y)=>x+y),mul=arc?((x,y)=>x===null||y===null?null:x+y):((x,y)=>x*y);
   function ge(x,y){return y===null||x!==null&&x>=y}function gt(x,y){return x===null?y===null:y===null||x>y}
   function readCells(s,N){if((s.length+1)%N!==0)fail("field width");let width=(s.length+1)/N-1;if(width<1)fail("field width");let a=[];for(let j=0;j<N;j++){if(j&&s[j*(width+1)-1]!==" ")fail("field separator");let t=s.slice(j*(width+1),j*(width+1)+width).trim();if(t!==""&&!/^-?\d+$/.test(t))fail("coefficient");let v=t===""?zero:BigInt(t);if(!arc&&v<0n)fail("natural negative");a.push(v);}return a}
   for(let l=0;l<lines.length;l++){let symbol=lines[l].match(/^\[([a-z])\]: (.*)$/);if(!symbol)continue;let mat=[],vec=[];
     for(let t=0;t<n;t++){let row=t===0?symbol[2]:lines[l+t].trim();let b=[...row.matchAll(/[\/\\|\[]([ 0-9-]*)[\/\\|\]]/g)].map(x=>x[1]);if(b.length!==2)fail("matrix row "+row);mat.push(readCells(b[0],n));vec.push(readCells(b[1],1)[0]);}
     if(I[symbol[1]])fail("duplicate symbol");if(arc&&!((mat[0][0]!==null&&mat[0][0]>=0n)||(vec[0]!==null&&vec[0]>=0n)))fail("arctic domain");I[symbol[1]]={mat,vec};l+=n-1;
   }
   if(alphabet.some(x=>!I[x]))fail("missing symbol");
   function compose(x,y){return {mat:Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>x.mat[i].reduce((s,a,k)=>add(s,mul(a,y.mat[k][j])),zero))),vec:x.mat.map((row,i)=>row.reduce((s,a,k)=>add(s,mul(a,y.vec[k])),x.vec[i]))}}
   function evalWord(w){let z={mat:Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?one:zero)),vec:Array(n).fill(zero)};for(let c of w)z=compose(z,I[c]);return z}
   function cmp(r){let x=evalWord(r.l),y=evalWord(r.r),a=x.mat.flat(),b=y.mat.flat();let weak=a.every((v,j)=>ge(v,b[j]))&&x.vec.every((v,j)=>ge(v,y.vec[j]));let strict=weak&&(arc?a.every((v,j)=>gt(v,b[j]))&&x.vec.every((v,j)=>gt(v,y.vec[j])):x.vec[0]>y.vec[0]);return {weak,strict}}
   let values=active.map(r=>({...r,...cmp(r)}));if(values.some(r=>!r.weak))fail("weak orientation");
   let mark=block.match(/Relatively top-terminating rules:\n((?:  [a-z]+ -> [a-z]+\n)+)/);if(!mark)fail("no removed rules");let remove=mark[1].trim().split("\n").map(rule).map(key);if(!remove.length||new Set(remove).size!==remove.length)fail("removal");for(let s of remove){let r=values.find(r=>key(r)===s);if(!r||!r.strict||!active.find(t=>key(t)===s).strict)fail("strict removal "+s);}
   for(let s of remove){let r=values.find(r=>key(r)===s);if(cmp({l:r.r,r:r.l}).strict)fail("reversal hostile");}
   stages.push({semiring:m[1],dimension:n,active:active.length,removed:remove.length,coefficientComparisons:active.length*(n*n+n)});
   active=active.filter(r=>!remove.includes(key(r)));
   let rem=block.match(/Remaining strict rules:\n((?:  [a-z]+ \|-> [a-z]+\n)+)/);if(active.some(r=>r.strict)){if(!rem)fail("missing strict residual");let got=rem[1].trim().split("\n").map(rule);if(sort(got)!==sort(active.filter(r=>r.strict)))fail("strict residual mismatch");}else if(rem)fail("extra residual");
 }
 if(active.some(r=>r.strict))fail("incomplete proof");return {reversed,initial:rs.length,initialStrict:rs.filter(r=>r.strict).length,stages};
}
const cases=[["collatz-C-0mod4","C",2,[0]],["collatz-C-2mod4","C",2,[2]],["collatz-T-1mod4","T",2,[1]],["collatz-T-3mod4","T",2,[3]],["collatz-C-2mod8","C",3,[2]],["collatz-C-4mod8","C",3,[4]],["collatz-C-6mod8","C",3,[6]],["collatz-T-3mod8","T",3,[3]],["collatz-T-1or5mod8","T",3,[1,5]],["collatz-T-1or7mod8","T",3,[1,7]]];
const root=process.argv[2];
if(!root)throw Error("Supply pinned checkout");
for(const [name,...args] of cases){
 const input=readFileSync(join(root,"relative",name+".srs"),"utf8");
 const log=readFileSync(join(root,"proofs",name+".log"),"utf8");
 console.log(name,JSON.stringify(replayLog(input,log,...args)));
 let rejected=false;
 try{replayLog(input.replace(/(\b[a-z]+ ->\| )([a-z]+)/,(_,p,s)=>p+s+"a"),log,...args)}catch(e){rejected=true}
 if(!rejected)throw Error("altered input accepted");
}
```

## 4. Contemporary independent work

The original Section 4.5 Conjectures 4.11–4.14 concern additional residue-hitting restrictions, including the union of 5 and 7 mod 8. Hiroyuki Nashida's October 2, 2026 r3 [dimension-free barriers and maximal one-class weakenings](https://doi.org/10.5281/zenodo.23081491), [pinned artifact README](https://github.com/harappa/collatz-matrix-interpretation-barriers/blob/8e7d6da6319c1c1b36ce3549fe06e00d0586a025/README.md), reports seven Lean-checked restricted statements (Theorem 8.2). One adds 4089 mod 16384 to the union of 5 and 7 mod 8. The README explicitly excludes the matrix barriers, maximality theorem and other computations from its formal coverage. The statements use the shortcut clock; an even-class translation to ordinary steps must be checked. Its companion [termination certificate dichotomy](https://doi.org/10.5281/zenodo.23081447) develops staged valuation certificates.

The [arctic-barrier manuscript](https://doi.org/10.5281/zenodo.23147025), listed by the Collatz Conjecture Challenge, is another review lead with specified matrix-method restrictions. Two late-November reports concern [cycle exclusion](https://rstation.ai/problems/collatz/papers/242/v1) and [a first-event certificate](https://rstation.ai/problems/collatz/papers/186/v1) for restricted modular problems. Only abstract-level inspection of these reports; no large computation, external build or theorem acceptance. The restricted first-event verification must not be confused with full Collatz verification. Read these sources before advertising older conjectures or their weakenings as new tasks.

## 5. Collaborative activities

Derive digit swaps by hand; independently implement the semiring verifier or translate one witness into a portable certificate; review the distinction between full and relative-top termination; map a specific newer named formal statement to the original problem; or study a precisely scoped limitation of a ranking method. Avoid duplicating existing solver search or formalization just for another receipt. These are voluntary complementary roles, not assignments. Use [contribution routes](../../community/README.md), [pilot #26](https://github.com/bruscaj/open-collatz/issues/26) and [public-value priorities](../../docs/research-priorities.md). Return to [other systems](other-systems.md) and [current external work](current-work.md).

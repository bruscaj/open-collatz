// inverse_fiber_theory
// Node.js 18+; no external packages.
const replay = function fiberReplay(){
 const mod=(x,m)=>((x%m)+m)%m,gcd=(a,b)=>{while(b){let t=a%b;a=b;b=t}return a},lcm=(a,b)=>a/gcd(a,b)*b,prod=a=>a.reduce((x,y)=>x*y,1n);
 const words=k=>k?words(k-1).flatMap(w=>[w+"T",w+"U"]):[""];
 function rays(w,as){let R=[{x:1n,y:1n,D:1n,A:1n,mask:""}];for(let j=0;j<w.length;j++){let n=[];for(let r of R)for(let bit of [0n,1n]){let y=r.y+r.A*bit,e=y%2n,g=(w[j]==="T"?e===1n:e===0n),a=g?as[j]:1n;n.push({x:r.x+r.D*bit,y:(a*y+e)/2n,D:2n*r.D,A:a*r.A,mask:r.mask+(g?"1":"0")});}R=n;}return R}
 function direct(w,as,y){let vals=[y];for(let j=w.length-1;j>=0;j--){let e=w[j]==="T"?1n:0n,a=as[j],newv=[];for(let z of vals){newv.push(2n*z-(1n-e));let t=2n*z-e;if(t%a===0n)newv.push(t/a);}vals=newv;}return vals.sort((a,b)=>a<b?-1:a>b?1:0)}
 function literal(w,as,x){let mask="";for(let j=0;j<w.length;j++){let e=x%2n,g=(w[j]==="T"?e===1n:e===0n);x=((g?as[j]:1n)*x+e)/2n;mask+=g?"1":"0";}return [x,mask]}
 function factors(n){let out=[];for(let p=2n;p*p<=n;p++){if(n%p===0n){out.push(p);while(n%p===0n)n/=p;}}if(n>1n)out.push(n);return out}
 function vec(w,as,b){let V=Array(Number(b)).fill(0n),C=1n;for(let j=0;j<w.length;j++){let e=w[j]==="T"?1n:0n,a=as[j];V=V.map((_,r)=>a*V[Number(mod(2n*BigInt(r)-(1n-e),b))]+(mod(2n*BigInt(r)-e,b)===0n?C:0n));C*=a+1n;}return V}
 function decode(v,as,b){let V=[...v],W="";for(let j=as.length-1;j>=0;j--){let C=prod(as.slice(0,j).map(a=>a+1n)),ids=V.flatMap((z,r)=>mod(z,b)===1n?[r]:[]);if(ids.length!==1||V.some((z,r)=>r!==ids[0]&&mod(z,b)!==0n))throw Error("bad signature");let e=mod(2n*BigInt(ids[0]),b);if(e!==0n&&e!==1n)throw Error("bad marker");W=(e===1n?"T":"U")+W;let old=V.map(()=>0n);V.forEach((z,r)=>{let q=z-(r===ids[0]?C:0n);if(q<0n||q%as[j]!==0n)throw Error("bad quotient");old[Number(mod(2n*BigInt(r)-(1n-e),b))]=q/as[j]});V=old;}if(V.some(z=>z!==0n))throw Error("bad base");return W}
 function decodeScalar(H,as,b){let v=Array(Number(b)).fill(0n),suffix=1n;for(let j=as.length-1;j>=0;j--){let r=mod(H,b),C=prod(as.slice(0,j).map(a=>a+1n));v[Number(r)]+=C*suffix;let z=H-r*C;if(z<0n||z%as[j]!==0n)throw Error("bad scalar");H=z/as[j];suffix*=as[j]}if(H!==0n)throw Error("bad scalar base");return decode(v,as,b)}
 let result={status:"PASS",words:0,rays:0,ray_lifts:0,inverse_targets:0,period_tests:0,correlation_pairs:0,identification_words:0,weighted_law_cases:0,coalescence_cases:0};
 let setups=[...Array.from({length:6},(_,k)=>Array(k).fill(3n)),[3n,5n,9n],[5n,9n,3n],[9n,15n]];
 for(let as of setups)for(let w of words(as.length)){let R=rays(w,as),A=prod(as);if(new Set(R.map(r=>String(r.x))).size!==R.length||new Set(R.map(r=>r.mask)).size!==R.length)throw Error("partition");for(let r of R){if(r.y<1n||r.y>r.A||r.x<1n||r.x>r.D)throw Error("least reps");for(let t of [0n,1n,5n]){let [z,m]=literal(w,as,r.x+r.D*t);if(z!==r.y+r.A*t||m!==r.mask)throw Error("lift");result.ray_lifts++;}}
 let counts=[],s=0n,s2=0n;for(let y=1n;y<=A;y++){let a=direct(w,as,y),b=R.filter(r=>mod(y-r.y,r.A)===0n).map(r=>r.x+r.D*((y-r.y)/r.A)).sort((x,y)=>x<y?-1:x>y?1:0);if(a.map(String).join()!==b.map(String).join())throw Error("inverse mismatch");let c=BigInt(a.length);s+=c;s2+=c*c;counts.push(c);result.inverse_targets++;}
 if(s!==prod(as.map(a=>a+1n)))throw Error("mean");let crt=0n;for(let r of R)for(let q of R){let g=gcd(r.A,q.A);if(mod(r.y-q.y,g)===0n)crt+=A/lcm(r.A,q.A);result.correlation_pairs++;}if(crt!==s2)throw Error("CRT second moment");
 for(let p of factors(A)){let d=Number(A/p);if(counts.every((c,i)=>c===counts[(i+d)%counts.length]))throw Error("nonminimal period");result.period_tests++;}
 result.words++;result.rays+=R.length;}
 for(let [b,as] of [[3n,Array(6).fill(3n)],[3n,[9n,3n,15n]],[5n,[5n,15n,25n]],[9n,[9n,27n]]])for(let w of words(as.length)){let v=Array(Number(b)).fill(0n);for(let y=1n;y<=prod(as);y++)v[Number(y%b)]+=BigInt(direct(w,as,y).length-1);let q=vec(w,as,b);if(v.map(String).join()!==q.map(String).join()||decode(v,as,b)!==w||decodeScalar(v.reduce((h,x,i)=>h+BigInt(i)*x,0n),as,b)!==w)throw Error("recovery");result.identification_words++}
 for(let [r,w,z] of [[0,"TTU","UTU"],[1,"T","U"],[2,"TT","UT"]])if(vec(w,Array(w.length).fill(3n),3n)[r]!==vec(z,Array(z.length).fill(3n),3n)[r])throw Error("single coordinate collision");
 const lawCases=["T","U","TT","TU","UT","UTUT","UUUTUUT"];
 for(let w of lawCases)for(let mm of [3,5,9,15,27])for(let s of [-1,0,1,2]){let m=BigInt(mm),as=Array(w.length).fill(3n),R=rays(w,as),P=lcm(m,prod(as)),wt=r=>s<0?prod(as)/r.A:r.A**BigInt(s);let counts=Array(mm).fill(0n);for(let r of R)for(let y=r.y;y<=P;y+=r.A)counts[Number(y%m)]+=wt(r);let v=Array(mm).fill(1n),g=s===2?3n:1n,h=s===-1?9n:s===0?3n:1n,inv2=(m+1n)/2n;
 for(let c of w){let e=c==="T"?1n:0n,out=Array(mm).fill(0n);for(let j=0;j<mm;j++){out[Number(mod((3n*BigInt(j)+e)*inv2,m))]+=g*v[j];out[Number(mod((BigInt(j)+1n-e)*inv2,m))]+=h*v[j]}v=out;}let a=counts.reduce((x,y)=>x+y),b=v.reduce((x,y)=>x+y);if(v.some((x,i)=>x*a!==counts[i]*b))throw Error("law mismatch");result.weighted_law_cases++;}
 for(let k=0;k<=8;k++)for(let w of words(k))for(let d=1;d<=4;d++){let m=3n**BigInt(d),g=w.split("T").length-1,a=3n**BigInt(g);if((a%m===0n)!==(g>=d))throw Error("coalescence");result.coalescence_cases++;}
 result.scope="GT-06–08 core finite identities. No maximum-fiber census, physical all-seed capture, stationary real tail, Lean or human review.";return result;
};
console.log(JSON.stringify(replay(),null,2));

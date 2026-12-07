// CT-01 exact reconstruction and probe incidence controls
// Run: node verify.mjs
const replay = function replay(){
 const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a},R=(n,d)=>{let g=gcd(n,d);return [n/g,d/g]},eq=(a,b)=>a[0]*b[1]===a[1]*b[0],cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
 function step(z,h){let bit=z&1n,e=Number(bit)===h?1n:0n;return [(3n**e*z+bit)/2n,e,bit]}
 function mant(z){if(z<1n)throw Error("nonpositive");let p=1n;while(3n*p<=z)p*=3n;return R(z,p)}
 function corr(a,b){let n=2n*b[0]*a[1],d=b[1]*a[0];while(n<d)n*=3n;while(n>=3n*d)d*=3n;return R(n,d)}
 function val2(z){let v=0;while((z&1n)===0n){z/=2n;v++}return v}
 function obs(z,W,p,k){let a=[mant(z)],values=[z];for(let j=0;j<k;j++){z=step(z,W[(p+j)%W.length])[0];a.push(mant(z));values.push(z)}return {a,values}}
 function decode(a,W,p){let g=0n;for(let j=0;j<a.length-1;j++){let [n,d]=corr(a[j],a[j+1]),h=W[(p+j)%W.length];if(n===d){g+=BigInt(1-h);continue;}let denom=3n**BigInt(h)*(n-d);if(d%denom!==0n)throw Error("odd decode noninteger");let z=d/denom,N=z*2n**BigInt(j),D=3n**g;if(N%D!==0n||!(z&1n))throw Error("back decode");return {z:N/D,j};}return null}
 function angleCompare(a,j){let x=a[0]**8n,y=a[1]**8n*3n**BigInt(j);return x<y?-1:x>y?1:0}
 function probes(a,b){let wrap=cmp(a,b)>0,count=0;for(let j=0;j<8;j++){let x=angleCompare(a,j),y=angleCompare(b,j);if(wrap?(x<0||y>0):(x<0&&y>0))count++;}return count}
 const schedules=[[1],[0],[0,1],[1,0],[0,0,0,1,0,0,1]];
 let observations=0,edges=0,ambiguity=0,high=0,minProbes=8,long=0,largest=0n;
 function test(z,W,p){let v=val2(z),a=obs(z,W,p,v+1),b=obs(3n*z,W,p,v+1),ans=decode(a.a,W,p);if(!ans||ans.z!==z||ans.j!==v)throw Error("reconstruction");if(decode(a.a.slice(0,-1),W,p)!==null)throw Error("early recovery");for(let j=0;j<=v;j++){if(!eq(a.a[j],b.a[j]))throw Error("short-horizon ambiguity");let [x,e,bit]=step(a.values[j],W[(p+j)%W.length]);let [n,d]=corr(a.a[j],a.a[j+1]),s=3n**e*a.values[j];if(n*s!==d*(s+bit))throw Error("correction identity");edges++;if(a.values[j]>=8n){let A=3n*n,B=2n*d;if(A**4n<=3n*B**4n||A**2n>=3n*B**2n)throw Error("arc bound");let c=probes(a.a[j],a.a[j+1]);if(c<2)throw Error("too few radial probes");minProbes=Math.min(minProbes,c);high++;}}
 if(eq(a.a[v+1],b.a[v+1]))throw Error("first odd ambiguity persists");observations++;ambiguity++;if(z>largest)largest=z;}
 for(let W of schedules)for(let p=0;p<W.length;p++){for(let z=1n;z<=1024n;z++)test(z,W,p);for(let d of [16,32,64,128,256])for(let u of [1n,5n,3n**50n+2n]){test(u*2n**BigInt(d),W,p);long++;}}
 let spacing=0;for(let e of [0n,1n])for(let z=1n;z<=1023n;z+=2n){let a=R(3n**e*z+1n,3n**e*z),b=R(3n**e*(z+2n)+1n,3n**e*(z+2n)),d=R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);if(!eq(d,R(2n,3n**e*z*(z+2n))))throw Error("spacing");spacing++;}
 return {status:"PASS",known_phase_reconstructions:observations,exact_edge_corrections:edges,short_horizon_ambiguity_controls:ambiguity,high_height_radial_incidence_controls:high,minimum_proper_radial_probes:minProbes,deep_even_run_controls:long,largest_seed_bitlength:largest.toString(2).length,correction_spacing_controls:spacing,scope:"CT-01 only, exact mantissa reconstruction and radial incidence arithmetic. Supporting-line reconstruction is a written geometric argument, not a numeric intersection experiment. No finite-precision or capture claim."};
};
console.log(JSON.stringify(replay(),null,2));

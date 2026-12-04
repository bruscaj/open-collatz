// Exact phased basin prediction controls
// Run with Node.js 18+, no external dependencies.
const replay = function basinReplay(){
 const h=[0,1,1],d=[1,0,-1],mod=(x,m)=>((x%m)+m)%m;
 function step(z,p){let n=z-1n+BigInt(h[p]),e=mod(n,2n);n=(e?3n*n+1n:n)/2n+BigInt(d[p]);let j=(p+1)%3;return [n+1n-BigInt(h[j]),j,e];}
 function label(z,p){for(let t=0;t<10000;t++){if(p===0&&(z===1n||z===2n))return Number(z-1n);[z,p]=step(z,p);}throw Error("unclassified finite control");}
 let periods=[];for(let [s,k] of [[1n,3],[2n,9]]){let z=s,p=0;for(let j=1;j<=k;j++){[z,p]=step(z,p);if((z===s&&p===0)!==(j===k))throw Error("cycle period");}periods.push(k);}
 function lift(y,p,k){for(let t=k-1;t>=0;t--)y=2n*y-BigInt(1-h[(p+t)%3]);return y;}
 let pairs=0,cylinders=0,lifts=0;
 for(let p=0;p<3;p++){if(label(1n,p)===label(2n,p))throw Error("opposite labels");for(let k=0;k<=25;k++){let x=lift(1n,p,k),y=lift(2n,p,k);if(x<=0n||y-x!==2n**BigInt(k)||y>2n**BigInt(k+1)||label(x,p)===label(y,p))throw Error("ambiguous pair");pairs++;}
 for(let k=0;k<=8;k++){let W=new Set(),N=2n**BigInt(k);function run(x){let z=x,j=p,w="";for(let t=0;t<k;t++){let e;[z,j,e]=step(z,j);w+=String(e);}return [z,j,w];}
 for(let r=1n;r<=N;r++){let [z,j,w]=run(r),g=w.split("1").length-1,A=3n**BigInt(g);if(z<1n||z>A)throw Error("least ray target");W.add(w);for(let t of [1n,7n,83n]){let [y,q,s]=run(r+N*t);if(y!==z+A*t||q!==j||w!==s)throw Error("lift");lifts++;}cylinders++;}
 if(W.size!==Number(N))throw Error("prefix partition");}}
 let labels=Array.from({length:4096},(_,i)=>label(BigInt(i+1),0)),frontiers=[];
 for(let k of [3,6,9,11,12]){let c=Array.from({length:2**k},()=>[0,0]);for(let i=0;i<labels.length;i++)c[(i+1)%c.length][labels[i]]++;frontiers.push({bits:k,min_errors_no_abstention:c.reduce((a,r)=>a+Math.min(...r),0),min_abstentions_zero_errors:c.reduce((a,r)=>a+(Math.min(...r)>0?r[0]+r[1]:0),0)});}
 if(frontiers.map(x=>[x.min_errors_no_abstention,x.min_abstentions_zero_errors].join()).join(";")!=="1940,4096;1818,4096;1480,4064;1044,2088;0,0")throw Error("frontier mismatch");
 return {status:"PASS",cycle_periods:periods,ambiguous_pairs:pairs,cylinders,whole_ray_lift_controls:lifts,finite_window:4096,frontiers,scope:"Exact forced-map controls; the all-window lower bound uses existing inverse-growth theorem. No all-basin classification, limiting shell law, or ordinary Collatz conclusion."};
};
console.log(JSON.stringify(replay(),null,2));

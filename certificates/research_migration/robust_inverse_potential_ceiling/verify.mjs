// robust_inverse_potential_ceiling
// Node.js 18+; no external packages.
const replay = function ceilingReplay(){
 const mod=(x,m)=>((x%m)+m)%m;
 function check(P,d,Q,f,a,b,D){let M=3**d,L=M/3,s=f.reduce((x,y)=>x+y,0),total=0,feasible=true,equalLifts=true,allRowsEquality=true;
 for(let p=0;p<P;p++)for(let r=0;r<M;r++){let q=mod(p-1,P),sh=f[q*M+mod(2*r-Q[q],M)],g=0;if(r%3===0){let v=[0,1,2].map(j=>f[q*M+mod(2*r/3+j*L,M)]);g=Math.min(...v);if(!v.every(x=>x===g))equalLifts=false;}let v=a*sh+b*g;total+=v;if(D*f[p*M+r]>v)feasible=false;if(D*f[p*M+r]!==v)allRowsEquality=false;}
 if(3*total>(3*a+b)*s)throw Error("averaging identity");
 if(b>0&&(3*total===(3*a+b)*s)!==equalLifts)throw Error("averaging equality");
 return {feasible,equalLifts,allRowsEquality};}
 let total=0,strict=0,critical=0,equality=0;
 for(let [P,d] of [[1,1],[1,2],[2,1]]){let M=3**d,N=P*M;
 for(let q0=0;q0<M;q0++)for(let q1=0;q1<(P===1?1:M);q1++)for(let mask=0;mask<2**N;mask++){let f=Array.from({length:N},(_,j)=>1+((mask>>j)&1)),Q=P===1?[q0]:[q0,q1];
 for(let b of [2,3]){let v=check(P,d,Q,f,1,b,2);if(v.feasible)throw Error("positive robust subsolution at/below threshold");total++;if(b===3){critical++;if(v.equalLifts)equality++;}else strict++;}
 }}
 if(!check(2,2,[1,2],Array(18).fill(1),1,0,1).feasible)throw Error("boundary a=1 control");
 return {status:"PASS",bounded_positive_integer_potential_checks:total,strict_threshold_checks:strict,critical_threshold_checks:critical,critical_equal_lift_cases:equality,boundary_a1_b0_feasible:true,scope:"Finite arithmetic controls; proof is the separate exact averaging and precision descent argument. No universal finite/multistep or inverse-growth impossibility claim."};
};
console.log(JSON.stringify(replay(),null,2));

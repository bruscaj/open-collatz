"use strict";
// Exact finite controls for CCA29–32. Run: node verify_cca29_32.js
function verify(){
 const T=x=>x%2n===0n?x/2n:(3n*x+1n)/2n, E=x=>2n*x, O=x=>{if(x%3n!==2n)throw Error("illegal O");return (2n*x-1n)/3n},pow2=k=>1n<<BigInt(k),pow3=k=>3n**BigInt(k);
 const assert=(b,m)=>{if(!b)throw Error(m)};
 let inverse5=0,adjacent=0,tripleSources=0,steps=0;
 for(let y=3n;y<12000n;y+=6n){
   let q=T(y);assert(q%9n===5n,"unit residue5");
   let z=O(E(E(q))),w=O(E(z));assert(z===4n*y+1n&&w===16n*(y/3n)+1n,"5 step inverse");
   let a=w,g=0;for(let i=0;i<5;i++){g+=Number(a%2n);a=T(a);steps++}assert(a===q&&g===2,"2 odd 5 clock");inverse5++;
   for(let a0 of [4n*y,4n*y+1n]){let a=a0,g=0;for(let i=0;i<3;i++){g+=Number(a%2n);a=T(a);steps++}assert(a===q&&g===1,"adjacent count");adjacent++;}
   assert(T(w)===8n*y+2n,"triple zero companion");tripleSources++;
 }
 const mods=Array.from({length:11},(_,g)=>3**(g+1));
 let dp=mods.map((m,g)=>{let a=new Uint8Array(m);if(g===0)for(let y=0;y<m;y++)a[y]=Number(y%3!==0);return a;});
 let dpCells=0;
 for(let t=1;t<=25;t++){
   let nd=mods.map(m=>new Uint8Array(m));
   for(let g=0;g<=Math.min(t,10);g++)for(let y=1;y<mods[g];y++)if(y%3!==0){let x=(2*y)%mods[g];let good=dp[g][x]===1;
     if(!good&&g>0&&y%3===2){let z=(2*y-1)/3;good=z%3!==0&&dp[g-1][z%mods[g-1]]===1}
     nd[g][y]=Number(good);dpCells++;}
   dp=nd;
 }
 let unitResidues=0;for(let y=1;y<mods[10];y++)if(y%3){assert(dp[10][y]===1,"uniform 25/10");unitResidues++}
 assert(96n<115n&&3n*115n+4n*96n<9n*115n,"width below 9");
 let shortBlocks=0,offsetChecks=0,gradeChecks=0;
 for(let r=5;r<=35;r++)for(let m=100n;m<112n;m++){
   let x=pow2(r)*m-1n;
   for(let h of [-1n,-5n,4n]){let w=3n*x+h,g=1;for(let i=0;i<4;i++){g+=Number(w%2n)-1;w=T(w);gradeChecks++;if(g<0)break;}assert(g<0,"bad grade1 offset");offsetChecks++}
   let w=9n*x-1n,g=2;
   for(let j=0;j<Math.min(r,7);j++){g+=Number(w%2n)-1;w=T(w);gradeChecks++;if(g<0)break;
     if(j===3)assert(w===pow3(4)*pow2(r-4)*m-5n&&g===0,"grade2 returns");}
   if(r>=7)assert(g<0,"-10 loses third even");
   if(r===5||r===6)assert(g===0&&w===pow3(r)*m-1n-4n*pow3(r-4)/pow2(r-4),"gap6 or9");
   offsetChecks++;
 }
 for(let r=5;r<=12;r++)for(let s=1;s<=2;s++)for(let d of (s===1?[1,2]:[-2,1,4])){
   for(let m=100n;m<140n;m++){
    let u=pow3(r)*m;if((u+BigInt(d))%pow2(s)!==0n)continue;
    let xn=(u+BigInt(d))/pow2(s)-1n,z=u-1n,g=0,w=z;
    for(let j=0;j<s;j++){g+=Number(w%2n);w=T(w);steps++}
    if(s===1&&d===2)assert(g===1&&w===3n*xn-1n,"s1 d2 offset");
    if(s===2&&d===-2)assert(g===1&&w===3n*xn+4n,"s2 -2 offset");
    if(s===2&&d===4)assert(g===2&&w===9n*xn-1n,"s2 4 offset");
    if(s===2&&d===1){let a=z-6n;assert(a%4n===0n&&T(T(a))===xn-1n,"gap6 contradiction d1")}
    if(s===2&&d===4){let a=z-6n;assert(a%4n===1n&&T(T(a))===3n*xn-5n,"gap6 contradiction d4")}
    shortBlocks++;
   }
 }
 let s3rows=0,grade3loss=0;
 for(let r=11;r<=27;r++)for(let [s,d] of [[1,1],[2,1],[3,2],[3,5]])for(let m=100n;m<140n;m++){
   let u=pow3(r)*m;if((u+BigInt(d))%pow2(s)!==0n)continue;let x=pow2(r)*m-1n,xn=(u+BigInt(d))/pow2(s)-1n;
   let a=x,b=3n*x+1n,c=3n*x+2n,gA=0,gB=1,gC=1;
   for(let j=0;j<r+s;j++){let v=Number(j<r);gA+=Number(a%2n)-v;gB+=Number(b%2n)-v;gC+=Number(c%2n)-v;a=T(a);b=T(b);c=T(c);steps++;assert(gA>=0&&gB>=0&&gC>=0,"block grades");}
   let ea=s===1?xn:d===5?3n*xn+1n:3n*xn+2n;assert(a===ea&&b===a,"min and h1");
   if(s===3&&d===2){assert(c===27n*xn+20n&&gC===3,"grade3 offset");let w=27n*(pow2(11)*m-1n)+20n,g=3;for(let j=0;j<11;j++){g+=Number(w%2n)-1;w=T(w);steps++;}assert(g<0,"-7 grade3 deficit");grade3loss++}
   else assert(c===3n*xn+BigInt(s===2?2:1)&&gC===1,"h2 safe");
   s3rows++;
 }
 function invOdd(a,b){let v=1n;for(let i=1;i<b;i++)if((a*v-1n)%pow2(i+1)!==0n)v+=pow2(i);return v}
 let rationalProfiles=0,rationalTicks=0;
 for(let k=1;k<=22;k++){
   let r=11,P=r+3,p=pow3(r),q=pow2(P);
   let ds=Array.from({length:k},(_,i)=>i%5===0||i%5===2?2n:5n);
   let B=0n,A=1n;for(let i=0;i<k;i++){B=p*B+pow2(P*i)*ds[i];A*=p;}
   let M=pow2(P*k),m=((-B*invOdd(A,P*k))%M+M)%M+M,ms=[m];for(let d of ds){let v=p*ms.at(-1)+d;assert(v%q===0n,"digit lift");ms.push(v/q)}
   let x0=pow2(r)*m-1n,w=x0;
   for(let i=0;i<k;i++){for(let j=0;j<P;j++){w=T(w);rationalTicks++}let xn=pow2(r)*ms[i+1]-1n;assert(w===3n*xn+1n||w===3n*xn+2n,"finite actual growth lift")}
   rationalProfiles++;
 }
 return {inverse5,adjacent,tripleSources,steps,dpCells,unitResidues,shortBlocks,offsetChecks,gradeChecks,s3rows,grade3loss,rationalProfiles,rationalTicks,scope:"Exact finite inverse, grade and digit-lift controls; no observed ordinary divergent components."};
}
console.log(JSON.stringify(verify(),null,2));

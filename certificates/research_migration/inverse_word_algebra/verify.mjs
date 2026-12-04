// Inverse-word algebra finite exact controls
// Run: node verify.mjs (Node.js 18+)
const replay = function inverseReplay(){
 function run(w,x){for(const a of w){if(a==="D")x*=2n;else{if(x%3n!==2n)return null;x=(2n*x-1n)/3n;}}return x;}
 function affine(w){let a=1n,b=0n,d=1n;for(const c of w){a*=2n;b*=2n;if(c==="R"){b-=d;d*=3n;}}return [a,b,d];}
 function words(k){return k===0?[""]:words(k-1).flatMap(w=>[w+"D",w+"R"]);}
 let guardChecks=0,wordsChecked=0,legal=0;
 for(let k=0;k<=8;k++)for(const w of words(k)){wordsChecked++;const [a,b,d]=affine(w);let residues=0;for(let x=1n;x<=d;x++){if((a*x+b)%d===0n)residues++;}if(residues!==1)throw Error("nonunique guard");for(let x=1n;x<=128n;x++){let y=run(w,x),n=a*x+b;let z=n%d===0n?n/d:null;if(y!==z)throw Error("affine or guard mismatch");guardChecks++;if(y!==null)legal++;}}
 function U(x){let y=3n*x+1n;while(y%2n===0n)y/=2n;return y;}
 function alpha(x){let y=3n*x+1n,k=0;while(y%2n===0n){y/=2n;k++}return k;}
 function star(x,y){return x+y+3n*x*y;}
 let shifted=0;for(let x=1n;x<=127n;x+=2n)for(let y=1n;y<=127n;y+=2n){const z=star(x,y);if(3n*z+1n!==(3n*x+1n)*(3n*y+1n)||U(z)!==U(x)*U(y)||alpha(z)!==alpha(x)+alpha(y))throw Error("shift product");shifted++;}
 let family=0;for(let a=1n;a<=16n;a++){let J=(4n**a-1n)/3n;for(let y=1n;y<=255n;y+=2n){if(U(star(J,y))!==U(y))throw Error("family successor");family++;}}
 const w5="DDDR";if(run(w5,1n)!==5n||run(w5,4n)!==21n||run(w5,2n)!==null)throw Error("partial associativity control");
 if(star(3n,51n)!==513n||star(7n,23n)!==513n||star(1n,83n)!==333n||star(star(3n,3n),3n)!==333n)throw Error("factorization identities");
 return {status:"PASS",words:wordsChecked,guard_and_affine_checks:guardChecks,legal_pairs:legal,unique_residue_checks:wordsChecked,shifted_product_checks:shifted,same_successor_family_checks:family,partial_associativity_counterexample:{left:"(2*2)*5=21",right:"2*(2*5) undefined"},scope:"Finite regression controls for inverse-word algebra, not a proof of universal basin closure or gcd synthesis."};
};
console.log(JSON.stringify(replay(),null,2));

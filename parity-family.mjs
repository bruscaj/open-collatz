// Finite parity cylinders in the signed shortcut model:
// F_p(n) = (3n+1)/2 + w_p for odd n, n/2 + w_p otherwise.
export const schedules=Object.freeze({
  classical:Object.freeze([0n]),
  example:Object.freeze([1n,0n,-1n]),
  seven:Object.freeze([0n,0n,1n,-1n,0n,1n,-1n])
});
export const MAX_DEPTH=24;
function checkModel(word,phase) {
  if(!Array.isArray(word)||!word.length||!word.every(x=>typeof x==="bigint")||
    !Number.isInteger(phase)||phase<0||phase>=word.length) throw new RangeError("Invalid forcing word or launch phase.");
}
const parity=n=>Number(n&1n);
const step=(n,impulse)=>(n&1n?(3n*n+1n)/2n:n/2n)+impulse;

// Each prefix fixes exactly one residue modulo 2^j. Its endpoint is a*q+b,
// a odd. Splitting q=2Q+l gives the two possible next input parities.
export function prefixFamily(bits,word=schedules.classical,phase=0) {
  checkModel(word,phase);
  if(typeof bits!=="string"||!new RegExp("^[01]{0,"+MAX_DEPTH+"}$").test(bits))
    throw new RangeError("Enter a binary parity word of at most "+MAX_DEPTH+" bits (empty means all integers).");
  let modulus=1n,residue=0n,a=1n,b=0n,p=phase;
  const lifts=[{bits:"",modulus,residue,a,b,phase:p}];
  for(const char of bits){
    const bit=Number(char), lift=bit===parity(b)?0n:1n;
    residue+=modulus*lift;
    b=step(b+a*lift,word[p]);
    a*=bit===1?3n:1n;
    modulus*=2n;p=(p+1)%word.length;
    lifts.push({bits:bits.slice(0,lifts.length),modulus,residue,a,b,phase:p});
  }
  // Replay the final residue class, using one common parameter q throughout.
  let A=modulus,B=residue,phaseAt=phase;
  const states=[{tick:0,A,B,phase:phaseAt}];
  for(const char of bits){
    const bit=Number(char),m=bit===1?3n:1n;
    if(A%2n!==0n||parity(B)!==bit)throw new Error("Internal affine parity mismatch.");
    A=m*A/2n;B=(m*B+BigInt(bit))/2n+word[phaseAt];
    phaseAt=(phaseAt+1)%word.length;
    states.push({tick:states.length,A,B,phase:phaseAt});
  }
  if(A!==a||B!==b)throw new Error("Internal endpoint mismatch.");
  return {bits,modulus,residue,a,b,phase,p,lifts,states,deltaA:a-modulus,deltaB:b-residue};
}

export function residueFamily(depth,residue,word=schedules.classical,phase=0) {
  checkModel(word,phase);
  if(!Number.isInteger(depth)||depth<0||depth>MAX_DEPTH||
    typeof residue!=="bigint"||residue<0n||residue>=(1n<<BigInt(depth)))
    throw new RangeError("Residue must satisfy 0 ≤ r < 2^k, with integer depth 0–"+MAX_DEPTH+".");
  let n=residue,p=phase,bits="";
  for(let j=0;j<depth;j++){
    bits+=String(parity(n));n=step(n,word[p]);p=(p+1)%word.length;
  }
  const result=prefixFamily(bits,word,phase);
  if(result.residue!==residue)throw new Error("Internal residue mismatch.");
  return result;
}

export function affine(a,b) {
  if(a===0n)return String(b);
  const base=a===1n?"q":a===-1n?"−q":String(a).replace("-","−")+"q";
  return b===0n?base:base+(b<0n?" − ":" + ")+String(b<0n?-b:b);
}

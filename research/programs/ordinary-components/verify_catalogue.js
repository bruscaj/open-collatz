// Exact structural validation only: no mathematical proof verification.
function verifyCatalogue(table, index, coverage, documents) {
  const rows = table.split("\n").filter(l => /^\| (SP|GP|MX|LC|OS|FR|SC|BD|DY|CP|AR|K)\d\d \|/.test(l));
  const targets = index.targets, cov = coverage.targets;
  const ids = new Set(targets.map(t => t.id)), cids = new Set(cov.map(t => t.id));
  if (rows.length !== 139 || targets.length !== 139 || cov.length !== 139 || ids.size !== 139 || cids.size !== 139) throw Error("target cardinality");
  const axes = {}, disposition = {};
  for (let i=0;i<targets.length;i++) {
    const t=targets[i], c=cov.find(x=>x.id===t.id);
    if (!c || !c.remaining_capability || !c.disposition || !c.source || !t.id.startsWith(t.axis)) throw Error("coverage: "+t.id);
    if (rows[i] !== "| "+t.id+" | "+t.target+" | "+t.evidence_and_status+" |") throw Error("row: "+t.id);
    axes[t.axis]=(axes[t.axis]||0)+1;
    disposition[c.disposition]=(disposition[c.disposition]||0)+1;
  }
  if (Object.keys(axes).length!==12) throw Error("axis cardinality");
  const k=targets.find(t=>t.id==="K02");
  if (!k.evidence_and_status.startsWith("O;")) throw Error("principal target unexpectedly promoted");
  let links=0;
  for (const [name,body] of Object.entries(documents)) {
    if (/https:\/\/github\.com\/bruscaj\/collatz(?:\/|$)/.test(body)) throw Error("private repository link: "+name);
    for (const match of body.matchAll(/\[[^\]\n]+\]\(([^)\n]+)\)/g)) {
      const dest=match[1].split("#")[0];
      if (!dest || /^https?:\/\//.test(dest) || dest.startsWith("../")) continue;
      if (!Object.hasOwn(documents,dest)) throw Error("unresolved local link "+name+" -> "+dest);
      links++;
    }
  }
  return {targets:targets.length,axes,coverage:cov.length,disposition,localLinks:links,principalTarget:"open"};
}
if(typeof module!=="undefined" && typeof require!=="undefined" && require.main===module) {
  const fs=require("node:fs"), path=require("node:path");
  const names=["README.md","proofs.md","verification.md","LEADERBOARD.md","EVIDENCE.md","LOGIC_AND_BASELINES.md","CCA07_COVERAGE_IMPLICATIONS_AND_LIMITS.md","TARGET_INDEX.json","COVERAGE_MATRIX.json","verify_catalogue.js","verify.js"];
  const docs=Object.fromEntries(names.map(n=>[n,fs.readFileSync(path.join(__dirname,n),"utf8")]));
  console.log(JSON.stringify(verifyCatalogue(docs["LEADERBOARD.md"],JSON.parse(docs["TARGET_INDEX.json"]),JSON.parse(docs["COVERAGE_MATRIX.json"]),Object.fromEntries(Object.entries(docs).filter(([n])=>n.endsWith(".md")).concat(names.filter(n=>!n.endsWith(".md")).map(n=>[n,""])))),null,2));
}

const { test } = require("node:test");
const assert = require("node:assert/strict");
const { run, spec, csv, select } = require("./percursos.js");

test("cenário inicial e exportação do recorte", () => {
  const data=run();
  assert.equal(Object.keys(data.metrics).length,6);
  assert.ok(data.rows.some(row=>typeof row[spec.measure]==="number"));
  const original=structuredClone(data.rows);
  const sorted=select(data.rows,"",0,-1);
  assert.deepEqual(data.rows,original);
  assert.equal(sorted.length,original.length);
  assert.ok(csv(data.cols,sorted).startsWith("\uFEFF"));
  assert.match(csv(["A"],[["=teste"]]), /'=teste/);
  assert.deepEqual(select([["Árvore"],["Lago"]],"arvo"),[["Árvore"]]);
  assert.throws(()=>run(""));
});
test("raiz com dois filhos e caminho de busca",()=>{
  const r=run("4 2 6 5 7 7",{remove:"4",walk:"Largura",target:"7"});
  assert.deepEqual(r.rows.map(x=>x[0]),[5,2,6,7]);
  assert.equal(r.metrics.Duplicatas,1);
  assert.equal(r.metrics["Comparações"],3);
});
test("percursos e construção balanceada",()=>{
  assert.equal(run("1 2 3 4").metrics.Altura,3);
  const r=run("1 2 3 4",{shape:"Medianas",walk:"Pós-ordem"});
  assert.deepEqual(r.rows.map(x=>x[0]),[1,2,4,3]);
  assert.equal(r.metrics.Altura,2);
  assert.deepEqual(run("2 1 3",{walk:"Pré-ordem"}).rows.map(x=>x[0]),[2,1,3]);
  assert.throws(()=>run("um 2"));
});

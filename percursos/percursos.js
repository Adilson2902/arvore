// Núcleo independente para uso local no navegador ou Node.js.
"use strict";
const laboratorio = (() => {
  const spec = {
    "id": "percursos",
    "example": "8 3 10 1 6 14 4 7 13",
    "params": [
      [
        "shape",
        "Construção",
        "Inserção",
        [
          "Inserção",
          "Medianas"
        ]
      ],
      [
        "walk",
        "Percurso",
        "Em ordem",
        [
          "Em ordem",
          "Pré-ordem",
          "Pós-ordem",
          "Largura"
        ]
      ],
      [
        "remove",
        "Remover",
        ""
      ],
      [
        "target",
        "Buscar",
        "13"
      ]
    ],
    "measure": 2,
    "max": 200000
  };
  function check(ok, message) {
    if (!ok) throw new Error(message);
  }
  const round = n => Math.round((n + Number.EPSILON) * 100) / 100;
  const fold = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  function number(x, min=-1e9, max=1e9, integer=false) {
    const text=String(x).trim().replace(",",".");
    const n=Number(text);
    check(/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(text) && n>=min && n<=max && (!integer || Number.isInteger(n)),
      "Informe "+(integer?"um inteiro":"um número")+" de "+min+" a "+max+".");
    return n;
  }

  function compute(input, p) {
    const keys=input.split(/[\s,]+/).map(v=>number(v,-1e8,1e8,true));
    check(keys.length<=400,"Use até 400 inteiros.");
    const values=[...new Set(keys)];
    const make=v=>({v,left:null,right:null});
    function insert(root,v) {
      if(!root) return make(v);
      const side=v<root.v?"left":"right";
      root[side]=insert(root[side],v);
      return root;
    }
    function balance(a) {
      if(!a.length) return null;
      const mid=Math.floor(a.length/2);
      return {v:a[mid],left:balance(a.slice(0,mid)),right:balance(a.slice(mid+1))};
    }
    function remove(node,v) {
      if(!node) return null;
      if(v<node.v) node.left=remove(node.left,v);
      else if(v>node.v) node.right=remove(node.right,v);
      else {
        if(!node.left) return node.right;
        if(!node.right) return node.left;
        let next=node.right;
        while(next.left) next=next.left;
        node.v=next.v; node.right=remove(node.right,next.v);
      }
      return node;
    }
    let root=p.shape==="Inserção"?values.reduce(insert,null):balance(values.sort((a,b)=>a-b));
    let removal="";
    if(p.remove) {
      const k=number(p.remove,-1e8,1e8,true);
      root=remove(root,k);
      removal=values.includes(k)?"Remoção efetuada. ":"Chave de remoção ausente. ";
    }
    check(root,"A remoção esvaziou a árvore. Mantenha pelo menos uma chave.");
    const path=[], ordered=[];
    let search="";
    if(p.target) {
      const target=number(p.target,-1e8,1e8,true);
      let node=root;
      while(node) {
        path.push(node.v);
        if(node.v===target) break;
        node=target<node.v?node.left:node.right;
      }
      search=(node?"Encontrada":"Ausente")+" · "+path.join(" → ");
    }
    function visit(node,parent=null,level=0) {
      if(!node) return -1;
      node.level=level; node.parent=parent?.v??"—";
      if(["Pré-ordem","Largura"].includes(p.walk)) ordered.push(node);
      const l=visit(node.left,node,level+1);
      if(p.walk==="Em ordem") ordered.push(node);
      const r=visit(node.right,node,level+1);
      if(p.walk==="Pós-ordem") ordered.push(node);
      node.height=1+Math.max(l,r); node.factor=l-r;
      return node.height;
    }
    visit(root);
    if(p.walk==="Largura") ordered.sort((a,b)=>a.level-b.level);
    const rows=ordered.map(n=>[n.v,n.parent,n.level,n.left?.v??"—",n.right?.v??"—",n.height,n.factor,path.indexOf(n.v)+1||"—"]);
    return {metrics:{"Altura":root.height,"Nós":rows.length,"Duplicatas":keys.length-values.length,
      "Folhas":ordered.filter(x=>!x.height).length,"Desequilibrados":ordered.filter(x=>Math.abs(x.factor)>1).length,
      "Comparações":path.length},cols:["Chave","Pai","Nível","Esquerda","Direita","Altura","Fator","Busca"],rows,
      note:removal+(search||"Preencha a busca para exibir o caminho.")};
  }

  function run(input=spec.example, options={}) {
    check(typeof input==="string" && input.trim().length>0 && input.length<=spec.max,
      "Informe dados de entrada dentro do limite indicado.");
    const p={};
    for (const [key,label,value,lo,hi,step] of spec.params) {
      const raw=options[key] ?? value;
      if (Array.isArray(lo)) {
        check(lo.includes(raw),"Escolha uma opção para "+label+".");
        p[key]=raw;
      } else if (typeof value==="number") {
        p[key]=number(raw,lo,hi,step===1);
      } else {
        p[key]=String(raw).trim();
        check(p[key].length<=100,"Reduza o campo "+label+".");
      }
    }
    const output=compute(input.trim(),p);
    check(output.rows.length && output.rows.length<=5000,"A análise deve produzir de 1 a 5000 linhas.");
    check(output.rows.every(row=>row.length===output.cols.length),"A tabela tem dimensões inconsistentes.");
    check([...Object.values(output.metrics), ...output.rows.flat()].every(v=>typeof v!=="number" || Number.isFinite(v)),
      "Os valores ultrapassaram a precisão disponível.");
    return output;
  }
  function csv(cols,rows) {
    const cell=v=>{
      let s=String(v);
      if(typeof v==="string" && /^[\s\uFEFF]*[=+@-]/u.test(s)) s="'"+s;
      return '"'+s.replaceAll('"','""')+'"';
    };
    return "\uFEFF"+[cols,...rows].map(row=>row.map(cell).join(";")).join("\r\n");
  }
  function select(rows,term="",column=-1,direction=1) {
    const wanted=fold(term.trim());
    const filtered=rows.filter(row=>row.some(value=>fold(value).includes(wanted)));
    if(column>=0) filtered.sort((a,b)=>direction * (typeof a[column]==="number" && typeof b[column]==="number"
      ? a[column]-b[column] : String(a[column]).localeCompare(String(b[column]),"pt-BR",{numeric:true})));
    return filtered;
  }
  return {spec,run,csv,select};
})();
if (typeof module !== "undefined") module.exports=laboratorio;

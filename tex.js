// Lab do Campo: converte as fórmulas do app (texto com × ÷ · sub/sup) em LaTeX e renderiza com KaTeX.
(function(){
'use strict';
const SUBM={'₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9','ₙ':'n','ᵢ':'i','ₑ':'e','ₐ':'a','ₓ':'x','ₜ':'t','ₘ':'m','ₖ':'k','₊':'+','₋':'-'};
const SUPM={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','ⁿ':'n','⁺':'+','⁻':'-','ᴬ':'A','ᴮ':'B','ʰ':'h','ˣ':'x','ⁱ':'i','ᵐ':'m','ᵏ':'k','ᵗ':'t','ᵖ':'p','ʳ':'r'};
const GR={'α':'\\alpha','β':'\\beta','γ':'\\gamma','δ':'\\delta','ε':'\\varepsilon','ζ':'\\zeta','η':'\\eta','θ':'\\theta','κ':'\\kappa','λ':'\\lambda','μ':'\\mu','ν':'\\nu','ξ':'\\xi','π':'\\pi','ρ':'\\rho','σ':'\\sigma','τ':'\\tau','φ':'\\varphi','χ':'\\chi','ψ':'\\psi','ω':'\\omega','Δ':'\\Delta','Γ':'\\Gamma','Θ':'\\Theta','Λ':'\\Lambda','Σ':'\\Sigma','Φ':'\\Phi','Ω':'\\Omega','Π':'\\Pi'};
const OPS={'×':'\\times','·':'\\cdot','+':'+','−':'-','-':'-','±':'\\pm','∓':'\\mp','*':'\\cdot'};
const RELS={'=':'=','≈':'\\approx','≅':'\\cong','≠':'\\neq','≤':'\\leq','≥':'\\geq','<':'<','>':'>','∝':'\\propto','→':'\\to','⇒':'\\Rightarrow','⇔':'\\Leftrightarrow','⇌':'\\rightleftharpoons','←':'\\leftarrow','↔':'\\leftrightarrow','~':'\\sim','∼':'\\sim','≡':'\\equiv','∈':'\\in'};
const FUN={sen:'\\operatorname{sen}',cos:'\\cos',tg:'\\operatorname{tg}',tan:'\\tan',log:'\\log',ln:'\\ln',exp:'\\exp',máx:'\\max',mín:'\\min'};
const UN=new Set(['s','h','m','min','kg','g','mg','μg','L','mL','km','cm','mm','nm','μm','ha','t','W','kW','MW','GW','kWh','J','kJ','MJ','cal','kcal','mol','Hz','kHz','MHz','N','Pa','kPa','atm','V','A','mA','Ω','kΩ','C','K','T','eV','dB','lm','lx','ppm','ppb','bpm','rpm','ano','anos','mês','meses','dia','dias','semana','semanas','hora','horas','R$','u','mca','kgf','gf','km/h','m/s','m/s²','g/mL','g/L','mg/L','μg/L','kg/m³','g/cm³','L/dia','mol/L','L/s','m³/s','mm/mês','W/m²','J/kg','cal/g']);
const LET=/[A-Za-zÀ-ÖØ-öø-ÿ]/;
const TXM={'²':'$^{2}$','³':'$^{3}$','¹':'$^{1}$','º':'$^{\\underline{\\text{o}}}$','ª':'$^{\\underline{\\text{a}}}$','μ':'$\\mu$','ᵏ':'$^{k}$','ᵗ':'$^{t}$','ᵐ':'$^{m}$','∛':'$\\sqrt[3]{\\,}$','√':'$\\surd$','°':'$^{\\circ}$','½':'$\\frac12$','→':'$\\to$','≈':'$\\approx$','×':'$\\times$'};
const esc=t=>t.replace(/\\/g,'\\textbackslash ').replace(/([%#&_{}])/g,'\\$1').replace(/~/g,'\\textasciitilde ').replace(/\^/g,'\\textasciicircum ').replace(/\$/g,'\\$').replace(/[²³¹ºªμᵏᵗᵐ∛√°½→≈×]/g,c=>TXM[c]);
const decode=s=>s.replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/\u202F/g,' ');

// ---------- tokenizador ----------
function tokenize(s){
 s=s.replace(/<sub>/g,'\uE000').replace(/<\/sub>/g,'\uE001').replace(/<sup>/g,'\uE002').replace(/<\/sup>/g,'\uE003').replace(/<\/?(b|i|em|strong|span[^>]*)>/g,'');
 if(/<[a-z]/i.test(s))throw 'html';
 s=decode(s);
 const T=[];let i=0;const n=s.length;
 const push=(k,v,sp)=>T.push({k,v,sp});
 while(i<n){
  let sp=false;while(i<n&&/\s/.test(s[i])){sp=true;i++}
  if(i>=n)break;const c=s[i];
  if(c==='\uE000'||c==='\uE002'){const e=s.indexOf(c==='\uE000'?'\uE001':'\uE003',i);const inner=s.slice(i+1,e<0?n:e);push(c==='\uE000'?'sub':'sup',inner,sp);i=e<0?n:e+1;continue}
  if(SUBM[c]){let v='';while(i<n&&SUBM[s[i]]){v+=SUBM[s[i]];i++}if(s[i]==='/'&&SUBM[s[i+1]]){i++;v+='/';while(i<n&&SUBM[s[i]]){v+=SUBM[s[i]];i++}}push('sub',v,sp);continue}
  if(c==='′'||c==='″'||(c==='\''&&T.length&&!sp&&/var|word/.test(T[T.length-1].k))){push('prime',c==='″'?"''":"'",sp);i++;continue}
  if(SUPM[c]){let v='';while(i<n&&SUPM[s[i]]){v+=SUPM[s[i]];i++}push('sup',v,sp);continue}
  if(c==='½'){push('half','',sp);i++;continue}
  if(/[0-9]/.test(c)||(c===','&&/[0-9]/.test(s[i+1]||'')&&T.length&&T[T.length-1].k==='num'&&!sp)){
   let v='';while(i<n){if(/[0-9]/.test(s[i])){v+=s[i];i++;continue}
    if((s[i]===','||s[i]==='.')&&/[0-9]/.test(s[i+1]||'')&&/[0-9]/.test(s[i-1]||'')){v+=s[i];i++;continue}
    if(s[i]===' '&&/^ [0-9]{3}(?![0-9])/.test(s.slice(i,i+5))&&/[0-9]/.test(s[i-1])&&!/,/.test(v)){v+='\u2009';i++;continue}
    break}
   push('num',v,sp);continue}
  if(c==='R'&&s[i+1]==='$'){push('word','R$',sp);i+=2;continue}
  if(LET.test(c)||((c==='μ'||c==='°')&&LET.test(s[i+1]||''))){
   let v=c;i++;
   while(i<n){const d=s[i];
    if(LET.test(d)||/[0-9]/.test(d)&&v.length>=1&&LET.test(v[0])&&v.length>=2){v+=d;i++;continue}
    if((d==='-'||d==='\'')&&LET.test(s[i+1]||'')&&LET.test(v[v.length-1])){v+=d;i++;continue}
    if(d==='/'&&LET.test(s[i+1]||'')&&(v.length>=2||/[a-zA-Z]/.test(v))&&!/[α-ωΑ-Ω]/.test(s[i+1])){
     // unidade composta (m/s, kg/m³, g/mL)
     let j=i+1,w='';while(j<n&&(LET.test(s[j])||SUPM[s[j]]))j++;w=s.slice(i+1,j);
     if(!(v.length===1&&w.length===1&&/[A-Z]/.test(v+w))&&(UN.has(v+'/'+w.replace(/[²³]/g,''))||UN.has(v)||v.length<=3)){v+='/'+w.replace(/²/g,'²').replace(/³/g,'³');i=j;continue}
    }
    if((d==='²'||d==='³')&&UN.has(v)&&/^(m|cm|km|dm|mm|s)$/.test(v)){v+=d;i++;continue}
    break}
   if(v.length===1&&/[0-9]/.test(s[i]||'')&&!sp&&false){}
   push(v.length>1?'word':'var',v,sp);continue}
  if(c==='Δ'&&/[A-Za-zα-ω]/.test(s[i+1]||'')&&!/[A-Za-zÀ-ÿ]/.test(s[i+2]||'')){const x=s[i+1];push('var','\\Delta '+(GR[x]||x),sp);i+=2;continue}
  if(GR[c]){push('var',GR[c],sp);i++;continue}
  if(c==='√'){push('sqrt','',sp);i++;continue}
  if(c==='÷'){push('div','',sp);i++;continue}
  if(c==='/'){const sp2=/\s/.test(s[i+1]||'');push((sp&&sp2)?'div':'slash','',sp);i++;continue}
  if(c==='^'){push('caret','',sp);i++;continue}
  if(c==='°'){push('deg','',sp);i++;continue}
  if(c==='%'){push('pct','',sp);i++;continue}
  if(c==='‰'){push('pct','‰',sp);i++;continue}
  if(c==='…'||(c==='.'&&s.slice(i,i+3)==='...')){push('dots','',sp);i+=c==='…'?1:3;continue}
  if(c==='−'||c==='-'){push('op','-',sp);i++;continue}
  if(OPS[c]){push('op',OPS[c],sp);i++;continue}
  if(RELS[c]){push('rel',RELS[c],sp);i++;continue}
  if(c==='('||c==='['||c==='{'){push('open',c,sp);i++;continue}
  if(c===')'||c===']'||c==='}'){push('close',c,sp);i++;continue}
  if(c==='|'){push('bar','',sp);i++;continue}
  if(c==='!'&&T.length&&!sp&&/num|var|close/.test(T[T.length-1].k)){push('fact','',sp);i++;continue}
  push('punct',c,sp);i++;
 }
 return T;
}

// ---------- agrupamento: transforma tokens em "átomos" com LaTeX ----------
function scriptTex(raw){
 // conteúdo de sub/sup
 if(/^[0-9]+\/[0-9]+$/.test(raw))return raw;
 if(/^[0-9+\-−.,]+$/.test(raw))return raw.replace(/−/g,'-').replace(/,/g,'{,}');
 if(/^[A-Za-z]$/.test(raw))return raw;
 if(GR[raw])return GR[raw];
 try{return conv(tokenize(raw),true)}catch(e){return '\\text{'+esc(raw)+'}'}
}
function sci(x){if(!isFinite(x)||x===0)return null;const e=Math.floor(Math.log10(Math.abs(x)));let m=x/Math.pow(10,e);m=Math.round(m*100)/100;let ee=e;if(Math.abs(m)>=10){m/=10;ee++}
 return String(m).replace('.','{,}')+' \\times 10^{'+ee+'}'}
function numTex(v){
 const raw=v.replace(/\u2009/g,'').replace(/\./g,'').replace(',','.');const ip=raw.split('.')[0];
 if(ip.length>=10&&/^\d/.test(raw)){const r=sci(parseFloat(raw));if(r)return r}
 if(/^0\.0{4,}\d/.test(raw)){const r=sci(parseFloat(raw));if(r)return r}
 return v.replace(/,/g,'{,}').replace(/\u2009/g,'\\,')}

// converte uma lista de tokens em LaTeX
function conv(T,inner){
 // 1) resolve parênteses em grupos para achar operandos
 const out=[];let k=0;
 function readFactor(arr,idx){return idx}
 // primeiro passo: montar itens lineares
 const items=[];
 for(let i=0;i<T.length;i++){
  const t=T[i];const prev=items[items.length-1];
  switch(t.k){
   case 'num':items.push({k:'num',v:numTex(t.v),sp:t.sp});break;
   case 'word':{
    const lw=t.v.toLowerCase();
    if(FUN[lw]||(FUN[t.v])){items.push({k:'fun',v:FUN[lw]||FUN[t.v],sp:t.sp});break}
    if(prev&&prev.k==='text'&&(t.sp||prev.open)){prev.v+=(t.sp?' ':'')+t.v;break}
    items.push({k:'text',v:t.v,sp:t.sp,unit:UN.has(t.v)});break}
   case 'var':{
    const nx=T[i+1];
    // letra isolada no meio de texto (artigo, conjunção) vira texto
    if(t.v.length===1&&prev&&prev.k==='text'&&t.sp&&nx&&nx.k==='word'&&nx.sp&&/^[aeoAOéÉàÀ]$/.test(t.v)){prev.v+=' '+t.v;break}
    if(t.v.length===1&&prev&&prev.k==='text'&&t.sp&&(!nx||nx.k==='word')&&/^[aeoé]$/.test(t.v)&&nx){prev.v+=' '+t.v;break}
    if(prev&&prev.k==='num'&&t.sp&&UN.has(t.v)&&(!nx||!/^(var|num|open)$/.test(nx.k)||nx.sp)&&!(nx&&(nx.k==='sub'))){items.push({k:'text',v:t.v,sp:t.sp,unit:true});break}
    items.push({k:'var',v:t.v,sp:t.sp});break}
   case 'sub':case 'sup':{
    const tex=(t.k==='sub'?'_':'^')+'{'+scriptTex(t.v)+'}';
    if(prev&&!t.sp){
     if(prev.k==='text'&&t.k==='sup'&&/^[23]$/.test(t.v)&&prev.unit){prev.v+=(t.v==='2'?'²':'³');break}
     if(prev.k==='text'){ // CO₂, H₂O dentro de texto: quebra o texto
      const m=prev.v.match(/^(.*?)(\S+)$/);
      if(m){prev.v=m[1].replace(/ $/,'');const w={k:'textatom',v:'\\mathrm{'+esc(m[2])+'}'+tex,sp:!!m[1]};if(!prev.v)items.pop();items.push(w);break}
     }
     if(prev.k==='grp'||prev.k==='close'){prev.post=(prev.post||'')+tex;break}
     prev.v+=tex;prev.scr=true;break}
    items.push({k:'var',v:'{}'+tex,sp:t.sp});break}
   case 'half':{if(prev&&!t.sp){prev.v+='_{1/2}'}else items.push({k:'num',v:'\\tfrac{1}{2}',sp:t.sp});break}
   case 'deg':{const nx=T[i+1];if(nx&&(nx.k==='var'||nx.k==='word')&&/^(C|F|K)$/.test(nx.v)&&!nx.sp){items.push({k:'unitdeg',v:'{}^{\\circ}\\mathrm{'+nx.v+'}',sp:t.sp});i++}else if(prev&&!t.sp){prev.v+='^{\\circ}'}else items.push({k:'var',v:'{}^{\\circ}',sp:t.sp});break}
   case 'pct':items.push({k:'pct',v:t.v==='‰'?'\\text{‰}':'\\%',sp:t.sp});break;
   case 'fact':if(prev){if(prev.k==='close'||prev.k==='grp')prev.post=(prev.post||'')+'!';else prev.v+='!'}break;
   case 'prime':if(prev){if(prev.k==='close')prev.post=(prev.post||'')+t.v;else prev.v+=t.v}break;
   case 'dots':items.push({k:'var',v:'\\dots',sp:t.sp});break;
   case 'op':items.push({k:'op',v:t.v,sp:t.sp});break;
   case 'rel':items.push({k:'rel',v:t.v,sp:t.sp});break;
   case 'div':items.push({k:'div',sp:t.sp});break;
   case 'slash':items.push({k:'slash',sp:t.sp});break;
   case 'caret':items.push({k:'caret',sp:t.sp});break;
   case 'sqrt':items.push({k:'sqrt',sp:t.sp});break;
   case 'open':items.push({k:'open',v:t.v,sp:t.sp});break;
   case 'close':items.push({k:'close',v:t.v,sp:t.sp});break;
   case 'bar':items.push({k:'var',v:'|',sp:t.sp});break;
   case 'punct':{
    const c=t.v;
    if(prev&&(prev.k==='text')&&/[,:;.!?"“”'’]/.test(c)){prev.v+=(t.sp&&/["“]/.test(c)?' ':'')+c;if(/["“]/.test(c))prev.open=!prev.open;break}
    if(/["“”]/.test(c)){items.push({k:'text',v:c,sp:t.sp,open:/["“]/.test(c)});break}
    if(c===':'){items.push({k:'rel',v:'\\colon',sp:t.sp});break}
    if(c===',')
     {items.push({k:'comma',v:',',sp:t.sp});break}
    if(c===';'){items.push({k:'comma',v:';',sp:t.sp});break}
    items.push({k:'text',v:c,sp:t.sp});break}
  }
 }
 // texto entre parênteses vira um só texto: "(com proposta)"
 for(let i=0;i<items.length-2;i++){
  if(items[i].k==='open'&&items[i].v==='('){
   let j=i+1;while(j<items.length&&/^(text|comma)$/.test(items[j].k))j++;
   if(j>i+1&&j<items.length&&items[j].k==='close'&&items[j].v===')'){
    const v='('+items.slice(i+1,j).map((x,q)=>(q&&x.sp?' ':'')+(x.k==='comma'?x.v:x.v)).join('')+')';
    items.splice(i,j-i+1,{k:'text',v,sp:items[i].sp});
   }
  }
 }
 // junta textos vizinhos separados apenas por vírgula
 for(let i=1;i<items.length-1;i++){if(items[i].k==='comma'&&items[i-1].k==='text'&&items[i+1].k==='text'){items[i-1].v+=items[i].v+' '+items[i+1].v;items.splice(i,2);i--}}
 // 2) monta árvore por parênteses
 function group(list){
  const st=[[]];
  for(const it of list){
   if(it.k==='open'){const g={k:'grp',o:it.v,items:[],sp:it.sp};st[st.length-1].push(g);st.push(g.items);continue}
   if(it.k==='close'&&st.length>1){st.pop();const par=st[st.length-1];const g=par[par.length-1];g.c=it.v;if(it.post)g.post=it.post;continue}
   st[st.length-1].push(it)}
  while(st.length>1){st.pop()}
  return st[0]}
 const tree=group(items);
 return render(tree);
}
const OPEN={'(':'(','[':'[','{':'\\{'},CLOSE={')':')',']':']','}':'\\}'};
function isAtom(it){return it&&/^(num|var|text|textatom|grp|fun|pct|unitdeg|frac)$/.test(it.k)}
function render(list){
 // potências: x ^ (…) / x ^ n
 for(let i=0;i<list.length;i++){
  if(list[i].k==='caret'&&i>0&&list[i+1]){const b=list[i+1];const ex=b.k==='grp'?render(b.items):texOf(b);list[i-1]={k:list[i-1].k==='grp'?'grp':'var',items:list[i-1].items,o:list[i-1].o,c:list[i-1].c,v:(list[i-1].k==='grp'?texOf(list[i-1]):texOf(list[i-1]))+'^{'+ex+'}',done:true,sp:list[i-1].sp};list.splice(i,2);i--}
 }
 // raiz
 for(let i=0;i<list.length;i++){
  if(list[i].k==='sqrt'&&list[i+1]){const b=list[i+1];const inside=b.k==='grp'?render(b.items):texOf(b);list.splice(i,2,{k:'var',v:'\\sqrt{'+inside+'}',sp:list[i].sp});}
 }
 // a/b sem espaços entre dois átomos simples
 for(let i=1;i<list.length-1;i++){
  if(list[i].k!=='slash')continue;const A=list[i-1],B=list[i+1];
  if(/^(num|var|grp|frac)$/.test(A.k)&&/^(num|var|grp)$/.test(B.k)&&!B.sp&&!list[i].sp){
   const st=x=>x.k==='grp'&&x.o==='('&&!x.done?render(x.items):texOf(x);
   list.splice(i-1,3,{k:'frac',v:'\\frac{'+st(A)+'}{'+st(B)+'}',sp:A.sp});i--}
 }
 // frações: ÷ e " / " (com espaços)
 for(let i=0;i<list.length;i++){
  if(list[i].k!=='div')continue;
  // operando à direita: um fator (sequência de átomos sem operador)
  let b=i+1;const r0=b;if(list[b]&&list[b].k==='op'&&list[b].v==='-')b++;
  while(b<list.length&&isAtom(list[b])){b++;if(list[b-1].k==='fun')continue;if(list[b]&&list[b].sp&&list[b].k!=='grp'&&list[b-1].k!=='text'&&!(list[b].k==='text'&&list[b].unit))break}
  // operando à esquerda: termo inteiro (produtos incluídos)
  let a=i-1;while(a>=0&&(isAtom(list[a])||(list[a].k==='op'&&/\\times|\\cdot/.test(list[a].v))))a--;a++;
  if(a>=i||b===r0){list[i]={k:'op',v:'\\div',sp:true};continue}
  const L=list.slice(a,i),R=list.slice(r0,b);
  const strip=arr=>arr.length===1&&arr[0].k==='grp'&&/[(\[]/.test(arr[0].o)&&!arr[0].done&&!arr[0].post?render(arr[0].items):join(arr);
  const nT=strip(L),dT=strip(R),tl=x=>x.replace(/\\(text|allowbreak|dfrac|frac|cdot|times)/g,'').replace(/[{}\\ ]/g,'').length;
  if(tl(nT)>22||tl(dT)>22){list[i]={k:'op',v:'\\div',sp:true};continue}
  const fr={k:'frac',v:'\\dfrac{'+nT+'}{'+dT+'}',sp:L[0].sp};
  list.splice(a,b-a,fr);i=a;
 }
 return join(list);
}
function texOf(it){
 switch(it.k){
  case 'grp':return (it.done?it.v:(OPEN[it.o]||'(')+render(it.items)+(it.c?CLOSE[it.c]:''))+(it.post||'');
  case 'text':{const w=it.v.split(' ');if(w.length<3)return '\\text{'+esc(it.v)+'}';return w.map(x=>'\\text{'+esc(x)+'}').join('\\ \\allowbreak ')}
  case 'op':return it.v;case 'rel':return it.v;
  case 'slash':return '/';case 'div':return '\\div';
  case 'comma':return it.v+'\\,';
  default:return it.v||'';
 }
}
function join(list){
 let s='';
 for(let i=0;i<list.length;i++){
  const it=list[i],pv=list[i-1];let t=texOf(it);
  if(pv){
   const tA=it.k==='text',tP=pv.k==='text';
   if(tA&&it.unit&&(pv.k==='num'||pv.k==='pct'))s+='\\,';
   else if((tA||tP)&&isAtom(pv)&&isAtom(it))s+='\\ ';
   else if(it.k==='unitdeg'&&pv.k==='num'){}
   else if(it.k==='grp'&&pv.k==='text')s+='\\ ';
  }
  if(it.k==='op'&&it.v==='-'&&(!pv||/^(rel|op|comma|div)$/.test(pv.k)||pv.k==='open'))t='-';
  s+=(s?' ':'')+t;
 }
 return s;
}

// ---------- química (mhchem) ----------
function chem(s){
 const p=decode(s.replace(/<sub>(.*?)<\/sub>/g,(_,x)=>x).replace(/<sup>(.*?)<\/sup>/g,(_,x)=>'^{'+x+'}').replace(/<[^>]+>/g,''));
 let q='';for(const c of p){q+=SUBM[c]||(SUPM[c]?'^'+SUPM[c]:c)}
 q=q.replace(/\^\+\^?/g,'^+').replace(/→/g,'->').replace(/⇌/g,'<=>').replace(/·/g,' * ').replace(/−/g,'-').replace(/\^(\d)\^?([+\-])/g,'^{$1$2}').replace(/\^([+\-])\^?(\d)/g,'^{$2$1}');
 return '\\ce{'+q+'}';
}
function isChem(s){
 const p=decode(s.replace(/<[^>]+>/g,''));
 if(!/[→⇌]/.test(p))return false;
 const sides=p.split(/[→⇌]/);
 return sides.every(x=>{const t=x.trim();return t&&/^([A-Z][a-z]?|\d|[₀-₉]|\(|\)|[⁰-⁹⁺⁻]|\s|\+|·|\[|\])+$/.test(t)&&/[A-Z]/.test(t)})&&/[₀-₉]|<sub>|[A-Z][a-z]?[A-Z]/.test(s);
}

// ---------- decisão: fórmula ou texto ----------
function mathy(s){
 const p=decode(s.replace(/<[^>]+>/g,''));
 if(!/[=≈≤≥∝×÷·+−\-\/√^→⇒⇌<>]|[0-9]/.test(p)&&!/<su[bp]>/.test(s)&&!/[₀-₉⁰-⁹²³]/.test(p))return false;
 const letters=(p.match(/[A-Za-zÀ-ÿ]/g)||[]).length,len=p.replace(/\s/g,'').length;
 // frases longas quase sem matemática ficam como texto
 const ops=(p.match(/[=≈≤≥∝×÷·+−√^→⇒]/g)||[]).length+(p.match(/\s\/\s/g)||[]).length;
 if(ops===0&&!/[0-9]/.test(p))return false;
 if(letters/len>0.8&&ops<1&&p.length>30)return false;
 return true;
}
function tex(s){
 if(isChem(s))return chem(s);
 return conv(tokenize(s));
}
const K=()=>typeof katex!=='undefined'?katex:null;
const cache=new Map();
function render1(s,display){
 const key=(display?'D':'I')+s;if(cache.has(key))return cache.get(key);
 let h=null;const k=K();
 if(k&&mathy(s)){try{const t=tex(s);h=k.renderToString(t,{throwOnError:true,displayMode:false,strict:'ignore',trust:false,output:'html'})}catch(e){h=null}}
 if(cache.size>3000)cache.clear();cache.set(key,h);return h;
}
// separadores "  ·  " e "&nbsp;·&nbsp;"
const SEP=/(?:\s*&nbsp;)+\s*·\s*(?:&nbsp;\s*)+|\s{2,}·\s{2,}|\s*&nbsp;\s*⇒\s*&nbsp;\s*/;
function parts(s){const out=[];s.split(SEP).map(x=>x.trim()).filter(Boolean).forEach(x=>{
  const p=decode(x.replace(/<[^>]+>/g,''));
  if(/\s·\s/.test(p)){const segs=x.split(/\s·\s/);const pl=segs.map(y=>decode(y.replace(/<[^>]+>/g,'')));
   const hasRel=y=>/[=≈→:≤≥⇒]/.test(y),pure=y=>!/[=≈≤≥∝×÷+−\/√^→⇒0-9]/.test(y);
   if(pl.every(y=>hasRel(y))||pl.every(pure)){segs.forEach(y=>out.push(y.trim()));return}}
  out.push(x)});return out}
// equação de livro: .lveq
function eq(inner){
 if(!K())return null;
 let main=inner,leg='';
 const m=inner.match(/^([\s\S]*?)<small>([\s\S]*)<\/small>\s*$/);if(m){main=m[1];leg=m[2]}
 const ps=parts(main);let any=false;
 const rows=ps.map(p=>{const h=render1(p,true);if(h){any=true;return `<div class="kq">${h}</div>`}return `<div class="kt">${p}</div>`});
 let L='';
 if(leg){
  let items=leg.split(/\s+·\s+/);
  if(items.length>1&&!items.every(x=>/\s=\s|\s—\s|:\s|\s(em|é|são)\s/.test(x)||(x.match(/[a-zà-ú]{4,}/g)||[]).length>=2)){const h=render1(leg);if(h)return {rows:rows.join(''),leg:'<div class="kleg kc">'+h+'</div>',text:!any}}
  L='<div class="kleg">'+items.map(x=>{const mm=x.match(/^(.{1,28}?)\s=\s(.+)$/);if(mm&&!/\s[a-zà-ú]{3,}\s/.test(mm[1])){let h=null;try{h=katex.renderToString(tex(mm[1].trim()),{throwOnError:true,strict:'ignore'})}catch(e){}if(h)return `<span>${h} — ${mm[2]}</span>`}return `<span>${x}</span>`}).join('')+'</div>';
 }
 return {rows:rows.join(''),leg:L,text:!any};
}
// barra de fórmula do experimento
function fx(s){
 if(!K()||typeof s!=='string')return null;
 const ps=parts(s);let any=false;
 const h=ps.map(p=>{const r=render1(p);if(r){any=true;return `<span class="kfx">${r}</span>`}return `<span class="kft">${p}</span>`}).join('<span class="ksep"></span>');
 return any?h:null;
}
window.LTEX={render1,tex,eq,fx,mathy,_tok:tokenize,_parts:parts};
})();

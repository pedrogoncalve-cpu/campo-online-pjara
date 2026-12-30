// Lab do Campo: converte as fórmulas do app (texto com × ÷ · sub/sup) em LaTeX e renderiza com KaTeX.
(function(){
'use strict';
const SUBM={'₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9','ₙ':'n','ᵢ':'i','ₑ':'e','ₐ':'a','ₓ':'x','ₜ':'t','ₘ':'m','ₖ':'k','₊':'+','₋':'-'};
const SUPM={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','ⁿ':'n','⁺':'+','⁻':'-','ᴬ':'A','ᴮ':'B','ʰ':'h','ˣ':'x','ⁱ':'i','ᵐ':'m','ᵏ':'k','ᵗ':'t','ᵖ':'p','ʳ':'r'};
const GR={'α':'\\alpha','β':'\\beta','γ':'\\gamma','δ':'\\delta','ε':'\\varepsilon','ζ':'\\zeta','η':'\\eta','θ':'\\theta','κ':'\\kappa','λ':'\\lambda','μ':'\\mu','ν':'\\nu','ξ':'\\xi','π':'\\pi','ρ':'\\rho','σ':'\\sigma','τ':'\\tau','φ':'\\varphi','χ':'\\chi','ψ':'\\psi','ω':'\\omega','Δ':'\\Delta','Γ':'\\Gamma','Θ':'\\Theta','Λ':'\\Lambda','Σ':'\\Sigma','Φ':'\\Phi','Ω':'\\Omega','Π':'\\Pi'};
const OPS={'×':'\\times','·':'\\cdot','+':'+','−':'-','-':'-','±':'\\pm','∓':'\\mp','*':'\\cdot'};
const RELS={'=':'=','≈':'\\approx','≅':'\\cong','≠':'\\neq','≤':'\\leq','≥':'\\geq','<':'<','>':'>','∝':'\\propto','→':'\\to','⇒':'\\Rightarrow','⇔':'\\Leftrightarrow','⇌':'\\rightleftharpoons','←':'\\leftarrow','↔':'\\leftrightarrow','~':'\\sim','∼':'\\sim','≡':'\\equiv','∈':'\\in'};
const FUN={sen:'\\operatorname{sen}',cos:'\\cos',tg:'\\operatorname{tg}',tan:'\\tan',log:'\\log',ln:'\\ln',exp:'\\exp',máx:'\\max',mín:'\\min'};
const UN=new Set(['s','h','m','min','kg','g','mg','μg','L','mL','km','cm','mm','nm','μm','ha','t','W','kW','MW','GW','kWh','J','kJ','MJ','cal','kcal','mol','Hz','kHz','MHz','N','Pa','kPa','atm','V','A','mA','Ω','kΩ','C','K','T','eV','dB','lm','lx','ppm','ppb','bpm','rpm','ano','anos','mês','meses','dia','dias','semana','semanas','hora','horas','R$','u','mca','kgf','gf','km/h','m/s','m/s²','g/mL','g/L','mg/L','μg/L','kg/m³','g/cm³','L/dia','mol/L','L/s','m³/s','mm/mês','W/m²','J/kg','cal/g','N/C']);
const LET=/[A-Za-zÀ-ÖØ-öø-ÿ]/;
const TXM={'²':'$^{2}$','³':'$^{3}$','¹':'$^{1}$','º':'$^{\\underline{\\text{o}}}$','ª':'$^{\\underline{\\text{a}}}$','μ':'$\\mu$','ᵏ':'$^{k}$','ᵗ':'$^{t}$','ᵐ':'$^{m}$','∛':'$\\sqrt[3]{\\,}$','√':'$\\surd$','°':'$^{\\circ}$','½':'$\\frac12$','→':'$\\to$','≈':'$\\approx$','×':'$\\times$'};
const esc=t=>t.replace(/\\/g,'\\textbackslash ').replace(/([%#&_{}])/g,'\\$1').replace(/~/g,'\\textasciitilde ').replace(/\^/g,'\\textasciicircum ').replace(/\$/g,'\\$').replace(/[²³¹ºªμᵏᵗᵐ∛√°½→≈×]/g,c=>TXM[c]);
const decode=s=>s.replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/\u202F/g,' ');

// ---------- tokenizador ----------
function tokenize(s){
 s=s.replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)√/g,(m,d)=>'√\uE020'+[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('')+'\uE021');
 s=s.replace(/(^|[^A-Za-z0-9])([A-Za-zα-ωΔΣΩ])_([A-Za-z0-9À-ÿ]+)/g,'$1$2<sub>$3</sub>');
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
  if(c==='μ'&&LET.test(s[i+1]||'')){let j=i+1;while(j<n&&LET.test(s[j]))j++;const w=s.slice(i,j);if(!UN.has(w)||(!sp&&i>0&&/[0-9A-Za-z)]/.test(s[i-1]))){push('var',GR[c],sp);i++;continue}}
  if(LET.test(c)||((c==='μ'||c==='°')&&LET.test(s[i+1]||''))){
   let v=c;i++;
   while(i<n){const d=s[i];
    if(LET.test(d)||/[0-9]/.test(d)&&v.length>=1&&LET.test(v[0])&&v.length>=2){v+=d;i++;continue}
    if((d==='-'||d==='\'')&&LET.test(s[i+1]||'')&&LET.test(v[v.length-1])){v+=d;i++;continue}
    if(d==='/'&&LET.test(s[i+1]||'')&&(v.length>=2||/[a-zA-Z]/.test(v))&&!/[α-ωΑ-Ω]/.test(s[i+1])){
     // unidade composta (m/s, kg/m³, g/mL)
     let j=i+1,w='';while(j<n&&(LET.test(s[j])||SUPM[s[j]]))j++;w=s.slice(i+1,j);
     if(!(v.length===1&&w.length===1&&!UN.has(v+'/'+w.replace(/[²³]/g,'')))&&(UN.has(v+'/'+w.replace(/[²³]/g,''))||(UN.has(v)&&UN.has(w.replace(/[²³]/g,''))))){v+='/'+w.replace(/²/g,'²').replace(/³/g,'³');i=j;continue}
    }
    if((d==='²'||d==='³')&&UN.has(v)&&/^(m|cm|km|dm|mm|s)$/.test(v)){v+=d;i++;continue}
    break}
   if(v.length===1&&/[0-9]/.test(s[i]||'')&&!sp&&false){}
   {const lt=T[T.length-1];if(/^[A-Za-z]{2,3}$/.test(v)&&!UN.has(v)&&!FUN[v]&&((!sp&&lt&&/num|var|close/.test(lt.k))||(s[i]==='/'&&(!lt||(!sp&&/open|op/.test(lt.k)))))){[...v].forEach((ch,q)=>push('var',ch,q?false:sp));continue}}
   push(v.length>1?'word':'var',v,sp);continue}
  if(c==='Δ'&&/[A-Za-zα-ω]/.test(s[i+1]||'')&&!/[A-Za-zÀ-ÿ]/.test(s[i+2]||'')){const x=s[i+1];push('var','\\Delta '+(GR[x]||x),sp);i+=2;continue}
  if(GR[c]){push('var',GR[c],sp);i++;continue}
  if(c==='√'){if(s[i+1]==='\uE020'){const j=s.indexOf('\uE021',i);push('sqrt',s.slice(i+2,j),sp);i=j+1;continue}push('sqrt','',sp);i++;continue}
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
   case 'sqrt':items.push({k:'sqrt',ix:t.v,sp:t.sp});break;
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
  if(list[i].k==='sqrt'&&list[i+1]){const b=list[i+1];const inside=b.k==='grp'?render(b.items):texOf(b);list.splice(i,2,{k:'var',v:'\\sqrt'+(list[i].ix?'['+list[i].ix+']':'')+'{'+inside+'}',sp:list[i].sp});}
 }
 // a/b sem espaços entre dois átomos simples
 for(let i=1;i<list.length-1;i++){
  if(list[i].k!=='slash')continue;const A=list[i-1],B=list[i+1];
  if(/^(num|var|grp|frac)$/.test(A.k)&&/^(num|var|grp)$/.test(B.k)&&!B.sp&&!list[i].sp){
   const st=x=>x.k==='grp'&&x.o==='('&&!x.done?render(x.items):texOf(x);
   let e=i+1;while(list[e+1]&&list[e+1].k==='var'&&!list[e+1].sp)e++;
   const BT=list.slice(i+1,e+1).map(st).join(' ');
   let b0=i-1;while(b0>0&&!list[b0].sp&&/^(num|var)$/.test(list[b0].k)&&/^(num|var)$/.test(list[b0-1].k))b0--;
   const AT=list.slice(b0,i).map(st).join(' ');
   list.splice(b0,e-b0+1,{k:'frac',v:'\\frac{'+AT+'}{'+BT+'}',sp:list[b0].sp});i=b0}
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
const DF=t=>t.replace(/\\frac\{/g,'\\dfrac{');
function render1(s,display){
 const key=(display?'D':'I')+s;if(cache.has(key))return cache.get(key);
 let h=null;const k=K();
 if(k&&mathy(s)){try{let t=DF(tex(s));const mc=t.match(/^\\ce\{([\s\S]*)\}$/);if(mc&&mc[1].length>26){const pp=mc[1].split(/\s+(?=(?:->|<=>|<-|<->)(?:\[[^\]]*\])?\s)/);if(pp.length===2)t='\\begin{array}{c}\\ce{'+pp[0]+'}\\\\ \\ce{'+pp[1]+'}\\end{array}'}h=k.renderToString(t,{throwOnError:true,displayMode:false,strict:'ignore',trust:false,output:'html'})}catch(e){h=null}}
 if(cache.size>3000)cache.clear();cache.set(key,h);return h;
}
// separadores "  ·  " e "&nbsp;·&nbsp;"
const SEP=/(?:\s*&nbsp;)+\s*·\s*(?:&nbsp;\s*)+|\s{2,}·\s{2,}|\s*&nbsp;\s*⇒\s*&nbsp;\s*/;
function parts(s){const out=[];s.split(SEP).map(x=>x.trim()).filter(Boolean).forEach(x=>{
  const p=decode(x.replace(/<[^>]+>/g,''));
  if(/\s·\s/.test(p)){const segs=x.split(/\s·\s/);const pl=segs.map(y=>decode(y.replace(/<[^>]+>/g,'')));
   const hasRel=y=>/[=≈→:≤≥⇒]/.test(y),pure=y=>!/[=≈≤≥∝×÷+−\/√^→⇒0-9]/.test(y);
   if((pl.every(y=>hasRel(y))&&pl.slice(1).every(y=>!/^\s*[\d(√−-]/.test(y)))||pl.every(pure)){segs.forEach(y=>out.push(y.trim()));return}}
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

// ---------- contas no meio do texto (exemplos resolvidos, resumos, resoluções) ----------
const ILT=/<su([bp])>[\s\S]*?<\/su\1>|<\/?b>|<[^>]*>|\s+|R\$|\d+(?:[.,]\d+)*(?: \d{3}(?!\d))*(?:,\d+)?|[A-Za-zÀ-ÖØ-öø-ÿα-ωΑ-Ω]+(?:-[A-Za-zÀ-ÿ]+)*(?:\/[A-Za-zÀ-ÿ]+[²³]?)?[²³]?|[₀-₉ₙᵢₑₐₓₜₘₖ⁰-⁹ⁿ⁺⁻¹²³]+|[\s\S]/g;
const IOP=/^[=≈≠≤≥+−\-×÷·\/^→⇒⇌<>]$/;
function ikind(t){
 if(/^<su[bp]>/.test(t)||/^[₀-₉ₙᵢₑₐₓₜₘₖ⁰-⁹ⁿ⁺⁻¹²³]+$/.test(t))return 'scr';
 if(t==='<b>'||t==='</b>')return 'b';
 if(t[0]==='<')return 'stop';
 if(/^\s+$/.test(t))return t.indexOf('\n')>=0?'stop':'sp';
 if(t==='R$'||t==='√')return 'pre';
 if(/^\d/.test(t))return 'num';
 if(t==='('||t==='[')return 'open';if(t===')'||t===']')return 'close';
 if(/^[%°!′]$/.test(t))return 'post';
 if(IOP.test(t))return 'op';
 if(/^[A-Za-zÀ-ÿα-ωΑ-Ω]/.test(t)){
  const b=t.replace(/[²³]$/,'');
  if(FUN[b])return 'fun';
  if(b.length===1&&!/[À-ÿ]/.test(b))return 'var';
  if(/^[α-ωΑ-Ω]{1,2}$/.test(b)||/^Δ[A-Za-zα-ω]{1,2}$/.test(b))return 'var';
  if(UN.has(b))return 'unit';
  if(/\//.test(b)){const pp=b.split('/');if(pp.every(p=>p.length===1))return 'var';if(pp.every(p=>UN.has(p.replace(/[²³]/g,''))))return 'unit';if(pp.every(p=>p.length<=2))return 'var'}
  if(/^([A-Z][a-z]?)+$/.test(t)&&t.length<=8)return 'chemw';
  return 'word';
 }
 return 'stop';
}
function inlineRuns(html){
 const tk=[];let m;ILT.lastIndex=0;while((m=ILT.exec(html))){tk.push({t:m[0],k:ikind(m[0]),p:m.index})}
 const runs=[];let i=0;
 const nextNs=j=>{while(j<tk.length&&(tk[j].k==='sp'||tk[j].k==='b'))j++;return j};
 while(i<tk.length){
  const k0=tk[i].k;
  if(!(k0==='num'||k0==='var'||(k0==='scr'&&tk[i+1]&&tk[i+1].t==='√')||(k0==='unit'&&/\//.test(tk[i].t))||k0==='open'||k0==='pre'||k0==='fun'||(k0==='chemw'&&tk[i+1]&&tk[i+1].k==='scr'))){i++;continue}
  let j=i,st='E',depth=0,ops=0,gops=0,rt=0,vals=0,good=-1,lastV='',bad=false,chem=0;
  while(j<tk.length){
   const x=tk[j],k=x.k;
   if(k==='b'){j++;continue}
   if(st==='E'){
    if(k==='sp'){j++;continue}
    if(k==='open'){depth++;j++;continue}
    if(k==='pre'||k==='fun'){if(x.t==='√'){ops++;rt=1}j++;continue}
    if(k==='scr'&&tk[j+1]&&tk[j+1].t==='√'){j++;continue}
    if(k==='var'&&/^[eaoEAO]$/.test(x.t)){const y=tk[nextNs(j+1)];if(!y||!(y.k==='op'||y.k==='close'||y.k==='scr'||y.k==='post')||tk[j+1].k==='sp'&&y.k==='op'&&/^[+−\-]$/.test(y.t)&&false)break}
    if(k==='unit'&&/\//.test(x.t)){vals++;lastV='unit';st='A';j++;if(depth===0){good=j;gops=ops};continue}
    if(k==='num'||k==='var'||(k==='chemw'&&tk[j+1]&&tk[j+1].k==='scr')||(k==='chemw'&&chem)){vals++;lastV=k;if(k==='chemw')chem++;st='A';j++;if(depth===0){good=j;gops=ops};continue}
    break;
   }else{
    if(k==='scr'||k==='post'){j++;if(depth===0){good=j;gops=ops};continue}
    if(k==='close'){if(depth===0)break;depth--;j++;lastV='close';if(depth===0){good=j;gops=ops};continue}
    if(k==='op'){if(x.t==='-'&&tk[j-1]&&tk[j-1].k!=='sp'&&tk[j+1]&&tk[j+1].k==='num')break;ops++;st='E';j++;continue}
    if(k==='open'){depth++;st='E';j++;continue}
    if(k==='pre'&&x.t==='√'){ops++;rt=1;st='E';j++;continue}
    if(k==='word'&&/^[a-zα-ω]{2,3}$/.test(x.t)&&tk[j-1]&&tk[j-1].k!=='sp'&&(lastV==='num'||lastV==='var'||lastV==='close')){vals++;lastV='var';j++;if(depth===0)good=j;continue}
    if((k==='var'||k==='num'||k==='chemw')){vals++;lastV=k;j++;if(depth===0){good=j;gops=ops};continue}
    if(k==='unit'&&(lastV==='num'||lastV==='close')){lastV='unit';j++;if(depth===0){good=j;gops=ops};continue}
    if(k==='sp'){const n2=nextNs(j);const y=tk[n2];
     if(y&&(y.k==='op'||((y.k==='unit'||(y.k==='var'&&UN.has(y.t)))&&(lastV==='num'||lastV==='close'))||(y.k==='close'&&depth>0))){if(y.k==='var')y.k='unit';j=n2;continue}
     break}
    break;
   }
  }
  if(good>i&&gops>=1&&(vals>=2||rt)){
   // corta espaços/negrito soltos no fim
   let e=good;while(e<tk.length&&tk[e].t==='</b>')e++;
   const s0=tk[i].p,s1=e<tk.length?tk[e].p:html.length;let src=html.slice(s0,s1);
   // não pega datas e leis (10.639/2003, 21/03/2000)
   const plain=src.replace(/<[^>]+>/g,'');
   if(!/[=≈+−×÷·^→\-]/.test(plain)&&/\d{4}/.test(plain)){i=e;continue}
   // <b> aberto sem fechar dentro do trecho: ajusta
   const ob=(src.match(/<b>/g)||[]).length,cb=(src.match(/<\/b>/g)||[]).length;
   if(ob!==cb){i++;continue}
   runs.push([s0,s1]);i=e;continue;
  }
  i++;
 }
 return runs;
}
function inlineTex(src){
 const segs=src.split(/(<b>[\s\S]*?<\/b>)/).filter(x=>x.trim());
 return segs.map(x=>{const b=/^<b>/.test(x);const y=b?x.slice(3,-4):x;let t=tex(y.trim());const mc=t.match(/^\\ce\{([\s\S]*)\}$/);if(mc)t=mc[1].split(/\s+(?=(?:->|<=>|<-|<->)\s)/).map(p=>'\\ce{'+p+'}').join(' \\allowbreak ');return b?'\\boldsymbol{'+t+'}':t}).join(' ');
}
function inline(html){
 const k=K();if(!k||typeof html!=='string'||!/\d|<su[bp]>|[=×÷·+−\/⇌→√]/.test(html))return html;
 if(html.indexOf('[[')>=0||html.indexOf('<button')>=0)return html.split(/(\[\[[\s\S]*?\]\]|<button[\s\S]*?<\/button>)/).map((x,i)=>i%2?x:inline(x)).join('');
 const runs=inlineRuns(html);if(!runs.length)return html;
 let out='',last=0;
 runs.forEach(([a,b])=>{const src=html.slice(a,b);let h=null;
  let tx='';try{tx=DF(inlineTex(src));h=k.renderToString(tx,{throwOnError:true,displayMode:false,strict:'ignore',trust:false,output:'html'})}catch(e){h=null}
  out+=html.slice(last,a)+(h?'<span class="kin'+(tx.indexOf('\\ce{')>=0?' kce':'')+'">'+h+'</span>':src);last=b});
 return out+html.slice(last);
}
window.LTEX={render1,tex,eq,fx,mathy,inline,_runs:inlineRuns,_tok:tokenize,_parts:parts};
})();

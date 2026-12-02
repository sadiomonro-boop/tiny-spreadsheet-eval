import fs from"node:fs";
const V="#VALUE!",D="#DIV/0!",N="#NUM!",F="#REF!",W="#N/A",Q="#NAME?",B=Date.UTC(1899,11,30),Z=[0,"",false];
const isE=v=>v&&typeof v=="object";
const K=(c,r)=>String.fromCharCode(65+c)+r;
const numRe=/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?%?$/;
function tn(v){if(typeof v!="string")return+v;let t=v.trim();if(!numRe.test(t))throw V;let d=t.endsWith("%");return Number(d?t.slice(0,-1):t)/(d?100:1)}
function tt(v){return v===null?"":typeof v=="boolean"?v?"TRUE":"FALSE":typeof v=="number"?""+ +v.toPrecision(15):v}
function tb(v){if(v===null)return false;if(typeof v!="string")return!!v;let l=v.toLowerCase();if(l=="true"||l=="false")return l=="true";throw V}
function rk(v){return typeof v=="number"?0:typeof v=="string"?1:2}
function cmp(a,b){if(a===null)a=Z[rk(b)];if(b===null)b=Z[rk(a)];let x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)}
function lk(L,v,ty){let c=-1;for(let i=0;i<L.length;i++){let x=L[i];if(x==null||isE(x)||typeof x!=typeof v)continue;let d=cmp(x,v);if(!d&&!ty)return i;if(ty){if(ty>0?d>0:d<0)break;c=i}}return c}
function prs(s){let t=s.match(/"(?:[^"]|"")*"|\$?[A-Za-z]\$?\d+|[A-Za-z]+|\d*\.?\d+|<>|<=|>=|[()&+*/^%=:,<>-]/g),i=0,ops=[["<>","<=",">=","=","<",">"],["&"],["+","-"],["*","/"],["^"]],nx=()=>t[i++];
function rf(x){let m=/^\$?([A-Za-z])\$?(\d+)$/.exec(x);if(!m)return null;let u=m[1].toUpperCase();return[u+m[2],u.charCodeAt(0)-65,+m[2]]}
function prim(){let x=nx();if(x=="("){let e=ex(0);nx();return e}if(x[0]=='"')return x.slice(1,-1).replace(/""/g,'"');if(/[\d.]/.test(x[0]))return Number(x);let r=rf(x);if(r){if(t[i]==":"){nx();let z=rf(nx());let c0=Math.min(r[1],z[1]),r0=Math.min(r[2],z[2]),w=Math.abs(r[1]-z[1])+1,h=Math.abs(r[2]-z[2])+1,cs=[];for(let rr=r0;rr<r0+h;rr++)for(let cc=c0;cc<c0+w;cc++)cs.push(K(cc,rr));return["rng",cs,c0,r0,w,h]}return["ref",[r[0]],r[1],r[2],1,1]}if(t[i]=="("){nx();let a=[];if(t[i]!=")"){for(;;){a.push(ex(0));if(t[i]==","){nx();continue}break}}nx();return[x.toUpperCase(),a]}if(x=="TRUE"||x=="FALSE")return x[0]=="T";return["er",Q]}
function ex(lv){if(lv==5){if(t[i]=="-"||t[i]=="+")return["un",nx(),ex(5)];let n=prim();while(t[i]=="%"){nx();n=["un","%",n]}return n}let l=ex(lv+1);for(;;){let o=ops[lv].find(q=>q==t[i]);if(!o)break;nx();l=[o,l,ex(lv+1)]}return l}
return ex(0)}
let GC;
function ev(n){if(!Array.isArray(n))return n;let t=n[0];if(t=="er")throw n[1];if(t=="ref")return gv(n[1][0]);if(t=="rng")throw V;if(t=="un"){let v=ev(n[2]);if(n[1]=="+")return v;let x=tn(v);return n[1]=="%"?x/100:-x}if(/[A-Z]/.test(t[0]))return ce(n);let o=n[0],l=ev(n[1]),r=ev(n[2]);if(o=="&")return tt(l)+tt(r);if("=<>".includes(o[0])){let c=cmp(l,r);return{"=":c==0,"<>":c!=0,"<":c<0,">":c>0,"<=":c<=0,">=":c>=0}[o]}let a=tn(l),b=tn(r);if(o=="/"){if(b==0)throw D;return nz(a/b)}if(o=="^"){if(a==0&&b==0)throw N;if(a==0&&b<0)throw D;let v=a**b;if(isNaN(v))throw N;return nz(v)}return nz(o=="+"?a+b:o=="-"?a-b:a*b)}
function nz(v){if(!isFinite(v))throw N;return v}
function rc(a){return a[0]=="ref"||a[0]=="rng"?a[1]:null}
function gv(k){let v=GC(k);if(isE(v))throw v.E;return v}
function it(x){return Math.trunc(tn(x))}
function ce(n){let nm=n[0],G=n[1],ar=(l,h)=>G.length<l||G.length>h,dd=a=>{if(a[0]!="ref"&&a[0]!="rng")throw V;return[a[4],a[5],a[2],a[3]]},ea=(a,f)=>{let cs=rc(a);if(!cs)return f(ev(a),0);for(let k of cs){let v=nm=="COUNT"?GC(k):gv(k);if(isE(v))continue;f(v,1)}};
if("SUM AVERAGE MIN MAX COUNT CONCAT".split(" ").includes(nm)){if(!G.length)throw V;let s=0,c=0,lo=Infinity,hi=-Infinity,tx="";for(let a of G)ea(a,(v,rf)=>{if(nm=="COUNT"){if(typeof v=="number"||!rf&&(typeof v=="boolean"||typeof v=="string"&&numRe.test(v.trim())))c++;return}if(nm=="CONCAT"){tx+=tt(v);return}let x=rf?v:tn(v);if(typeof x=="number"){s+=x;c++;if(x<lo)lo=x;if(x>hi)hi=x}});if(nm=="COUNT")return c;if(nm=="CONCAT")return tx;if(nm=="SUM")return nz(s);if(nm=="AVERAGE"){if(!c)throw D;return nz(s/c)}return c?(nm=="MIN"?lo:hi):0}
if(nm=="IF"){if(ar(2,3))throw V;let b=tb(ev(G[0]));return ev(b?G[1]:G[2]??false)}
if(nm=="VLOOKUP"){if(ar(3,4))throw V;let v=ev(G[0]);if(v===null)throw W;let d=dd(G[1]);let ci=it(ev(G[2]));let ap=G.length==4?tb(ev(G[3])):true;if(ci<1)throw V;if(ci>d[0])throw F;let L=rc(G[1]).filter((_,j)=>j%d[0]==0).map(GC);let f=lk(L,v,ap?1:0);if(f<0)throw W;return gv(K(d[2]+ci-1,d[3]+f))}
if(nm=="INDEX"){if(ar(2,3))throw V;let d=dd(G[1]),p;if(G.length==2){let x=it(ev(G[1]));p=d[1]==1&&d[0]>1?[1,x]:[x,1]}else p=[it(ev(G[1])),it(ev(G[2]))];let[row,col]=p;if(row<1||col<1)throw V;if(row>d[1]||col>d[0])throw F;return gv(K(d[2]+col-1,d[3]+row-1))}
if(nm=="MATCH"){if(ar(2,3))throw V;let v=ev(G[0]);if(v===null)throw W;let d=dd(G[1]);let ty=1;if(G.length==3)ty=Math.sign(it(ev(G[2])));if(d[0]>1&&d[1]>1)throw W;let f=lk(rc(G[1]).map(GC),v,ty);if(f<0)throw W;return f+1}
if(nm=="LEN"){if(ar(1,1))throw V;return tt(ev(G[0])).length}
if(nm[0]=="L"||nm[0]=="R"){if(ar(1,2))throw V;let s=tt(ev(G[0]));let nn=1;if(G.length==2)nn=it(ev(G[1]));if(nn<0)throw V;return nm[0]=="L"?s.slice(0,nn):s.slice(-nn||1/0)}
if(nm=="DATE"){if(ar(3,3))throw V;let z=G.map(a=>it(ev(a)));if(z[0]<1900||z[0]>9999)throw N;let s=(Date.UTC(z[0],z[1]-1,z[2])-B)/864e5;if(s<61||s>2958465)throw N;return s}
if(nm[0]=="Y"||nm[0]=="M"||nm[0]=="D"){if(ar(1,1))throw V;let s=Math.floor(tn(ev(G[0])));if(s<61||s>2958465)throw N;let dt=new Date(B+s*864e5);return nm=="YEAR"?dt.getUTCFullYear():nm=="MONTH"?dt.getUTCMonth()+1:dt.getUTCDate()}
throw Q}
function fmt(v){return v===null?"0":typeof v=="number"?(v||"0"):typeof v=="string"?JSON.stringify(v):typeof v=="boolean"?v?"TRUE":"FALSE":v.E}
function run(id){let txt=fs.readFileSync("/input/"+id+"/workbook.txt","utf8"),cells={},order=[],ast={},eg={};for(let line of txt.split("\n")){if(!line)continue;let[ref,ct]=line.split("\t"),c=ct[0]=="="?{f:ct.slice(1)}:ct[0]=="'"?{v:ct.slice(1)}:ct=="TRUE"||ct=="FALSE"?{v:ct=="TRUE"}:/^-?\d+(\.\d+)?$/.test(ct)?{v:+ct}:{v:ct};cells[ref]=c;if(c.f!==undefined){order.push(ref);ast[ref]=prs(c.f)}}for(let ref of order){eg[ref]=[];let wk=n=>{if(!Array.isArray(n))return;if(typeof n[0]=="string"&&/^r/.test(n[0]))n[1].forEach(k=>{if(ast[k]!==undefined)eg[ref].push(k)});else n.forEach(wk)};wk(ast[ref])}let cy={};for(let ref of order){let seen={},st=[ref];while(st.length){let x=st.pop();for(let y of eg[x]){if(y==ref){cy[ref]=1;st=[];break}if(!seen[y]){seen[y]=1;st.push(y)}}}}let memo={};GC=k=>{let v=memo[k];if(v!==undefined)return v;let c=cells[k]||{v:null};if(c.f!==undefined){if(cy[k])v={E:"#CIRC!"};else try{v=ev(ast[k])}catch(e){v={E:typeof e=="string"?e:V}}}else v=c.v;memo[k]=v;return v};let o="/output/"+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+"/values.txt",order.map(ref=>ref+"\t"+fmt(GC(ref))).join("\n")+"\n")}
for(let k=1;k<=10;k++)run("i"+("00"+k).slice(-3));

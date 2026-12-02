import{readFileSync as c,readdirSync as b,mkdirSync as d,writeFileSync as e}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const e0='#VALUE!',e1='#NUM!',e3='#N/A',D0=Date.UTC(1899,11,30);
let CL={},ME={},CY={},st={},FM=[],RF,tk,ti;
function Z(a,b){return a===null?b===null?null:typeof b=='number'?0:typeof b=='string'?'':false:a;}
function Rk(x){return x===null?0:typeof x=='number'?1:typeof x=='string'?2:3;}
function N(v){if(typeof v!='string')return v===null?0:typeof v=='number'?v:v?1:0;const t=v.trim(),p=/%$/.test(t),s=p?t.slice(0,-1):t;if(!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s))throw e0;return p?+s/100:+s;}
function S(v){if(typeof v=='string')return v;if(v==null)return'';if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+ +v.toPrecision(15);}
function B(v){if(typeof v!='string')return v===null?false:typeof v=='boolean'?v:v!==0;if(/^true$/i.test(v))return true;if(/^false$/i.test(v))return false;throw e0;}
function Cm(a,b){a=Z(a,b);b=Z(b,a);const x=Rk(a),y=Rk(b);if(x-y)return x<y?-1:1;if(typeof a=='string')a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b);}
const Tn=x=>Math.trunc(N(x()));
function Tz(s){return[...s.matchAll(/([\d.]+)|("(?:[^"]|"")*")|(\$?([A-Za-z])\$?(\d+))|([A-Za-z]+)|(<>|<=|>=|[=<>+*/^%(),:&-])/g)].map(m=>m[1]?['n',+m[1]]:m[2]?['s',m[2].slice(1,-1).replace(/""/g,'"')]:m[3]?['r',(m[4].charCodeAt(0)&31)*1000+ +m[5]]:m[6]?['w',m[6].toUpperCase()]:['o',m[7]]);}
const pk=()=>tk[ti],nx=()=>tk[ti++];
function P(m){let x=U(),t;while((t=pk())&&t[0]=='o'){const p='111233445'['=<>&+-*/^'.indexOf(t[1][0])];if(!(p>=m))break;nx();x=Bo(t[1],x,P(+p+1));}return x;}
function U(){const t=pk();if(t?.[0]=='o'&&'-+'.includes(t[1])){ti++;const y=U();return()=>t[1]=='-'?-N(y()):y();}let x=pr();while(pk()?.[1]=='%'){nx();const y=x;x=()=>N(y())/100;}return x;}
function pr(){const t=nx();if('ns'.includes(t[0]))return()=>t[1];if(t[0]=='r'){if(pk()?.[1]==':'){nx();const u=nx(),a=Math.min(t[1],u[1]),b=Math.max(t[1],u[1]),g=[a/1000|0,a%1000,b/1000|0,b%1000];RF.push(g);const f=()=>{throw e0};f.g=g;return f;}RF.push(t[1]);const f=()=>G(t[1]);f.r=t[1];return f;}
if(t[0]=='w'){if(t[1]=='TRUE'||t[1]=='FALSE')return()=>t[1]=='TRUE';if(pk()?.[1]=='('){nx();const a=[];for(;pk()[0]!='o'||pk()[1]!=')';){a.push(P(1));if(pk()[1]==',')nx();}nx();const e=IM[t[1]];if(!e)return()=>{throw'#NAME?'};if(a.length<(e[0]/10|0)||a.length>e[0]%10&&e[0]%10<9)return()=>{throw e0};return()=>e[1](a,t[1]);}return()=>{throw'#NAME?'};}if(t[1]=='('){const x=P(1);nx();return x;}return()=>{throw'#NAME?'};}
function Bo(o,l,r){return()=>{const a=l(),b=r();if(o=='&')return S(a)+S(b);if('=<>'.includes(o[0])){const c=Cm(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0;}const x=N(a),y=N(b);if(o=='+')return x+y;if(o=='-')return x-y;if(o=='*')return x*y;if(o=='/'){if(!y)throw'#DIV/0!';const z=x/y;if(!isFinite(z))throw e1;return z;}if(!x&&!y)throw e1;if(!x&&y<0)throw'#DIV/0!';const z=x**y;if(!isFinite(z))throw e1;return z;};}
function W(a,f){for(const g of a){if(g.r)f(g.r,1);else if(g.g){for(let r=g.g[1];r<=g.g[3];r++)for(let c=g.g[0];c<=g.g[2];c++)f(c*1000+r,1);}else f(g,0);}}
function Ag(a,f){let s=0,c=0,mn=1/0,mx=-1/0;W(a,(x,i)=>{const v=i?G(x):N(x());if(i&&+v!==v)return;s+=v;c++;mn=v<mn?v:mn;mx=v>mx?v:mx;});if(f[0]!='M'&&!isFinite(s))throw e1;if(!c&&f[0]=='A')throw'#DIV/0!';return f[0]=='S'?s:f[0]=='A'?s/c:c?f[1]=='I'?mn:mx:0;}
function Ct(a){let c=0;W(a,(x,i)=>{if(i){try{c+=+G(x)===G(x);}catch{}}else{try{const v=x();if(v!==null){if(typeof v=='string')N(v);c++;}}catch{}}});return c;}
function If(a){if(B(a[0]()))return a[1]();return a.length==3?a[2]():false;}
function Lk(v,g,t){let best=null,p=0;for(let r=g[1];r<=g[3];r++)for(let c=g[0];c<=g[2];c++){p++;let x;try{x=G(c*1000+r);}catch{continue;}if(x===null||typeof x!=typeof v)continue;const cm=Cm(x,v);if(!t){if(!cm)return p;}else if(t*cm>0)break;else best=p;}return best;}
function Vl(a){const v=a[0]();if(v===null)throw e3;const g=Tg(a[1]);const col=Tn(a[2]),ap=a.length==4?B(a[3]()):true;if(col<1||col>g[2]-g[0]+1)throw col<1?e0:'#REF!';const p=Lk(v,[g[0],g[1],g[0],g[3]],+ap);if(p===null)throw e3;return G((g[0]+col-1)*1000+g[1]+p-1);}
function Ix(a){const g=Tg(a[0]);const h=g[3]-g[1],w=g[2]-g[0];const q=Tn(a[1]);let row=1,col=1;if(a.length==2){if(!h&&w)col=q;else row=q;}else{row=q;col=Tn(a[2]);}if(row<1||col<1)throw e0;if(row>h+1||col>w+1)throw'#REF!';return G((g[0]+col-1)*1000+g[1]+row-1);}
function Mt(a){const v=a[0]();if(v===null)throw e3;const g=Tg(a[1]);const ty=a.length==3?Tn(a[2]):1;if(g[3]-g[1]&&g[2]-g[0])throw e3;const p=Lk(v,g,ty);if(p===null)throw e3;return p;}
function Cc(a){let s='';W(a,(x,i)=>{s+=S(i?G(x):x());});return s;}
function Lr(a,f){const s=S(a[0]()),n=a.length==2?Tn(a[1]):1;if(n<0)throw e0;return f[0]=='L'?s.slice(0,n):s.slice(s.length-n);}
function Dt(a){const y=Tn(a[0]),m=Tn(a[1]),d=Tn(a[2]);if(y<1900||y>9999)throw e1;const s=(Date.UTC(y,m-1,d)-D0)/864e5;if(!(s>=61&&s<=2958465))throw e1;return s;}
function Ym(a,f){const s=Math.floor(N(a[0]()));if(!(s>=61&&s<=2958465))throw e1;const d=new Date(D0+s*864e5);return f[0]=='Y'?d.getUTCFullYear():f[0]=='M'?d.getUTCMonth()+1:d.getUTCDate();}
function Tg(t){if(t.r)return[t.r/1000|0,t.r%1000,t.r/1000|0,t.r%1000];if(t.g)return t.g;throw e0;}
const IM={SUM:[19,Ag],AVERAGE:[19,Ag],MIN:[19,Ag],MAX:[19,Ag],COUNT:[19,Ct],IF:[23,If],VLOOKUP:[34,Vl],INDEX:[23,Ix],MATCH:[23,Mt],CONCAT:[19,Cc],LEFT:[12,Lr],RIGHT:[12,Lr],LEN:[11,x=>S(x[0]()).length],DATE:[33,Dt],YEAR:[11,Ym],MONTH:[11,Ym],DAY:[11,Ym]};
function G(k){const c=CL[k];if(!c)return null;if(!c.f)return c.v;if(k in ME)return ME[k];if(CY[k])throw'#CIRC!';return ME[k]=c.f();}
function Df(u,ph){st[u]=1;const s=[];for(const e of CL[u].rf){if(typeof e=='number'){if(FM.includes(e))s.push(e);}else for(const k of FM){if((k/1000|0)>=e[0]&&(k/1000|0)<=e[2]&&(k%1000)>=e[1]&&(k%1000)<=e[3])s.push(k);}}for(const v of s){if(st[v]==1)ph.slice(ph.indexOf(v)).forEach(k=>CY[k]=1);else if(!st[v])Df(v,ph.concat(v));}st[u]=2;}
for(const id of b(I)){const ls=c(I+'/'+id+'/workbook.txt','utf8').split('\n');CL={};FM=[];for(const l of ls){const p=l.split('\t');if(p.length<2)continue;const q=p[0],ct=p[1],k=(q.charCodeAt(0)&31)*1000+ +q.slice(1);if(ct[0]=='='){RF=[];tk=Tz(ct.slice(1));ti=0;CL[k]={f:P(1),rf:RF,r:q};FM.push(k);}else CL[k]={v:ct[0]=="'"?ct.slice(1):ct=='TRUE'||ct=='FALSE'?ct=='TRUE':/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct};}
ME={};CY={};st={};for(const s of FM)if(!st[s])Df(s,[s]);let out='';for(const k of FM){let o;try{const v=G(k);o=v===null?'0':typeof v=='number'?v+'':typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE';}catch(e){o=e;}out+=CL[k].r+'\t'+o+'\n';}d(O+'/'+id,{recursive:true});e(O+'/'+id+'/values.txt',out);}

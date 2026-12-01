import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[Q,Z,G,H,J,K,Y]='#VALUE! #DIV/0! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ');
const th=c=>{throw c};
const F=x=>isFinite(x)?x:th(K);
const W=v=>Math.trunc(v);
const A=a=>W(N(ev(a)));
const R=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const nt=s=>{const m=R.exec(s);return m?m[2]?+m[1]/100:+m[1]:th(Q)};
const N=v=>typeof v==='number'?v:v===null?0:typeof v==='boolean'?+v:nt(v);
const T=v=>typeof v==='string'?v:v===null?'':typeof v==='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const B=v=>typeof v==='boolean'?v:v===null?false:typeof v==='number'?!!v:({TRUE:true,FALSE:false})[v.toUpperCase()]??th(Q);
const k=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const o=(a,b)=>{a??=[0,'',false][k(b)];b??=[0,'',false][k(a)];const x=k(a),y=k(b);if(x!==y)return x-y;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const X=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![A-Za-z0-9_.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const tz=s=>[...s.trim().matchAll(X)].map(m=>m[1]||m[2]||m[3]||m[4]||m[5]);
function ps(s){
const t=tz(s);let i=0;const RT=[];
function pr(){
const q=t[i++];
if(q===undefined)throw 0;
if(/^\d/.test(q))return['l',+q];
if(q[0]==='"')return['l',q.slice(1,-1).replaceAll('""','"')];
if(q==='('){const a=cm();i++;return a}
const u=q.toUpperCase(),r=q.replaceAll('$','');
if(t[i]==='('){i++;const a=[];while(t[i]!==')'){a.push(cm());if(t[i]===',')i++}i++;return['f',u,...a]}
if(/^[A-Z][1-9]\d*(:[A-Z][1-9]\d*)?$/.test(r)){const p=r.split(':'),a=at(p[0]),b=p[1]?at(p[1]):a,g=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];RT.push(g);return p[1]?['g',...g]:['c',...g]}
if(u==='TRUE')return['l',true];
if(u==='FALSE')return['l',false];
return['d',u]}
const sg=()=>['-','+'].includes(t[i])?['u',t[i++],sg()]:pr();
const pc=()=>{let a=sg();while(t[i]==='%'){i++;a=['u','%',a]}return a};
const lv=(n,ops)=>()=>{let a=n();while(ops.includes(t[i]))a=['b',t[i++],a,n()];return a};
const pw=lv(pc,['^']);
const ml=lv(pw,['*','/']);
const ad=lv(ml,['+','-']);
const ct=lv(ad,['&']);
const cm=lv(ct,['=','<>','<','>','<=','>=']);
const r=cm();r.rt=RT;if(i!==t.length)throw 0;return r}
let D;
const rc=n=>n[0]==='c'||n[0]==='g'?n:null;
const vl=(c,r)=>{const x=D.get(r*32+c);if(!x)return null;if(x.i)throw Y;if(!x.f||x.d)return x.v;const v=ev(x.a);x.v=v??0;x.d=true;return x.v};
const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(vl(c,r));return o};
const lk=(v,q,t)=>{let f=-1,j=0;for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++,j++){let x;try{x=vl(c,r)}catch{continue}if(x==null||k(x)!==k(v))continue;const p=o(x,v);if(!t){if(!p)return j}else if(t>0?p<=0:p>=0)f=j;else break}return f};
const nm=a=>{const o=[];for(const x of a){const q=rc(x);for(const v of q?cs(q):[N(ev(x))])if(typeof v==='number')o.push(v)}return o};
const sd=(a,l)=>{if(a.length<1||a.length>2)throw Q;const t=T(ev(a[0])),n=a.length===2?A(a[1]):1;if(n<0)throw Q;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,j)=>{if(a.length!==1)throw Q;let n=Math.floor(N(ev(a[0])));if(n<61||n>2958465)throw K;const d=new Date((n-25569)*864e5);return d['getUTC'+['FullYear','Month','Date'][j]]()+(j===1?1:0)};
const mm=(a,g)=>{const x=nm(a);let m=x.length?x[0]:0;for(const v of x)if(g?v>m:v<m)m=v;return m};
const FN={
SUM:a=>{const x=nm(a);return F(x.reduce((s,v)=>s+v,0))},
AVERAGE:a=>{const x=nm(a);if(!x.length)throw Z;return F(x.reduce((s,v)=>s+v,0)/x.length)},
MIN:a=>mm(a,0),
MAX:a=>mm(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++){try{if(typeof vl(c,r)==='number')n++}catch{}}continue}try{const v=ev(x);if(typeof v!=='object'){N(v);n++}}catch{}}return n},
IF:a=>{if(a.length<2||a.length>3)throw Q;const c=B(ev(a[0]));return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)throw Q;const v=ev(a[0]);if(v===null)throw J;const q=rc(a[1]);if(!q)throw Q;const c=A(a[2]);const p=a.length===4?B(ev(a[3])):true;if(c<1)throw Q;if(c>q[3]-q[1]+1)throw G;const m=lk(v,[0,q[1],q[2],q[1],q[4]],p?1:0);if(m<0)throw J;return vl(q[1]+c-1,q[2]+m)},
INDEX:a=>{if(a.length<2||a.length>3)throw Q;const q=rc(a[0]);if(!q)throw Q;let r=A(a[1]),c=1;if(a.length===3)c=A(a[2]);else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)throw Q;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)throw G;return vl(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)throw Q;const v=ev(a[0]);if(v===null)throw J;const q=rc(a[1]);if(!q)throw Q;let t=1;if(a.length===3)t=Math.sign(A(a[2]));if(q[2]!==q[4]&&q[1]!==q[3])throw J;const m=lk(v,q,t);if(m<0)throw J;return m+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)])s+=T(v)}return s},
LEFT:a=>sd(a,true),
RIGHT:a=>sd(a,false),
LEN:a=>{if(a.length!==1)throw Q;return T(ev(a[0])).length},
DATE:a=>{if(a.length!==3)throw Q;const p=a.map(A);if(p[0]<1900||p[0]>9999)throw K;const s=F(Date.UTC(p[0],p[1]-1,p[2])/864e5+25569);if(s<61||s>2958465)throw K;return s},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
function ev(n){
switch(n[0]){
case'l':return n[1];
case'c':return vl(n[1],n[2]);
case'g':throw Q;
case'd':throw H;
case'u':{const v=ev(n[2]);if(n[1]==='+')return v;return n[1]==='%'?N(v)/100:-N(v)||0}
case'f':{const f=FN[n[1]];if(typeof f!=='function')throw H;return f(n.slice(2))}
default:return bi(n[1],ev(n[2]),ev(n[3]))}}
function bi(op,a,b){
if(op==='&')return T(a)+T(b);
if('=<>'.includes(op[0])){const p=o(a,b);return{'=':p===0,'<>':p!==0,'<':p<0,'>':p>0,'<=':p<=0,'>=':p>=0}[op]}
const x=N(a),y=N(b);
if(op==='/'){if(y===0)throw Z;return F(x/y)}
if(op==='^'){if(x===0&&y===0)throw K;if(x===0&&y<0)throw Z;return F(Math.pow(x,y))}
return F(op==='+'?x+y:op==='-'?x-y:x*y)}
const cn=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const fv=v=>typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+v;
function sv(text){
D=new Map();const fm=[];
for(const line of text.split('\n')){
if(!line)continue;
const[rf,ct]=line.split('\t'),c=rf.charCodeAt(0)-64,r=+rf.slice(1),f=ct[0]==='=';
const cl={c,r,rf,f,v:0,d:0,i:0,a:0,dp:0};
if(f){cl.a=ps(ct.slice(1));fm.push(cl)}else cl.v=cn(ct);
D.set(r*32+c,cl)}
for(const x of fm)x.dp=x.a.rt.flatMap(g=>fm.filter(y=>y.c>=g[0]&&y.c<=g[2]&&y.r>=g[1]&&y.r<=g[3]));
for(const x of fm){const s=new Set(x.dp);for(const w of s)for(const y of w.dp)s.add(y);x.i=s.has(x)}
return fm.map(x=>{let v;try{v=fv(vl(x.c,x.r))}catch(w){v=w}return x.rf+'\t'+v+'\n'}).join('')}
for(const id of fs.readdirSync(I)){
const w=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8');
let v;try{v=sv(w)}catch{v=(w.match(/^\w+(?=\t=)/gm)||[]).map(r=>r+'\t0\n').join('')}
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',v)}

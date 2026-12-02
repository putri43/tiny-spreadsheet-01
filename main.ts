import fs from'fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=c=>({e:c}),e=v=>v&&v.e,D0=-2209161600000;
const[V,J,H,U,D,Y]=['#VALUE!','#N/A','#REF!','#NUM!','#DIV/0!','#NAME?'].map(E);
const F=x=>isFinite(x)?x:U;
function N(v){if(e(v))return v;if(typeof v!='string')return v==null?0:+v;const s=v.trim(),x=s.at(-1)=='%'?+s.slice(0,-1)/100:+s;return/^[+-]?[\d.]+([eE][+-]?\d+)?%?$/.test(s)&&x==x?x:V;}
function T(v){return typeof v=='string'?v:v==null?'':typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15)}
function B(v){return typeof v!='string'?!!v:/^true$/i.test(v)?!0:/^false$/i.test(v)?!1:V}
function z(a,b){return a??(typeof b=='number'?0:typeof b=='string'?'':b==null?0:!1)}
function C(a,b){a=z(a,b);b=z(b,a);if(typeof a!=typeof b)return typeof a=='number'?-1:typeof a=='string'?typeof b=='number'?1:-1:1;if(typeof a=='string'){a=a.toLowerCase(),b=b.toLowerCase()}return a<b?-1:a>b?1:0;}
let S,j,RS;
const OP=['<><=>=','&','+-','*/','^'];
function k(){while(S[j]<=' ')j++}
function p(l){if(l==6)return r();let x=p(l+1);for(;;){k();let o=S[j],n=1;const t=S.slice(j,j+2);if(/^(<>|<=|>=)$/.test(t)){o=t;n=2}if(l==5){if(o!='%')break;j++;x=['%',x];continue}if(!o||!OP[l].includes(o))break;j+=n;x=[l,o,x,p(l+1)];}return x;}
function r(){k();const c=S[j];const m=/^(\d|\.\d)[\d.]*/.exec(S.slice(j));if(m){j+=m[0].length;return['n',+m[0]]}
if(c=='"'){const m=/^((?:""|[^"])*)"/.exec(S.slice(++j));j+=m[0].length;return['s',m[1].replace(/""/g,'"')]}
if(c=='-'||c=='+'){j++;const v=r();return c=='-'?['u',v]:v}
if(c=='('){j++;const e=p(0);k();j++;return e}
if(/[A-Za-z$]/.test(c)){const m=/^\$?([A-Za-z]+)\$?(\d*)/.exec(S.slice(j));j+=m[0].length;const L=m[1].toUpperCase(),D=m[2];
if(D&&!L[1]){const cc=L.charCodeAt()-65,rr=+D;RS.add(cc+','+rr);k();
if(S[j]==':'){j++;const u=r();if(u[0]!='r')throw 0;const a=cc<u[1]?cc:u[1],b=rr<u[2]?rr:u[2],c=cc>u[1]?cc:u[1],d=rr>u[2]?rr:u[2];for(let r=b;r<=d;r++)for(let q=a;q<=c;q++)RS.add(q+','+r);return['R',a,b,c,d]}
return['r',cc,rr];}
j-=D.length;if(L=='TRUE'||L=='FALSE')return['b',L=='TRUE'];k();
if(S[j]=='('){j++;const a=[];k();while(S[j]!=')'){a.push(p(0));k();if(S[j]!=',')break;j++}k();j++;return['f',L,a]}
return['w',L];}throw 0;}
function m(n){return n[0]=='r'?[n[1],n[2],n[1],n[2]]:n.slice(1)}
function rg(x){return'rR'.includes(x[0])?m(x):V}
function cs(n){const[a,b,c,d]=m(n),o=[];for(let r=b;r<=d;r++)for(let q=a;q<=c;q++)o.push(G(q,r));return o}
function L(v,l,t){let r=-1;for(let i in l){const x=l[i];if(typeof x!=typeof v)continue;const c=C(x,v);if(!t&&!c)return+i;if(t&&c*t>0)break;if(t)r=+i}return r;}
function i(a){const o=[];for(const x of a){if('rR'.includes(x[0]))for(const v of cs(x))o.push([v,1]);else o.push([$(x),0])}return o}
function $(n){
const k=n[0];if('nsb'.includes(k))return n[1];if('wR'.includes(k))return k=='w'?Y:V;if(k=='r')return G(n[1],n[2]);
if('u%'.includes(k)){const x=N($(n[1]));if(e(x))return x;return k=='u'?-x:F(x/100)}
if(k=='f')return call(n[1],n[2]);
if(typeof k=='number'){const a=$(n[2]),b=$(n[3]);if(e(a))return a;if(e(b))return b;if(k==1)return T(a)+T(b);
if(k==0){const c=C(a,b);return[c==0,c!=0,c<0,c>0,c<=0,c>=0][['=','<>','<','>','<=','>='].indexOf(n[1])]}
const x=N(a),y=N(b);if(e(x))return x;if(e(y))return y;if(k==2)return F(n[1]=='+'?x+y:x-y);
if(k==3)return n[1]=='/'?(y?F(x/y):D):F(x*y);
return x==0?y==0?U:y<0?D:0:F(x**y);}
throw 0;}
function A(x){const n=N($(x));return e(n)?n:Math.trunc(n)}
function R(a){const v=$(a[0]),g=v==null||e(v)?v:rg(a[1]);if(e(v))return v;if(v==null)return J;if(e(g))return g;return[v,g]}
const AR={SUM:10,AVERAGE:10,MIN:10,MAX:10,COUNT:10,CONCAT:10,IF:20,VLOOKUP:30,INDEX:20,MATCH:20,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};
function call(f,a){const r=AR[f];if(!r)return Y;if(a.length<(r/10|0)||r%10&&a.length>r%10)return V;
if('SUMAVERAGEMINMAX'.includes(f)){let s=0,c=0,mn=1/0,mx=-1/0;for(const[v,r]of i(a)){if(e(v))return v;const n=r?v:N(v);if(e(n))return n;if(!r||typeof v=='number'){s+=n;c++;if(n<mn)mn=n;if(n>mx)mx=n}}return f=='SUM'?F(s):f=='AVERAGE'?c?F(s/c):D:f=='MIN'?c?F(mn):0:c?F(mx):0;}
if(f=='COUNT'){let n=0;for(const[v,r]of i(a)){if(r){if(typeof v=='number')n++}else if(typeof v=='string'?!e(N(v)):typeof v!='object'&&v!=null)n++}return n;}
if(f=='IF'){const c=$(a[0]);if(e(c))return c;const b=B(c);if(e(b))return b;return b?$(a[1]):a.length==3?$(a[2]):!1;}
if(f=='VLOOKUP'){const q=R(a);if(e(q))return q;const v=q[0],g=q[1];const ci=A(a[2]);if(e(ci))return ci;let ap=!0;if(a.length==4){const av=$(a[3]);if(e(av))return av;ap=B(av);if(e(ap))return ap}if(ci<1)return V;if(ci>g[2]-g[0]+1)return H;const i=L(v,cs(['R',g[0],g[1],g[0],g[3]]),+ap);return i<0?J:G(g[0]+ci-1,g[1]+i);}
if(f=='INDEX'){const g=rg(a[0]);if(e(g))return g;const h=g[3]-g[1]+1,w=g[2]-g[0]+1;let row=1,col=1;const t=A(a[1]);if(e(t))return t;if(a.length==2)h==1&&w>1?col=t:row=t;else{row=t;const u=A(a[2]);if(e(u))return u;col=u}if(row<1||col<1)return V;if(row>h||col>w)return H;return G(g[0]+col-1,g[1]+row-1);}
if(f=='MATCH'){const q=R(a);if(e(q))return q;const v=q[0],g=q[1];const tn=a.length==3?A(a[2]):1;if(e(tn))return tn;const ty=tn>0?1:tn<0?-1:0;if(g[3]>g[1]&&g[2]>g[0])return J;const i=L(v,cs(a[1]),ty);return i<0?J:i+1;}
if(f=='CONCAT'){let s='';for(const[v]of i(a)){if(e(v))return v;s+=T(v)}return s;}
if('LEFTRIGHTLEN'.includes(f)){const v=$(a[0]);if(e(v))return v;const t=T(v);if(f=='LEN')return t.length;let n=a.length==2?A(a[1]):1;if(e(n))return n;if(n<0)return V;return f=='LEFT'?t.slice(0,n):n?t.slice(-n):'';}
if(f=='DATE'){const d=a.map(A);const x=d.find(e);if(x)return x;if(d[0]<1900||d[0]>9999)return U;const s=(Date.UTC(d[0],d[1]-1,d[2])-D0)/864e5;return s>=61&&s<=2958465?s:U;}
if('YEARMONTHDAY'.includes(f)){const v=$(a[0]);if(e(v))return v;const n=N(v);if(e(n))return n;if(n<61||n>2958465)return U;const s=n|0,t=new Date(D0+s*864e5);return t['getUTC'+(f[0]=='Y'?'FullYear':f[0]=='M'?'Month':'Date')]()+ +(f[0]=='M');}
return Y;}
let CM=new Map;
function G(c,r){const k=c+','+r,cl=CM.get(k);if(!Array.isArray(cl))return cl;return CM.set(k,$(cl)).get(k);}
function y(A){const C=new Set;for(const k of A.keys()){const s=new Set,t=[...A.get(k)];while(t.length){const x=t.pop();if(x==k){C.add(k);break}if(s.has(x))continue;s.add(x);t.push(...A.get(x));}}return C;}
function fm(v){return v==null?'0':e(v)?v.e:typeof v=='number'?''+v:typeof v=='boolean'?v?'TRUE':'FALSE':JSON.stringify(v)}
for(const id of fs.readdirSync(I)){const ord=[];CM=new Map;
for(const m of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').matchAll(/([A-Z]+\d+)\t([^\n]*)/g)){const ref=m[1],ct=m[2],c=ref.charCodeAt()-65,r=+ref.slice(1),k=c+','+r;
if(ct[0]=='='){let f=0;RS=new Set;try{S=ct.slice(1);j=0;f=p(0)}catch{}CM.set(k,f);ord.push({k,c,r,s:RS,f:ref});}else CM.set(k,ct[0]=="'"?ct.slice(1):ct=='TRUE'?!0:ct=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct);}
const AD=new Map;for(const o of ord){AD.set(o.k,new Set([...o.s].filter(kk=>Array.isArray(CM.get(kk)))))}
for(const k of y(AD))CM.set(k,E('#CIRC!'));const out=ord.map(o=>{let v=0;try{v=G(o.c,o.r)}catch{}return o.f+'\t'+fm(v)});
fs.mkdirSync(O+'/'+id,{recursive:!0});fs.writeFileSync(O+'/'+id+'/values.txt',out.length?out.join('\n')+'\n':'');}

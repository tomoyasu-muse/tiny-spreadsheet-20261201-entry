import*as fs from'node:fs'
const E=process.env,I=E.MAKEFUN_INPUT_DIR||'/input',O=E.MAKEFUN_OUTPUT_DIR||'/output',fl=Math.floor
const EC=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'],Er=c=>({e:EC[c]}),isE=v=>v&&typeof v=='object'&&typeof v.e=='string'
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2})|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/y
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)]
const P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5}
function parse(src){
const ts=tok(src);let i=0
const op=v=>ts[i]&&ts[i][0]==4&&ts[i][1]==v
const exp=v=>{if(!op(v))throw 0;i++}
const prim=()=>{const t=ts[i++];if(!t)throw 0;if(t[0]<2)return[0,t[1]];if(t[0]==2){const a=cc(t[1]);if(op(':')){i++;const u=ts[i++];if(!u||u[0]!=2)throw 0;const b=cc(u[1]);return[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}return[1,a[0],a[1]]}if(t[0]==3){if(op('(')){i++;const g=[];while(!op(')')){g.push(pr(1));if(op(','))i++;else break}i++;return[4,t[1],g]}return t[1]=='TRUE'?[0,true]:t[1]=='FALSE'?[0,false]:[3,t[1]]}if(t[1]=='('){const e=pr(1);exp(')');return e}throw 0}
const un=()=>{let a=op('-')||op('+')?[6,ts[i++][1],un()]:prim();while(op('%')){i++;a=[7,a]}return a}
const pr=p=>{let a=un();while(ts[i]&&ts[i][0]==4&&P[ts[i][1]]>=p){const o=ts[i++][1];a=[5,o,a,pr(P[o]+1)]}return a}
const t=pr(1);if(ts[i])throw 0;return t
}
function tok(s){s=s.trimEnd();const t=[];let m;R.lastIndex=0;while(R.lastIndex<s.length){m=R.exec(s);if(!m)throw 0;t.push(m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1).replaceAll('""','"')]:m[3]?[2,m[3].replaceAll('$','')]:m[4]?[3,m[4].toUpperCase()]:[4,m[5]])}return t}
const EM=Date.UTC(1899,11,30)
const DS=(y,m,d)=>{const t=new Date(EM);t.setUTCFullYear(y,m-1,d);return fl((t-EM)/864e5)}
const PD=n=>{const d=new Date(EM+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]}
const fin=x=>{if(!isFinite(x))throw Er(5);return x}
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
function wb(text){
const cells=new Map(),ord=[]
for(const line of text.split('\n')){
if(!line)continue
const[ref,s]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1)
let x
if(s[0]=='='){let a;try{a=parse(s.slice(1))}catch{a=[3,1]}x={f:1,a,v:undefined};ord.push([ref,c,r])}
else x={f:0,v:s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:s&&+s==s?+s:s}
cells.set(r*32+c,x)}
const fs=[...cells.values()].filter(x=>x.f);fs.forEach((x,i)=>x.i=i)
const dp=[]
const refs=j=>{if(dp[j])return dp[j];const s=new Set(),G=(c,r)=>{const g=cells.get(r*32+c);if(g&&g.f)s.add(g.i)};const w=n=>{if(!Array.isArray(n))return;if(n[0]==1){G(n[1],n[2]);return}if(n[0]==2){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)G(c,r);return}for(const q of n)w(q)};w(fs[j].a);return dp[j]=[...s]}
for(let i=0;i<fs.length;i++){const s=new Set([i]),q=[i];while(q.length){const j=q.pop();for(const k of refs(j)){if(k==i){fs[i].k=1;q.length=0;break}if(!s.has(k)){s.add(k);q.push(k)}}}}
const get=(c,r)=>{const x=cells.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.k)return Er(6);if(x.v===undefined){try{x.v=ev(x.a)??0}catch(e){x.v=isE(e)?e:Er(1)}}return x.v}
const A=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(isE(v))throw v;if(typeof v=='boolean')return v?1:0;const m=NT.exec(v);if(!m)throw Er(1);return m[2]?+m[1]/100:+m[1]}
const T=v=>{if(typeof v=='string')return v;if(v===null)return'';if(isE(v))throw v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return v===0?'0':''+ +v.toPrecision(15)}
const B=v=>{if(typeof v=='boolean')return v;if(isE(v))throw v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();if(u=='TRUE')return true;if(u=='FALSE')return false;throw Er(1)}
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2
const odr=(a,b)=>{if(a===null)a=b===null?0:typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return a<b?-1:a>b?1:0}
const rc=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null
const co=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(get(c,r));return o}
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||isE(x)||isE(v)||rk(x)!==rk(v))continue;const o=odr(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f}
const cn=(a,l,h)=>a.length>=l&&a.length<=h
const Z=a=>Math.trunc(A(ev(a)))
const ag=(a,m)=>{const x=[];for(const g of a){const q=rc(g);if(q)for(const v of co(q)){if(isE(v))throw v;if(typeof v=='number')x.push(v)}else x.push(A(ev(g)))}let s=0;for(const v of x)s+=v;if(m==1&&!x.length)throw Er(0);return m==0?fin(s):m==1?fin(s/x.length):m==2?x.length?Math.min(...x):0:x.length?Math.max(...x):0}
const side=(a,l)=>{if(!cn(a,1,2))throw Er(1);const t=T(ev(a[0]));const n=a.length==2?Z(a[1]):1;if(n<0)throw Er(1);return l?t.slice(0,n):n==0?'':t.slice(-n)}
const part=(a,k)=>{if(!cn(a,1,1))throw Er(1);let n=A(ev(a[0]));n=fl(n);if(n<61||n>2958465)throw Er(5);return PD(n)[k]}
const F={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const g of a){const q=rc(g);if(q){for(const v of co(q))if(typeof v=='number')n++;continue}try{const v=ev(g);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&NT.test(v)))n++}catch{}}return n},
IF:a=>{if(!cn(a,2,3))throw Er(1);const c=B(ev(a[0]));if(c)return ev(a[1]);return a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(!cn(a,3,4))throw Er(1);const v=ev(a[0]);if(v===null)throw Er(4);const q=rc(a[1]);if(!q)throw Er(1);const c=Z(a[2]);const p=a.length==4?B(ev(a[3])):true;if(c<1)throw Er(1);if(c>q[3]-q[1]+1)throw Er(2);const k=lk(v,co([2,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)throw Er(4);return get(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(!cn(a,2,3))throw Er(1);const q=rc(a[0]);if(!q)throw Er(1);let r=Z(a[1]);let c=1;if(a.length==3)c=Z(a[2]);else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)throw Er(1);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)throw Er(2);return get(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(!cn(a,2,3))throw Er(1);const v=ev(a[0]);if(v===null)throw Er(4);const q=rc(a[1]);if(!q)throw Er(1);let t=a.length==3?Math.sign(Z(a[2])):1;if(q[2]!=q[4]&&q[1]!=q[3])throw Er(4);const k=lk(v,co(q),t);return k<0?Er(4):k+1},
CONCAT:a=>{let s='';for(const g of a){const q=rc(g);for(const v of q?co(q):[ev(g)])s+=T(v)}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(!cn(a,1,1))throw Er(1);return T(ev(a[0])).length},
DATE:a=>{if(!cn(a,3,3))throw Er(1);const p=[];for(const g of a)p.push(Z(g));const y=p[0],m=p[1],d=p[2];if(y<1900||y>9999)throw Er(5);const o=y*12+m-1,w=fl(o/12),s=DS(w,o-w*12+1,d);if(s<61||s>2958465)throw Er(5);return s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)}
function bn(op,a,b){
if(op=='&')return T(a)+T(b)
if('=<><>>=<='.includes(op)){const o=odr(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
const x=A(a),y=A(b)
if('+-*'.includes(op))return fin(op=='+'?x+y:op=='-'?x-y:x*y)
if(op=='/'){if(y==0)throw Er(0);return fin(x/y)}
if(x==0&&y==0)throw Er(5)
if(x==0&&y<0)throw Er(0)
const p=x**y
if(isNaN(p))throw Er(5)
return fin(p)
}
function ev(n){switch(n[0]){
case 0:return n[1]
case 1:{const v=get(n[1],n[2]);if(isE(v))throw v;return v}
case 2:throw Er(1)
case 3:throw Er(3)
case 6:{const v=ev(n[2]);if(n[1]=='+')return v;const x=A(v);return x==0?0:-x}
case 7:return A(ev(n[1]))/100
case 4:{const f=F[n[1]];if(!f)throw Er(3);const v=f(n[2]);if(isE(v))throw v;return v}
case 5:return bn(n[1],ev(n[2]),ev(n[3]))
}}
const fmt=v=>isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':''+(v==0?0:v)
return ord.map(([ref,c,r])=>ref+'\t'+fmt(get(c,r))+'\n').join('')
}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});let o='';try{o=wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8'))}catch(e){}fs.writeFileSync(O+'/'+id+'/values.txt',o)}

import fs from 'node:fs';
const eV='#VALUE!',eN='#NUM!',eD='#DIV/0!',eA='#N/A';
const er=c=>({e:c});
const ie=v=>v&&typeof v==='object'&&typeof v.e==='string';
const fi=x=>isFinite(x)?x:er(eN);
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function tk(s){const o=[];let a=0;while(a<s.length){TR.lastIndex=a;const m=TR.exec(s);if(!m)break;a=TR.lastIndex;let k=0;while(m[++k]===undefined);k--;let v=m[k+1];if(k===0)v=+v;else if(k===1)v=v.slice(1,-1).replaceAll('""','"');else if(k===2)v=v.replaceAll('$','');else if(k===3)v=v.toUpperCase();o.push([k,v]);}return o;}
function ps(s){const ts=tk(s);let i=0;const u=[],w=[];
const io=v=>ts[i]?.[0]===4&&ts[i][1]===v;
const xp=v=>{if(!io(v))throw 0;i++;};
const pu=()=>{let a;if(io('-')||io('+')){const o=ts[i++][1];a=[5,o,pu()];}else a=pr();while(io('%')){i++;a=[6,a];}return a;};
function ex(p){let a=pu(),t;while((t=ts[i])&&t[0]===4&&BP[t[1]]>=p){a=[7,t[1],a,ex(BP[ts[i++][1]]+1)];}return a;}
const pr=()=>{const t=ts[i++];
if(t===undefined)throw 0;
if(t[0]===0||t[0]===1)return[0,t[1]];
if(t[0]===2){const p=t[1].split(':');const c=x=>[x.charCodeAt(0)-64,+x.slice(1)];if(p[1]===undefined){const z=c(p[0]);u.push(z);return[1,...z];}const a=c(p[0]),b=c(p[1]),z=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];w.push(z);return[2,...z];}
if(t[0]===3){
if(io('(')){i++;const a=[];while(!io(')')){a.push(ex(1));if(io(','))i++;}xp(')');return[4,t[1],a];}
if(t[1]==='TRUE'||t[1]==='FALSE')return[0,t[1]==='TRUE'];
return[3,t[1]];
}
if(t[1]==='('){const e=ex(1);xp(')');return e;}
throw 0;
};
const t=ex(1);if(ts[i])throw 0;return[t,u,w];}
const co=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(ie(v))return v;if(typeof v==='boolean')return v?1:0;const m=NR.exec(v);if(!m)return er(eV);const n=+m[1];return m[2]?n/100:n;};
const T=v=>{if(typeof v==='string')return v;if(v===null)return '';if(ie(v))return v;if(typeof v==='boolean')return v?'TRUE':'FALSE';return''+(+v.toPrecision(15));};
const B=v=>{if(typeof v==='boolean')return v;if(ie(v))return v;if(v===null)return false;if(typeof v==='number')return v!==0;return{TRUE:true,FALSE:false}[v.toUpperCase()]??er(eV);};
const K=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const bl=t=>typeof t==='number'?0:typeof t==='string'?'':false;
const O=(a,b)=>{if(a===null)a=bl(b);if(b===null)b=bl(a);const x=K(a),y=K(b);if(x!==y)return x<y?-1:1;if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:+(p>q);}return a<b?-1:+(a>b);};
const S=(a,b)=>a!==null&&b!==null&&!ie(a)&&!ie(b)&&K(a)===K(b);
const Y=v=>ie(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+v;
const AC={IF:'23',VLOOKUP:'34',INDEX:'23',MATCH:'23',LEFT:'12',RIGHT:'12',LEN:'11',DATE:'33',YEAR:'11',MONTH:'11',DAY:'11'};
function ev1(text){const at={};
for(const line of text.split('\n'))if(line){const p=line.split('\t'),ct=p[1],f=ct[0]==='=',c=p[0].charCodeAt(0)-64,r=+p[0].slice(1),w=f?ps(ct.slice(1)):null;at[r<<5|c]={ref:p[0],c,r,f,a:w&&w[0],s:w&&w[1],q:w&&w[2],v:f?null:co(ct)};}
const fs=Object.values(at).filter(x=>x.f);
for(const f of fs){const o=[];for(const x of f.s){const g=at[x[1]<<5|x[0]];if(g&&g.f)o.push(g);}for(const r of f.q)for(const g of fs)if(g.c>=r[0]&&g.c<=r[2]&&g.r>=r[1]&&g.r<=r[3])o.push(g);f.d=o;}
for(const f of fs){const sn=[],st=[...f.d];while(st.length){const w=st.pop();if(w===f){f.z=1;break;}if(!sn.includes(w)){sn.push(w);st.push(...w.d);}}}
const V=(c,r)=>{const x=at[r<<5|c];if(!x)return null;if(!x.f)return x.v;if(x.z)return er('#CIRC!');x.v??=ev(x.a)??0;return x.v;};
const R=n=>n[0]===2?n:n[0]===1?[2,n[1],n[2],n[1],n[2]]:null;
const G=q=>{const o=[];for(let r=q[2],c;r<=q[4];r++)for(c=q[1];c<=q[3];c++)o.push(V(c,r));return o;};
const U=a=>{const o=[];for(const x of a){const q=R(x);if(q){for(const v of G(q)){if(ie(v))return v;if(typeof v==='number')o.push(v);}}else{const v=N(ev(x));if(ie(v))return v;o.push(v);}}return o;};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!S(x,v))continue;const o=O(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const W=v=>ie(v)?v:Math.trunc(v);
const Ag=(a,f)=>{const x=U(a);return ie(x)?x:f(x);};
function D(a,l){const t=T(ev(a[0]));if(ie(t))return t;const n=a.length===2?W(N(ev(a[1]))):1;if(ie(n))return n;if(n<0)return er(eV);return l?t.slice(0,n):n?t.slice(-n):'';}
function P(a,k){let n=N(ev(a[0]));if(ie(n))return n;n-=n%1;if(!(n>=61&&n<=2958465))return er(eN);const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];}
const F={SUM:a=>Ag(a,x=>fi(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>Ag(a,x=>x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):er(eD)),
MIN:a=>Ag(a,x=>x.length?x.reduce((s,v)=>v<s?v:s):0),
MAX:a=>Ag(a,x=>x.length?x.reduce((s,v)=>v>s?v:s):0),
COUNT:a=>{let n=0;for(const x of a){const q=R(x);if(q){for(const v of G(q))if(typeof v==='number')n++;continue;}const v=ev(x);if(v!==null&&!ie(N(v)))n++;}return n;},
IF:a=>{const c=B(ev(a[0]));return ie(c)?c:c?ev(a[1]):a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{const v=ev(a[0]);if(ie(v))return v;if(v===null)return er(eA);const q=R(a[1]);if(!q)return er(eV);const c=W(N(ev(a[2])));if(ie(c))return c;const p=a.length===4?B(ev(a[3])):true;if(ie(p))return p;if(c<1)return er(eV);if(c>q[3]-q[1]+1)return er('#REF!');const k=L(v,G([2,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return er(eA);return V(q[1]+c-1,q[2]+k);},
INDEX:a=>{const q=R(a[0]);if(!q)return er(eV);let r=W(N(ev(a[1])));if(ie(r))return r;let c=1;if(a.length===3){c=W(N(ev(a[2])));if(ie(c))return c;}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return er(eV);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return er('#REF!');return V(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{const v=ev(a[0]);if(ie(v))return v;if(v===null)return er(eA);const q=R(a[1]);if(!q)return er(eV);let t=1;if(a.length===3){t=W(N(ev(a[2])));if(ie(t))return t;t=Math.sign(t);}if(q[2]!==q[4]&&q[1]!==q[3])return er(eA);const k=L(v,G(q),t);return k<0?er(eA):k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=R(x);for(const v of q?G(q):[ev(x)]){const t=T(v);if(ie(t))return t;s+=t;}}return s;},
LEFT:a=>D(a,true),
RIGHT:a=>D(a,false),
LEN:a=>{const t=T(ev(a[0]));return ie(t)?t:t.length;},
DATE:a=>{const p=a.map(x=>W(N(ev(x))));for(const v of p)if(ie(v))return v;if(p[0]<1900||p[0]>9999)return er(eN);const t=Date.UTC(p[0],p[1]-1,p[2]),s=t/864e5+25569;return isFinite(s)&&s>=61&&s<=2958465?s:er(eN);},
YEAR:a=>P(a,0),
MONTH:a=>P(a,1),
DAY:a=>P(a,2)};
function ev(n){const k=n[0];if(k<2)return k?V(n[1],n[2]):n[1];if(k===2||k===3)return er(k===2?eV:'#NAME?');if(k===5){const v=ev(n[2]),x=N(v);return n[1]==='+'?v:ie(x)?x:-x||0;}if(k===6){const x=N(ev(n[1]));return ie(x)?x:x/100;}if(k===4){const g=AC[n[1]];if(g&&(n[2].length<g[0]||n[2].length>g[1]))return er(eV);return Object.hasOwn(F,n[1])?F[n[1]](n[2]):er('#NAME?');}return bn2(n[1],ev(n[2]),ev(n[3]));}
function bn2(o,a,b){
if(o==='&'){const s=T(a);if(ie(s))return s;const t=T(b);return ie(t)?t:s+t;}
if('=<>'.includes(o[0])){if(ie(a))return a;if(ie(b))return b;const x=O(a,b);return{'=':x===0,'<>':x!==0,'<':x<0,'>':x>0,'<=':x<=0,'>=':x>=0}[o];}
const x=N(a);if(ie(x))return x;const y=N(b);if(ie(y))return y;
if(o!=='^')return{'+':fi(x+y),'-':fi(x-y),'*':fi(x*y),'/':y===0?er(eD):fi(x/y)}[o];
if(x===0&&y===0)return er(eN);
if(x===0&&y<0)return er(eD);
const p=x**y;return isNaN(p)?er(eN):fi(p);
}
return fs.map(x=>x.ref+'\t'+Y(V(x.c,x.r))+'\n').join('');
}
const E=process.env,I=E.MAKEFUN_INPUT_DIR??'/input',Q=E.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of fs.readdirSync(I).sort()){const a=I+'/'+id,b=Q+'/'+id;fs.mkdirSync(b,{recursive:true});fs.writeFileSync(b+'/values.txt',ev1(fs.readFileSync(a+'/workbook.txt','utf8')));}

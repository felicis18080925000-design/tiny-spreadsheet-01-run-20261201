import{mkdirSync as MK,readdirSync,readFileSync,writeFileSync}from'node:fs';
let I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',
[DV,VA,RF,NM,NA,NU,CI]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e})),
H=v=>v?.e,T=v=>typeof v,A=v=>T(v)=='number',Q=v=>T(v)=='string',W=v=>T(v)=='boolean',
TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,
LV=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']],
cl=s=>[s.charCodeAt(0)-64,+s.slice(1)],
NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
num=v=>{if(A(v)||H(v))return v;if(v==null)return 0;if(W(v))return+v;let m=NT.exec(v);return m?m[2]?m[1]/100:+m[1]:VA},
txt=v=>Q(v)||H(v)?v:v==null?'':W(v)?(v?'TRUE':'FALSE'):v?String(+v.toPrecision(15)):'0',
bool=v=>{if(W(v)||H(v))return v;if(v==null)return!1;if(A(v))return v!=0;v=v.toUpperCase();return v=='TRUE'||(v=='FALSE'?!1:VA)},
rk=v=>A(v)?0:Q(v)?1:2,
df=v=>A(v)?0:Q(v)?'':!1,
D=(a,b)=>{if(a==null&&b==null)return 0;if(a==null)a=df(b);if(b==null)b=df(a);
let r=rk(a),s=rk(b);if(r!=s)return r<s?-1:1;if(r==1){a=a.toLowerCase();b=b.toLowerCase()}else{a=+a;b=+b}return a<b?-1:a>b?1:0},
fin=x=>Number.isFinite(x)?x:NU,
wh=v=>H(v)?v:Math.trunc(v),
K=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x==null||H(x)||rk(x)!=rk(v))continue;let o=D(x,v);
if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
function F(s){
s=s.trimEnd();let ts=[];let m,i=0;TR.lastIndex=0;
while(TR.lastIndex<s.length&&(m=TR.exec(s)))ts.push(m[1]?['l',+m[1]]:m[2]?['l',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?['w',m[4].toUpperCase()]:['o',m[5]]);
let op=()=>ts[i]?.[0]=='o'&&ts[i][1],is=v=>op()==v,
X=(d=0)=>{let a;if(d>4){a=un();while(is('%')){i++;a={k:'p',a}}return a}
a=X(d+1);while(LV[d].includes(op()))a={k:'b',o:ts[i++][1],a,b:X(d+1)};return a},
un=()=>is('-')||is('+')?{k:'n',o:ts[i++][1],a:un()}:pr(),
pr=()=>{const[t,v]=ts[i++];
if(t=='l')return{k:t,v};
if(t=='r'){const[p,q]=v.split(':'),a=cl(p),b=cl(q??p),M=Math.min,N=Math.max;return{k:q?'g':'r',c:M(a[0],b[0]),r:M(a[1],b[1]),C:N(a[0],b[0]),R:N(a[1],b[1])}}
if(t=='w'){if(is('(')){i++;let g=[];if(!is(')')){g.push(X());while(is(',')){i++;g.push(X())}}i++;return{k:'f',n:v,g}}
return v=='TRUE'||v=='FALSE'?{k:'l',v:v=='TRUE'}:{k:'x'}}
let e=X();i++;return e};
return X()}
let B=(t,o)=>t.k=='r'||t.k=='g'?o.push(t):t.a?(B(t.a,o),t.b&&B(t.b,o)):t.g?.map(a=>B(a,o));
function J(text){
let at=new Map,fs=[];
for(let line of text.split('\n')){if(!line)continue;let j=line.indexOf('\t'),ref=line.slice(0,j),s=line.slice(j+1),[c,r]=cl(ref),x={ref,c,r};
if(s[0]=='='){x.t=F(s.slice(1));fs.push(x)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'||(s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s);
at.set(r*32+c,x)}
for(let f of fs){let ns=[],o=new Set;B(f.t,ns);for(let q of ns)for(let g of fs)if(g.c>=q.c&&g.c<=q.C&&g.r>=q.r&&g.r<=q.R)o.add(g);f.d=[...o]}
for(let f of fs){let seen=new Set,st=[...f.d];while(st.length){let g=st.pop();if(g==f){f.z=1;break}if(!seen.has(g)){seen.add(g);st.push(...g.d)}}}
let cv=(c,r)=>{let x=at.get(r*32+c);if(!x)return null;if(!x.t)return x.v;if(x.z)return CI;
if(x.v===undefined){let v=ev(x.t);x.v=v==null?0:v}return x.v},
R=n=>n.k=='r'||n.k=='g'?n:null,
C=q=>{let o=[];for(let r=q.r;r<=q.R;r++)for(let c=q.c;c<=q.C;c++)o.push(cv(c,r));return o},
U=g=>{let o=[];for(let a of g){let q=R(a);
if(q){for(let v of C(q)){if(H(v))return v;if(A(v))o.push(v)}}else{let v=num(ev(a));if(H(v))return v;o.push(v)}}return o},
AR={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11},
S=(g,L)=>{let t=txt(ev(g[0]));if(H(t))return t;let n=g[1]?wh(num(ev(g[1]))):1;if(H(n))return n;
return n<0?VA:L?t.slice(0,n):n?t.slice(-n):''},
P=(g,k)=>{let n=num(ev(g[0]));if(H(n))return n;n=Math.floor(n);if(n<61||n>2958465)return NU;
let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]},
G=(g,b)=>H(g=U(g))?g:g.reduce((m,x)=>(b?x>m:x<m)?x:m,g[0]??0),
Y=g=>g.reduce((s,x)=>s+x,0),
FN={
SUM:g=>H(g=U(g))?g:fin(Y(g)),
AVERAGE:g=>H(g=U(g))?g:g.length?fin(Y(g)/g.length):DV,
MIN:g=>G(g,0),MAX:g=>G(g,1),
COUNT:g=>{let n=0;for(let a of g){let q=R(a);if(q)for(let v of C(q))n+=A(v);else{let v=ev(a);n+=A(v)||W(v)||Q(v)&&!H(num(v))}}return n},
IF:g=>{let c=bool(ev(g[0]));return H(c)?c:c?ev(g[1]):g[2]?ev(g[2]):!1},
VLOOKUP:g=>{let v=ev(g[0]);if(H(v))return v;if(v==null)return NA;
let q=R(g[1]);if(!q)return VA;let c=wh(num(ev(g[2])));if(H(c))return c;
let ap=g[3]?bool(ev(g[3])):!0;if(H(ap))return ap;if(c<1)return VA;if(c>q.C-q.c+1)return RF;
let k=K(v,C({...q,C:q.c}),ap?1:0);return k<0?NA:cv(q.c+c-1,q.r+k)},
INDEX:g=>{let q=R(g[0]);if(!q)return VA;let r=wh(num(ev(g[1]))),c=1;if(H(r))return r;
if(g[2]){c=wh(num(ev(g[2])));if(H(c))return c}else if(q.r==q.R&&q.C>q.c){c=r;r=1}
return r<1||c<1?VA:r>q.R-q.r+1||c>q.C-q.c+1?RF:cv(q.c+c-1,q.r+r-1)},
MATCH:g=>{let v=ev(g[0]);if(H(v))return v;if(v==null)return NA;
let q=R(g[1]);if(!q)return VA;let t=1;if(g[2]){t=wh(num(ev(g[2])));if(H(t))return t;t=Math.sign(t)}
if(q.r!=q.R&&q.c!=q.C)return NA;let k=K(v,C(q),t);return k<0?NA:k+1},
CONCAT:g=>{let s='';for(let a of g){let q=R(a);for(let v of q?C(q):[ev(a)]){let t=txt(v);if(H(t))return t;s+=t}}return s},
LEFT:g=>S(g,1),RIGHT:g=>S(g,0),
LEN:g=>{let t=txt(ev(g[0]));return H(t)?t:t.length},
DATE:g=>{let p=[];for(let a of g){let v=wh(num(ev(a)));if(H(v))return v;p.push(v)}
let[y,m,d]=p;if(y<1900||y>9999)return NU;m=y*12+(m-1);y=Math.floor(m/12);m=m-y*12+1;y-=m<=2;
let F=Math.floor,e=F(y/400),o=y-e*400,s=e*146097+(o*365+F(o/4)-F(o/100)+(F((153*(m+(m>2?-3:9))+2)/5)+1-1))-719468+(d-1)+25569;
return s<61||s>2958465?NU:s},
YEAR:g=>P(g,0),MONTH:g=>P(g,1),DAY:g=>P(g,2)};
function ev(n){let k=n.k;
if(k=='l')return n.v;if(k=='r')return cv(n.c,n.r);if(k=='g')return VA;if(k=='x')return NM;
if(k=='f'){let f=FN[n.n],a=AR[n.n],l=n.g.length;return f?l*10+9<a||l>a%10?VA:f(n.g):NM}
let o=n.o,a=ev(n.a),x,y;
if(k=='n'){if(o=='+')return a;x=num(a);return H(x)?x:x?-x:0}
if(k=='p'){x=num(a);return H(x)?x:x/100}
let b=ev(n.b);
if(o=='&'){x=txt(a);if(H(x))return x;y=txt(b);return H(y)?y:x+y}
if(LV[0].includes(o)){if(H(a))return a;if(H(b))return b;x=D(a,b);
return[!x,!!x,x<0,x>0,x<=0,x>=0][LV[0].indexOf(o)]}
x=num(a);if(H(x))return x;y=num(b);if(H(y))return y;
if(o=='/'&&!y)return DV;if(o!='^')return fin(o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:x/y);
if(!x&&!y)return NU;if(!x&&y<0)return DV;x=x**y;return x!=x?NU:fin(x)}
let fmt=v=>H(v)?v.e:W(v)?(v?'TRUE':'FALSE'):Q(v)?JSON.stringify(v):String(v==0?0:v);
return fs.map(f=>f.ref+'\t'+fmt(cv(f.c,f.r))+'\n').join('')}
for(let id of readdirSync(I).sort()){let t=readFileSync(I+'/'+id+'/workbook.txt','utf8'),o;try{o=J(t)}catch{o=t.split('\n').filter(l=>l.includes('\t=')).map(l=>l.split('\t')[0]+'\t0\n').join('')}
MK(O+'/'+id,{recursive:!0});writeFileSync(O+'/'+id+'/values.txt',o)}

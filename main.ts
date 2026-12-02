import*as fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const D0='#DIV/0!',V0='#VALUE!',R0='#REF!',N0='#NAME?',A0='#N/A',U0='#NUM!',C0='#CIRC!';
const K=c=>({e:c}),TH=e=>{throw e},F=x=>Number.isFinite(x)?x:TH(K(U0)),E2=v=>typeof v=='object'?TH(v):v;
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d{1,3}(?::\$?[A-Z]\$?\d{1,3})?)(?![\w.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const N=v=>typeof v=='number'?v:v===null?0:typeof v=='boolean'?+v:NT.test(v)?+v.replace('%','')/(v.includes('%')?100:1):(()=>{throw K(V0)})();
const T=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'||u=='FALSE'?u=='TRUE':TH(K(V0)))(v.toUpperCase());
const Q=(a,b)=>{if(a===null)a=[0,'',false][rk(b)];if(b===null)b=[0,'',false][rk(a)];const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a<b?-1:a>b?1:0};
const E0=Date.UTC(1899,11,30);
function P(s){
 let t=[],m;TOK.lastIndex=0;
 while(TOK.lastIndex<s.length&&(m=TOK.exec(s)))t.push(m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1)]:m[3]?[2,m[3].replaceAll('$','')]:m[4]?[3,m[4].toUpperCase()]:[4,m[5]]);
 let i=0;
 const op=v=>t[i]&&t[i][0]==4&&t[i][1]==v;
 const BP={'^':5,'*':4,'/':4,'+':3,'-':3,'&':2,'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1};
 const ex=p=>{let x;if(t[i][0]==4&&'+-'.includes(t[i][1])){i++;x=ex(6);x=['u',t[i-1][1],x]}else x=pr();for(;;){const z=t[i];if(!z||z[0]!=4)break;if(z[1]=='%'){i++;x=['p',x];continue}const b=BP[z[1]];if(!b||b<p)break;i++;x=['b',z[1],x,ex(b+1)]}return x;};
 const pr=()=>{const x=t[i++];if(x[0]<2)return['l',x[1]];if(x[0]==2){const p=x[1].split(':'),a=at(p[0]);if(p.length<2)return['r',a[0],a[1]];const b=at(p[1]);return['R',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}if(x[0]==3){if(op('(')){i++;const a=[];if(!op(')')){do{a.push(ex(0))}while(op(',')&&++i);}i++;return['f',x[1],a]}return x[1]=='TRUE'?['l',true]:x[1]=='FALSE'?['l',false]:['x',x[1]]}const e=ex(0);i++;return e;};
 return ex(0);
}
function W(text){
 const SF=(n,c,r)=>n[0]=='r'?n[1]==c&&n[2]==r:n[0]=='R'?c>=n[1]&&c<=n[3]&&r>=n[2]&&r<=n[4]:(n[0]=='b'?[n[2],n[3]]:n[0]=='f'?n[2]:n[0]=='u'?[n[2]]:n[0]=='p'?[n[1]]:[]).some(a=>SF(a,c,r));
  const cells={},od=[];
 for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),a=at(ref),x={c:a[0],r:a[1],ref};if(s[0]=='='){x.f=P(s.slice(1));od.push(x);x.i=SF(x.f,x.c,x.r)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;cells[a[1]*32+a[0]]=x;}
 const st=[];
 const g=(a,b)=>{const x=cells[b*32+a];if(!x)return null;if(!x.f)return x.v;if(x.i)TH(K(C0));const p=st.indexOf(x);if(p>=0){for(let i=p;i<st.length;)st[i++].i=1;TH(K(C0))}if(x.v!==undefined)return E2(x.v);st.push(x);try{x.v=ev(x.f)}catch(e){x.v=e}st.pop();if(x.v===null)x.v=0;return E2(x.v)};
 const R=n=>n[0]=='R'?n.slice(1):n[0]=='r'?[n[1],n[2],n[1],n[2]]:null;
 const Z2=(q,f)=>{for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)f(c,r)};
 const G=q=>{const o=[];Z2(q,(c,r)=>{try{o.push(g(c,r))}catch(e){o.push(e)}});return o};
 function U(a){const o=[];for(const x of a){const q=R(x);if(q)Z2(q,(c,r)=>{const v=g(c,r);if(typeof v=='number')o.push(v)});else o.push(N(ev(x)))}return o}
 function L(v,l,t){let f=-1;for(const[k2,x]of l.entries()){if(x===null||typeof x=='object'||rk(x)!=rk(v))continue;const o=Q(x,v);if(t==0){if(o==0)return k2}else if(t==1?o<=0:o>=0)f=k2;else break}return f}
 const V=x=>Math.trunc(N(ev(x)));
 const W2=a=>{const v=ev(a[0]);if(v===null)TH(K(A0));const q=R(a[1]);if(!q)TH(K(V0));return[v,q]};
 const JT=(a,l,h)=>{if(a.length<l||a.length>h)TH(K(V0))};
 function S(a,left){JT(a,1,2);const t=T(ev(a[0])),n=a.length==2?V(a[1]):1;if(n<0)TH(K(V0));return left?t.slice(0,n):n==0?'':t.slice(-n)}
 function A(a,kk){JT(a,1,1);let n=Math.floor(N(ev(a[0])));if(n<61||n>2958465)TH(K(U0));const w=new Date(E0+n*864e5);return[w.getUTCFullYear(),w.getUTCMonth()+1,w.getUTCDate()][kk]}
 function Y(op,a,b){if(op=='&')return T(a)+T(b);if('<=>'.includes(op[0])){const o=Q(a,b);return eval('o'+op.replace(/^=$/,'==').replace('<>','!=')+'0')}const x=N(a),y=N(b);if(op=='+')return F(x+y);if(op=='-')return F(x-y);if(op=='*')return F(x*y);if(op=='/')return y==0?TH(K(D0)):F(x/y);if(x==0&&y==0)TH(K(U0));if(x==0&&y<0)TH(K(D0));const p=x**y;if(Number.isNaN(p))TH(K(U0));return F(p)}
 const $={
  SUM:a=>F(U(a).reduce((s,v)=>s+v,0)),
  AVERAGE:a=>{const x=U(a);if(!x.length)TH(K(D0));return F(x.reduce((s,v)=>s+v,0)/x.length)},
  MIN:a=>{const x=U(a);return x.length?x.reduce((m,v)=>v<m?v:m,1/0):0},
  MAX:a=>{const x=U(a);return x.length?x.reduce((m,v)=>v>m?v:m,-1/0):0},
  COUNT:a=>{let n=0;for(const x of a){const q=R(x);if(q){for(const v of G(q))if(typeof v=='number')n++}else{try{const v=ev(x);if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&(N(v),1))n++}catch(e){}}}return n},
  IF:a=>{JT(a,2,3);return B(ev(a[0]))?ev(a[1]):a.length==3?ev(a[2]):false},
  VLOOKUP:a=>{JT(a,3,4);const[v,q]=W2(a);const cc=V(a[2]);const p=a.length==4?B(ev(a[3])):true;if(cc<1)TH(K(V0));if(cc>q[2]-q[0]+1)TH(K(R0));const kk=L(v,G([q[0],q[1],q[0],q[3]]),p?1:0);if(kk<0)TH(K(A0));return g(q[0]+cc-1,q[1]+kk)},
  INDEX:a=>{JT(a,2,3);const q=R(a[0]);if(!q)TH(K(V0));let r=V(a[1]),cc=1;if(a.length==3)cc=V(a[2]);else if(q[1]==q[3]&&q[2]>q[0]){cc=r;r=1}if(r<1||cc<1)TH(K(V0));if(r>q[3]-q[1]+1||cc>q[2]-q[0]+1)TH(K(R0));return g(q[0]+cc-1,q[1]+r-1)},
  MATCH:a=>{JT(a,2,3);const[v,q]=W2(a);let t=1;if(a.length==3)t=Math.sign(V(a[2]));if(q[1]!=q[3]&&q[0]!=q[2])TH(K(A0));const kk=L(v,G(q),t);if(kk<0)TH(K(A0));return kk+1},
  CONCAT:a=>{let s='';for(const x of a){const q=R(x);if(q)Z2(q,(c,r)=>s+=T(g(c,r)));else s+=T(ev(x))}return s},
  LEFT:a=>S(a,1),
  RIGHT:a=>S(a,0),
  LEN:a=>{JT(a,1,1);return T(ev(a[0])).length},
  DATE:a=>{JT(a,3,3);const[y,m,dd]=[V(a[0]),V(a[1]),V(a[2])];if(y<1900||y>9999)TH(K(U0));const s=Math.round((Date.UTC(y,m-1,dd)-E0)/864e5);if(s<61||s>2958465)TH(K(U0));return s},
  YEAR:a=>A(a,0),
  MONTH:a=>A(a,1),
  DAY:a=>A(a,2)
 };
 function ev(n){switch(n[0]){case 'l':return n[1];case 'r':return g(n[1],n[2]);case 'R':TH(K(V0));case 'x':TH(K(N0));case 'u':{const v=N(ev(n[2]));return n[1]=='+'?v:v==0?0:-v}case 'p':return N(ev(n[1]))/100;case 'f':return Object.hasOwn($,n[1])?$[n[1]](n[2]):TH(K(N0));default:return Y(n[1],ev(n[2]),ev(n[3]))}}
 return od.map(x=>{let v;try{v=g(x.c,x.r)}catch(e){return x.ref+'\t'+e.e+'\n'}return x.ref+'\t'+(typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v||0)+'\n'}).join('');
}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}

// Recalcule la formule du payment à partir de releves.txt. N'écrit rien. Usage : node ajuster.js
// Prix = PA + C/(qualité × bonus × état × bonusQG²). Moindres carrés sur l'erreur relative.
const {charge,lignes}=require('./commun.js'),{D,prixPay,QG}=charge();
const R=lignes('releves.txt').map(l=>{const [t,q,b,e,h,p]=l.split('\t');return{t,q:+q,b:+b,e:+e,h:+h,p:+p,x:1/(q/100*b*e/100)}});
console.log('Formule actuelle, écart par relevé au-dessus de 0,3 % :');
let mx=0;for(const r of R){const z=100*(prixPay(D.mines.find(m=>m.en===r.t),r.q,r.b,r.e/100,r.h)/r.p-1);mx=Math.max(mx,Math.abs(z));if(Math.abs(z)>.3)console.log(' ',r.t,r.q+' %','état',r.e,'QG',r.h,z.toFixed(2)+' %')}
console.log('  maximum',mx.toFixed(2)+' %');
// cle : regroupement ; fx : variable explicative
function ajuste(cle,fx){const K=[...new Set(R.map(cle))],N=K.length+1,A=Array.from({length:N},()=>Array(N+1).fill(0));
 for(const r of R){const v=Array(N).fill(0);v[0]=1e6/r.p;v[1+K.indexOf(cle(r))]=1e6*fx(r)/r.p;for(let i=0;i<N;i++){for(let j=0;j<N;j++)A[i][j]+=v[i]*v[j];A[i][N]+=v[i]}}
 for(let i=0;i<N;i++){let m=i;for(let j=i;j<N;j++)if(Math.abs(A[j][i])>Math.abs(A[m][i]))m=j;[A[i],A[m]]=[A[m],A[i]];for(let j=0;j<N;j++)if(j!==i){const f=A[j][i]/A[i][i];for(let c=i;c<=N;c++)A[j][c]-=f*A[i][c]}}
 const s=A.map((l,i)=>1e6*l[N]/l[i]),C=Object.fromEntries(K.map((k,i)=>[k,s[i+1]]));
 return{PA:s[0],C,max:Math.max(...R.map(r=>100*Math.abs((s[0]+C[cle(r)]*fx(r))/r.p-1)))}}
const a=ajuste(r=>r.t,r=>r.x/QG[r.h]**2);
console.log('\nFormule réajustée :\n  PA',Math.round(a.PA));for(const k in a.C)console.log('  C',k,Math.round(a.C[k]),'·',R.filter(r=>r.t===k).length,'relevé(s)');
console.log('  écart maximum',a.max.toFixed(2)+' %');
// contrôle de l'effet du QG : diviseur mesuré librement, là où un type est relevé dedans et dehors
const b=ajuste(r=>r.t+'|'+r.h,r=>r.x);console.log('\nDiviseur mesuré près du QG :');
for(const k in b.C){const [t,h]=k.split('|');if(+h&&b.C[t+'|0'])console.log(' ',t,'QG',h,(b.C[t+'|0']/b.C[k]).toFixed(3),'· bonus² =',(QG[h]**2).toFixed(2))}
console.log('  écart maximum avec diviseur libre',b.max.toFixed(2)+' %');

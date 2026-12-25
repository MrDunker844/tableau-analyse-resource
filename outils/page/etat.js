const $=i=>document.getElementById(i),KEY='resources-compte-v1',H=new Date();
const jour=d=>new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),frd=s=>s.split('-').reverse().join('/');
const RD={t:'Clay',aff:null,qg:0,rep:'pied',n:5,tu:0,cible:365,v:2},regl=r=>({...RD,...r,...(r&&r.v!==2&&(r.cible??30)===30?{cible:365}:{}),v:2}),DUR=n=>n===365?'1 an':N(n)+' jour'+(n>1?'s':'');const CD={t:'Clay',q:null,b:0,qg:0,rep:'pay',n:5},CP={q:80,b:0,qg:0,rep:'pay'};let S={r:null,c:null,p:null,t:{},ferme:{},f:{},m:{},plv:null,tax:0,prix:D.prix,dprix:D.date,h:[]};
try{const x=JSON.parse(localStorage.getItem(KEY));if(x){S={...S,...x};S.hprix=noterPrix(S.hprix,S.dprix,S.prix);if(D.date>S.dprix){S.prix=D.prix;S.dprix=D.date}}}catch(e){}
S.r=regl(S.r);S.c={...CD,...S.c};S.p={...CP,...S.p};S.t={...S.t};S.ferme={...S.ferme};S.groupes=propreGroupes(S.groupes,S.suivi);S.releves=propresReleves(S.releves);S.nqg=QG[S.nqg]&&S.nqg>0?+S.nqg:4;delete S.suivi;S.hprix=noterPrix(S.hprix,S.dprix,S.prix);S.res=IT[S.res]?S.res:'Clay';if(!S.txok){S.tax=S.tax||15;S.txok=1}
const fr=IT_=>IT[IT_].fr,N=x=>Math.round(x).toLocaleString('fr-FR'),P1=x=>x.toLocaleString('fr-FR',{maximumFractionDigits:1});
const C=x=>{const a=Math.abs(x);for(const[u,l]of[[1e12,' T'],[1e9,' Md'],[1e6,' M'],[1e4,' k']])if(a>=u)return P1(x/(u===1e4?1e3:u))+l;return N(x)};
const J=x=>x<1?'moins d’un jour':P1(x)+' jour'+(x>=2?'s':'');
const val=(s,max)=>{const v=parseFloat(String(s).replace(/[\s\u00a0\u202f]/g,'').replace(',','.'));return v>=0?Math.min(v,max||1e15):null};
function garde(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){$('alerte').textContent='Enregistrement impossible dans ce navigateur : télécharge une copie avant de fermer.'}}

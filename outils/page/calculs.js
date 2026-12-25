//CORE
const IT={};D.items.forEach(x=>IT[x.en]=x);
const KIT='Maintenance Kit',QG=[1,1.9,2.8,3.7,4.6,5.5,6.4,7.3,8.2,9.1,10],TU=13.5e9;
// Prix d'un payment = PA + C / (qualité × améliorations × état × bonusQG²), relevés de décembre 2026, écart max 0,6 %.
// C mesuré : [valeur, nombre de relevés]. Autres types : interpolé sur le prix de base de la mine, erreur typique d'un facteur 3,4 sur C.
// Effet du QG vérifié au niveau 4 seulement (20 relevés ; diviseur mesuré : wolframite 21,27, gravier 21,30 et lithium 21,57, pour 4,6² = 21,16). Fer : relevé seulement près du QG.
const PA=1539254,CMES={Clay:[1206494,28],Limestone:[643757,10],Gravel:[457554,14],Chalcopyrite:[7065006,12],Wolframite:[3936782,10],'Crude Oil':[5464378,3],'Iron Ore':[977528,6],Ilmenite:[1285824,5],'Silver Ore':[38825622,3],'Lithium Ore':[1616731,3],'Gold Ore':[33125575,1],Coal:[822498,2],Bauxite:[1867427,10]};
// CSUP : C supposé = CSUP[0] × (prix de base en millions)^CSUP[1], tiré des types mesurés
const CSUP=[497942,.349];
const coefP=m=>CMES[m.en]?CMES[m.en][0]:CSUP[0]*(m.prix/1e6)**CSUP[1],prixPay=(m,q,tu,etat,qg)=>PA+coefP(m)/(q/100*tu*QG[qg||0]**2*etat);
function lirePrix(t){const L=t.split(/[\n\t]/).map(s=>s.replace(/[\u00a0\u202f]/g,' ').trim()).filter(Boolean),r={};
 const num=s=>/^\d{1,3}( \d{3})*$|^\d+$/.test(s)?+s.replace(/ /g,''):null;
 L.forEach((s,i)=>{if(!(IT[s]||s===KIT)||r[s])return;const n=[];for(let j=i+1;j<L.length&&n.length<6;j++){if(IT[L[j]]||/^[A-Za-z]/.test(L[j])&&!/^vs /.test(L[j]))break;const v=num(L[j]);if(v!==null)n.push(v)}
  if(n.length===6&&n[2]>0)r[s]=[n[2],n[5]]});return r}
function calc(S){const px=e=>S.prix[e]?S.prix[e][0]:null,tx=1+(S.tax||0)/100,flux={},R={F:[],B:[],M:[]},us=S.r?1-.02*Math.min(19,Math.max(1,S.r.n||5)):1; // us = état moyen entre deux réparations

 D.items.forEach(x=>flux[x.en]={p:0,b:0});let frais=0;
 const nb=D.mines.reduce((a,m)=>a+((S.m[m.en]||{}).n||0),0);
 D.mines.forEach(m=>{const u=S.m[m.en]||{},n=u.n||0,ex=u.p!=null&&u.p!=='';const p=ex?+u.p:n*m.max*us;flux[m.en].p+=p;
  const une=ex&&n>0&&p>0?p/n:m.max*us,cout=m.prix*(1+nb/50),rev=une*px(m.en);R.M.push({...m,n,p,une,est:!ex&&n>0,cout,rev,jours:cout/(rev*24),ok:!S.plv||S.plv>=m.lv})});
 D.usines.forEach(f=>{const q=f.rate*(S.f[f.en]||0);flux[f.prod].p+=q;f.ing.forEach(([e,k])=>flux[e].b+=k*q/f.lot);frais+=f.cost*q/f.lot});
 // un intrant en surplus vaut son prix de vente ; sinon il faut l'acheter, taxe comprise
 const pi=e=>px(e)*(flux[e].p-flux[e].b>1e-9?1:tx);
 D.usines.forEach(f=>{const lv=S.f[f.en]||0,q=f.rate*lv,c=f.ing.reduce((a,[e,k])=>a+k*pi(e),f.cost)/f.lot,mu=px(f.prod)-c;
  const cout=(f.cr+f.mats.reduce((a,[e,k])=>a+k*pi(e),0))*(lv+1)**2,gain=mu*f.rate;
  R.F.push({...f,niv:lv,marge:mu*q,cout,gain,jours:gain>0?cout/(gain*24):Infinity,ok:lv>0||!S.plv||S.plv>=f.lv})});
 let g=-frais;D.items.forEach(x=>{const z=flux[x.en],s=z.p-z.b;g+=s*px(x.en)*(s<0?tx:1);
  if(z.p||z.b){const m=R.M.find(m=>m.en===x.en);R.B.push({...x,p:z.p,b:z.b,s,perte:s<0?-s*px(x.en)*tx:0,aj:s<-1e-9&&m?Math.ceil(-s/m.une-1e-9):0,mine:!!m,est:m&&m.est,ec:(px(x.en)/S.prix[x.en][1]-1)*100})}});
 R.gain=g;R.nb=nb;return R}
// Rentabilité d'une nouvelle mine. q = qualité réelle en %. Modes : pied (boss), pay, kit, moit (une réparation payée sur deux)
function rentab(S,o){const nb=D.mines.reduce((a,m)=>a+((S.m[m.en]||{}).n||0),0),n=Math.min(19,Math.max(1,o.n||5)),b=QG[o.qg||0]*(o.tu?5.05:1),etat=1-.02*n,pk=(S.prix[KIT]||D.prix[KIT])[0]*(1+(S.tax||0)/100);
 return D.mines.map(m=>{const cout=m.prix*(1+nb/50)+(o.tu?TU:0),plein=m.max*24*S.prix[m.en][0]*b*etat;
  const fin=1-.04*n,pay=q=>Math.min(q>0?prixPay(m,q,o.tu?5.05:1,fin,o.qg):Infinity,pk);
  const mode=rep=>{const f=rep==='pay'?1:rep==='moit'?.5:0,rj=q=>rep==='kit'?pk/n:f*pay(q)/n;
   const a=q=>{const g=plein*q/100-rj(q);return{g,jours:g>0?cout/g:Infinity}};
   // seuil : plein·q = objectif + réparations ; le payment dépend lui-même de q, d'où l'équation du second degré
   const k=cout/o.cible,sk=(k+(rep==='kit'?1:f)*pk/n)/plein,K=k+f*PA/n,sp=(K+Math.sqrt(K*K+4*plein*f*coefP(m)/((o.tu?5.05:1)*QG[o.qg||0]**2*fin*n)))/(2*plein);
   return{a,seuil:100*(rep==='pied'?k/plein:rep==='kit'?sk:Math.min(sk,sp))}};
  return{...m,cout,mode,pay,...mode(o.rep)}})}
// Bilan d'une seule mine sur 7 jours. q en %, b = bonus (0 si aucun)
function semaine(S,c){const m=D.mines.find(m=>m.en===c.t),b=c.b>1?c.b:1,n=c.libre?c.n:Math.min(19,Math.max(1,c.n||5)),px=S.prix[m.en][0],tx=(S.tax||0)/100,pk=(S.prix[KIT]||D.prix[KIT])[0]*(1+tx),nb=D.mines.reduce((a,m)=>a+((S.m[m.en]||{}).n||0),0);
 const bil=q=>{const unit=c.rep==='pied'?0:c.rep==='kit'?pk:Math.min(prixPay(m,q,b,1-.04*n,c.qg),pk)*(c.rep==='moit'?.5:1),prod=m.max*q/100*b*QG[c.qg||0]*(1-.02*n)*168,rep=unit*7/n,vente=prod*px;return{prod,unit,rep,vente,transport:vente*tx,netV:vente-rep,netU:vente*(1+tx)-rep}};
 const zero=k=>{let lo=.01,hi=1000;if(bil(lo)[k]>=0)return 0;for(let i=0;i<60;i++){const x=(lo+hi)/2;bil(x)[k]>=0?hi=x:lo=x}return hi};
 return{m,...bil(c.q),n,minV:zero('netV'),minU:zero('netU'),achat:m.prix*(1+nb/50)}}
// Meilleur moment pour réparer : essaie chaque état de 99 à 21 % (−1 % toutes les 6 h) et garde le gain net le plus haut, en vendant.
// prix : une réparation à cet état ; prod, vente : production d'une réparation à l'autre ; kit : un kit coûte moins cher que l'expert.
// de/a : états où le gain reste à moins de 1 % du meilleur. g88 : gain en réparant à 88 %.
function optimal(S,c){if(c.rep==='pied')return null;const G=[];for(let k=1;k<80;k++)G[k]=semaine(S,{...c,libre:1,n:k/4}).netV;
 let b=1;for(let k=2;k<80;k++)if(G[k]>G[b])b=k;const ok=k=>G[k]>=G[b]-.01*Math.abs(G[b]);let i=b,j=b;while(i>1&&ok(i-1))i--;while(j<79&&ok(j+1))j++;
 const w=semaine(S,{...c,libre:1,n:b/4}),pk=(S.prix[KIT]||D.prix[KIT])[0]*(1+(S.tax||0)/100),prix=w.unit*(c.rep==='moit'?2:1);
 return{prix,prod:w.prod*b/28,vente:w.vente*b/28,kit:c.rep!=='kit'&&prix>=pk,etat:100-b,jours:b/4,net:G[b],a:100-i,de:100-j,g88:G[12]}}
// Argent produit et coût des réparations par semaine, pour chaque type, au meilleur rythme (boss : tous les 5 jours). Trié par gain net.
function parType(S,o){return D.mines.map(m=>{const c={t:m.en,q:o.q,b:o.b,qg:o.qg,rep:o.rep,n:5},O=optimal(S,c),w=semaine(S,O?{...c,libre:1,n:O.jours}:c);
 return{m,vente:w.vente,cout:w.rep,net:w.netV,etat:O&&O.etat}}).sort((a,b)=>b.net-a.net)}
// Valeur d'une case affichée, pour trier : « ≈ 23 % » → 23, « 1,2 Md » → 1,2e9. null si la case n'a pas de nombre (« Non », « – »).
function valeur(t){t=t.replace(/[\s\u00a0\u202f]/g,' ').replace(/−/g,'-').trim();if(/^moins d.un jour/.test(t))return .5;
 const m=t.match(/^[≈+ ]*(-?\d[\d ]*(?:,\d+)?) ?(T|Md|M|k)?(?![a-zé])/);return m?parseFloat(m[1].replace(/ /g,'').replace(',','.'))*({T:1e12,Md:1e9,M:1e6,k:1e3}[m[2]]||1):null}
// Ordre des lignes : sens 1 = du plus petit au plus grand, -1 = l'inverse. Les cases sans nombre restent à la fin.
function ordre(V,sens){return V.map((v,i)=>i).sort((i,j)=>{const a=V[i],b=V[j];if(a===null||b===null)return a===b?i-j:a===null?1:-1;return(typeof a==='string'?a.localeCompare(b,'fr'):a-b)*sens||i-j})}
// Conseils de l'accueil. R = résultat de calc(S). achats : 3 au plus, du plus vite remboursé au plus lent, dans l'objectif de remboursement.
// Une seule mine est proposée, la meilleure : son délai ne compte pas les réparations.
function conseils(S,R){const par=(a,b)=>a.jours-b.jours,cible=(S.r&&S.r.cible)||365,mine=R.M.filter(m=>m.ok&&m.jours>0&&m.jours<=cible).sort(par)[0];
 return{achats:[...R.F.filter(f=>f.ok&&f.jours<=cible).map(f=>({usine:f,cout:f.cout,gain:f.gain,jours:f.jours})),...(mine?[{mine,cout:mine.cout,gain:mine.rev,jours:mine.jours}]:[])].sort(par).slice(0,3),
  manque:R.B.filter(b=>b.s<-1e-9).sort((a,b)=>b.perte-a.perte)[0],arret:R.F.filter(f=>f.niv&&f.marge<0),vendre:R.B.filter(b=>b.s>0&&b.ec>=3).sort((a,b)=>b.ec-a.ec)[0]}}
// Conseil moyen par type de mine possédé. rend = production comparée à des mines à 100 % sans bonus, usure comprise ; q = la même sans usure.
// Le calcul part de q (rythme de réparation supposé, comme dans calc), hors rayon du QG. gain : par jour, pour toutes les mines du type.
function parGroupe(S){const us=1-.02*Math.min(19,Math.max(1,(S.r&&S.r.n)||5));
 return D.mines.map(m=>{const u=S.m[m.en]||{},n=u.n||0;if(!n)return{m,n};const est=u.p==null||u.p==='',rend=est?us:u.p/(n*m.max),O=optimal(S,{t:m.en,q:100*rend/us,b:0,qg:0,rep:'pay',n:5});
  return{m,n,est,rend,q:rend/us,etat:O.etat,prix:O.prix,kit:O.kit,gain:O.net/7*n,ok:O.net>0}})}
// Groupes de mines : {n nombre, t type, q qualité moyenne, b bonus, qg niveau du QG si elles sont dans son rayon}. Garde seulement les lignes valables.
// Une ancienne « mine suivie » (champ suivi) devient un groupe de 1 mine.
const propreGroupes=(g,suivi)=>[...(Array.isArray(g)?g:[]),...(Array.isArray(suivi)?suivi:[]).map(x=>({...x,n:1}))].filter(x=>x&&D.mines.some(m=>m.en===x.t)&&+x.q>0&&+x.n>=1).map(x=>({n:Math.floor(+x.n),t:x.t,q:Math.min(100,+x.q),b:Math.min(5.05,Math.max(0,+x.b||0)),qg:QG[+x.qg]?+x.qg:0}));
// Conseil pour un groupe. prix : par mine ; gain : par jour, pour tout le groupe
function groupe(S,g){const O=optimal(S,{t:g.t,q:g.q,b:g.b,qg:g.qg,rep:'pay',n:5});return{g,etat:O.etat,prix:O.prix,kit:O.kit,gain:O.net/7*g.n,ok:O.net>0}}
// Types où les groupes contiennent plus de mines que le total saisi
const groupesEnTrop=S=>D.mines.map(m=>({m,g:S.groupes.reduce((a,x)=>a+(x.t===m.en?x.n:0),0),n:(S.m[m.en]||{}).n||0})).filter(x=>x.g>x.n);
// Achats pour un budget (en crédits) : prend à chaque tour l'achat payable remboursé le plus vite, dans l'objectif de remboursement, puis recalcule tout.
// Une usine peut monter de plusieurs niveaux ; une seule mine par type, à la qualité q (%), hors QG, sans amélioration, réparée par l'expert. gain : par jour.
const TOURS=300;
function acheter(S0,montant,q){const S={...S0,f:{...S0.f},m:{...S0.m}},cible=(S.r&&S.r.cible)||365,n=(S.r&&S.r.n)||5,us=1-.02*Math.min(19,Math.max(1,n)),L=new Map();let reste=montant,tours=0;
 for(;tours<TOURS;tours++){const C=[...calc(S).F.filter(f=>f.ok).map(f=>({k:f.en,usine:f,cout:f.cout,gain:f.gain*24,jours:f.jours})),
   ...rentab(S,{n,cible,qg:0,tu:0,rep:'pay'}).filter(m=>!L.has('mine '+m.en)&&(!S.plv||S.plv>=m.lv)).map(m=>{const a=m.a(q);return{k:'mine '+m.en,mine:m,cout:m.cout,gain:a.g,jours:a.jours}})].filter(a=>a.jours<=cible&&a.cout<=reste);
  if(!C.length)break;const a=C.reduce((x,y)=>y.jours<x.jours?y:x),l=L.get(a.k)||{usine:a.usine,mine:a.mine,de:a.usine?a.usine.niv:0,a:a.usine?a.usine.niv:0,cout:0,gain:0};
  l.a++;l.cout+=a.cout;l.gain+=a.gain;l.jours=l.cout/l.gain;L.set(a.k,l);reste-=a.cout;
  if(a.usine)S.f[a.k]=(S.f[a.k]||0)+1;else{const e=a.mine.en,u=S.m[e]||{};S.m[e]={...u,n:(u.n||0)+1,...(u.p!=null&&u.p!==''?{p:+u.p+a.mine.max*q/100*us}:{})}}}
 const achats=[...L.values()].sort((x,y)=>x.jours-y.jours);
 return{achats,reste,cout:montant-reste,gain:achats.reduce((s,a)=>s+a.gain,0),plein:tours===TOURS,fin:S}}
// Historique des prix : [{d date, p {ressource: prix}}], un relevé par date, du plus ancien au plus récent, 365 au maximum
const noterPrix=(h,d,prix)=>[...(Array.isArray(h)?h:[]).filter(x=>x&&/^\d{4}-\d\d-\d\d$/.test(x.d)&&x.p&&typeof x.p==='object'&&x.d!==d),{d,p:Object.fromEntries(Object.entries(prix).map(([e,v])=>[e,v[0]]))}].sort((a,b)=>a.d<b.d?-1:1).slice(-365);
// Place des points d'une courbe : x selon la date, y selon la valeur, dans le cadre {g gauche, d droite, h haut, b bas}
function placer(pts,c){const T=pts.map(p=>Date.parse(p.d)),V=pts.map(p=>p.v),t0=T[0],dt=T[T.length-1]-t0,a=Math.min(...V),b=Math.max(...V);
 return{min:a,max:b,P:pts.map((p,i)=>({...p,x:dt?c.g+(T[i]-t0)/dt*(c.d-c.g):(c.g+c.d)/2,y:b>a?c.b-(p.v-a)/(b-a)*(c.b-c.h):(c.h+c.b)/2}))}}
// Nombre de jours entre deux dates AAAA-MM-JJ
const ecartJours=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/864e5);
// Relevés collés, une mine par ligne : type, qualité, bonus, état, près du QG (0 ou 1), prix. Les noms acceptent une ou deux fautes de frappe.
const NOMS={argile:'Clay',petrole:'Crude Oil',calcaire:'Limestone',gravier:'Gravel',fer:'Iron Ore',charbon:'Coal',quartz:'Quartz Sand',sable:'Quartz Sand',cuivre:'Chalcopyrite',lithium:'Lithium Ore',argent:'Silver Ore',or:'Gold Ore',diamant:'Rough Diamonds',diamants:'Rough Diamonds',tungstene:'Wolframite'};
const sansAccent=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z]+/g,' ').trim();
for(const m of D.mines)for(const s of [m.en,IT[m.en].fr])NOMS[sansAccent(s)]=m.en;
// Nombre de lettres à changer, ajouter ou retirer pour passer de a à b
function fautes(a,b){let L=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const N=[i];for(let j=1;j<=b.length;j++)N[j]=Math.min(N[j-1]+1,L[j]+1,L[j-1]+(a[i-1]===b[j-1]?0:1));L=N}return L[b.length]}
function typeMine(s){const x=sansAccent(s);if(NOMS[x])return NOMS[x];if(x.length<5)return null;
 const T=Object.keys(NOMS).filter(k=>k.length>4).map(k=>({t:NOMS[k],f:fautes(x,k)})).sort((a,b)=>a.f-b.f),max=x.length<7?1:2;
 return T[0].f<=max&&!T.some(y=>y.f===T[0].f&&y.t!==T[0].t)?T[0].t:null}
// nqg : niveau de mon QG, utilisé quand la colonne QG vaut 1. ko : lignes non comprises. Une ligne sans chiffre (titre) est ignorée.
function lireReleves(texte,nqg){const ok=[],ko=[];
 for(const brut of texte.split(/\r?\n/)){const l=brut.trim();if(!/\d/.test(l))continue;
  const m=l.match(/^([^\d]+)(\d.*)$/),t=m&&typeMine(m[1]);let r=null;
  if(t){let d;const x=m[2].replace(/\b(\d\d)\/(\d\d)\/(\d{4})\b/,(_,j,mo,a)=>{d=`${a}-${mo}-${j}`;return''}).replace(/%/g,' ').replace(/\boui\b/gi,'1').replace(/\bnon\b/gi,'0').trim().split(/[\s;|]+/).filter(Boolean),n=x.slice(0,4).map(s=>/^\d+([.,]\d+)?$/.test(s)?+s.replace(',','.'):NaN),p=x.slice(4).join('').replace(/[.'’]/g,'');
   const [q,b,e,h]=n;if(q>0&&q<=100&&(b===0||b>=1&&b<=5.1)&&e>=20&&e<=100&&Number.isInteger(h)&&QG[h]&&/^\d{7,10}$/.test(p))r={t,q,b:b||1,e,h:h===1?nqg:h,p:+p,...(d?{d}:{})}}
  r?ok.push(r):ko.push(l)}
 return{ok,ko}}
// Liste copiée depuis le jeu : un bloc par mine, qui commence par « Mine d'… », puis distance, état et gain par heure dans un ordre quelconque.
// Le gain affiché vaut production × qualité × bonus × QG × état × prix du marché (vérifié sur 8 argiles hors QG) : on en tire la qualité.
// h : niveau du QG si ces mines sont dans son rayon, sinon 0. Au-delà de 100 % de qualité, la mine est comptée améliorée au maximum (×5,05).
const estListeJeu=t=>/\/\s*h\b/i.test(t);
function lireListeJeu(texte,h,prix){const B=[],ok=[],ko=[];
 for(const brut of texte.split(/\r?\n/)){const l=brut.replace(/[\u00a0\u202f]/g,' ').trim();if(!l)continue;
  const nom=l.replace(/^(mine|puits|carri[eè]re|gisement)s?\s+(d['’]\s*|de la |de l['’]|du |des |de )?/i,'');
  if(!/\d/.test(l)&&(nom!==l||typeMine(l)))B.push({nom:l,t:typeMine(nom),x:''});else if(B.length)B[B.length-1].x+=' | '+l}
 for(const b of B){const nb=s=>+s.replace(/[ .,'’]/g,''),e=b.x.match(/(\d{1,3})(?:[.,]\d+)?\s*%/),g=b.x.match(/(\d[\d .,'’]*)[^\d|]{0,4}\/\s*h\b/i),d=b.x.match(/(\d+(?:[.,]\d+)?)\s*(k?m)\b/i);
  if(b.t&&e&&g&&+e[1]>=20&&+e[1]<=100){const m=D.mines.find(m=>m.en===b.t),r=nb(g[1])/(m.max*QG[h]*e[1]/100*prix[b.t][0]),am=r>1.04,q=100*(am?r/5.05:r);
   if(q>=1&&q<=104){ok.push({t:b.t,q:Math.min(100,q),b:am?5.05:1,e:+e[1],h,g:nb(g[1]),m:d?+d[1].replace(',','.')*(d[2].toLowerCase()==='km'?1e3:1):null});continue}}
  ko.push(b.nom+b.x)}
 return{ok,ko}}
// Écart en % entre le prix de la formule et le prix relevé
const ecartReleve=r=>100*(prixPay(D.mines.find(m=>m.en===r.t),r.q,r.b,r.e/100,r.h)/r.p-1);
const propresReleves=L=>(Array.isArray(L)?L:[]).filter(r=>r&&r.i&&D.mines.some(m=>m.en===r.t)&&r.q>0&&r.q<=100&&r.b>=1&&r.e>0&&r.e<=100&&QG[r.h]&&r.p>0).map(r=>({i:String(r.i),d:/^\d{4}-\d\d-\d\d$/.test(r.d)?r.d:'',t:r.t,q:+r.q,b:+r.b,e:+r.e,h:+r.h,p:+r.p}));
// Réunit deux bases sans rien perdre : seul un relevé portant le même numéro interne (i) n'est pas ajouté deux fois
const unirReleves=(a,b)=>{const V=new Set(a.map(r=>r.i));return[...a,...b.filter(r=>!V.has(r.i))]};
// Groupes de mines d'une liste : même type, même position, améliorées ou non, 30 points de qualité au plus (10 pour l'argent hors QG, voir docs/05)
function groupesDe(L){const K=new Map(),G=[];for(const r of L){const k=[r.t,r.h,Math.round(r.b)].join('|');K.has(k)?K.get(k).push(r):K.set(k,[r])}
 for(const A of K.values()){A.sort((x,y)=>x.q-y.q);const max=A[0].t==='Silver Ore'&&!A[0].h?10:30;let c=[];const fin=()=>{const s=k=>c.reduce((a,r)=>a+r[k],0)/c.length;G.push({n:c.length,t:c[0].t,q:Math.round(10*s('q'))/10,b:s('b')>1?Math.min(5.05,Math.round(100*s('b'))/100):0,qg:c[0].h})};
  for(const r of A){if(c.length&&r.q-c[0].q>max){fin();c=[]}c.push(r)}fin()}
 return G}
//FIN

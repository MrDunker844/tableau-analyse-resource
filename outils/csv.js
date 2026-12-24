// Fabrique ../mes-mines.csv à partir de mines.txt. Usage : node csv.js
const {charge,lignes,ecrire}=require('./commun.js'),{D,prixPay,TU,QG,optimal}=charge();
const MINES=lignes('mines.txt').map(l=>l.split('|'));
const EN={petrole:'Crude Oil',argile:'Clay',cuivre:'Chalcopyrite',gravier:'Gravel',calcaire:'Limestone',wolframite:'Wolframite',fer:'Iron Ore'},num=s=>+s.replace(',','.'),J=5;
const kit=D.prix['Maintenance Kit'][0],out=[['n°','type','distance (m)','qualité (%)','bonus','date','état (%)','près du QG','prix payment relevé','prix payment prévu au même état','écart (%)','production par heure à 100 % d\'état','gain par jour en boss','gain par jour en payment','payer l\'expert à l\'état (%)','soit tous les (jours)','gain par jour à ce rythme','amélioration max remboursée en (jours)','verdict','relevés','remarque']];
MINES.forEach((r,i)=>{const [t,di,q,b,da,e,h,p,nr,rq]=r,m=D.mines.find(m=>m.en===EN[t]),tu=num(b)||1,hq=+h||0,f=QG[hq],Q=+q;
 const prev=prixPay(m,Q,tu,+e/100,hq),g=x=>{const br=m.max*Q/100*x*f*24*D.prix[m.en][0]*(1-.02*J);return[br,br-Math.min(prixPay(m,Q,x,1-.04*J,hq),kit)/J]};
 const [boss,pay]=g(tu),d=g(5.05)[1]-pay,am=tu>1?null:TU/d;
 const o=optimal({m:{},tax:0,prix:D.prix},{t:m.en,q:Q,b:num(b),qg:hq,rep:'pay'});
 const v=pay<=0?(boss>0?'garder en boss seulement':'démolir'):am!==null&&am<=365?'améliorer':'garder';
 const rem=[rq,h===''?'proximité du QG non indiquée : calculé hors QG':''].filter(Boolean).join(' ; ');
 out.push([i+1,t,di,q,b,da,e,h===''?'':hq?'oui':'non',p,Math.round(prev),(100*(prev/+p-1)).toFixed(2).replace('.',','),(m.max*Q/100*tu*f).toFixed(1).replace('.',','),Math.round(boss),Math.round(pay),o.etat,String(o.jours).replace('.',','),Math.round(o.net/7),am===null?'déjà améliorée':Math.round(am),v,nr,rem])});
const texte=('\ufeff'+out.map(l=>l.map(x=>/[;"\n]/.test(x)?`"${String(x).replace(/"/g,'""')}"`:x).join(';')).join('\r\n')+'\r\n');
module.exports=texte;
if(require.main===module)ecrire('mes-mines.csv',texte);

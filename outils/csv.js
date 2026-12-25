// Fabrique ../mes-mines.csv à partir de releves.txt : une ligne par relevé, sans fusion. Usage : node csv.js
const {charge,lignes,ecrire}=require('./commun.js'),{D,prixPay,TU,QG,optimal}=charge();
const FR={'Crude Oil':'petrole',Clay:'argile',Chalcopyrite:'cuivre',Gravel:'gravier',Limestone:'calcaire',Wolframite:'wolframite','Iron Ore':'fer',Ilmenite:'ilmenite','Silver Ore':'argent','Lithium Ore':'lithium','Gold Ore':'or',Coal:'charbon',Bauxite:'bauxite'},J=5;
const RELEVES=lignes('releves.txt').map(l=>l.split('\t'));
const kit=D.prix['Maintenance Kit'][0],out=[['n°','type','distance (m)','qualité (%)','bonus','date','état (%)','près du QG','prix payment relevé','prix payment prévu au même état','écart (%)','production par heure à 100 % d\'état','gain par jour en boss','gain par jour en payment','payer l\'expert à l\'état (%)','soit tous les (jours)','gain par jour à ce rythme','amélioration max remboursée en (jours)','verdict']];
RELEVES.forEach((r,i)=>{const [en,q,b0,e,h,p,di='',da='']=r,t=FR[en]||en,m=D.mines.find(m=>m.en===en),tu=+b0,b=tu>1?b0.replace('.',','):'0',hq=+h,f=QG[hq],Q=+q;
 const prev=prixPay(m,Q,tu,+e/100,hq),g=x=>{const br=m.max*Q/100*x*f*24*D.prix[m.en][0]*(1-.02*J);return[br,br-Math.min(prixPay(m,Q,x,1-.04*J,hq),kit)/J]};
 const [boss,pay]=g(tu),d=g(5.05)[1]-pay,am=tu>1?null:TU/d;
 const o=optimal({m:{},tax:0,prix:D.prix},{t:m.en,q:Q,b:tu,qg:hq,rep:'pay'});
 const v=pay<=0?(boss>0?'garder en boss seulement':'démolir'):am!==null&&am<=365?'améliorer':'garder';
 out.push([i+1,t,di,q,b,da,e,hq?'oui':'non',p,Math.round(prev),(100*(prev/+p-1)).toFixed(2).replace('.',','),(m.max*Q/100*tu*f).toFixed(1).replace('.',','),Math.round(boss),Math.round(pay),o.etat,String(o.jours).replace('.',','),Math.round(o.net/7),am===null?'déjà améliorée':Math.round(am),v])});
const texte=('\ufeff'+out.map(l=>l.map(x=>/[;"\n]/.test(x)?`"${String(x).replace(/"/g,'""')}"`:x).join(';')).join('\r\n')+'\r\n');
module.exports=texte;
if(require.main===module)ecrire('mes-mines.csv',texte);

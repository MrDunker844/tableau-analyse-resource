// Partagé par les autres scripts. Aucune dépendance à installer.
const fs=require('fs'),path=require('path'),RACINE=path.join(__dirname,'..');
const lire=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
// Exécute la partie //CORE … //FIN du modèle avec donnees.json
function charge(){const p=lire('modele.html'),core=p.slice(p.indexOf('//CORE'),p.indexOf('//FIN'));
 return new Function('D',core+';return{D,calc,lirePrix,rentab,prixPay,semaine,optimal,parType,valeur,ordre,PA,CMES,QG,TU}')(JSON.parse(lire('donnees.json')))}
const page=()=>lire('modele.html').replace('/*DATA*/',()=>JSON.stringify(JSON.parse(lire('donnees.json'))).replace(/<\//g,'<\\/'));
const lignes=f=>lire(f).split('\n').filter(l=>l&&l[0]!=='#');
const ecrire=(f,t)=>{fs.writeFileSync(path.join(RACINE,f),t);console.log('écrit :',f)};
module.exports={charge,page,lignes,ecrire,lire,RACINE};

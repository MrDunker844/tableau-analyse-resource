// Partagé par les autres scripts. Aucune dépendance à installer.
const fs=require('fs'),path=require('path'),RACINE=path.join(__dirname,'..');
const lire=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
// Exécute les calculs seuls, sans affichage, avec donnees.json
function charge(){const core=lire('page/calculs.js');
 return new Function('D',core+';return{D,calc,lirePrix,rentab,prixPay,semaine,optimal,parType,valeur,ordre,conseils,ecartJours,parGroupe,propreGroupes,groupe,groupesEnTrop,acheter,noterPrix,placer,lireReleves,lireListeJeu,estListeJeu,typeMine,ecartReleve,propresReleves,unirReleves,groupesDe,PA,CMES,QG,TU}')(JSON.parse(lire('donnees.json')))}
// Assemble la page : chaque ligne /*INCLUS fichier*/ de page.html est remplacée par ce fichier
const assemble=()=>lire('page/page.html').replace(/^\/\*INCLUS (\S+)\*\/\n/gm,(_,f)=>lire('page/'+f));
const page=()=>assemble().replace('/*DATA*/',()=>JSON.stringify(JSON.parse(lire('donnees.json'))).replace(/<\//g,'<\\/'));
const lignes=f=>lire(f).split('\n').filter(l=>l&&l[0]!=='#');
const ecrire=(f,t)=>{fs.writeFileSync(path.join(RACINE,f),t);console.log('écrit :',f)};
module.exports={charge,page,lignes,ecrire,lire,RACINE};

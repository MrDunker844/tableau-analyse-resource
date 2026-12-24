// Met à jour les prix livrés avec la page. Usage : node prix.js fichier.txt AAAA-MM-JJ
// fichier.txt = toute la page https://r.jakumo.org/resource/market copiée (Ctrl+A, Ctrl+C)
const fs=require('fs'),path=require('path'),{charge,lire}=require('./commun.js'),[,,f,date]=process.argv;
if(!f||!/^\d{4}-\d{2}-\d{2}$/.test(date||'')){console.error('Usage : node prix.js fichier.txt AAAA-MM-JJ');process.exit(1)}
const r=charge().lirePrix(fs.readFileSync(f,'utf8')),d=JSON.parse(lire('donnees.json')),manque=Object.keys(d.prix).filter(k=>!r[k]);
if(manque.length){console.error('Rien changé, prix manquants :',manque.join(', '));process.exit(1)}
d.prix=r;d.date=date;fs.writeFileSync(path.join(__dirname,'donnees.json'),JSON.stringify(d,null,1));console.log(Object.keys(r).length,'prix enregistrés. Ensuite : construire.js, csv.js, controler.js');

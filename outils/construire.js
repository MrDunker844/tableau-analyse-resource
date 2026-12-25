// Fabrique ../resource.html = dossier page + donnees.json. Usage : node construire.js
const {page,ecrire}=require('./commun.js');ecrire('resource.html',page());

// Fabrique ../resource.html = modele.html + donnees.json. Usage : node construire.js
const {page,ecrire}=require('./commun.js');ecrire('resource.html',page());

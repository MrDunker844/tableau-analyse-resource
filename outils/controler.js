// Contrôle les calculs, puis que les fichiers livrés et la documentation sont à jour. Usage : node controler.js
const fs=require('fs'),path=require('path'),{charge,lignes,page,RACINE}=require('./commun.js'),{D,calc,lirePrix,rentab,prixPay,semaine,optimal,parType,valeur,ordre,conseils,ecartJours,parGroupe,propreGroupes,groupe,groupesEnTrop,acheter,lireReleves,lireListeJeu,estListeJeu,typeMine,ecartReleve,propresReleves,unirReleves,groupesDe,noterPrix,placer,PA,CMES}=charge(),REF=require('./reference.json');
const DP=D.prix;D.prix=REF.prix; // prix figés : actualiser les prix ne change pas les résultats attendus
const K='Maintenance Kit';let bad=0,n=0;
const eq=(k,a,b,t=1e-6)=>{n++;if(!(Math.abs(a-b)<=t*Math.max(1,Math.abs(b)))){bad++;console.log('ECART',k,a,'attendu',b)}};
// 1. recoupement avec la page « Factory profits » de Miners' Toolkit (niveau 1, quatre taux de transport)
REF.taxes.forEach((tax,k)=>D.usines.forEach(u=>{const f=calc({f:{[u.en]:1},m:{},tax,prix:D.prix}).F.find(x=>x.en===u.en);eq(u.en+' taxe '+tax,f.marge,REF.marges[u.en][k],2e-3)}));
// 2. cas calculé à la main
const S={f:{'Brick Factory':5},m:{Clay:{n:4,p:2000},Limestone:{n:46}},tax:10,prix:{...D.prix,Clay:[10,10],Bricks:[50,40],Limestone:[8,8]}};let R=calc(S);
const b=R.B.find(x=>x.en=='Clay'),u=R.F[0];eq('besoin',b.b,6000);eq('solde',b.s,-4000);eq('mines',b.aj,8);eq('marge',u.marge,4000*(50-16.5-5));eq('cout',u.cout,(5e5+200*11)*36);eq('prix mine',R.M[0].cout,2e6);eq('jours mine',R.M[0].jours,2e6/(500*10*24));
eq('gain',R.gain,4000*50-4000*11-20000+46*510*8);eq('ecart prix',R.B.find(x=>x.en=='Bricks').ec,25);
eq('texte quelconque',Object.keys(lirePrix('bonjour\nClay\nCoal 12')).length,0);
// 3. seuils : comparés au calcul Python fait avant, puis un cas à la main
{const S0={m:{},tax:0,prix:D.prix};const v=(o,e)=>rentab(S0,{n:5,cible:Infinity,qg:0,tu:0,rep:'kit',...o}).find(x=>x.en===e).seuil;
[['Clay',158.8,31.4],['Coal',78.3,15.5],['Lithium Ore',57.2,11.3],['Gold Ore',51.9,10.3],['Rough Diamonds',20.7,4.1],['Wolframite',17.6,3.5],['Ilmenite',1018.7,201.7]].forEach(([e,a,b])=>{eq('seuil '+e,v({},e),a,3e-3);eq('seuil TU '+e,v({tu:1},e),b,2e-2)});
eq('15 jours',v({n:15},'Clay'),68.1,2e-3);eq('QG10',v({qg:10},'Clay'),15.88,2e-3);eq('à pied',v({rep:'pied'},'Clay'),0);
const x=rentab({m:{Clay:{n:50}},tax:10,prix:{...D.prix,Coal:[2000,1],[K]:[50e6,1]}},{n:5,cible:10,qg:1,tu:0,rep:'kit'}).find(x=>x.en=='Coal'),pl=510*24*2000*1.9*.9;
eq('main cout',x.cout,1e8);eq('main gain',x.a(50).g,pl/2-11e6);eq('main delai',x.a(50).jours,1e8/(pl/2-11e6));eq('main seuil',x.a(x.seuil).jours,10)}
// 4. relevés réels du joueur, puis seuils comparés à une recherche par dichotomie
{lignes('releves.txt').forEach(l=>{const [e,q,tu,s,h,v]=l.split('\t');eq('relevé '+l,prixPay(D.mines.find(m=>m.en==e),+q,+tu,s/100,+h),+v,6e-3)});
for(const rep of ['pied','pay','kit','moit'])for(const n of [1,5,15])for(const tu of [0,1])for(const qg of [0,5])for(const m of rentab({m:{Clay:{n:20}},tax:15,prix:D.prix},{n,cible:30,qg,tu,rep})){
 let lo=0,hi=1e6;for(let i=0;i<200;i++){const x=(lo+hi)/2;m.a(x).jours<=30?hi=x:lo=x}eq(`seuil ${rep} ${m.en} ${n} ${tu} ${qg}`,m.seuil,hi,1e-6)}}
// 5. une mine par semaine, cas à la main : cuivre 77 %, prix 1000, transport 10 %, réparée tous les 5 jours
{const S5={m:{Clay:{n:50}},tax:10,prix:{...D.prix,Chalcopyrite:[1000,1]}},c={t:'Chalcopyrite',q:77,b:0,qg:0,rep:'pay',n:5},w=semaine(S5,c),pr=408*.77*.9*168,rp=(PA+CMES.Chalcopyrite[0]/(.77*.8))*7/5;
eq('prod',w.prod,pr);eq('rep',w.rep,rp);eq('net vente',w.netV,pr*1000-rp);eq('net usage',w.netU,pr*1100-rp);eq('achat',w.achat,8e8);eq('boss',semaine(S5,{...c,rep:'pied'}).netV,pr*1000);eq('moitié',semaine(S5,{...c,rep:'moit'}).rep,rp/2);
eq('seuil',semaine(S5,{...c,q:w.minV}).netV/1e6,0,1e-3);eq('seuil usage',semaine(S5,{...c,q:w.minU}).netU/1e6,0,1e-3);eq('ordre',+(w.minU<w.minV),1);
const J=rentab({m:{},tax:0,prix:D.prix},{n:5,cible:365,qg:0,tu:0,rep:'pay'});J.forEach(x=>eq('cohérence '+x.en,semaine({m:{},tax:0,prix:D.prix},{t:x.en,q:80,b:0,qg:0,rep:'pay',n:5}).netV,x.a(80).g*7))}
// 6. usure : simulation par pas de 6 h (-1 % à chaque pas), et mines estimées
{for(const n of [1,5,10,19]){let s=0;for(let i=0;i<4*n;i++)s+=408*.77*6*(1-.01*(i+.5));eq('simulation '+n,semaine({m:{},tax:0,prix:D.prix},{t:'Chalcopyrite',q:77,b:0,qg:0,rep:'pied',n}).prod,s*7/n)}
const a=calc({f:{},m:{Clay:{n:2}},tax:0,prix:D.prix,r:{n:5}}),b=calc({f:{},m:{Clay:{n:2,p:2000}},tax:0,prix:D.prix,r:{n:5}});
eq('estimée',a.B.find(x=>x.en==='Clay').p,2*1530*.9);eq('saisie inchangée',b.B.find(x=>x.en==='Clay').p,2000);eq('achat',a.M.find(x=>x.en==='Coal').une,D.mines.find(x=>x.en==='Coal').max*.9)}
// meilleur moment pour réparer : comparé à une simulation indépendante, pas de 6 h par pas de 6 h
for(const [t,q,b,qg] of [['Wolframite',47,0,4],['Clay',85,0,0],['Clay',100,5.01,0],['Chalcopyrite',77,0,0],['Iron Ore',90,0,4],['Gravel',62,0,0]]){const S={m:{},tax:0,prix:D.prix},m=D.mines.find(x=>x.en===t),O=optimal(S,{t,q,b,qg,rep:'pay'}),B=b||1,bq=[1,1.9,2.8,3.7,4.6][qg];let best=-1/0,bk=0,bv=0,bp=0;
 for(let k=1;k<80;k++){let v=0;for(let i=0;i<k;i++)v+=m.max*q/100*B*bq*6*(1-.01*(i+.5))*D.prix[t][0];const p=Math.min(PA+CMES[t][0]/(q/100*B*bq*bq*(1-.01*k)),D.prix[K][0]),g=(v-p)/k*28;if(g>best){best=g;bk=k;bv=v;bp=p}}
 eq('état optimal '+t+q,O.etat,100-bk);eq('gain optimal '+t+q,O.net,best);eq('prix au bon moment '+t+q,O.prix,bp);eq('vente entre deux '+t+q,O.vente,bv);eq('production entre deux '+t+q,O.prod*D.prix[t][0],bv);eq('mieux que 5 jours '+t+q,+(O.net>=semaine(S,{t,q,b,qg,rep:'pay',n:5}).netV),1)}
eq('boss sans moment optimal',+(optimal({m:{},tax:0,prix:D.prix},{t:'Clay',q:80,rep:'pied'})===null),1);
{const S={m:{},tax:0,prix:D.prix},c={t:'Clay',q:85,b:0,qg:0},O=optimal(S,{...c,rep:'moit'});eq('moitié : prix entier',O.prix,PA+CMES.Clay[0]/(.85*O.etat/100));
eq('kit moins cher',+optimal({...S,prix:{...D.prix,[K]:[1e6,1]}},{...c,rep:'pay'}).kit,1);eq('expert moins cher',+optimal(S,{...c,rep:'pay'}).kit,0)}
// tableau par type : cas à la main, cohérence et tri
{const S={m:{},tax:0,prix:D.prix},T=parType(S,{q:80,b:0,qg:0,rep:'pay'}),x=T.find(x=>x.m.en==='Clay'),n=(100-x.etat)/4,B=parType(S,{q:80,b:0,qg:4,rep:'pied'}).find(x=>x.m.en==='Clay');
eq('types : nombre',T.length,15);eq('types : vente',x.vente,1530*.8*(1-.02*n)*168*D.prix.Clay[0]);eq('types : coût',x.cout,(PA+CMES.Clay[0]/(.8*x.etat/100))*7/n);eq('types : boss au QG 4',B.vente,1530*.8*4.6*.9*168*D.prix.Clay[0]);eq('types : boss gratuit',B.cout,0);
T.forEach((y,i)=>{eq('types : net '+y.m.en,y.net,y.vente-y.cout);if(i)eq('types : tri '+i,+(T[i-1].net>=y.net),1)})}
// tri des tableaux
[['≈ 23 %',23],['1,2 Md',1.2e9],['−18,2 M',-18.2e6],['-2\u202f262',-2262],['+19\u202f278',19278],['19\u00a0278 (est.)',19278],['193 k',193e3],['≈ 193 k',193e3],['12,5 jours',12.5],['moins d’un jour',.5],['3 mines',3],['0',0]].forEach(([t,v])=>eq('valeur '+t,valeur(t)??NaN,v));
['Non','–','Jamais','Prix normal',''].forEach(t=>eq('sans nombre '+t,+(valeur(t)===null),1));
[[[3,null,1,2],-1,'0,3,2,1'],[[3,null,1,2],1,'2,3,0,1'],[[1,1,2],-1,'2,0,1'],[['Or','Émeri','Argile'],1,'2,1,0']].forEach(([v,s,r])=>eq('ordre '+r,+(ordre(v,s).join()===r),1));
// 7. lecture d'une page de prix copiée
{const r=lirePrix(fs.readFileSync(path.join(__dirname,'prix-copie.txt'),'utf8'));for(const e in REF.prix){eq('prix '+e,r[e]?r[e][0]:NaN,REF.prix[e][0]);eq('moyenne '+e,r[e]?r[e][1]:NaN,REF.prix[e][1])}}
// 7 bis. conseils de l'accueil
{const S7={f:{'Brick Factory':5,'Concrete Factory':3},m:{Clay:{n:4}},tax:10,plv:10,prix:D.prix,r:{n:5,cible:365}},R7=calc(S7),c=conseils(S7,R7),tous=[...R7.F.filter(f=>f.ok).map(f=>f.jours),Math.min(...R7.M.filter(m=>m.ok).map(m=>m.jours))].sort((a,b)=>a-b);
eq('3 achats',c.achats.length,3);c.achats.forEach((a,i)=>{eq('achat '+i,a.jours,tous[i]);eq('délai achat '+i,a.cout/(a.gain*24),a.jours)});eq('une seule mine',+(c.achats.filter(a=>a.mine).length<=1),1);
eq('manque',c.manque.perte,Math.max(...R7.B.map(b=>b.perte)));eq('objectif trop court',conseils({...S7,r:{n:5,cible:1e-9}},R7).achats.length,0);
const P8={...D.prix,Bricks:[1,1],Clay:[200,100]},S8={f:{'Brick Factory':1},m:{Clay:{n:9}},tax:0,prix:P8},c8=conseils(S8,calc(S8));eq('usine à arrêter',+(c8.arret[0].en==='Brick Factory'),1);eq('à vendre',+(c8.vendre.en==='Clay'),1);
eq('écart de jours',ecartJours('2026-12-22','2027-01-01'),10)}
// 7 ter. mines par type et groupes de mines
{const S9={f:{},m:{Clay:{n:90,p:136323},Coal:{n:10},Ilmenite:{n:3}},tax:12,prix:D.prix,r:{n:5}},G=parGroupe(S9),g=e=>G.find(x=>x.m.en===e),a=g('Clay'),qa=136323/90/1530/.9;
eq('rendement',a.rend,136323/137700);eq('prix au seuil',a.prix,PA+CMES.Clay[0]/(qa*a.etat/100));
// meilleur état retrouvé par une simulation séparée, pas de 6 h
{let best=-Infinity,et;for(let k=1;k<80;k++){let pr=0;for(let i=0;i<k;i++)pr+=1530*qa*6*(1-.01*(i+.5));const net=(pr*D.prix.Clay[0]-(PA+CMES.Clay[0]/(qa*(1-.01*k))))/(k/4);if(net>best){best=net;et=100-k}}eq('meilleur état',a.etat,et);eq('gain du type',a.gain,best*90)}
G.filter(x=>x.n&&x.ok&&!x.kit).forEach(x=>eq('formule affichée '+x.m.en,PA+(CMES[x.m.en]?CMES[x.m.en][0]:497942*(x.m.prix/1e6)**0.349)/(x.q*x.etat/100),x.prix));
eq('sans production',g('Coal').rend,.9);eq('estimé',+g('Coal').est,1);eq('type absent',g('Gravel').n,0);eq('jamais rentable',+(optimal(S9,{t:'Ilmenite',q:5,b:0,qg:0,rep:'pay',n:5}).net>0),0);
const fe={n:8,t:'Iron Ore',q:90,b:0,qg:4},r=groupe(S9,fe);eq('groupe près du QG',r.prix,PA+CMES['Iron Ore'][0]/(.9*r.etat/100*4.6**2));eq('gain du groupe',r.gain,8*groupe(S9,{...fe,n:1}).gain);
eq('groupe = calcul du simulateur',r.gain/8*7,optimal(S9,{t:'Iron Ore',q:90,b:0,qg:4,rep:'pay',n:5}).net);
// la qualité moyenne suffit : moins de 0,5 % perdu avec 30 points d'écart, dans tous les types relevés
// exception connue : l'argent hors QG, où le kit bat l'expert pour les mines faibles (docs/05)
for(const t in CMES){if(t==='Silver Ore')continue;const Q=[60,65,70,75,80,85,90],c=q=>({t,q,b:0,qg:0,rep:'pay',n:5}),O=optimal(S9,c(75)),som=f=>Q.reduce((a,q)=>a+f(q),0);n++;if(!(som(q=>semaine(S9,{...c(q),libre:1,n:O.jours}).netV)>=.995*som(q=>optimal(S9,c(q)).net))){bad++;console.log('ECART qualité moyenne',t)}}
eq('groupes invalides',propreGroupes([null,{t:'<b>',q:5,n:1},{t:'Clay',q:0,n:1},{t:'Clay',q:5,n:0},fe]).length,1);eq('groupes absents',propreGroupes().length,0);eq('mine suivie reprise',propreGroupes(undefined,[{t:'Clay',q:85,b:0,qg:0,etat:100,d:1e12}])[0].n,1);
eq('groupes en trop',groupesEnTrop({m:{Clay:{n:5}},groupes:[{t:'Clay',n:4},{t:'Clay',n:2}]})[0].g,6);eq('groupes sans excès',groupesEnTrop({m:{Clay:{n:6}},groupes:[{t:'Clay',n:4},{t:'Clay',n:2}]}).length,0)}
// 7 quater. simulateur de budget
{const B={f:{'Brick Factory':20,'Concrete Factory':15,'Oil Refinery':5},m:{Clay:{n:90,p:136323},Limestone:{n:70,p:25704},'Iron Ore':{n:60}},tax:12,plv:60,prix:D.prix,r:{n:5,cible:365}},avant=JSON.stringify(B);
for(const M of [1e6,3e8,5.5e9,4e10]){const r=acheter(B,M,80);eq('budget respecté '+M,+(r.reste>=0&&r.cout<=M),1);eq('compte juste '+M,r.cout+r.reste,M);eq('somme des prix '+M,r.achats.reduce((s,a)=>s+a.cout,0),r.cout);
 // gain total comparé au gain du compte avant et après, réparations des nouvelles mines retirées
 const rep=r.achats.filter(a=>a.mine).reduce((s,a)=>s+a.mine.pay(80)/5,0),vrai=(calc(r.fin).gain-calc(B).gain)*24-rep;eq('gain du budget '+M,r.gain,vrai,.05);
 eq('tri '+M,+r.achats.every((a,i,L)=>!i||L[i-1].jours<=a.jours),1);eq('objectif '+M,+r.achats.every(a=>a.jours<=365),1)}
eq('compte non modifié',+(JSON.stringify(B)===avant),1);eq('budget nul',acheter(B,0,80).achats.length,0);
// à la main : une seule usine possible, prix du niveau 21 puis 22 de la briqueterie
{const s={f:{'Brick Factory':20},m:{},tax:0,plv:.5,prix:D.prix,r:{n:5,cible:365}},p=n=>(5e5+200*D.prix.Clay[0])*n*n,r=acheter(s,p(21)+p(22)+1,80);eq('deux niveaux',r.achats[0].a,22);eq('prix de deux niveaux',r.cout,p(21)+p(22));eq('une seule ligne',r.achats.length,1)}}
// 7 quinquies. courbes et historique des prix
{let h=noterPrix(undefined,'2026-12-22',{Clay:[354,351]});h=noterPrix(h,'2026-12-20',{Clay:[300,351]});h=noterPrix(h,'2026-12-22',{Clay:[360,351]});eq('un relevé par date',h.length,2);eq('ordre des dates',h[0].p.Clay,300);eq('dernier prix gardé',h[1].p.Clay,360);
eq('historique abîmé',noterPrix([null,{d:'x',p:{}},{d:'2026-01-01'}],'2026-12-22',{}).length,1);let g=[];for(let i=0;i<400;i++)g.push({d:new Date(Date.UTC(2025,0,1+i)).toISOString().slice(0,10),p:{}});eq('365 relevés au maximum',noterPrix(g,'2026-12-22',{}).length,365);
const c={g:0,d:100,h:0,b:50},r=placer([{d:'2026-12-01',v:10},{d:'2026-12-02',v:30},{d:'2026-12-05',v:20}],c);eq('x selon la date',r.P[1].x,25);eq('y du plus haut',r.P[1].y,0);eq('y du plus bas',r.P[0].y,50);eq('y du milieu',r.P[2].y,25);eq('valeurs égales',placer([{d:'2026-12-01',v:5},{d:'2026-12-02',v:5}],c).P[0].y,25)}
// 7 sexies. liste de mines collée
{const L=lignes('releves.txt').map(l=>l.split('\t')),FR=e=>D.items.find(x=>x.en===e).fr,txt=L.map(([t,q,b,e,h,p])=>[FR(t),q,b==='1'?0:b.replace('.',','),e,+h?1:0,p].join('    ')).join('\n'),r=lireReleves('type qualité bonus\n\n'+txt,4);
eq('toute la base relue',r.ok.length,L.length);eq('aucune ligne refusée',r.ko.length,0);L.forEach((l,i)=>{const x=r.ok[i];eq('relevé relu '+i,+(x.t===l[0]&&x.q===+l[1]&&x.b===+l[2]&&x.e===+l[3]&&x.h===+l[4]&&x.p===+l[5]),1);eq('écart sous 1 % '+i,+(Math.abs(ecartReleve(x))<1),1)});
for(const [s,t] of [['petroe','Crude Oil'],['illemite','Ilmenite'],['illémite','Ilmenite'],['or','Gold Ore'],['Argent','Silver Ore'],['argile','Clay'],['minerai de fer','Iron Ore'],['cuivre','Chalcopyrite'],['bauxit','Bauxite'],['banane',null],['ar',null]])eq('nom '+s,+(typeMine(s)===t),1);
const u=s=>lireReleves(s,5).ok[0]||{};eq('prix avec espaces',u('argile 85 % 5,01 93 % 0 3 078 400').p,3078400);eq('prix avec points',u('argile;85;0;93;0;3.078.400').p,3078400);eq('près du QG = mon niveau',u('fer 90 0 97 1 1592300').h,5);eq('niveau écrit',u('fer 90 0 97 4 1592300').h,4);eq('date gardée',+(u('fer 90 0 97 4 1592300 24/12/2026').d==='2026-12-24'),1);
eq('lignes fausses',lireReleves('argile 850 0 93 0 3078400\nargile 85 0 93 3078400\nbanane 85 0 93 0 3078400\nargile 85 0 93 0 12\nargile 85 9 93 0 3078400',4).ko.length,5);
const d2=lireReleves('gravier 62 0 81 0 2450000\ngravier 62 0 81 0 2450000',4).ok;eq('doublons gardés',d2.length,2);const A=d2.map((x,i)=>({...x,i:'a'+i,d:''}));eq('base réunie',unirReleves(A,[...A,{...A[0],i:'b'}]).length,3);eq('base abîmée',propresReleves([null,{t:'Clay'},...A]).length,2);eq('sans base',propresReleves().length,0);
const G=groupesDe(lireReleves('argile 60 0 93 0 3500000\nargile 80 0 93 0 3500000\nargile 95 0 93 0 3500000\nargile 80 5,01 93 0 3500000\nargile 80 0 93 1 1700000',4).ok);eq('groupes proposés',G.length,4);eq('mines des groupes',G.reduce((a,g)=>a+g.n,0),5);eq('qualité moyenne du groupe',G[0].q,70);eq('groupes valables',propreGroupes(G).length,4);eq('argent séparé',groupesDe(lireReleves('argent 60 0 96 0 69130200\nargent 92 0 96 0 45294900\nargent 65 0 96 0 63875740',4).ok).length,2)}
// 7 septies. liste copiée depuis le jeu : les 8 argiles, avec le prix du 25/12/2026, doivent retrouver leur qualité déjà relevée
{const J=lignes('listes-jeu.txt').map(l=>l.split('\t')),mix=i=>i%2?['96%','17:16:27',J[i][3]+' m']:[J[i][3]+' m','96%','13/12/2026 17:16:27'],t=J.map((l,i)=>["Mine d'argile",'200/5/2',...mix(i),(+l[5]).toLocaleString('fr-FR')+' €/h'].join('\n\n')).join('\n\n'),r=lireListeJeu(t,0,{...D.prix,Clay:[347.5,351]});
eq('mines copiées du jeu',r.ok.length,8);[85,100,94,100,82,82,84,77].forEach((q,i)=>{eq('qualité tirée du gain '+i,r.ok[i].q,q,.012);eq('amélioration vue '+i,r.ok[i].b,q>90?5.05:1)});eq('distance lue',r.ok[0].m,48);eq('format reconnu',+(estListeJeu(t)&&!estListeJeu('argile 85 0 93 0 3078400')),1);
eq('mine près du QG',lireListeJeu("Mine de fer\n97%\n1,2 km\n"+Math.round(D.mines.find(m=>m.en==='Iron Ore').max*.8*4.6*.97*D.prix['Iron Ore'][0])+' €/h',4,D.prix).ok[0].q,80,1e-3);
eq('blocs incomplets',lireListeJeu("Mine de banane\n96%\n5 000 €/h\nMine d'argile\n96%\nMine d'argile\n400 000 €/h",0,D.prix).ko.length,3)}
// 8. fichiers livrés et documentation à jour
D.prix=DP;const vrai=(k,ok)=>{n++;if(!ok){bad++;console.log('ECART',k)}},lire=f=>fs.existsSync(path.join(RACINE,f))?fs.readFileSync(path.join(RACINE,f),'utf8'):'';
vrai('resource.html diffère de outils/page : lancer node construire.js',lire('resource.html')===page());
{let faute='';const t=page();try{new Function(t.slice(t.lastIndexOf('<script>')+8,t.lastIndexOf('</script>')))}catch(e){faute=e.message}vrai('la page contient une erreur de code : '+faute,!faute)}
{const p=lire('outils/page/page.html');for(const f of fs.readdirSync(path.join(__dirname,'page')))if(f!=='page.html'&&f!=='types.js')vrai('fichier oublié dans page.html : '+f,p.split(`/*INCLUS ${f}*/`).length===2);vrai('INCLUS mal écrit dans page.html',!page().includes('INCLUS'))}
vrai('mes-mines.csv à refaire : lancer node csv.js',lire('mes-mines.csv')===require('./csv.js'));
const chiffres=s=>s.replace(/(\d)[ \u00a0\u202f](?=\d{3})/g,'$1'),d6=chiffres(lire('docs/06-prix-du-payment.md')),RL=lignes('releves.txt');
for(const e in CMES){vrai('docs/06 : C de '+e,d6.includes(`| ${CMES[e][0]} | ${CMES[e][1]} |`));vrai('nombre de relevés de '+e,RL.filter(l=>l.startsWith(e+'\t')).length===CMES[e][1])}
vrai('docs/06 : part fixe',d6.includes(PA+' + C'));
vrai('docs/12 : nombre de relevés',(lire('docs/12-releves.md').match(/^\| \d+ \|/gm)||[]).length===RL.length);
vrai('docs/11 : nombre de relevés',lire('docs/11-fichier-csv.md').includes(`**${RL.length} relevés**`));
vrai('des relevés ont disparu : la base ne doit que grandir',RL.length>=107);vrai('le CSV a une ligne par relevé',lire('mes-mines.csv').trim().split('\r\n').length===RL.length+1);
const DOCS=path.join(RACINE,'docs');for(const f of fs.readdirSync(DOCS))for(const m of lire('docs/'+f).matchAll(/\]\(([^)#]+)\)/g))if(!m[1].startsWith('http'))vrai(`lien cassé dans docs/${f} : ${m[1]}`,fs.existsSync(path.join(DOCS,m[1])));
console.log(n,'contrôles, écarts',bad);process.exitCode=bad?1:0;

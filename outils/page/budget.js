// Simulateur « J'ai un budget, j'achète quoi ? »
const QMINE=70;
function renduBudget(){if(!S.budget){$('b_res').innerHTML='<p class="mut" style="margin:12px 0 0">Indique ton budget pour voir les achats conseillés.</p>';return}
 const r=acheter(S,S.budget*1e9,QMINE),niv=a=>a.de?a.a-a.de>1?`du niveau ${N(a.de)} au niveau ${N(a.a)}`:`monter au niveau ${N(a.a)}`:a.a>1?`construire, puis monter au niveau ${N(a.a)}`:'construire';
 if(!r.achats.length){$('b_res').innerHTML=`<div class="verdict"><b>Aucun achat à ce prix</b><p>Rien n'est à la fois dans ton budget et remboursé en ${DUR(S.r.cible)}.</p></div>`;return}
 $('b_res').innerHTML=`<div class="scroll" style="margin-top:16px"><table><thead><tr><th>Achat, du plus vite remboursé au plus lent</th><th>Prix</th><th>Gain par jour</th><th>Remboursé en</th></tr></thead><tbody>${r.achats.map(a=>`<tr><td>${a.usine?`${a.usine.fr} : ${niv(a)}`:`${IT[a.mine.en].fr} : 1 mine<br><small class="mut">si le scanner affiche ${QMINE} %</small>`}</td><td>${C(a.cout)}</td><td>${a.mine&&!CMES[a.mine.en]?'≈ ':''}+${C(a.gain)}</td><td>${J(a.jours)}</td></tr>`).join('')}</tbody></table></div>
 <div class="verdict ok"><b>+${C(r.gain)} par jour pour ${C(r.cout)}</b><p>Il te reste ${C(r.reste)}.${r.plein?` La liste s'arrête à ${TOURS} achats.`:''}</p></div>
 <p class="mut" style="margin:12px 0 0">Seulement ce qui est remboursé en ${DUR(S.r.cible)}, avec les prix actuels. Une seule mine par type, réparée par l'expert tous les ${N(S.r.n||5)} jours. « ≈ » : prix de l'expert supposé.</p>`}

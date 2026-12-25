// Onglet « Mes mines ». Le tableau par type est créé une fois ; renduGroupes ne change que les résultats, pour ne pas gêner la saisie.
function tableMines(){$('fm').innerHTML=`<table><thead><tr><th>Type</th><th>Nombre</th><th>Production<br>totale par heure</th><th>Rendement<br>moyen</th><th>Payer l'expert<br>à partir de</th><th>Prix de l'expert<br>à cet état</th><th>Gain par jour</th></tr></thead><tbody>${D.mines.map((m,i)=>{const u=S.m[m.en]||{},nom=IT[m.en].fr;
 return`<tr><td>${nom}</td><td><input class="c" data-m="${i}" data-c="n" inputmode="numeric" aria-label="Nombre de mines, ${nom}" value="${u.n||''}"></td><td><input class="c l" data-m="${i}" data-c="p" inputmode="decimal" aria-label="Production totale par heure, ${nom}" value="${u.p??''}"></td>${['rend','etat','prix','gain'].map(k=>`<td id="g_${k}${i}"></td>`).join('')}</tr>`}).join('')}</tbody></table>`}
function renduGroupes(){parGroupe(S).forEach((g,i)=>{const p=(k,h)=>$('g_'+k+i).innerHTML=h,s=g.est||g.n&&!CMES[g.m.en]?'≈ ':'';
 if(!g.n){for(const k of ['rend','etat','prix','gain'])p(k,'<span class="mut">–</span>');return}
 p('rend',(g.est?'≈ ':'')+N(100*g.rend)+' %');p('etat',g.ok?`<b>${s}${g.etat} %</b>`:'<span class="tag ko">Jamais</span>');p('prix',g.ok?s+C(g.prix)+(g.kit?' (kit)':''):'–');p('gain',g.ok?s+C(g.gain):'–')})}
$('formules').innerHTML=`<table class="gauche"><thead><tr><th>Type</th><th>Prix de l'expert</th></tr></thead><tbody>${D.mines.map(m=>`<tr><td>${IT[m.en].fr}</td><td>${N(PA)} + <b>${CMES[m.en]?'':'≈ '}${N(coefP(m))}</b> ÷ (qualité × bonus × état × QG²)</td></tr>`).join('')}</tbody></table>`;
function renduGroupesMines(){$('n_tab').innerHTML=!S.groupes.length?'<p style="margin:0">Aucun groupe.</p>':`<table><thead><tr><th>Groupe</th><th>Qualité<br>moyenne</th><th>Bonus</th><th>Près<br>du QG</th><th>Payer l'expert<br>à partir de</th><th>Prix de l'expert<br>par mine</th><th>Gain par jour<br>du groupe</th><th></th></tr></thead><tbody>${S.groupes.map((g,i)=>{const r=groupe(S,g),s=CMES[g.t]?'':'≈ ',nom=N(g.n)+' × '+IT[g.t].fr;
 return`<tr><td>${nom}</td><td>${P1(g.q)} %</td><td>${g.b>1?g.b.toLocaleString('fr-FR'):'–'}</td><td>${g.qg?'Oui, niveau '+g.qg:'Non'}</td><td>${r.ok?`<b>${s}${r.etat} %</b>`:'<span class="tag ko">Jamais</span>'}</td><td>${r.ok?s+C(r.prix)+(r.kit?' (kit)':''):'–'}</td><td>${r.ok?s+C(r.gain):'–'}</td><td><button data-mod="${i}" aria-label="Modifier ${nom}">Modifier</button></td></tr>`}).join('')}</tbody></table>`;
 $('n_trop').innerHTML=groupesEnTrop(S).map(x=>`<span class="tag ko">${IT[x.m.en].fr} : ${N(x.g)} mine${x.g>1?'s':''} dans les groupes, mais ${N(x.n)} dans le total.</span>`).join(' ')}
$('n_t').innerHTML=$('r_t').innerHTML;$('n_qg').innerHTML=$('r_qg').innerHTML;
// Formulaire : modif = numéro du groupe à modifier, null pour un nouveau
let modif=null;
function ouvreGroupe(i){modif=i;const g=i===null?{n:'',t:'Clay',q:'',b:0,qg:0}:S.groupes[i];for(const k of ['n','t','q','b','qg'])$('n_'+k).value=typeof g[k]==='number'?String(g[k]).replace('.',','):g[k];$('n_ret').hidden=i===null;$('n_msg').textContent='';$('n_form').hidden=false;$('n_n').focus()}
function fermeGroupe(){modif=null;$('n_form').hidden=true;$('n_msg').textContent=''}
$('n_ouvre').onclick=()=>$('n_form').hidden||modif!==null?ouvreGroupe(null):fermeGroupe();
$('n_tab').onclick=e=>{const i=e.target.dataset.mod;if(i)ouvreGroupe(+i)};
$('n_ret').onclick=()=>{S.groupes.splice(modif,1);fermeGroupe();rendu()};
$('n_form').onsubmit=e=>{e.preventDefault();const g=propreGroupes([{n:val($('n_n').value,9999),t:$('n_t').value,q:val($('n_q').value,100),b:val($('n_b').value,5.05)||0,qg:$('n_qg').value}])[0];
 if(!g){$('n_msg').textContent='Indique un nombre de mines et une qualité plus grands que 0.';return}
 if(modif===null)S.groupes.push(g);else S.groupes[modif]=g;fermeGroupe();rendu()};

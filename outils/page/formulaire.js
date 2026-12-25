function formulaire(){
 $('fu').innerHTML=D.usines.map((f,i)=>`<div class="row"><span>${f.fr}</span><span class="step"><button tabindex="-1" data-u="${i}" data-d="-1" aria-label="${f.fr} : baisser">−</button><input data-u="${i}" inputmode="numeric" aria-label="Niveau ${f.fr}" value="${S.f[f.en]||0}"><button tabindex="-1" data-u="${i}" data-d="1" aria-label="${f.fr} : monter">+</button></span></div>`).join('');
 $('fm').innerHTML=D.mines.map((m,i)=>{const u=S.m[m.en]||{};return`<div class="mine"><span>${IT[m.en].fr}</span><input data-m="${i}" data-c="n" inputmode="numeric" placeholder="nombre" aria-label="Nombre de mines, ${IT[m.en].fr}" value="${u.n||''}"><input data-m="${i}" data-c="p" inputmode="decimal" placeholder="total /h" aria-label="Production totale par heure, ${IT[m.en].fr}" value="${u.p??''}"></div>`}).join('');
 for(const k in CP)$('p_'+k).value=S.p[k]??'';for(const k in CD)$('u_'+k).value=S.c[k]??'';$('u_tax').value=S.tax;
 for(const k of ['t','aff','qg','rep','n','tu','cible'])$('r_'+k).value=S.r[k]??'';
 $('plv').value=S.plv??'';$('tax').value=S.tax}
$('r_t').innerHTML=D.mines.map(m=>`<option value="${m.en}">${IT[m.en].fr}</option>`).join('');
$('u_t').innerHTML=$('r_t').innerHTML;
$('p_qg').innerHTML=$('u_qg').innerHTML=$('r_qg').innerHTML=QG.map((x,i)=>`<option value="${i}">${i?`Dans son rayon, QG niveau ${i} (×${P1(x)})`:'Hors de son rayon'}</option>`).join('');

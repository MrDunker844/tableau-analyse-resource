// Tri : un clic du plus grand au plus petit, un autre dans l'autre sens, un troisième remet l'ordre de départ. S.t garde le choix par tableau.
function tris(){document.querySelectorAll('[data-tri]').forEach(z=>{const tb=z.querySelector('tbody');if(!tb)return;const k=z.dataset.tri,H=[...z.querySelectorAll('thead tr')],T=H.length>1?[H[0].cells[0],...H[1].cells]:[...H[0].cells],R=[...tb.rows];
 T.forEach((th,i)=>{if(!th.querySelector('.tri')){const b=document.createElement('button');b.className='tri';b.dataset.nom=th.innerHTML;b.onclick=()=>{const a=S.t[k],p=i?-1:1;S.t[k]=!a||a[0]!==i?[i,p]:a[1]===p?[i,-p]:null;tris();garde()};th.textContent='';th.append(b)}
  const b=th.firstChild,a=S.t[k],on=a&&a[0]===i;b.innerHTML=b.dataset.nom+(on?a[1]<0?' ▼':' ▲':'');b.classList.toggle('on',!!on);on?th.setAttribute('aria-sort',a[1]<0?'descending':'ascending'):th.removeAttribute('aria-sort')});
 R.forEach((r,i)=>r.dataset.o??=i);R.sort((a,b)=>a.dataset.o-b.dataset.o);const a=S.t[k];
 const V=a&&R.map(r=>{const c=r.cells[a[0]];return a[0]?valeur(c.textContent):c.firstChild.textContent});tb.append(...(a?ordre(V,a[1]).map(i=>R[i]):R))})}
// Sections refermables : un clic sur le titre. S.ferme garde les titres fermés. L'accueil et les prix restent ouverts.
function plis(){document.querySelectorAll('[data-onglet]:not([data-onglet=accueil]) section:not(#prix)').forEach(s=>{const h=s.querySelector('h2');let b=h.querySelector('.pli');
 if(!b){b=document.createElement('button');b.className='pli';b.textContent=h.textContent;b.onclick=()=>{const k=b.textContent;if(S.ferme[k])delete S.ferme[k];else S.ferme[k]=1;plis();renduCourbes();garde()};h.textContent='';h.append(b)}
 const f=!!S.ferme[b.textContent];s.classList.toggle('ferme',f);b.setAttribute('aria-expanded',!f)})}

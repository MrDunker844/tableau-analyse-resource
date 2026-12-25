document.addEventListener('click',e=>{const b=e.target.closest('button[data-u]');if(!b)return;const f=D.usines[b.dataset.u];S.f[f.en]=Math.max(0,(S.f[f.en]||0)+ +b.dataset.d);b.parentNode.querySelector('input').value=S.f[f.en];rendu()});
document.addEventListener('input',e=>{const t=e.target,x=t.dataset;if(x.u)S.f[D.usines[x.u].en]=Math.floor(val(t.value,9999)||0);else if(x.m){const k=D.mines[x.m].en,v=val(t.value);S.m[k]={...S.m[k],[x.c]:x.c==='n'?Math.floor(v||0):v}}else if(t.id==='u_tax'||t.id==='tax'){S.tax=val(t.value,100)||0;const a=$(t.id==='tax'?'u_tax':'tax');a.value=S.tax}else if(t.id.startsWith('p_')){const k=t.id.slice(2);S.p[k]=k==='rep'?t.value:k==='q'?val(t.value,100):k==='b'?val(t.value,5.05)||0:+t.value}else if(t.id.startsWith('u_')){const k=t.id.slice(2);S.c[k]=k==='t'||k==='rep'?t.value:k==='q'?val(t.value,100):k==='b'?val(t.value,5.05)||0:k==='n'?Math.min(19,Math.max(1,Math.floor(val(t.value)||5))):+t.value}else if(t.id.startsWith('r_')){const k=t.id.slice(2);S.r[k]=k==='t'||k==='rep'?t.value:k==='aff'?val(t.value,100):k==='n'?Math.min(19,Math.max(1,Math.floor(val(t.value)||5))):k==='cible'?Math.max(1,Math.floor(val(t.value)||365)):+t.value}else if(t.id==='h_res')S.res=t.value;else if(t.id==='b_montant')S.budget=val(t.value,1e6);else if(t.id==='plv')S.plv=val(t.value);else if(t.id==='colle'){coller(t);return}else return;rendu()});
// Navigation au clavier dans la saisie
const cases=t=>[...t.closest('section').querySelectorAll('input')];
function voisine(t,k){const T=cases(t),i=T.indexOf(t);if(k==='Enter')return T[i+1];
 const c=e=>{const b=e.getBoundingClientRect();return{e,x:b.left+b.width/2,y:b.top+b.height/2}},o=c(t),A=T.filter(e=>e!==t).map(c),pres=(a,f)=>a.sort((u,v)=>f(u)-f(v))[0];
 if(k==='ArrowUp'||k==='ArrowDown'){const s=k==='ArrowDown'?1:-1,B=A.filter(a=>(a.y-o.y)*s>8);if(!B.length)return;
  const y=pres(B,a=>Math.abs(a.y-o.y)).y;return pres(B.filter(a=>Math.abs(a.y-y)<8),a=>Math.abs(a.x-o.x)).e}
 const s=k==='ArrowRight'?1:-1,B=A.filter(a=>Math.abs(a.y-o.y)<8&&(a.x-o.x)*s>0);return B.length?pres(B,a=>Math.abs(a.x-o.x)).e:T[i+s]}
for(const z of ['s_budget','s_mines','s_groupes','s_usines','rent','une','types'])$(z).addEventListener('keydown',e=>{const t=e.target;if(t.tagName!=='INPUT'||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey&&e.key!=='+')return;
 if(t.dataset.u&&(e.key==='+'||e.key==='-')){e.preventDefault();t.parentNode.querySelector(`button[data-d="${e.key==='+'?1:-1}"]`).click();t.select();return}
 if(e.key==='Enter'&&t.form)return; // Entrée enregistre le groupe
 if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter'].includes(e.key))return;
 // gauche/droite : laisser corriger un chiffre tant que le curseur est au milieu
 const a=t.selectionStart,b=t.selectionEnd,L=t.value.length,tout=a===0&&b===L;
 if(!tout&&(e.key==='ArrowLeft'&&(a>0||a!==b)||e.key==='ArrowRight'&&(b<L||a!==b)))return;
 e.preventDefault();const n=voisine(t,e.key);if(n){n.focus();n.select();n.scrollIntoView({block:'nearest'})}});
for(const z of ['s_budget','s_mines','s_groupes','s_usines','rent','une','types'])$(z).addEventListener('focusin',e=>{if(e.target.tagName==='INPUT')e.target.select()});

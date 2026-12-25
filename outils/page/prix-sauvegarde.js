function coller(t){if(!t.value.trim())return;const r=lirePrix(t.value),man=D.items.filter(x=>!r[x.en]);t.value='';
 if(man.length>5){$('msg').innerHTML='<span class="tag ko">Prix non reconnus, rien n’a changé. Copie bien toute la page avec Ctrl+A.</span>';return}
 S.prix={...S.prix,...r};S.dprix=jour(new Date());rendu();$('msg').innerHTML='<span class="tag ok">Prix mis à jour.</span>'+(man.length?' Ancien prix gardé pour : '+man.map(x=>x.fr).join(', ')+'.':'')}
$('bprix').onclick=()=>{$('prix').hidden=!$('prix').hidden;if(!$('prix').hidden)$('colle').focus()};
$('sauve').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='resources-sauvegarde-'+jour(new Date())+'.json';a.click()};
$('rest').onclick=()=>$('fich').click();
$('fich').onchange=async e=>{try{const x=JSON.parse(await e.target.files[0].text());if(!x.f||!x.m||!x.prix||!Array.isArray(x.h))throw 0;S={...S,...x};S.r=regl(S.r);S.c={...CD,...S.c};S.p={...CP,...S.p};S.t={...S.t};S.ferme={...S.ferme};if(!S.txok){S.tax=S.tax||15;S.txok=1}formulaire();rendu()}catch(_){alert('Ce fichier n’est pas une sauvegarde valide. Rien n’a changé.')}e.target.value=''};

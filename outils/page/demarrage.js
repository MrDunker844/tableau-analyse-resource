formulaire();const R0=rendu();if(!R0.nb&&!R0.F.some(f=>f.niv))$('saisie').open=true;else if(S.saisie!=null)$('saisie').open=S.saisie;
$('saisie').addEventListener('toggle',()=>{S.saisie=$('saisie').open;garde()});

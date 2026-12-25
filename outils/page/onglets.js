// Onglets : l'adresse finit par #mines, #usines… ; sans rien, c'est l'accueil
function onglet(){const h=location.hash.slice(1),o=[...document.querySelectorAll('[data-onglet]')].some(x=>x.dataset.onglet===h)?h:'accueil';
 document.querySelectorAll('[data-onglet]').forEach(x=>x.hidden=x.dataset.onglet!==o);
 document.querySelectorAll('nav>a').forEach(a=>a.hash==='#'+o?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));scrollTo(0,0);renduCourbes()}
addEventListener('hashchange',onglet);

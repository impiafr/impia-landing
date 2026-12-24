// Le menu du téléphone se ferme tout seul ; au clavier, rien ne s'anime. La page marche sans ce fichier.
const racine = document.documentElement;
addEventListener('keydown', () => { racine.dataset.saisie = 'clavier'; }, true);
addEventListener('pointerdown', () => { racine.dataset.saisie = 'souris'; }, true);
const menu = document.querySelector('.menu');
if (menu) {
  const fermer = () => { menu.open = false; };
  menu.addEventListener('click', e => { if (e.target.closest('nav a')) fermer(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && menu.open) { fermer(); menu.querySelector('summary').focus(); } });
  addEventListener('pointerdown', e => { if (menu.open && !menu.contains(e.target)) fermer(); });
  // Au clavier, sortir du menu le ferme : sinon il cache le lien suivant.
  menu.addEventListener('focusout', e => { if (e.relatedTarget && !menu.contains(e.relatedTarget)) fermer(); });
}
// Tally prévient la page : formulaire chargé, puis envoyé. On montre alors la confirmation à sa place.
if (document.querySelector('.formulaire')) addEventListener('message', e => {
  if (e.origin !== 'https://tally.so') return;
  let d = e.data;
  try { if (typeof d === 'string') d = JSON.parse(d); } catch { return; }
  if (d?.event === 'Tally.FormLoaded') document.querySelector('.formulaire').dataset.pret = '';
  if (d?.event !== 'Tally.FormSubmitted') return;
  document.querySelectorAll('.avant').forEach(x => { x.hidden = true; });
  document.querySelectorAll('.apres').forEach(x => { x.hidden = false; });
  document.querySelector('.grand').focus();
});
// Les factures des autres trimestres (98 Ko, 30 sur téléphone) se chargent une fois la page affichée : au premier choix, elles sont déjà là.
addEventListener('load', () => document.querySelectorAll('.p-facture img').forEach(i => { i.loading = 'eager'; }));
// Safari sur iPhone n'applique :active que si la page écoute le toucher.
document.body.addEventListener('touchstart', () => {}, { passive: true });

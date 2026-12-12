/* Bouton de thème (sombre par défaut). Le choix est appliqué avant le rendu par un script inline dans <head>. */
(function(){
  var r=document.documentElement;
  function cur(){return r.getAttribute('data-theme')==='light'?'light':'dark';}
  function label(b){var l=cur()==='light';b.textContent=l?'Thème sombre':'Thème clair';b.setAttribute('aria-label',l?'Passer au thème sombre':'Passer au thème clair');}
  var btns=document.querySelectorAll('[data-theme-toggle]');
  Array.prototype.forEach.call(btns,function(b){label(b);b.addEventListener('click',function(){
    var n=cur()==='light'?'dark':'light';
    if(n==='light')r.setAttribute('data-theme','light');else r.removeAttribute('data-theme');
    try{localStorage.setItem('impia-theme',n);}catch(e){}
    Array.prototype.forEach.call(btns,label);
  });});
})();

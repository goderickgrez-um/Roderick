/* Interacción: menú, idioma, filtros, panel de accesibilidad y movimiento (nivel L2: aparición, paralaje suave, menú compacto). */
(function(){
 var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
 var H=document.documentElement, S=[100,112,125,150];
 var calm=function(){return H.dataset.motion==='off'};
 function sync(){var s=Prefs.s;
  $$('[data-lang]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.lang===s.lang)});
  $$('[data-theme]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.theme===s.theme)});
  $('#sw-hc').setAttribute('aria-checked',s.hc==='on');
  $('#sw-mo').setAttribute('aria-checked',calm());
  $('#sw-ft').setAttribute('aria-checked',s.font==='legible');
  $('#size-v').textContent=s.size+'%';
  var m=document.querySelector('meta[name=theme-color]');if(m)m.content=H.dataset.mode==='light'?'#F4EFE7':'#0B0D11';}
 function panel(open){var p=$('#panel'),b=$('#a11y');p.hidden=!open;b.setAttribute('aria-expanded',open);
  if(open)p.querySelector('button').focus();else b.focus();}

 /* Aparición al desplazarse: cada elemento entra una sola vez. Sin movimiento, todo se ve desde el inicio. */
 var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:0.08}):null;
 function reveal(){$$('[data-r]:not(.in)').forEach(function(el){if(!io||calm())el.classList.add('in');else io.observe(el)})}

 /* Paralaje suave (solo transform, máx. ~6 %) en las fotos grandes; se pausa con "reducir movimiento". */
 var ticking=false;
 function onScroll(){
  $('#top-bar').classList.toggle('scrolled',scrollY>24);
  if(calm()||ticking)return; ticking=true;
  requestAnimationFrame(function(){var vh=innerHeight;
   $$('.px').forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;
    var k=((r.top+r.height/2)-vh/2)/vh;el.style.transform='translate3d(0,'+(k*-6).toFixed(2)+'%,0) scale(1.12)';});
   ticking=false;});
 }
 function still(){ $$('.px').forEach(function(el){el.style.transform=''}) }

 H.classList.add('js');
 Render.all();sync();reveal();onScroll();
 document.addEventListener('prefs',function(e){if(e.detail==='lang'||e.detail==='all'){Render.all();reveal();}sync();if(calm()){still();reveal();}else onScroll();});
 addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);
 $$('[data-lang]').forEach(function(b){b.onclick=function(){Prefs.set('lang',b.dataset.lang)}});
 $$('[data-theme]').forEach(function(b){b.onclick=function(){Prefs.set('theme',b.dataset.theme)}});
 $('#sw-hc').onclick=function(){Prefs.set('hc',Prefs.s.hc==='on'?'off':'on')};
 $('#sw-mo').onclick=function(){Prefs.set('motion',calm()?'on':'off')};
 $('#sw-ft').onclick=function(){Prefs.set('font',Prefs.s.font==='legible'?'normal':'legible')};
 $('#size-dn').onclick=function(){var i=Math.max(0,S.indexOf(Prefs.s.size)-1);Prefs.set('size',S[i])};
 $('#size-up').onclick=function(){var i=Math.min(S.length-1,S.indexOf(Prefs.s.size)+1);Prefs.set('size',S[i])};
 $('#reset').onclick=function(){Prefs.reset()};
 $('#a11y').onclick=function(){panel($('#panel').hidden)};
 $('#close').onclick=function(){panel(false)};
 document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(!$('#panel').hidden)panel(false);else{$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded',false)}}});
 document.addEventListener('click',function(e){
  if(!$('#panel').hidden&&!e.target.closest('#panel,#a11y')){$('#panel').hidden=true;$('#a11y').setAttribute('aria-expanded',false)}
  var f=e.target.closest('[data-f]');if(f){Render.filter=f.dataset.f;Render.filters();Render.projects();reveal();var n=$('[data-f="'+f.dataset.f+'"]');n&&n.focus();}
  if(e.target.closest('#nav a')){$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded',false)}});
 $('#menu').onclick=function(){var o=$('#nav').classList.toggle('open');this.setAttribute('aria-expanded',o)};
 /* Tira de fotos: las flechas del teclado la desplazan cuando tiene el foco. */
 $('#strip').addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();this.scrollBy({left:(e.key==='ArrowRight'?1:-1)*this.clientWidth*0.6,behavior:calm()?'auto':'smooth'})}});
})();

/* Construye cada sección a partir de /data. Para cambiar contenido, edita los archivos de data/ y no este. */
(function(){
 var $=function(s,r){return (r||document).querySelector(s)};
 var L=function(o){return o==null?'':typeof o==='string'?o:(o[Prefs.s.lang]||o.es)};
 var T=function(){return I18N[Prefs.s.lang]};
 var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
 var pad=function(n){return (n<10?'0':'')+n};
 var IMG='assets/img/';
 /* srcset para imágenes en varios anchos: base-480.webp, base-900.webp… */
 var srcset=function(base,ws){return ws.map(function(w){return IMG+base+'-'+w+'.webp '+w+'w'}).join(', ')};
 var ext=function(u,t,cls){return '<a class="'+cls+'" href="'+u+'" target="_blank" rel="noopener noreferrer">'+esc(t)+'<span class="sr"> '+T().newtab+'</span></a>'};
 var fig=0, figNo=function(){return T().fig+' '+pad(++fig)};
 var R=window.Render={filter:'all',
  i18n:function(){var t=T();document.querySelectorAll('[data-t]').forEach(function(e){if(t[e.dataset.t]!=null)e.textContent=t[e.dataset.t]});
   document.querySelectorAll('[data-al]').forEach(function(e){e.setAttribute('aria-label',t[e.dataset.al])});
   document.title=Prefs.s.lang==='es'?'Roderick Grez · Portafolio':'Roderick Grez · Portfolio';},
  hero:function(){var p=PROFILE,h=p.hero,img=$('#hero-img');
   $('#motto').textContent=L(p.motto); $('#motto-ref').textContent=L(p.ref);
   img.srcset=srcset(h.src,h.w); img.sizes='(max-width: 760px) 78vw, 40vw'; img.src=IMG+h.src+'-800.webp'; img.alt=L(h.alt);
   $('#hero-cap').textContent=figNo()+' — '+L(h.cap);
   $('#stats').innerHTML=p.stats.map(function(s,i){return '<li data-r style="--d:'+(i*70)+'ms"><strong>'+esc(s.n)+'</strong><span>'+esc(L(s.l))+'</span></li>'}).join('');},
  band:function(){var b=PROFILE.band,img=$('#band-img');img.srcset=srcset(b.src,b.w);img.sizes='100vw';img.src=IMG+b.src+'-1080.webp';img.alt=L(b.alt);
   $('#band-cap').textContent=figNo()+' — '+L(b.cap);},
  steps:function(){$('#steps').innerHTML=PROFILE.steps.map(function(s,i){return '<li data-r style="--d:'+(i*80)+'ms"><span class="mono n">'+pad(i+1)+'</span><h3>'+esc(L(s.t))+'</h3><p>'+esc(L(s.x))+'</p></li>'}).join('');},
  filters:function(){var t=T(),f=[['all',t.f_all],['tool',t.f_tool],['site',t.f_site]];
   $('#filters').innerHTML=f.map(function(x){return '<button type="button" class="chip" data-f="'+x[0]+'" aria-pressed="'+(R.filter===x[0])+'">'+esc(x[1])+'</button>'}).join('');},
  projects:function(){var t=T(),all=PROJECTS;
   $('#grid').innerHTML=all.map(function(p,i){ if(R.filter!=='all'&&p.kind!==R.filter) return '';
    var sz=R.filter==='all'?p.size:'md', big=sz==='xl'||sz==='wide';
    var img=p.shot?'<img src="'+IMG+p.shot+'-640.webp" srcset="'+srcset(p.shot,[640,1200])+'" sizes="'+(big?'(max-width: 760px) 92vw, 60vw':'(max-width: 760px) 92vw, 30vw')+'" alt="" loading="lazy" decoding="async" width="1200" height="'+Math.round(1200/(p.ratio||1.6))+'">':'';
    var st=p.status==='wip'?'<span class="badge mono">'+esc(t.wip)+'</span>':'';
    var links=p.links.map(function(k,j){return ext(k.u,L(k.l),j?'btn ghost s':'btn s')}).join('');
    return '<li class="cell s-'+sz+'" data-r style="--d:'+((i%3)*60)+'ms"><article class="card"><div class="shot">'+img+st+'<span class="mono no">N.º '+pad(i+1)+'</span></div><div class="body"><h3>'+esc(L(p.name))+'</h3><p>'+esc(L(p.desc))+'</p>'+(p.note?'<p class="note mono">'+esc(L(p.note))+'</p>':'')+'<ul class="tags mono">'+L(p.tags).map(function(g){return '<li>'+esc(g)+'</li>'}).join('')+'</ul><div class="acts">'+links+'</div></div></article></li>'}).join('');},
  posters:function(){$('#posters').innerHTML=PROFILE.posters.map(function(p,i){return '<li data-r style="--d:'+(i*90)+'ms"><figure><img src="'+IMG+p.src+'-480.webp" srcset="'+srcset(p.src,[480,940])+'" sizes="(max-width: 760px) 44vw, 18vw" alt="'+esc(L(p.alt))+'" loading="lazy" decoding="async" width="940" height="1670"><figcaption class="mono">'+esc(figNo()+' — '+L(p.cap))+'</figcaption></figure></li>'}).join('');},
  strip:function(){var w=$('#world-cta');w.innerHTML=esc(T().t_world_cta)+' <span aria-hidden="true">→</span><span class="sr"> '+T().newtab+'</span>';
   $('#strip').innerHTML=PROFILE.photos.map(function(p){return '<li><figure><img src="'+IMG+p.src+'-480.webp" srcset="'+srcset(p.src,[480,900])+'" sizes="(max-width: 760px) 70vw, 26vw" alt="'+esc(L(p.alt))+'" loading="lazy" decoding="async" width="900" height="'+Math.round(900/p.r)+'"><figcaption class="mono">'+esc(figNo()+' — '+L(p.cap))+'</figcaption></figure></li>'}).join('');},
  about:function(){var p=PROFILE,a=p.aboutPhoto,img=$('#about-img');
   $('#about-text').innerHTML=L(p.about).map(function(x){return '<p>'+esc(x)+'</p>'}).join('');
   $('#facts').innerHTML=p.facts.map(function(f){return '<div><dt class="mono">'+esc(L(f.k))+'</dt><dd>'+esc(L(f.v))+'</dd></div>'}).join('');
   img.srcset=srcset(a.src,a.w);img.sizes='(max-width: 760px) 80vw, 26vw';img.src=IMG+a.src+'-480.webp';img.alt=L(a.alt);$('#about-cap').textContent=figNo()+' — '+L(a.cap);},
  skills:function(){var lv=T().lv;
   $('#skill-list').innerHTML=PROFILE.skills.map(function(g,i){return '<section class="sk" data-r style="--d:'+(i*60)+'ms"><h4 class="mono">'+esc(L(g.g))+'</h4><ul>'+g.i.map(function(x){return '<li>'+esc(x[0])+(x[1]?'<small>'+esc(lv[x[1]])+'</small>':'')+'</li>'}).join('')+'</ul></section>'}).join('');},
  timeline:function(id,arr){$(id).innerHTML=arr.map(function(e){return '<li data-r><time class="mono">'+esc(e.d)+'</time><div><h4>'+esc(L(e.t))+'</h4>'+(e.o?'<p class="org">'+esc(L(e.o))+'</p>':'')+'<p>'+esc(L(e.x))+'</p></div></li>'}).join('');},
  closing:function(){var p=PROFILE,c=p.closing,img=$('#close-img');img.srcset=srcset(c.src,c.w);img.sizes='100vw';img.src=IMG+c.src+'-1600.webp';img.alt=L(c.alt);
   $('#close-cap').textContent='· '+figNo()+' — '+L(c.cap);
   var ig=$('#ig');ig.href=p.instagram.u;ig.innerHTML='Instagram '+esc(p.instagram.h)+'<span class="sr"> '+T().newtab+'</span>';$('#cv-btn').href=p.cv;},
  all:function(){fig=0;R.i18n();R.hero();R.band();R.steps();R.filters();R.projects();
   var v=$('#verse');v.textContent='«'+L(PROFILE.verse)+'»';if(Prefs.s.lang==='en')v.textContent='“'+L(PROFILE.verse)+'”';$('#verse-ref').textContent=L(PROFILE.ref)+(Prefs.s.lang==='es'?' · RVR1960':' · KJV');
   R.posters();R.strip();R.about();R.skills();R.timeline('#exp-list',PROFILE.exp);R.timeline('#edu',PROFILE.edu);R.closing();
   document.dispatchEvent(new Event('rendered'));}
 };
})();

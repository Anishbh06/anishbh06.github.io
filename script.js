(function(){
var d=document,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
/* phone assembled at runtime (anti-scraper) */
var ph=d.getElementById('phone');
if(ph){var a=ph.getAttribute('data-p').split('|'),n=a.join(''),t=a[0]+' '+a[1]+' '+a[2];
 ph.textContent=t;
 var c=d.getElementById('call');c.href='tel:'+n;c.hidden=false;
 var w=d.getElementById('wa');w.href='https://wa.me/'+n.replace('+','');w.hidden=false;}
var els=d.querySelectorAll('.reveal');
function counts(){d.querySelectorAll('[data-count]').forEach(function(e){e.textContent=(e.dataset.pre||'')+e.dataset.count+(e.dataset.suf||'')});}
if(reduce||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return;}
d.documentElement.classList.add('js');
/* staggered reveal */
els.forEach(function(e){var p=e.parentElement,i=0;for(var s=e.previousElementSibling;s;s=s.previousElementSibling)if(s.classList.contains('reveal'))i++;e.style.setProperty('--i',Math.min(i,4));});
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
els.forEach(function(e){io.observe(e)});
/* count-up */
var cs=d.querySelectorAll('[data-count]');
var co=new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)return;co.unobserve(x.target);var e=x.target,end=+e.dataset.count,t0=performance.now(),D=1100;
 (function f(t){var k=Math.min(1,(t-t0)/D),v=Math.round(end*(1-Math.pow(1-k,3)));e.textContent=(e.dataset.pre||'')+v+(e.dataset.suf||'');if(k<1)requestAnimationFrame(f);})(t0);});},{threshold:.6});
cs.forEach(function(e){e.textContent=(e.dataset.pre||'')+'0'+(e.dataset.suf||'');co.observe(e)});
if(fine){
 d.querySelectorAll('.card').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px');});});
 d.querySelectorAll('.btn').forEach(function(b){b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.setProperty('--bx',((e.clientX-r.left-r.width/2)*.15).toFixed(1)+'px');b.style.setProperty('--by',((e.clientY-r.top-r.height/2)*.25).toFixed(1)+'px');});b.addEventListener('pointerleave',function(){b.style.setProperty('--bx','0px');b.style.setProperty('--by','0px');});});
}
})();
(function(){var b=document.querySelector('.tg');if(!b)return;b.addEventListener('click',function(){var r=document.documentElement,n=r.dataset.theme==='dark'?'light':'dark';r.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}});})();
(function(){var B='https://live-demos-1usa.onrender.com/',rows=document.querySelectorAll('.svc[data-svc]'),left=rows.length,up=0,chk=document.getElementById('chk');if(!left)return;
rows.forEach(function(r){var n=r.dataset.svc,st=r.querySelector('.st'),bd=document.querySelector('[data-badge="'+n+'"]'),t0=performance.now(),c=new AbortController(),to=setTimeout(function(){c.abort()},60000);
fetch(B+n+'/health',{signal:c.signal,cache:'no-store',mode:'no-cors'}).then(function(){var ms=Math.round(performance.now()-t0);r.classList.add('up');st.textContent='up · '+ms+' ms';if(bd)bd.classList.add('up');up++;})
.catch(function(){r.classList.add('down');st.textContent='waking up';}).then(function(){clearTimeout(to);if(--left===0&&chk)chk.textContent=up+'/'+rows.length+' up';});});})();

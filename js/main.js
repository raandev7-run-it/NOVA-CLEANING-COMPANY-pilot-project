(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var mode='rooms',area=150,X=function(a,e){return NV.lang==='en'?e:a};
function fmt(n){return(Math.round(n/10)*10).toLocaleString('en')}
function calc(){
 var k=+$('#svc').value,base,txt;
 if(mode==='rooms'){base=0;var v=$$('.stp').map(function(s){var n=+$('output',s).textContent;base+=n*s.dataset.p;return n});
  txt=X('غرف النوم: '+v[0]+'، صالات ومجالس: '+v[1]+'، دورات مياه: '+v[2]+'، مطبخ: '+v[3],'Bedrooms: '+v[0]+', living: '+v[1]+', bathrooms: '+v[2]+', kitchen: '+v[3])}
 else{base=area*5;txt=X('المساحة التقريبية: '+area+' م²','Approx. area: '+area+' m²')}
 base=Math.max(base*k,150);
 var r=fmt(base*.9)+' – '+fmt(base*1.15)+' '+X('ر.س','SAR');
 $('#est').textContent=r;
 $('#book').dataset.msg=X('الخدمة: ','Service: ')+$('#svc').selectedOptions[0].text+' | '+txt+' | '+X('التقدير المبدئي: ','Estimate: ')+r}
$$('.stp').forEach(function(s){var o=$('output',s),b=$$('button',s);
 b[0].onclick=function(){o.textContent=Math.max(+s.dataset.min,+o.textContent-1);calc()};
 b[1].onclick=function(){o.textContent=Math.min(+s.dataset.max,+o.textContent+1);calc()}});
$$('.tab').forEach(function(t){t.onclick=function(){mode=t.dataset.m;$$('.tab').forEach(function(x){var on=x===t;x.classList.toggle('on',on);x.setAttribute('aria-selected',on)});
 $('#rooms').hidden=mode!=='rooms';$('#area').hidden=mode!=='area';calc()}});
$$('.chip').forEach(function(c){c.onclick=function(){area=+c.dataset.v;$('#m2').value=area;sync();calc()}});
function sync(){$('#mv').textContent=area+' '+X('م²','m²');$$('.chip').forEach(function(c){c.classList.toggle('on',+c.dataset.v===area)})}
$('#m2').oninput=function(){area=+this.value;sync();calc()};
$('#svc').onchange=calc;
$('#book').onclick=function(){var m=$('#m');if(m&&!m.value)m.value=this.dataset.msg||''};
calc();NV.cbs.push(function(){sync();calc()});
window.send=function(){$('#ok').style.display='block'};

/* delight: spotlight + tilt + magnetic */
if(matchMedia('(hover:hover)').matches&&!rm){
 $$('.card,.ci,.svx-view,.ask').forEach(function(e){
  e.addEventListener('pointermove',function(ev){var r=e.getBoundingClientRect(),x=ev.clientX-r.left,y=ev.clientY-r.top;
   e.style.setProperty('--mx',x+'px');e.style.setProperty('--my',y+'px');
   if(e.classList.contains('card')){e.style.setProperty('--ry',((x/r.width-.5)*10)+'deg');e.style.setProperty('--rx',((.5-y/r.height)*8)+'deg')}});
  e.addEventListener('pointerleave',function(){e.style.setProperty('--rx','0deg');e.style.setProperty('--ry','0deg')})});
 $$('.cta .btn,nav .btn').forEach(function(b){
  b.addEventListener('pointermove',function(ev){var r=b.getBoundingClientRect();b.style.translate=((ev.clientX-r.left-r.width/2)*.18)+'px '+((ev.clientY-r.top-r.height/2)*.25)+'px'});
  b.addEventListener('pointerleave',function(){b.style.translate=''})});
}
/* testimonials deck */
(function(){
 var deck=$('#deck');if(!deck)return;var cs=$$('.tcard',deck),n=cs.length,cur=0,dots=$('#dots'),timer;
 cs.forEach(function(_,i){var d=document.createElement('b');d.onclick=function(){go(i-cur)};dots.appendChild(d)});
 function draw(){cs.forEach(function(c,i){var p=(i-cur+n)%n;c.dataset.p=p===n-1?'-1':(p>3?'x':p)});
  $$('b',dots).forEach(function(d,i){d.classList.toggle('on',i===cur)})}
 function go(s){cur=(cur+s+n)%n;draw();play()}
 function play(){clearInterval(timer);if(!rm)timer=setInterval(function(){if(!document.hidden)go(1)},5500)}
 $('#tn').onclick=function(){go(1)};$('#tp').onclick=function(){go(-1)};
 deck.addEventListener('keydown',function(e){var rtl=NV.lang!=='en';if(e.key==='ArrowLeft')go(rtl?1:-1);if(e.key==='ArrowRight')go(rtl?-1:1)});
 deck.addEventListener('pointerenter',function(){clearInterval(timer)});deck.addEventListener('pointerleave',play);
 var x0=null;deck.addEventListener('pointerdown',function(e){x0=e.clientX});
 addEventListener('pointerup',function(e){if(x0===null)return;var dx=e.clientX-x0;x0=null;if(Math.abs(dx)>45)go((NV.lang==='en'?dx<0:dx>0)?1:-1)});
 draw();play();
})();

/* services showcase */
(function(){var tabs=$$('.svx-list button'),pns=$$('.pn');if(!tabs.length)return;
 function pick(i){tabs.forEach(function(t,k){t.classList.toggle('on',k===i);t.setAttribute('aria-selected',k===i)});pns.forEach(function(p,k){p.classList.toggle('on',k===i)})}
 tabs.forEach(function(t,i){t.onclick=function(){pick(i);if(innerWidth<=900)t.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})};
  if(matchMedia('(hover:hover)').matches)t.onmouseenter=function(){pick(i)}});
 $$('[data-svc]').forEach(function(a){a.addEventListener('click',function(){var s=$('#svc');s.value=a.dataset.svc;s.dispatchEvent(new Event('change'))})});
})();
/* before/after */
(function(){var ba=$('.ba');if(!ba)return;var inp=$('input',ba);
 function set(v){ba.style.setProperty('--x',v+'%')}
 inp.oninput=function(){set(inp.value)};
})();
/* counters */
(function(){var els=$$('[data-to]');if(!els.length||!('IntersectionObserver' in window))return;
 var o=new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)return;o.unobserve(x.target);var e=x.target,to=+e.dataset.to,dec=+e.dataset.dec||0,pre=e.dataset.pre||'',suf=e.dataset.suf||'',t0=performance.now();
  (function f(t){var k=rm?1:Math.min((t-t0)/1600,1),v=to*(1-Math.pow(1-k,3));e.textContent=pre+(dec?v.toFixed(dec):Math.round(v).toLocaleString('en'))+suf;if(k<1)requestAnimationFrame(f)})(t0)})},{threshold:.6});
 els.forEach(function(e){o.observe(e)})})();
/* faq */
$$('.qa button').forEach(function(b){b.onclick=function(){var q=b.parentNode,open=!q.classList.contains('open');$$('.qa.open').forEach(function(x){x.classList.remove('open');$('button',x).setAttribute('aria-expanded','false')});if(open){q.classList.add('open');b.setAttribute('aria-expanded','true')}}});
$('.qa button')&&$('.qa button').click();
/* contact: chips, copy, validate, success */
$$('.fchips .chip').forEach(function(c){c.onclick=function(){$$('.fchips .chip').forEach(function(x){x.classList.toggle('on',x===c)})}});
var tt;function toast(t){var e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){e.classList.remove('on')},1800)}
$$('a.ci').forEach(function(a){a.onclick=function(ev){ev.preventDefault();var t=$('b',a).textContent.trim();(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){toast(X('تم النسخ ✓','Copied ✓'))},function(){toast(t)})}});
window.send=function(){var n=$('#n'),p=$('#p'),er=$('#err'),f=$('.form');
 var ok=n.value.trim().length>1&&p.value.replace(/\D/g,'').length>=8;
 if(!ok){er.textContent=X('اكتب اسمك ورقم جوال صحيح عشان نتواصل معك.','Please enter your name and a valid mobile number.');f.classList.remove('shake');void f.offsetWidth;f.classList.add('shake');(n.value.trim().length>1?p:n).focus();return}
 $('#f').hidden=true;$('#dt').textContent=X('وصلنا طلبك يا ','Thank you, ')+n.value.trim().split(' ')[0];$('#done').hidden=false;
 if(!rm)for(var i=0;i<22;i++){var s=document.createElement('i');s.className='spark';var a=i/22*6.283,r=90+Math.random()*80;s.style.setProperty('--dx',Math.cos(a)*r+'px');s.style.setProperty('--dy',Math.sin(a)*r+'px');f.appendChild(s);setTimeout(function(x){x.remove()},1100,s)}};
/* timeline + fab */
function flow(){var st=$('.steps');if(st){var r=st.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight*.85-r.top)/(innerHeight*.6)));st.style.setProperty('--p',p);$$('.step',st).forEach(function(s,i){s.classList.toggle('live',p>i/4+.04)})}
 }
addEventListener('scroll',flow,{passive:true});flow();
/* smooth flow: reveal, progress, active nav, parallax */
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!rm&&'IntersectionObserver' in window){
 $$('section h2,.sec-sub,.card,.step,.quote,.about>*,.cwrap>*,.cband .wrap>*,.proof>*').forEach(function(e){
  if(e.closest('.hero'))return;e.classList.add('rv');e.style.setProperty('--d',($$(':scope > .rv',e.parentNode).indexOf(e)*.08)+'s')});
 var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);setTimeout(function(){x.target.classList.remove('rv','in')},1300)}})},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
 $$('.rv').forEach(function(e){io.observe(e)});
}else{document.documentElement.className=''}
var bar=$('#bar'),hero=$('.hero'),links=$$('nav ul a'),secs=links.map(function(a){return $(a.getAttribute('href'))});
var tick=false;
function onS(){tick=false;var y=scrollY,h=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?y/h:0)+')';
 if(!rm&&innerWidth>900&&y<innerHeight)hero.style.backgroundPosition='center, center '+Math.min(y*.25,70)+'px';
 var cur=-1;secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<innerHeight*.4)cur=i});
 links.forEach(function(a,i){a.classList.toggle('act',i===cur)})}
addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(onS)}},{passive:true});onS();
})();

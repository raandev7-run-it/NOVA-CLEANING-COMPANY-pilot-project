/* تغيير اللغة وألوان الخلفية */
(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var lb=$('#lang'),cur='';
function setL(l){NV.set(l);lb.textContent=l==='en'?'عربي':'EN';$('#tp').textContent=l==='en'?'‹':'›';$('#tn').textContent=l==='en'?'›':'‹'}
lb.onclick=function(){setL(NV.lang==='ar'?'en':'ar')};
var TONES={hero:['#16587B','#84B3CE'],services:['#3C507D','#E0C58F'],how:['#84B3CE','#F5EEDD'],about:['#16587B','#3C507D'],reviews:['#3C507D','#D9CBC2'],faq:['#16587B','#E0C58F'],contact:['#3C507D','#84B3CE']};
var au=$('.aurora'),secs=$$('[data-tone]'),tk=false;
function scan(){tk=false;var k=secs[0].dataset.tone;secs.forEach(function(s){if(s.getBoundingClientRect().top<innerHeight*.5)k=s.dataset.tone});
 if(k!==cur){cur=k;var t=TONES[k];if(t){au.style.setProperty('--c1',t[0]);au.style.setProperty('--c2',t[1])}}
 var h=document.documentElement.scrollHeight-innerHeight;au.style.setProperty('--sy',h>0?scrollY/h:0)}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(scan)}},{passive:true});scan();
if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',function(e){au.style.setProperty('--px',e.clientX/innerWidth)},{passive:true});
try{if(localStorage.getItem('nl')==='en')setL('en')}catch(e){}
})();

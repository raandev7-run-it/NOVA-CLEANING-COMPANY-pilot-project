/* تغيير اللغة وألوان الخلفية */
(function(){
var $=function(s){return document.querySelector(s)};
var lb=$('#lang');
function setL(l){NV.set(l);lb.textContent=l==='en'?'عربي':'EN';$('#tp').textContent=l==='en'?'‹':'›';$('#tn').textContent=l==='en'?'›':'‹'}
lb.onclick=function(){setL(NV.lang==='ar'?'en':'ar')};
try{if(localStorage.getItem('nl')==='en')setL('en')}catch(e){}

/* لون الخلفية يتغير حسب القسم */
var TONES={hero:['#16587B','#84B3CE'],services:['#3C507D','#E0C58F'],how:['#84B3CE','#F5EEDD'],about:['#16587B','#3C507D'],play:['#D9CBC2','#84B3CE'],reviews:['#3C507D','#D9CBC2'],faq:['#16587B','#E0C58F'],contact:['#3C507D','#84B3CE']};
var au=$('.aurora'),secs=[].slice.call(document.querySelectorAll('[data-tone]'));
function tone(){var k='hero';secs.forEach(function(s){if(s.getBoundingClientRect().top<innerHeight*.5)k=s.dataset.tone});
 if(TONES[k]){au.style.setProperty('--c1',TONES[k][0]);au.style.setProperty('--c2',TONES[k][1])}}
addEventListener('scroll',tone,{passive:true});tone();
})();

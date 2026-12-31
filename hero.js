(function(){var r=document.getElementById('cb-r');if(!r)return;var c=r.closest('.cb-card'),adr=+c.dataset.adr,P=+c.dataset.price,ws=document.querySelectorAll('.cb-scene .w'),$=function(i){return document.getElementById(i)};
function u(n){var v=Math.round(n/100)*100;return(v<0?'-':'')+'US$'+Math.abs(v).toLocaleString('en-US')}
function run(){var o=+r.value/100,w=Math.round(52*o),g=365*o*adr,n=g*.8-P*.01-Math.max(0,P-176000)*.01;$('cb-p').textContent=r.value+'%';$('cb-w').textContent=w;$('cb-g').textContent=u(g);$('cb-n').textContent=u(n);r.setAttribute('aria-valuetext',r.value+'%');
ws.forEach(function(e){e.classList.toggle('on',+e.dataset.r<w)});c.querySelectorAll('[data-v]').forEach(function(b){b.classList.toggle('on',b.dataset.v===r.value)})}
r.addEventListener('input',run);c.querySelectorAll('[data-v]').forEach(function(b){b.addEventListener('click',function(){r.value=b.dataset.v;run()})});run()})();

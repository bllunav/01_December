(function(){
/* ---- put your music file path here ---- */
var MUSIC_SRC="music/tudo-no-mundo-instrumental.mp3";

/* ---- stars ---- */
document.querySelectorAll('[data-stars]').forEach(function(s){
var k=+s.dataset.stars,i,d,x;
for(i=0;i<k;i++){
d=document.createElement('div');d.className='deco star';
x=Math.random()<.5?2+Math.random()*14:84+Math.random()*13;
d.style.cssText='left:'+x+'%;top:'+(3+Math.random()*92)+'%;width:'+(14+Math.random()*26)+'px;--d:-'+(Math.random()*4).toFixed(1)+'s';
d.innerHTML='<svg><use href="#i-star"/></svg>';s.appendChild(d);
}});

/* ---- 18 things (edit these) ---- */
var things=["How we can talk about anything","How your eyse look when you're telling me a story","How much time and effort you put in everything","How safe and happy I feel around you","Late-night talks with you when we're both sleepy so everything's funnier","How careful you are with your words","Your attention to details","How you laugh when you're caught off gaurd","How you know me so well","How you fix your bangs","Photo cards you carry around","How trust-worthy you are","Your music taste","The memories we built throughout the years","How you're always here to help me","Havinng someone (you) who is worth trying","How well spoken you are","The fact that you're a vampire"];
var grid=document.getElementById('grid'),rw=document.getElementById('rw'),rev=rw.querySelector('.rev'),cnt=document.getElementById('count'),seen={},n=0;
things.forEach(function(t,i){
var w=document.createElement('div'),b=document.createElement('button');
w.className='tw pw';
w.style.setProperty('--r',((i*53)%15-7)+'deg');
w.style.setProperty('--x',((i*29)%9-4)+'px');
w.style.setProperty('--y',((i*17)%9-4)+'px');
b.className='tile p'+(i%3===1?' m':'');b.textContent=i+1;b.setAttribute('aria-label','Reason '+(i+1));
b.addEventListener('click',function(){
rev.innerHTML='<b>Reason '+(i+1)+'</b><p></p>';rev.querySelector('p').textContent=t;
rw.classList.remove('pop');void rw.offsetWidth;rw.classList.add('pop');
if(!seen[i]){seen[i]=1;n++;b.classList.add('seen');cnt.textContent=n+' of 18 found';
if(n===18){cnt.textContent='All 18 found! And there are so many more.';burst()}}
});
w.appendChild(b);grid.appendChild(w);
});

/* ---- music ---- */
var a=document.getElementById('bgm'),mb=document.getElementById('music'),started=false;
function setLabel(){mb.textContent=a.paused?'♪ Play music':'♪ Pause music';mb.setAttribute('aria-pressed',String(!a.paused))}
function play(report){
if(!a.getAttribute('src'))a.src=MUSIC_SRC;
var p=a.play();
if(p&&p.then)p.then(setLabel).catch(function(){if(report)mb.textContent='♪ Music file not found'});
}
mb.addEventListener('click',function(e){e.stopPropagation();if(a.paused)play(true);else{a.pause();setLabel()}});
addEventListener('pointerdown',function(){if(!started){started=true;play(false)}},{once:true});

/* ---- confetti ---- */
var c=document.getElementById('fx'),x=c.getContext('2d'),parts=[],run=false;
function size(){c.width=innerWidth;c.height=innerHeight}
size();addEventListener('resize',size);
var cols=['#ffffff','#4D0000','#8a1c1c','#ffffff'];
function burst(){
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
for(var i=0;i<140;i++)parts.push({x:innerWidth/2,y:innerHeight*.6,vx:(Math.random()-.5)*16,vy:-Math.random()*16-4,s:Math.random()*7+4,r:Math.random()*6,c:cols[i%4],l:120});
if(!run){run=true;loop()}
}
function loop(){
x.clearRect(0,0,c.width,c.height);
parts=parts.filter(function(p){return p.l>0});
parts.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=.35;p.r+=.2;p.l--;
x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.globalAlpha=Math.min(1,p.l/40);x.fillRect(-p.s/2,-p.s/2,p.s,p.s*.6);x.restore()});
if(parts.length)requestAnimationFrame(loop);else run=false;
}
})();

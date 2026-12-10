
const f=document.querySelector('#float'),t=document.querySelector('#toggle');function setPlayer(open){const player=f.querySelector('iframe');f.classList.toggle('closed',!open);t.textContent=open?'Küçült':'Aç';t.setAttribute('aria-expanded',String(open))}t.onclick=()=>setPlayer(f.classList.contains('closed'));document.querySelector('#openplayer').onclick=()=>setPlayer(true);const c=document.querySelector('#fx'),ctx=c.getContext('2d');let on=true,particles=[],frame=0;function resize(){c.width=c.clientWidth;c.height=c.clientHeight;particles=Array.from({length:85},()=>({x:Math.random()*c.width,y:Math.random()*c.height,r:Math.random()*2+.4,v:Math.random()*1.4+.3}))}function draw(){ctx.clearRect(0,0,c.width,c.height);if(!on)return;for(const p of particles){p.y-=p.v;p.x+=Math.sin(p.y/60)*.3;if(p.y<0){p.y=c.height;p.x=Math.random()*c.width}ctx.fillStyle='rgba(255,155,48,.75)';ctx.shadowColor='#ff6c00';ctx.shadowBlur=9;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill()}frame=requestAnimationFrame(draw)}function toggleFX(){on=!on;document.body.classList.toggle("fx-off",!on);cancelAnimationFrame(frame);document.querySelector('#effects').textContent='Efektler: '+(on?'Açık':'Kapalı');document.querySelector('#effects').setAttribute('aria-pressed',String(on));draw()}document.querySelector('#effects').onclick=toggleFX;document.querySelectorAll('a[href="#effects"]').forEach(a=>a.addEventListener("click",e=>{e.preventDefault();document.querySelector("#effects").focus();toggleFX()}));window.addEventListener('resize',resize);resize();draw();if(!on)document.querySelector('#effects').textContent='Efektler: Kapalı';

document.querySelector("#effects").setAttribute("aria-pressed",String(on));document.querySelector("#effects").addEventListener("click",()=>document.querySelector("#effects").setAttribute("aria-pressed",String(on)));if(!on)document.body.classList.add("fx-off");

const yf=document.querySelector('#youtubeFloat'),yt=document.querySelector('#youtubeToggle'),yi=yf.querySelector('iframe');
function setYouTube(open){if(open&&!ytAttempted)checkYouTube();yf.classList.toggle('closed',!open);yt.textContent=open?'Küçült':'Aç';yt.setAttribute('aria-expanded',String(open));if(open&&innerWidth<=700)setPlayer(false)}
yt.onclick=()=>setYouTube(yf.classList.contains('closed'));document.querySelector('#openyoutube').onclick=()=>setYouTube(true);
t.addEventListener('click',()=>{if(!f.classList.contains('closed')&&innerWidth<=700)setYouTube(false)});document.querySelector('#openplayer').addEventListener('click',()=>{if(innerWidth<=700)setYouTube(false)});

// Keep the first text row below the central ruby, including wrapped mobile headers.
const siteHeader=document.querySelector('header');
function alignIntro(){document.documentElement.style.setProperty('--header-height',siteHeader.getBoundingClientRect().height+'px')}
alignIntro();window.addEventListener('resize',alignIntro);if('ResizeObserver' in window)new ResizeObserver(alignIntro).observe(siteHeader);

// Keep the branded standby visible until YouTube confirms playback.
let ytAttempted=false, ytPlayer=null, ytTimer=0, ytGeneration=0;
const ytStage=document.querySelector('.yt-stage'), ytMessage=document.querySelector('#yt-message');
function ytStandby(message){clearTimeout(ytTimer);ytStage.classList.remove('playing');ytMessage.textContent=message;}
function checkYouTube(){
 ytAttempted=true; const generation=++ytGeneration;
 ytStandby('Canlı yayın kontrol ediliyor…');
 if(ytPlayer){try{ytPlayer.destroy()}catch(e){} ytPlayer=null;}
 let frame=document.querySelector('#yt-live-frame');
 if(!frame){frame=document.createElement('iframe');frame.id='yt-live-frame';frame.title='YouTube oynatıcısı';frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';frame.allowFullscreen=true;ytStage.append(frame);}
 const url=new URL('https://www.youtube.com/embed/live_stream');
 url.search=new URLSearchParams({channel:'UCZdFowR8wDxjt72C61IbRLA',autoplay:'1',mute:'1',playsinline:'1',enablejsapi:'1',origin:location.origin});
 frame.src=url.href;
 const unavailable=()=>{if(generation===ytGeneration)ytStandby('Çevrimdışı • Offline');};
 ytTimer=setTimeout(unavailable,12000);
 const connect=()=>{if(generation!==ytGeneration)return;try{ytPlayer=new YT.Player('yt-live-frame',{events:{onReady:e=>{try{e.target.mute();e.target.playVideo()}catch(err){}},onStateChange:e=>{if(generation!==ytGeneration)return;if(e.data===1){clearTimeout(ytTimer);ytStage.classList.add('playing');}else if(e.data===0)unavailable();},onError:unavailable}});}catch(e){unavailable();}};
 if(window.YT&&YT.Player)connect();else{window.onYouTubeIframeAPIReady=connect;if(!document.querySelector('#yt-api')){const s=document.createElement('script');s.id='yt-api';s.src='https://www.youtube.com/iframe_api';s.onerror=unavailable;document.head.append(s);}}
}
document.querySelector('#yt-retry').addEventListener('click',checkYouTube);

// Kick embed is cross-origin; keep the branded preview until the viewer requests playback.
const kickStage=document.querySelector('.kick-stage');
document.querySelector('#kick-watch').addEventListener('click',()=>{const player=kickStage.querySelector('iframe');if(!player.hasAttribute('src'))player.src=player.dataset.src;kickStage.classList.add('playing');});

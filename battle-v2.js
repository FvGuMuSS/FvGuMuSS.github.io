(()=>{
const c=document.getElementById('battle-v2'),g=c.getContext('2d'),status=document.getElementById('battle-status'),toggle=document.getElementById('effects');
if(!g){status.textContent='Savaş FX: desteklenmiyor';return;}
let w=1,h=1,raf=0,start=0,frames=0;const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function resize(){w=innerWidth;h=innerHeight;const d=Math.min(2,devicePixelRatio||1,2560/w,1440/h);c.width=Math.round(w*d);c.height=Math.round(h*d);g.setTransform(d,0,0,d,0,0);}
function slash(x,y,r,a,b,color,alpha){g.save();g.lineCap='round';for(const [width,opacity] of [[38,.12],[16,.35],[5,.95],[1.5,1]]){g.globalAlpha=alpha*opacity;g.strokeStyle=width===1.5?'#fff':color;g.lineWidth=width;g.beginPath();g.arc(x,y,r,a,b);g.stroke()}g.restore()}
function glow(x,y,r,color,alpha){g.save();g.globalAlpha=alpha;const p=g.createRadialGradient(x,y,0,x,y,r);p.addColorStop(0,'#fff7d8');p.addColorStop(.12,color);p.addColorStop(1,'transparent');g.fillStyle=p;g.fillRect(x-r,y-r,r*2,r*2);g.restore()}
function render(now){raf=0;if(document.hidden||document.body.classList.contains('fx-off')||reduced.matches)return;if(!start)start=now;const t=(now-start)/1000%5;g.clearRect(0,0,w,h);const u=Math.min(w,h),cy=h*.70;g.globalCompositeOperation='lighter';
for(const [delay,side,color] of [[0,1,'#b33dff'],[.75,-1,'#ff4826'],[1.65,1,'#c75aff'],[1.95,-1,'#ff562b'],[3.25,1,'#bd4aff'],[3.55,-1,'#ff492a']]){const p=(t-delay)/.85;if(p<0||p>1)continue;const a=Math.sin(Math.PI*p),x=w*(side===1?.18+.32*p:.82-.32*p),y=cy-u*.12*a;slash(x,y,u*.19,side===1?-2.5+p*2:-.7-p*2,side===1?-.2+p*2:1.6-p*2,color,a);glow(x,y,u*.12,color,a*.45);for(let i=0;i<30;i++){const q=i*2.399,r=u*.19*p*(.3+(i%9)/9);g.globalAlpha=a*(1-p);g.fillStyle=i%4?'#ffbd76':color;g.fillRect(x+Math.cos(q)*r,y+Math.sin(q)*r,2+i%3,2+i%3)}g.globalAlpha=1}
for(const hit of [2.35,3.95]){const p=(t-hit)/.65;if(p<0||p>1)continue;glow(w/2,cy,u*(.08+.22*p),'#ff9c48',(1-p)*.8);slash(w/2,cy,u*(.03+.3*p),0,Math.PI*2,'#ffc67d',(1-p)*.8)}g.globalCompositeOperation='source-over';frames++;c.dataset.frames=String(frames);raf=requestAnimationFrame(render)}
function sync(){cancelAnimationFrame(raf);raf=0;g.clearRect(0,0,w,h);const on=!document.body.classList.contains('fx-off')&&!reduced.matches;status.textContent=on?'Savaş FX: aktif':'Savaş FX: kapalı';if(on&&!document.hidden)raf=requestAnimationFrame(render)}
resize();sync();addEventListener('resize',()=>{resize();sync()});document.addEventListener('visibilitychange',sync);toggle.addEventListener('click',sync);reduced.addEventListener('change',sync);
})();

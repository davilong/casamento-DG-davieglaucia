/* ================= CONFIGURAÇÕES ================= */
const YT_ID = "jjeypEymBnw";   // ----- musica violino ----- ID do vídeo do YouTube (a parte depois de v= no link)
const AUDIO_SRC = "";     // ----- musica violino ----- ex: "violino.mp3" (vazio = acordes de cordas sintetizados)
const VOLUME_MAX = 0.6;
const LINK_SAIBA_MAIS = "https://drive.google.com/drive/folders/13d19NOB4py5gk8XdQn0gQVun6HpzZgus?usp=sharing";   // ----- link do botão SAIBA MAIS ----- ex: "https://wa.me/55..." ou link da galeria
const NUM_PETALAS = 3;          // quantidade de pétalas caindo

/* Fotos de exemplo do Unsplash (licença gratuita). Troque pelas suas no objeto FOTOS abaixo. */
const UNSPLASH = {capa:'asfXG8ShPmg',momento1:'lR--zjgQRY0',momento2:'Q6fMCXxrZkQ',momento3:'fwFuglNcxNo',banner:'2fMF45tQAaM',grid1:'jHXZZx5D-lg',grid2:'GlkkidOjKQQ',grid3:'1cc4TpwK2fE',grid4:'mVovNhvgDqM',grid5:'2fMF45tQAaM',grid6:'fwFuglNcxNo'};
const unsplashURL = id => `https://unsplash.com/photos/${id}/download?force=true&w=1600`;

/* Cole aqui o caminho/URL das fotos reais. Vazio = usa a imagem ilustrativa. */
const FOTOS = {
  capa:"",       // ----- foto capa -----
  momento1:"",   // ----- foto melhores momentos 01 -----
  momento2:"",   // ----- foto melhores momentos 02 -----
  momento3:"",   // ----- foto melhores momentos 03 -----
  banner:"",     // ----- foto banner -----
  grid1:"", grid2:"", grid3:"", grid4:"", grid5:"", grid6:""  // ----- foto grid 01 a 06 -----
};

/* ================= CENAS ILUSTRATIVAS (SVG gerado) ================= */
const OURO='#c9b48a';
const R=s=>()=>(s=s*16807%2147483647)/2147483647;
const P={
 a:(s)=>`<g transform='translate(${s})'><path d='M-9-88Q-12-40-46 0H46Q12-40 9-88Z' fill='#efe6d8'/><path d='M-12-108Q0-126 12-108Q30-60 40-4Q14-40 12-100Z' fill='#fff' opacity='.5'/><circle cy='-102' r='12' fill='#d9bfa6'/></g>`,
 o:(s)=>`<g transform='translate(${s})'><path d='M-17-90Q-20-40-16 0H16Q20-40 17-90Q0-98-17-90Z' fill='#0c0c0e' stroke='#ffe2b0' stroke-opacity='.3'/><path d='M-5-92L0-60L5-92Z' fill='#fff'/><circle cy='-104' r='12' fill='#3a2a22'/></g>`,
 c:(s)=>`<g transform='translate(${s})'><path d='M-22 0Q-22-38 0-42Q22-38 22 0Z' fill='#0d0d10' stroke='#ffe2b0' stroke-opacity='.2'/><circle cy='-56' r='13' fill='#1a1412'/></g>`
};
const flor=(x,y,s,c)=>{let t=`<g transform='translate(${x} ${y}) scale(${s})'>`;for(let i=0;i<6;i++)t+=`<ellipse cx='0' cy='-14' rx='9' ry='15' fill='${c}' opacity='.9' transform='rotate(${i*60})'/>`;return t+`<circle r='7' fill='#f7e3b5'/></g>`};
function cena(o,k){
 const r=R(k*97+7),[a,b,c]=o.p;
 let s=`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='${a}'/><stop offset='.7' stop-color='${b}'/><stop offset='1' stop-color='${a}'/></linearGradient><radialGradient id='l' cx='${o.g[0]}' cy='${o.g[1]}' r='.55'><stop offset='0' stop-color='${c}' stop-opacity='.8'/><stop offset='1' stop-color='${c}' stop-opacity='0'/></radialGradient><radialGradient id='v'><stop offset='.5' stop-color='#000' stop-opacity='0'/><stop offset='1' stop-color='#000' stop-opacity='.6'/></radialGradient><filter id='f'><feGaussianBlur stdDeviation='7'/></filter><filter id='h'><feGaussianBlur stdDeviation='2.5'/></filter></defs><rect width='1200' height='800' fill='url(#g)'/><rect width='1200' height='800' fill='url(#l)'/>`;
 for(let i=0;i<38;i++)s+=`<circle cx='${r()*1200}' cy='${r()*640}' r='${8+r()*40}' fill='${r()>.5?c:'#fff'}' opacity='${.05+r()*.2}' filter='url(#f)'/>`;
 const x=o.x||'';
 if(x.includes('arco'))s+=`<path d='M370 745V320A230 230 0 0 1 830 320V745' fill='rgba(255,236,200,.1)' stroke='${OURO}' stroke-opacity='.55' stroke-width='3'/>`;
 if(x.includes('luzes'))for(let i=0;i<24;i++)s+=`<circle cx='${i*52}' cy='${70+Math.sin(i*.6)*26}' r='5' fill='#ffe9b8' filter='url(#h)'/>`;
 s+=`<rect y='735' width='1200' height='70' fill='#000' opacity='.5'/>`;
 for(const [t,px,py,sc] of o.f||[])s+=P[t](`${px} ${py} scale(${sc})`);
 if(x.includes('aneis'))s+=`<g fill='none' stroke='${OURO}' stroke-width='10' filter='url(#h)'><circle cx='530' cy='420' r='110'/><circle cx='670' cy='420' r='110'/></g><g fill='none' stroke='#f5e6c0' stroke-width='3'><circle cx='530' cy='420' r='110'/><circle cx='670' cy='420' r='110'/></g>`;
 if(x.includes('tacas'))for(const [px,rot] of [[500,-9],[700,9]])s+=`<g transform='translate(${px} 640) rotate(${rot}) scale(2)'><path d='M-34-200H34L22-80Q0-60-22-80Z' fill='#fff' opacity='.25' stroke='#fff' stroke-opacity='.6'/><path d='M-30-140H30L21-82Q0-64-21-82Z' fill='${c}' opacity='.6'/><rect x='-2' y='-62' width='4' height='60' fill='#fff' opacity='.5'/><ellipse cy='0' rx='26' ry='5' fill='#fff' opacity='.4'/></g>`;
 if(x.includes('flores'))for(let i=0;i<20;i++)s+=flor(300+r()*600,380+r()*320,1+r()*1.6,['#f3b7b0','#fbe4dc','#e48f9a','#fff2e6'][i%4]);
 return s+`<rect width='1200' height='800' fill='url(#v)'/></svg>`;
}
const CENAS={
 capa:{p:['#120d0b','#33241b','#f0c98a'],g:[.5,.5],x:'arco luzes',f:[['o',480,740,2.3],['a',640,740,2.3]]},
 momento1:{p:['#101418','#2c3a44','#b8c8d4'],g:[.5,.45],x:'luzes',f:[['o',150,780,1.9],['a',330,780,1.9],['o',510,780,1.9],['a',690,780,1.9],['o',870,780,1.9],['a',1050,780,1.9]]},
 momento2:{p:['#1a1218','#3d2638','#f0b6a0'],g:[.5,.4],x:'luzes',f:[...Array(11)].map((_,i)=>['c',60+i*105,820-(i%3)*30,2.3-(i%2)*.2])},
 momento3:{p:['#1b1512','#5a3d2c','#f4d9a8'],g:[.5,.45],x:'arco',f:[['o',530,790,3.5],['a',690,790,3.5]]},
 banner:{p:['#14110f','#4b3a30','#e9d3ad'],g:[.3,.5],x:'luzes',f:[['o',270,790,3.4],['a',440,790,3.4]]},
 grid1:{p:['#16130f','#4a3d2a','#d9c08a'],g:[.5,.5],x:'aneis'},
 grid2:{p:['#2a2420','#7a6450','#f5e6c8'],g:[.5,.45],x:'arco flores',f:[['o',560,740,1.7],['a',650,740,1.7]]},
 grid3:{p:['#10151a','#2d4050','#cfe0ea'],g:[.5,.5],x:'tacas'},
 grid4:{p:['#1c1a1d','#4a3f4a','#e8dcd0'],g:[.5,.4],f:[['a',600,790,5]]},
 grid5:{p:['#1d1415','#5c3036','#f3b7b0'],g:[.5,.5],x:'flores'},
 grid6:{p:['#0f0d14','#2b2145','#d7b6ff'],g:[.5,.45],x:'luzes',f:[['o',520,790,2.8],['a',680,790,2.8]]}
};
document.querySelectorAll('[data-foto]').forEach((el,i)=>{
  const k=el.dataset.foto, u=FOTOS[k]||unsplashURL(UNSPLASH[k]);
  /* ilustração fica de reserva; a foto real entra assim que carregar */
  el.style.backgroundImage=`url("data:image/svg+xml;utf8,${encodeURIComponent(cena(CENAS[k],i+1))}")`;
  const im=new Image();
  im.onload=()=>{el.style.backgroundImage=`url("${im.src}")`;el.classList.add('tem-img')};
  im.src=u;
});

/* título letra a letra */
const h1=document.getElementById('h1');
h1.innerHTML=h1.textContent.split(' ').map((w,wi)=>`<em style="font-style:normal;display:inline-block;white-space:nowrap">${[...w].map((ch,i)=>`<span style="animation-delay:${.7+(wi*5+i)*.07}s">${ch}</span>`).join('')}</em>`).join(' ');

/* ================= POEIRA DOURADA (canvas) ================= */
const cv=document.getElementById('po'),cx=cv.getContext('2d');let W,H,pts=[];
function dim(){const d=Math.min(devicePixelRatio||1,2);W=cv.width=innerWidth*d;H=cv.height=innerHeight*d;pts=[...Array(innerWidth<720?45:90)].map(()=>({x:Math.random()*W,y:Math.random()*H,r:(Math.random()*2.2+.6)*d,v:(Math.random()*.25+.08)*d,o:Math.random()*6.28,a:Math.random()*.6+.2}))}
addEventListener('resize',dim);dim();
function poeira(t,p){cx.clearRect(0,0,W,H);for(const q of pts){q.y-=q.v;q.x+=Math.sin(t/1800+q.o)*.25;if(q.y<-10){q.y=H+10;q.x=Math.random()*W}
 const al=q.a*(.55+.45*Math.sin(t/700+q.o))*(1-p*.6);cx.beginPath();cx.fillStyle=`rgba(255,222,165,${al})`;cx.shadowColor='rgba(255,210,140,.8)';cx.shadowBlur=q.r*5;cx.arc(q.x,q.y-p*H*.15*q.r/3,q.r,0,6.28);cx.fill()}}

/* ================= SCROLL SUAVE ================= */
const intro=document.getElementById('intro'),veu=document.getElementById('veu'),capa=document.getElementById('capa'),tit=document.getElementById('titulo');
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=t=>t*t*(3-2*t);
let atual=scrollY,prog=0;
function frame(t){
  atual+=(scrollY-atual)*.085;                         // inércia = leveza
  const vh=innerHeight,f1=ease(clamp(atual/(vh*.95))); // véu preto -> foto
  const fim=clamp((atual-vh*.9)/(vh*.5));              // fase de saída do título
  prog=clamp(atual/intro.offsetHeight);
  veu.style.opacity=1-f1;
  capa.style.transform=`scale(${1.14-f1*.1-fim*.02}) translateY(${-atual*.035}px)`;
  capa.style.filter=`grayscale(${1-f1*.9}) brightness(${.55+f1*.5}) saturate(${.8+f1*.35})`;
  tit.style.opacity=1-ease(fim);tit.style.transform=`translateY(${-ease(fim)*60}px) scale(${1-fim*.04})`;
  poeira(t,clamp(atual/(vh*2)));
  mexerPetalas2(t);
  volume();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

/* ================= MÚSICA (inicia sozinha) ================= */
let ctx,master,audioEl,ligado=false,sint=false,wet,timer,prox=0,passo=0;
const btn=document.getElementById('som'),btnT=document.getElementById('somT');
const ACORDES=[[146.83,293.66,369.99,440],[110,277.18,329.63,440],[123.47,293.66,369.99,493.88],[92.5,277.18,369.99,440],[98,246.94,293.66,392],[146.83,293.66,369.99,440],[98,246.94,293.66,392],[110,277.18,329.63,440]];
function nota(f,t,d,v,lfoG){
  for(const dt of [-6,6]){
    const o=ctx.createOscillator(),g=ctx.createGain(),fl=ctx.createBiquadFilter();
    o.type='sawtooth';o.frequency.value=f;o.detune.value=dt;lfoG.connect(o.detune);
    fl.type='lowpass';fl.frequency.value=f>400?3200:1500;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.6);g.gain.setValueAtTime(v,t+d*.6);g.gain.linearRampToValueAtTime(0,t+d+1.2);
    o.connect(fl);fl.connect(g);g.connect(master);g.connect(wet);o.start(t);o.stop(t+d+1.4);
  }
}
function sintetizar(){
  ctx=new (window.AudioContext||window.webkitAudioContext)();
  master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
  const conv=ctx.createConvolver(),len=ctx.sampleRate*3.5,buf=ctx.createBuffer(2,len,ctx.sampleRate);
  for(let c=0;c<2;c++){const d=buf.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.4)}
  conv.buffer=buf;wet=ctx.createGain();wet.gain.value=.8;wet.connect(conv);conv.connect(master);
  const lfo=ctx.createOscillator(),lfoG=ctx.createGain();lfo.frequency.value=5.3;lfoG.gain.value=7;lfo.connect(lfoG);lfo.start();
  prox=ctx.currentTime+.1;
  const agenda=()=>{while(prox<ctx.currentTime+6){
    const ch=ACORDES[passo%ACORDES.length];
    nota(ch[0],prox,4.2,.08,lfoG);nota(ch[1],prox,4,.03,lfoG);
    [1,2,3,2].forEach((n,i)=>nota(ch[n]*2,prox+i*.9,2.2,.05,lfoG));
    prox+=3.6;passo++}};
  agenda();timer=setInterval(agenda,1000);sint=true;
}
let yt,ytPronto=false,ytFalhou=false,pendente=false,vUlt=-1;
function carregarYT(){
  window.onYouTubeIframeAPIReady=()=>{
    yt=new YT.Player('yt',{width:'200',height:'200',videoId:YT_ID,
      playerVars:{autoplay:1,mute:1,controls:0,loop:1,playlist:YT_ID,playsinline:1,rel:0,disablekb:1,fs:0,modestbranding:1},
      events:{
        onReady:e=>{ytPronto=true;e.target.mute();e.target.playVideo();if(pendente)ligar()},
        onStateChange:e=>{if(e.data===YT.PlayerState.ENDED)e.target.playVideo()},
        onError:()=>{ytFalhou=true;if(pendente||ligado)ligar()}   // vídeo bloqueado p/ incorporar -> usa som sintetizado
      }});
  };
  const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';document.head.appendChild(s);
  setTimeout(()=>{if(!ytPronto){ytFalhou=true;if(pendente)ligar()}},6000); // sem internet/YouTube bloqueado
}
const usaYT=()=>YT_ID&&!ytFalhou;
function volume(){
  if(!ligado)return;const v=VOLUME_MAX*Math.pow(prog,1.1)+.04; // sobe com o scroll
  if(usaYT()&&ytPronto){const n=Math.round(clamp(v)*100);if(n!==vUlt){vUlt=n;yt.setVolume(n)}}
  else if(sint)master.gain.setTargetAtTime(v,ctx.currentTime,.2);
  else if(audioEl)audioEl.volume=clamp(v);
}
function marcar(on){ligado=on;btn.classList.toggle('on',on);btnT.textContent=on?'Som ligado':'Ativar som'}
async function ligar(on){
  try{
    if(usaYT()){if(!ytPronto)throw 0;yt.unMute();yt.playVideo();marcar(true);vUlt=-1;volume();return}
    if(AUDIO_SRC){audioEl=audioEl||Object.assign(new Audio(AUDIO_SRC),{loop:true,volume:0});await audioEl.play()}
    else{if(!ctx)sintetizar();await ctx.resume();if(ctx.state!=='running')throw 0}
    marcar(true);
  }catch(e){marcar(false)}
}
function desligar(){pendente=false;marcar(false);if(yt&&ytPronto)yt.pauseVideo();if(audioEl)audioEl.pause();if(ctx)ctx.suspend()}
btn.addEventListener('click',e=>{e.stopPropagation();if(ligado)desligar();else{pendente=true;ligar()}});
/* 1) toca ao abrir (mudo, o navegador exige) · 2) no 1º toque/clique/tecla liga o som */
if(YT_ID)carregarYT();
ligar();
const gestos=['pointerdown','pointerup','touchstart','touchend','click','keydown'];
function primeiro(e){if(btn.contains(e.target))return;pendente=true;ligar().then(()=>{if(ligado)gestos.forEach(g=>removeEventListener(g,primeiro,true))})}
gestos.forEach(g=>addEventListener(g,primeiro,true));

const t0=performance.now();

/* ================= PÉTALAS FLUIDAS ================= */
/* caem sozinhas o tempo todo (não dependem do scroll); o scroll só dá um empurrão suave */
const P2=[...Array(NUM_PETALAS)].map((_,i)=>{const e=document.createElement('div');e.className='petala';document.body.appendChild(e);
  return{e,y:-90-i*260,x0:.15+Math.random()*.7,ph:Math.random()*6.28,v:55+Math.random()*30,dp:Math.random()*6.28,rot:Math.random()*360,s:.85+Math.random()*.3}});
let tAnt=0,sAnt=scrollY,vs=0;
function mexerPetalas2(t){
  const dt=Math.min((t-(tAnt||t))/1000,.05);tAnt=t;
  vs+=((scrollY-sAnt)-vs)*.07;sAnt=scrollY;            // velocidade do scroll, suavizada
  const el=(t-t0)/1000,H=innerHeight,W=innerWidth;
  P2.forEach(p=>{
    p.y+=p.v*dt+vs*.4;                                  // queda contínua + empurrão do scroll
    if(p.y>H+90){p.y=-90;p.x0=.15+Math.random()*.7}
    if(p.y<-160){p.y=H+60}
    p.ph+=dt*.9;p.rot+=dt*14;
    const x=W*p.x0+Math.sin(p.ph)*W*.09+Math.sin(p.ph*.37+1)*W*.06;   // balanço em duas ondas
    const d=.5+.5*Math.sin(el*.35+p.dp);                // 0 = longe, 1 = colada na tela
    p.e.style.filter=`blur(${(Math.pow(d,1.6)*9).toFixed(1)}px)`;
    p.e.style.opacity=Math.min(el/1.5,1)*(1-d*.2);
    p.e.style.transform=`perspective(600px) translate3d(${x.toFixed(1)}px,${p.y.toFixed(1)}px,0) rotate(${(p.rot+Math.sin(p.ph*1.1)*28).toFixed(1)}deg) rotateX(${(Math.sin(p.ph*1.3)*62).toFixed(1)}deg) rotateY(${(Math.cos(p.ph*.9)*52).toFixed(1)}deg) scale(${(p.s*(.75+d*1.1)).toFixed(3)})`;
  });
}

/* ================= LINK SAIBA MAIS ================= */
const bs=document.getElementById('saiba');
if(LINK_SAIBA_MAIS)bs.href=LINK_SAIBA_MAIS;else bs.addEventListener('click',e=>e.preventDefault());

/* ================= REVELAR ================= */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rev').forEach((el,i)=>{el.style.transitionDelay=(i%3)*.14+'s';io.observe(el)});

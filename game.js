// ════════════════════════════════════════════════════════
// AUDIO
// ════════════════════════════════════════════════════════
let audioCtx=null;
function getAudio(){if(!audioCtx)audioCtx=new(window.AudioContext||window.webkitAudioContext)();return audioCtx;}
function playTone(freq,type,dur,vol=0.3,fEnd=null){
  const ac=getAudio(),o=ac.createOscillator(),g=ac.createGain();
  o.connect(g);g.connect(ac.destination);o.type=type;
  o.frequency.setValueAtTime(freq,ac.currentTime);
  if(fEnd)o.frequency.exponentialRampToValueAtTime(fEnd,ac.currentTime+dur);
  g.gain.setValueAtTime(vol,ac.currentTime);g.gain.exponentialRampToValueAtTime(0.001,ac.currentTime+dur);
  o.start(ac.currentTime);o.stop(ac.currentTime+dur);
}
function playNoise(dur,vol=0.15,hi=200){
  const ac=getAudio(),buf=ac.createBuffer(1,ac.sampleRate*dur,ac.sampleRate);
  const d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1);
  const src=ac.createBufferSource();src.buffer=buf;
  const f=ac.createBiquadFilter();f.type='highpass';f.frequency.value=hi;
  const g=ac.createGain();g.gain.setValueAtTime(vol,ac.currentTime);g.gain.exponentialRampToValueAtTime(0.001,ac.currentTime+dur);
  src.connect(f);f.connect(g);g.connect(ac.destination);src.start();src.stop(ac.currentTime+dur);
}
let engOsc=null,engGain=null;
function startEngine(){
  const ac=getAudio();if(engOsc){try{engOsc.stop();}catch(e){}}
  engOsc=ac.createOscillator();engGain=ac.createGain();
  const dist=ac.createWaveShaper();const cv=new Float32Array(256);
  for(let i=0;i<256;i++){const x=i*2/256-1;cv[i]=x*(Math.abs(x)+0.3)/(x*x+0.3+1);}
  dist.curve=cv;engOsc.type='sawtooth';engOsc.frequency.setValueAtTime(55,ac.currentTime);
  engGain.gain.setValueAtTime(0.08,ac.currentTime);engOsc.connect(dist);dist.connect(engGain);engGain.connect(ac.destination);engOsc.start();
}
function updateEngine(spd){
  if(!engOsc||!engGain)return;const ac=getAudio();
  engOsc.frequency.setTargetAtTime(50+spd*3.5,ac.currentTime,0.1);
  engGain.gain.setTargetAtTime(0.07+spd*0.002,ac.currentTime,0.1);
}
function stopEngine(){if(engOsc){try{engOsc.stop();}catch(e){}engOsc=null;}}
let rainSrc=null,rainGain=null;
function startRain(vol){
  const ac=getAudio();if(rainSrc){try{rainSrc.stop();}catch(e){}}
  const buf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=buf.getChannelData(0);
  for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1);
  rainSrc=ac.createBufferSource();rainSrc.buffer=buf;rainSrc.loop=true;
  const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=1200;f.Q.value=0.5;
  rainGain=ac.createGain();rainGain.gain.setValueAtTime(vol,ac.currentTime);
  rainSrc.connect(f);f.connect(rainGain);rainGain.connect(ac.destination);rainSrc.start();
}
function stopRain(){if(rainSrc){try{rainSrc.stop();}catch(e){}rainSrc=null;}}
function setRainVol(v){if(rainGain)rainGain.gain.setTargetAtTime(v,getAudio().currentTime,0.5);}
function playThunder(){
  playTone(40,'sawtooth',0.6,0.5,25);playNoise(0.8,0.4,30);
  setTimeout(()=>playNoise(0.5,0.2,20),300);
}
const SND={
  CHEETAH:()=>{playTone(300,'sawtooth',0.08,0.25,800);setTimeout(()=>playTone(600,'sawtooth',0.12,0.2,200),80);},
  LION:()=>{playTone(80,'sawtooth',0.4,0.35,55);playNoise(0.3,0.2,80);},
  RHINO:()=>{playTone(60,'sawtooth',0.5,0.4,45);playNoise(0.4,0.25,50);},
  OSTRICH:()=>{playTone(500,'sine',0.05,0.2,300);setTimeout(()=>playTone(400,'sine',0.08,0.2,250),60);},
  KANGAROO:()=>{playTone(200,'square',0.1,0.2,100);playNoise(0.1,0.1,400);},
  WOLF:()=>{playTone(350,'sawtooth',0.3,0.25,600);setTimeout(()=>playTone(500,'sawtooth',0.3,0.2,300),150);},
  BEAR:()=>{playTone(70,'sawtooth',0.45,0.4,50);playNoise(0.35,0.25,60);},
  TIGER:()=>{playTone(120,'sawtooth',0.15,0.3,350);setTimeout(()=>playTone(90,'sawtooth',0.25,0.3,60),150);},
  MONKEY:()=>{playTone(600,'square',0.05,0.2,900);setTimeout(()=>playTone(800,'square',0.06,0.2,600),80);},
  CROC:()=>{playNoise(0.2,0.3,80);playTone(100,'sawtooth',0.15,0.2,70);},
  CAR:()=>{playTone(200,'square',0.08,0.2,150);playNoise(0.1,0.1,300);},
  BUS:()=>{playTone(120,'square',0.12,0.25,100);playNoise(0.15,0.15,200);},
};
function playAnimalSound(n){const f=SND[n];if(f)f();}
function playTRexRoar(){
  playTone(55,'sawtooth',0.8,0.5,40);playTone(110,'sawtooth',0.6,0.3,80);playNoise(0.6,0.3,60);
  setTimeout(()=>playTone(80,'sawtooth',0.5,0.4,50),200);setTimeout(()=>playNoise(0.4,0.2,40),400);
}
function playCoin(){playTone(880,'sine',0.08,0.2,1200);}
function playJump(){playTone(300,'sine',0.12,0.15,500);}
function playHit(){playNoise(0.2,0.3,100);playTone(150,'square',0.15,0.2,80);}

// ════════════════════════════════════════════════════════
// BACKGROUND MUSIC
// ════════════════════════════════════════════════════════
let bgNodes=[];
function stopBGMusic(){
  bgNodes.forEach(n=>{try{n.stop();}catch(e){}});bgNodes=[];
}
let bgStarted=false;
function startBGMusic(){
  if(bgStarted)return;bgStarted=true;
  const ac=getAudio();
  const masterGain=ac.createGain();masterGain.gain.setValueAtTime(0.75,ac.currentTime);
  masterGain.connect(ac.destination);
  const comp=ac.createDynamicsCompressor();comp.threshold.value=-6;comp.knee.value=3;comp.ratio.value=6;
  comp.connect(masterGain);
  const BPM=160;
  const step=60/BPM/4;
  const BAR=step*16;
  const loopLen=BAR*2;
  function schedulePattern(startT){
    for(let b=0;b<8;b++){
      const t=startT+b*step*4;
      const kosc=ac.createOscillator(),kg=ac.createGain();
      kosc.type='sine';kosc.frequency.setValueAtTime(160,t);kosc.frequency.exponentialRampToValueAtTime(30,t+0.08);
      kg.gain.setValueAtTime(0.9,t);kg.gain.exponentialRampToValueAtTime(0.001,t+0.15);
      kosc.connect(kg);kg.connect(comp);kosc.start(t);kosc.stop(t+0.2);bgNodes.push(kosc);
    }
    for(let b of[1,3,5,7]){
      const t=startT+b*step*4;
      const sbuf=ac.createBuffer(1,ac.sampleRate*0.12,ac.sampleRate);
      const sd=sbuf.getChannelData(0);for(let i=0;i<sd.length;i++)sd[i]=(Math.random()*2-1);
      const ssrc=ac.createBufferSource();ssrc.buffer=sbuf;
      const sf=ac.createBiquadFilter();sf.type='bandpass';sf.frequency.value=2000;sf.Q.value=0.8;
      const sg=ac.createGain();sg.gain.setValueAtTime(0.45,t);sg.gain.exponentialRampToValueAtTime(0.001,t+0.12);
      ssrc.connect(sf);sf.connect(sg);sg.connect(comp);ssrc.start(t);bgNodes.push(ssrc);
    }
    for(let h=0;h<32;h++){
      const t=startT+h*step;
      const hbuf=ac.createBuffer(1,ac.sampleRate*0.04,ac.sampleRate);
      const hd=hbuf.getChannelData(0);for(let i=0;i<hd.length;i++)hd[i]=(Math.random()*2-1);
      const hsrc=ac.createBufferSource();hsrc.buffer=hbuf;
      const hf=ac.createBiquadFilter();hf.type='highpass';hf.frequency.value=8000;
      const hg=ac.createGain();const v=h%4===0?0.25:h%2===0?0.15:0.07;
      hg.gain.setValueAtTime(v,t);hg.gain.exponentialRampToValueAtTime(0.001,t+0.04);
      hsrc.connect(hf);hf.connect(hg);hg.connect(comp);hsrc.start(t);bgNodes.push(hsrc);
    }
    const bassSeq=[55,55,62,60,58,55,57,58, 55,55,62,60,63,60,58,55];
    bassSeq.forEach((note,i)=>{
      const t=startT+i*step*2;
      const bosc=ac.createOscillator(),bg=ac.createGain();
      bosc.type='sawtooth';bosc.frequency.setValueAtTime(note,t);
      const bf=ac.createBiquadFilter();bf.type='lowpass';bf.frequency.value=300;
      bg.gain.setValueAtTime(0.35,t);bg.gain.exponentialRampToValueAtTime(0.001,t+step*2-0.01);
      bosc.connect(bf);bf.connect(bg);bg.connect(comp);bosc.start(t);bosc.stop(t+step*2);bgNodes.push(bosc);
    });
    const leadSeq=[220,0,261,0,196,220,0,174, 220,0,261,311,294,0,220,0];
    leadSeq.forEach((note,i)=>{
      if(note===0)return;
      const t=startT+i*step*2;
      const losc=ac.createOscillator(),lg=ac.createGain();
      losc.type='square';losc.frequency.setValueAtTime(note,t);
      const lf=ac.createBiquadFilter();lf.type='lowpass';lf.frequency.value=1200;
      lg.gain.setValueAtTime(0.12,t);lg.gain.exponentialRampToValueAtTime(0.001,t+step*2-0.02);
      losc.connect(lf);lf.connect(lg);lg.connect(comp);losc.start(t);losc.stop(t+step*2);bgNodes.push(losc);
    });
    const padNotes=[110,131,165];
    padNotes.forEach(note=>{
      const posc=ac.createOscillator(),pg=ac.createGain();
      posc.type='sawtooth';posc.frequency.setValueAtTime(note,startT);
      const pf=ac.createBiquadFilter();pf.type='lowpass';pf.frequency.value=600;
      pg.gain.setValueAtTime(0.0,startT);pg.gain.linearRampToValueAtTime(0.06,startT+0.05);
      pg.gain.setValueAtTime(0.06,startT+loopLen-0.05);pg.gain.linearRampToValueAtTime(0.0,startT+loopLen);
      posc.connect(pf);pf.connect(pg);pg.connect(comp);posc.start(startT);posc.stop(startT+loopLen);bgNodes.push(posc);
    });
  }
  let nextLoopTime=ac.currentTime+0.05;
  const PRELOAD=0.1;
  function schedulerLoop(){
    if(!bgStarted)return;
    const ac2=getAudio();
    while(nextLoopTime<ac2.currentTime+PRELOAD+loopLen){
      schedulePattern(nextLoopTime);
      nextLoopTime+=loopLen;
    }
    setTimeout(schedulerLoop,loopLen*500);
  }
  schedulerLoop();
  bgNodes._master=masterGain;
}
function stopBGMusicFull(){
  bgStarted=false;stopBGMusic();
}
function updateBGMusicIntensity(trexDist){
  if(!bgStarted)return;
  const ac=getAudio();
  const intensity=Math.max(0,Math.min(1,(10-trexDist)/10));
  if(bgNodes._master){
    const targetVol=0.65+intensity*0.35;
    bgNodes._master.gain.setTargetAtTime(targetVol,ac.currentTime,0.5);
  }
}

// ════════════════════════════════════════════════════════
// RENDERER + SCENE
// ════════════════════════════════════════════════════════
const canvas=document.getElementById('c');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.setSize(innerWidth,innerHeight);
const scene=new THREE.Scene();
scene.fog=new THREE.Fog(0x7a5a14,35,130);
scene.background=new THREE.Color(0xb87030);
const camera=new THREE.PerspectiveCamera(60,innerWidth/innerHeight,0.1,200);
camera.position.set(0,5,11);camera.lookAt(0,1,0);
window.addEventListener('resize',()=>{renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();});

const ambLight=new THREE.AmbientLight(0xddaa66,0.7);scene.add(ambLight);
const sun=new THREE.DirectionalLight(0xffcc80,1.4);sun.position.set(15,30,10);sun.castShadow=true;
sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-25;sun.shadow.camera.right=25;sun.shadow.camera.top=25;sun.shadow.camera.bottom=-25;sun.shadow.camera.far=80;scene.add(sun);
const fill=new THREE.DirectionalLight(0xff7722,0.2);fill.position.set(-10,5,-5);scene.add(fill);

const skyU={top:{value:new THREE.Color(0.15,0.28,0.55)},bot:{value:new THREE.Color(0.82,0.48,0.15)}};
const skyMesh=new THREE.Mesh(new THREE.SphereGeometry(150,16,8),new THREE.ShaderMaterial({
  side:THREE.BackSide,uniforms:skyU,
  vertexShader:`varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
  fragmentShader:`uniform vec3 top,bot;varying vec3 vP;void main(){float t=clamp((vP.y+10.)/80.,0.,1.);gl_FragColor=vec4(mix(bot,top,t),1.0);}`
}));scene.add(skyMesh);

// ════════════════════════════════════════════════════════
// BIOME / WEATHER DEFINITIONS
// ════════════════════════════════════════════════════════
const BIOMES={
  savanna: {name:'SAVANNA', ground:0xc09050,side:0x6a8820,edge:0x9a7030,fog:0x7a5a14,dust:0xbb8844,skyT:[0.15,0.28,0.55],skyB:[0.82,0.48,0.15]},
  tundra:  {name:'TUNDRA',  ground:0xdde0ee,side:0xaabbcc,edge:0xbbbbcc,fog:0x99aacc,dust:0xccddee,skyT:[0.55,0.65,0.80],skyB:[0.85,0.90,0.98]},
  jungle:  {name:'JUNGLE',  ground:0x3a5a20,side:0x2a4a18,edge:0x2a4018,fog:0x1a3010,dust:0x446622,skyT:[0.05,0.18,0.08],skyB:[0.12,0.35,0.10]},
  city:    {name:'CITY',    ground:0x444455,side:0x333344,edge:0x555566,fog:0x223344,dust:0x888899,skyT:[0.08,0.10,0.18],skyB:[0.25,0.30,0.45]},
  desert:  {name:'DISYERTO',ground:0xe8c87a,side:0xd4a84a,edge:0xc89840,fog:0xc8a050,dust:0xddbb66,skyT:[0.28,0.38,0.72],skyB:[0.98,0.82,0.38]},
  volcano: {name:'BULKAN',  ground:0x3a2010,side:0x1a0a00,edge:0x5a2810,fog:0x2a1008,dust:0xff4400,skyT:[0.10,0.04,0.02],skyB:[0.55,0.18,0.02]},
  arctic:  {name:'ARKTIKO', ground:0xeef4ff,side:0xc8ddf0,edge:0xd8ecff,fog:0xb0cce8,dust:0xddeeff,skyT:[0.60,0.75,0.95],skyB:[0.92,0.96,1.00]},
  swamp:   {name:'PALANAS', ground:0x3a4a20,side:0x2a3a14,edge:0x1e3010,fog:0x1a2808,dust:0x5a6a30,skyT:[0.08,0.12,0.06],skyB:[0.28,0.38,0.14]},
  neon:    {name:'NEON',    ground:0x0a0a1a,side:0x080810,edge:0x220a44,fog:0x0a0020,dust:0xff00ff,skyT:[0.02,0.00,0.10],skyB:[0.08,0.00,0.22]},
  canyon:  {name:'KANYON',  ground:0x9a5030,side:0x7a3818,edge:0xb86038,fog:0x7a4020,dust:0xcc7050,skyT:[0.18,0.22,0.55],skyB:[0.88,0.58,0.28]},
  ocean:   {name:'DAGAT',   ground:0x1a5a8a,side:0x0a3a6a,edge:0x2a7aaa,fog:0x0a2a4a,dust:0x88ccff,skyT:[0.08,0.28,0.72],skyB:[0.20,0.55,0.88]},
  lava:    {name:'APOY',    ground:0x4a1000,side:0x280800,edge:0x7a2000,fog:0x200800,dust:0xff6600,skyT:[0.12,0.02,0.00],skyB:[0.70,0.18,0.00]},
  forest:  {name:'GUBAT',   ground:0x2a5a18,side:0x1a4010,edge:0x204c14,fog:0x0e2808,dust:0x3a6a20,skyT:[0.04,0.14,0.06],skyB:[0.10,0.28,0.08]},
  ruins:   {name:'GUHO',    ground:0x887060,side:0x665040,edge:0x998070,fog:0x554838,dust:0xaa9080,skyT:[0.22,0.18,0.28],skyB:[0.60,0.52,0.40]},
};
const WEATHERS={
  day:    {name:'ARAW',   aCol:0xddaa66,aInt:0.7, sCol:0xffcc80,sInt:1.4,fCol:0xff7722,fInt:0.2,fogD:130,rain:0},
  sunset: {name:'SUNSET', aCol:0xff9966,aInt:0.6, sCol:0xff6622,sInt:1.1,fCol:0xff4400,fInt:0.3,fogD:100,rain:0, skyT:[0.12,0.08,0.18],skyB:[0.98,0.45,0.08]},
  night:  {name:'GABI',   aCol:0x223355,aInt:0.4, sCol:0x4455aa,sInt:0.5,fCol:0x112244,fInt:0.1,fogD:60, rain:0, skyT:[0.02,0.03,0.10],skyB:[0.04,0.06,0.15]},
  rain:   {name:'ULAN',  aCol:0x778899,aInt:0.5, sCol:0x8899aa,sInt:0.6,fCol:0x445566,fInt:0.1,fogD:55, rain:0.18,skyT:[0.18,0.22,0.28],skyB:[0.40,0.45,0.50]},
  thunder:{name:'KULOG', aCol:0x445566,aInt:0.4, sCol:0x667788,sInt:0.4,fCol:0x223344,fInt:0.1,fogD:45, rain:0.28,skyT:[0.08,0.10,0.14],skyB:[0.20,0.24,0.30]},
};

let curBiome='savanna',curWeather='day',thunderTimer=4;
const rainParts=[];
const BIOME_ORDER=['savanna','tundra','jungle','city','desert','volcano','arctic','swamp','neon','canyon','ocean','lava','forest','ruins'];
const WEATHER_ORDER=['day','sunset','night','rain','thunder'];
let biomeIdx=0,weatherIdx=0;
let nextBiomeKm=1, weatherTimer=20;
let notifyTimer=0;

function showNotify(txt){
  const el=document.getElementById('env-notify');
  el.textContent=txt;el.style.opacity='1';
  clearTimeout(el._t);el._t=setTimeout(()=>el.style.opacity='0',2200);
}

function needsHeadlight(){return curWeather==='night'||curWeather==='rain'||curWeather==='thunder';}
function updateHeadlight(){
  if(!player||!player.userData.headLight)return;
  const hl=player.userData.headLight;
  const hl2=player.userData.headLight2;
  if(needsHeadlight()||curPOV==='first'){
    const t=performance.now()/1000;
    const flicker=0.97+Math.sin(t*11)*0.03;
    hl.intensity=4.5*flicker;
    hl.distance=55;
    if(hl2){hl2.intensity=3.2*flicker;hl2.distance=18;}
  } else {
    hl.intensity=0;
    if(hl2)hl2.intensity=0;
  }
}

function updateEnvLine(){
  const el=document.getElementById('env-line');
  if(el)el.textContent=BIOMES[curBiome].name+' · '+WEATHERS[curWeather].name;
}

function applyWeather(wk){
  const w=WEATHERS[wk];
  ambLight.color.setHex(w.aCol);ambLight.intensity=w.aInt;
  sun.color.setHex(w.sCol);sun.intensity=w.sInt;
  fill.color.setHex(w.fCol);fill.intensity=w.fInt;
  scene.fog.far=w.fogD;
  const b=BIOMES[curBiome];
  skyU.top.value.setRGB(...(w.skyT||b.skyT));
  skyU.bot.value.setRGB(...(w.skyB||b.skyB));
  const hasRain=(wk==='rain'||wk==='thunder');
  if(hasRain&&!rainSrc)startRain(w.rain);
  else if(!hasRain)stopRain();
  else setRainVol(w.rain);
  curWeather=wk;
  updateEnvLine();
  updateHeadlight();
}

function applyBiome(bk){
  const b=BIOMES[bk];
  groundTiles.forEach(gt=>{
    if(gt.children[0])gt.children[0].material.color.setHex(b.ground);
    if(gt.children[1])gt.children[1].material.color.setHex(b.edge);
    if(gt.children[2])gt.children[2].material.color.setHex(b.edge);
    if(gt.children[3])gt.children[3].material.color.setHex(b.side);
    if(gt.children[4])gt.children[4].material.color.setHex(b.side);
  });
  scene.fog.color.setHex(b.fog);scene.background.setHex(b.fog);
  const w=WEATHERS[curWeather];
  skyU.top.value.setRGB(...(w.skyT||b.skyT));
  skyU.bot.value.setRGB(...(w.skyB||b.skyB));
  sceneryPool.forEach(s=>scene.remove(s));sceneryPool.length=0;
  buildScenery(bk);
  curBiome=bk;
  updateEnvLine();
}

// ════════════════════════════════════════════════════════
// TRANSITION SYSTEM
// ════════════════════════════════════════════════════════
let transitionActive=false;
function playTransitionSound(isWeather){
  if(isWeather){
    playNoise(0.5,0.25,300);
    setTimeout(()=>playTone(660,'sine',0.12,0.2,880),200);
    setTimeout(()=>playTone(880,'sine',0.1,0.15,1200),350);
  } else {
    playTone(80,'sawtooth',0.3,0.3,50);playNoise(0.4,0.2,60);
    setTimeout(()=>playTone(440,'sine',0.1,0.2,660),250);
    setTimeout(()=>playTone(550,'sine',0.08,0.15,800),400);
  }
}

function doTransition(label,color,bgColor,callback){
  if(transitionActive)return;
  transitionActive=true;
  const el=document.getElementById('transition');
  const lbl=document.getElementById('transition-label');
  lbl.textContent=label;
  lbl.style.color=color;
  el.style.background=bgColor;
  el.style.transition='opacity 0.25s';
  el.style.opacity='1';
  lbl.style.transform='scale(1.05)';
  setTimeout(()=>{
    callback();
    lbl.style.transform='scale(1)';
  },260);
  setTimeout(()=>{
    el.style.transition='opacity 0.35s';
    el.style.opacity='0';
    transitionActive=false;
  },650);
}

function autoRotateBiome(){
  biomeIdx=(biomeIdx+1)%BIOME_ORDER.length;
  const bk=BIOME_ORDER[biomeIdx];
  const b=BIOMES[bk];
  const colors={savanna:'#ffcc44',tundra:'#aaddff',jungle:'#88ff88',city:'#aaaaff',desert:'#ffdd66',volcano:'#ff6622',arctic:'#cceeff',swamp:'#88aa44',neon:'#ff44ff',canyon:'#ff8844',ocean:'#44aaff',lava:'#ff4400',forest:'#44cc44',ruins:'#ccbb88'};
  const bgs={savanna:'rgba(180,120,0,0.85)',tundra:'rgba(40,80,140,0.85)',jungle:'rgba(10,60,10,0.85)',city:'rgba(20,20,50,0.85)',desert:'rgba(160,120,20,0.85)',volcano:'rgba(80,20,0,0.9)',arctic:'rgba(60,100,160,0.85)',swamp:'rgba(20,40,10,0.88)',neon:'rgba(30,0,60,0.92)',canyon:'rgba(100,40,10,0.87)',ocean:'rgba(5,40,80,0.88)',lava:'rgba(80,10,0,0.92)',forest:'rgba(10,50,5,0.88)',ruins:'rgba(60,45,30,0.87)'};
  playTransitionSound(false);
  doTransition(b.name,colors[bk]||'#fff',bgs[bk]||'rgba(0,0,0,0.85)',()=>{
    applyBiome(bk);
  });
  showNotify('>> '+b.name);
  nextBiomeKm=Math.floor(distanceM/1000)+1;
}

function autoRotateWeather(){
  weatherIdx=(weatherIdx+1)%WEATHER_ORDER.length;
  const wk=WEATHER_ORDER[weatherIdx];
  const w=WEATHERS[wk];
  const wColors={day:'#ffee88',sunset:'#ff8844',night:'#8899ff',rain:'#88aacc',thunder:'#ccaaff'};
  const wBgs={day:'rgba(180,140,0,0.8)',sunset:'rgba(160,60,0,0.85)',night:'rgba(5,5,30,0.9)',rain:'rgba(30,50,80,0.85)',thunder:'rgba(20,10,50,0.9)'};
  playTransitionSound(true);
  doTransition(w.name,wColors[wk]||'#fff',wBgs[wk]||'rgba(0,0,0,0.85)',()=>{
    applyWeather(wk);
  });
  showNotify(w.name);
}

// ════════════════════════════════════════════════════════
// GROUND TILES
// ════════════════════════════════════════════════════════
const TILE_LEN=50,NUM_TILES=4;
const groundTiles=[];
const dustPool=[];

function spawnDust(x,z){
  const col=BIOMES[curBiome].dust;
  for(let i=0;i<3;i++){
    const d=new THREE.Mesh(new THREE.SphereGeometry(0.1+Math.random()*0.1,4,4),new THREE.MeshBasicMaterial({color:col,transparent:true}));
    d.position.set(x+(Math.random()-0.5)*0.6,0.1,z+(Math.random()-0.5)*0.3);
    d.userData.v=new THREE.Vector3((Math.random()-0.5)*2,Math.random()*1.5+0.5,(Math.random()-0.5)*2);
    d.userData.life=0.9;scene.add(d);dustPool.push(d);
  }
}
function makeTile(z){
  const g=new THREE.Group();const b=BIOMES[curBiome];
  const p=new THREE.Mesh(new THREE.PlaneGeometry(10,TILE_LEN),new THREE.MeshLambertMaterial({color:b.ground}));
  p.rotation.set(-Math.PI/2,0,0);p.receiveShadow=true;g.add(p);
  for(let s of[-1,1]){const e=new THREE.Mesh(new THREE.PlaneGeometry(1.8,TILE_LEN),new THREE.MeshLambertMaterial({color:b.edge}));e.rotation.set(-Math.PI/2,0,0);e.position.set(s*5.9,0.001,0);g.add(e);}
  for(let s of[-1,1]){const gs=new THREE.Mesh(new THREE.PlaneGeometry(22,TILE_LEN),new THREE.MeshLambertMaterial({color:b.side}));gs.rotation.set(-Math.PI/2,0,0);gs.position.set(s*18,0.001,0);g.add(gs);}
  for(let s of[-1,1])for(let i=0;i<6;i++){const t=new THREE.Mesh(new THREE.PlaneGeometry(0.18,3.5),new THREE.MeshBasicMaterial({color:b.edge}));t.rotation.set(-Math.PI/2,0,0);t.position.set(s*1.8,0.002,-TILE_LEN/2+4+i*8);g.add(t);}
  for(let i=0;i<8;i++){const peb=new THREE.Mesh(new THREE.DodecahedronGeometry(0.07+Math.random()*0.09,0),new THREE.MeshLambertMaterial({color:0x998866}));peb.position.set((Math.random()-0.5)*8,0.05,(Math.random()-0.5)*TILE_LEN);peb.rotation.set(Math.random(),Math.random(),Math.random());g.add(peb);}
  g.position.z=z;scene.add(g);return g;
}
for(let i=0;i<NUM_TILES;i++)groundTiles.push(makeTile(5-i*TILE_LEN));

// ════════════════════════════════════════════════════════
// SCENERY
// ════════════════════════════════════════════════════════
const sceneryPool=[];
function mkAcacia(x,z){
  const g=new THREE.Group();const h=3+Math.random()*2.5;
  const tr=new THREE.Mesh(new THREE.CylinderGeometry(0.11,0.2,h,7),new THREE.MeshLambertMaterial({color:0x4a2e10}));tr.position.y=h/2;tr.castShadow=true;g.add(tr);
  const tp=new THREE.Mesh(new THREE.CylinderGeometry(1.9+Math.random(),0.25,0.55,9),new THREE.MeshLambertMaterial({color:new THREE.Color(0.2+Math.random()*0.08,0.42+Math.random()*0.1,0.05)}));tp.position.y=h+0.28;tp.castShadow=true;g.add(tp);
  g.position.set(x,0,z);scene.add(g);return g;
}
function mkRock(x,z,c=0x887766){
  const g=new THREE.Group();const r=new THREE.Mesh(new THREE.DodecahedronGeometry(0.45+Math.random()*0.55,0),new THREE.MeshLambertMaterial({color:c}));r.scale.y=0.65;r.position.y=0.28;r.castShadow=true;g.add(r);g.position.set(x,0,z);scene.add(g);return g;
}
function mkGrass(x,z){
  const g=new THREE.Group();
  for(let i=0;i<6;i++){const b=new THREE.Mesh(new THREE.ConeGeometry(0.05,0.55+Math.random()*0.4,4),new THREE.MeshLambertMaterial({color:new THREE.Color(0.38+Math.random()*0.18,0.52+Math.random()*0.18,0.04)}));b.position.set((Math.random()-0.5)*0.45,0.28,(Math.random()-0.5)*0.45);b.rotation.set(0,0,(Math.random()-0.5)*0.35);g.add(b);}
  g.position.set(x,0,z);scene.add(g);return g;
}
function mkPine(x,z){
  const g=new THREE.Group();const h=4+Math.random()*2;
  const tr=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.18,h*0.4,6),new THREE.MeshLambertMaterial({color:0x5a3a18}));tr.position.y=h*0.2;g.add(tr);
  for(let i=0;i<3;i++){const t=new THREE.Mesh(new THREE.ConeGeometry(1.2-i*0.3,1.2,8),new THREE.MeshLambertMaterial({color:new THREE.Color(0.1,0.3+i*0.05,0.1)}));t.position.y=h*0.3+i*0.9;t.castShadow=true;g.add(t);}
  const sn=new THREE.Mesh(new THREE.ConeGeometry(0.65,0.6,8),new THREE.MeshLambertMaterial({color:0xeeeeff}));sn.position.y=h*0.3+2*0.9+0.5;g.add(sn);
  g.position.set(x,0,z);scene.add(g);return g;
}
function mkSnow(x,z){
  const g=new THREE.Group();
  for(let i=0;i<4;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(0.15+Math.random()*0.2,6,5),new THREE.MeshLambertMaterial({color:0xddeeff}));s.position.set((Math.random()-0.5)*0.5,0.15,(Math.random()-0.5)*0.5);g.add(s);}
  g.position.set(x,0,z);scene.add(g);return g;
}
function mkJungleTree(x,z){
  const g=new THREE.Group();const h=5+Math.random()*3;
  const tr=new THREE.Mesh(new THREE.CylinderGeometry(0.15,0.25,h,7),new THREE.MeshLambertMaterial({color:0x2a1a08}));tr.position.y=h/2;tr.castShadow=true;g.add(tr);
  for(let i=0;i<3;i++){const lf=new THREE.Mesh(new THREE.SphereGeometry(1.2+Math.random()*0.8,7,6),new THREE.MeshLambertMaterial({color:new THREE.Color(0.05+Math.random()*0.05,0.3+Math.random()*0.2,0.05)}));lf.position.set((Math.random()-0.5)*1.5,h+Math.random()*0.8,(Math.random()-0.5)*1.5);lf.castShadow=true;g.add(lf);}
  g.position.set(x,0,z);scene.add(g);return g;
}
function mkPalm(x,z){
  const g=new THREE.Group();const h=4+Math.random()*2;
  const tr=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.15,h,6),new THREE.MeshLambertMaterial({color:0x8a6030}));tr.position.y=h/2;tr.rotation.set(0,0,(Math.random()-0.5)*0.25);tr.castShadow=true;g.add(tr);
  for(let i=0;i<6;i++){const fr=new THREE.Mesh(new THREE.ConeGeometry(0.12,2.0,4),new THREE.MeshLambertMaterial({color:0x226622}));const a=i/6*Math.PI*2;fr.position.set(Math.cos(a)*0.4,h+0.3,Math.sin(a)*0.4);fr.rotation.set(0.7,0,a);g.add(fr);}
  g.position.set(x,0,z);scene.add(g);return g;
}
function mkBush(x,z){
  const g=new THREE.Group();const col=new THREE.Color(0.05+Math.random()*0.1,0.3+Math.random()*0.2,0.05);
  for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(0.3+Math.random()*0.3,6,5),new THREE.MeshLambertMaterial({color:col}));b.position.set((Math.random()-0.5)*0.6,0.3,(Math.random()-0.5)*0.6);g.add(b);}
  g.position.set(x,0,z);scene.add(g);return g;
}
function mkBuilding(x,z){
  const g=new THREE.Group();const h=3+Math.random()*8,w=1.2+Math.random()*2;
  const bc=[0x334455,0x445566,0x223344,0x556677];
  const bd=new THREE.Mesh(new THREE.BoxGeometry(w,h,w*0.8),new THREE.MeshLambertMaterial({color:bc[Math.floor(Math.random()*bc.length)]}));bd.position.y=h/2;bd.castShadow=true;g.add(bd);
  for(let r=0;r<Math.floor(h/1.5);r++)for(let c=0;c<2;c++){const wn=new THREE.Mesh(new THREE.PlaneGeometry(0.25,0.35),new THREE.MeshBasicMaterial({color:Math.random()>0.3?0xffffaa:0x334455}));wn.position.set((c-0.5)*0.55,0.8+r*1.3,-w*0.41);g.add(wn);}
  g.position.set(x,0,z);scene.add(g);return g;
}
function mkStreetLight(x,z){
  const g=new THREE.Group();
  const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.07,4,6),new THREE.MeshLambertMaterial({color:0x888888}));pole.position.y=2;g.add(pole);
  const arm=new THREE.Mesh(new THREE.BoxGeometry(0.8,0.06,0.06),new THREE.MeshLambertMaterial({color:0x888888}));arm.position.set(-0.4,4,0);g.add(arm);
  const lmp=new THREE.Mesh(new THREE.SphereGeometry(0.15,6,5),new THREE.MeshLambertMaterial({color:0xffffcc,emissive:0xffff88,emissiveIntensity:0.8}));lmp.position.set(-0.8,3.9,0);g.add(lmp);
  g.add(new THREE.PointLight(0xffffaa,0.8,8));g.position.set(x,0,z);scene.add(g);return g;
}
function mkBarrier(x,z){
  const g=new THREE.Group();const po=new THREE.Mesh(new THREE.BoxGeometry(0.15,0.8,0.15),new THREE.MeshLambertMaterial({color:0x444444}));po.position.y=0.4;g.add(po);
  const ba=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.12,0.08),new THREE.MeshLambertMaterial({color:0xff4400}));ba.position.y=0.8;g.add(ba);
  g.position.set(x,0,z);scene.add(g);return g;
}

// ── NEW BIOME SCENERY ──
function mkCactus(x,z){
  const g=new THREE.Group();const h=2+Math.random()*2;
  const tr=new THREE.Mesh(new THREE.CylinderGeometry(0.18,0.22,h,7),new THREE.MeshLambertMaterial({color:0x4a7a30}));tr.position.y=h/2;tr.castShadow=true;g.add(tr);
  for(let s of[-1,1]){const ar=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.12,0.9,6),new THREE.MeshLambertMaterial({color:0x4a7a30}));ar.position.set(s*0.4,h*0.55,0);ar.rotation.set(0,0,s*0.85);g.add(ar);}
  g.position.set(x,0,z);scene.add(g);return g;
}
function mkDune(x,z){
  const g=new THREE.Group();const d=new THREE.Mesh(new THREE.SphereGeometry(1.2+Math.random()*0.8,7,5),new THREE.MeshLambertMaterial({color:new THREE.Color(0.85+Math.random()*0.1,0.72+Math.random()*0.08,0.28)}));d.scale.y=0.38;d.position.y=0.18;g.add(d);g.position.set(x,0,z);scene.add(g);return g;
}
function mkVolcRock(x,z){
  const g=new THREE.Group();const r=new THREE.Mesh(new THREE.DodecahedronGeometry(0.6+Math.random()*0.7,1),new THREE.MeshLambertMaterial({color:0x1a0800}));r.scale.y=0.7;r.position.y=0.3;r.castShadow=true;g.add(r);
  if(Math.random()<0.4){const glow=new THREE.Mesh(new THREE.SphereGeometry(0.2,5,4),new THREE.MeshBasicMaterial({color:0xff3300}));glow.position.set(0,0.7,0);g.add(glow);g.add(new THREE.PointLight(0xff4400,1.5,5));}
  g.position.set(x,0,z);scene.add(g);return g;
}
function mkLavaStream(x,z){
  const g=new THREE.Group();const s=new THREE.Mesh(new THREE.PlaneGeometry(0.5+Math.random()*0.5,3+Math.random()*2),new THREE.MeshBasicMaterial({color:0xff4400}));s.rotation.set(-Math.PI/2,0,Math.random()*0.4);s.position.y=0.02;g.add(s);g.add(new THREE.PointLight(0xff6600,2,6));g.position.set(x,0,z);scene.add(g);return g;
}
function mkIceberg(x,z){
  const g=new THREE.Group();const h=1.5+Math.random()*2;const ic=new THREE.Mesh(new THREE.DodecahedronGeometry(0.7+Math.random()*0.5,0),new THREE.MeshLambertMaterial({color:0xddeeff}));ic.scale.y=h*0.45;ic.position.y=h*0.22;ic.castShadow=true;g.add(ic);g.position.set(x,0,z);scene.add(g);return g;
}
function mkDeadTree(x,z){
  const g=new THREE.Group();const h=3+Math.random()*2;
  const tr=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.16,h,6),new THREE.MeshLambertMaterial({color:0x3a2a1a}));tr.position.y=h/2;g.add(tr);
  for(let i=0;i<3;i++){const br=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.08,1.2,5),new THREE.MeshLambertMaterial({color:0x2a1a08}));br.position.set((Math.random()-0.5)*0.8,h*0.6+i*0.4,0);br.rotation.set(0,0,(Math.random()-0.5)*1.2);g.add(br);}
  if(Math.random()<0.5){const ms=new THREE.Mesh(new THREE.SphereGeometry(0.2+Math.random()*0.2,5,4),new THREE.MeshLambertMaterial({color:0x2a4a14,transparent:true,opacity:0.7}));ms.position.set(0,h*0.3,0);g.add(ms);}
  g.position.set(x,0,z);scene.add(g);return g;
}
function mkNeonSign(x,z){
  const g=new THREE.Group();
  const colors=[0xff00ff,0x00ffff,0xff0088,0x8800ff,0x00ff88];
  const col=colors[Math.floor(Math.random()*colors.length)];
  const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,3.5,5),new THREE.MeshLambertMaterial({color:0x111111}));pole.position.y=1.75;g.add(pole);
  const sign=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.5,0.08),new THREE.MeshBasicMaterial({color:col}));sign.position.y=3.8;g.add(sign);
  g.add(new THREE.PointLight(col,3,8));
  g.position.set(x,0,z);scene.add(g);return g;
}
function mkNeonCube(x,z){
  const g=new THREE.Group();
  const cols=[0xff00ff,0x00ffff,0xff0044];const col=cols[Math.floor(Math.random()*cols.length)];
  const cube=new THREE.Mesh(new THREE.BoxGeometry(0.8,0.8+Math.random()*2,0.8),new THREE.MeshBasicMaterial({color:col,wireframe:true}));cube.position.y=1;g.add(cube);
  g.add(new THREE.PointLight(col,2,6));g.position.set(x,0,z);scene.add(g);return g;
}
function mkCanyonWall(x,z){
  const g=new THREE.Group();const h=3+Math.random()*5;const w=0.8+Math.random()*1.2;
  const wall=new THREE.Mesh(new THREE.BoxGeometry(w,h,w*0.6),new THREE.MeshLambertMaterial({color:new THREE.Color(0.55+Math.random()*0.15,0.28+Math.random()*0.1,0.14)}));wall.position.y=h/2;wall.castShadow=true;g.add(wall);
  for(let i=0;i<2;i++){const layer=new THREE.Mesh(new THREE.BoxGeometry(w*1.05,0.18,w*0.65),new THREE.MeshLambertMaterial({color:0xaa6640}));layer.position.y=h*0.3+i*h*0.25;g.add(layer);}
  g.position.set(x,0,z);scene.add(g);return g;
}
function mkCanyonBoulder(x,z){
  const g=new THREE.Group();const r=new THREE.Mesh(new THREE.DodecahedronGeometry(0.5+Math.random()*0.6,1),new THREE.MeshLambertMaterial({color:new THREE.Color(0.6+Math.random()*0.1,0.32,0.16)}));r.scale.y=0.6+Math.random()*0.4;r.position.y=0.25;r.castShadow=true;g.add(r);g.position.set(x,0,z);scene.add(g);return g;
}
function mkCoralReef(x,z){
  const g=new THREE.Group();const cols=[0xff6644,0xff44aa,0xffcc00,0x44ffcc];
  for(let i=0;i<3;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(0.15+Math.random()*0.2,0.8+Math.random()*1.2,5),new THREE.MeshLambertMaterial({color:cols[Math.floor(Math.random()*cols.length)]}));c.position.set((Math.random()-0.5)*0.6,0.4,(Math.random()-0.5)*0.6);g.add(c);}
  g.position.set(x,0,z);scene.add(g);return g;
}
function mkBuoy(x,z){
  const g=new THREE.Group();
  const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,1.5,5),new THREE.MeshLambertMaterial({color:0xcc2200}));pole.position.y=0.75;g.add(pole);
  const top=new THREE.Mesh(new THREE.SphereGeometry(0.22,6,5),new THREE.MeshLambertMaterial({color:0xff3300}));top.position.y=1.7;g.add(top);
  g.add(new THREE.PointLight(0xff2200,1.5,5));g.position.set(x,0,z);scene.add(g);return g;
}
function mkLavaRock(x,z){
  const g=new THREE.Group();const r=new THREE.Mesh(new THREE.DodecahedronGeometry(0.5+Math.random()*0.6,0),new THREE.MeshLambertMaterial({color:0x200800}));r.scale.y=0.55;r.position.y=0.22;g.add(r);
  const crack=new THREE.Mesh(new THREE.SphereGeometry(0.12,4,3),new THREE.MeshBasicMaterial({color:0xff6600}));crack.position.set(0,0.42,0);g.add(crack);
  g.add(new THREE.PointLight(0xff4400,1.8,4));g.position.set(x,0,z);scene.add(g);return g;
}
function mkBigTree(x,z){
  const g=new THREE.Group();const h=6+Math.random()*4;
  const tr=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.36,h,8),new THREE.MeshLambertMaterial({color:0x1a0e04}));tr.position.y=h/2;tr.castShadow=true;g.add(tr);
  for(let i=0;i<4;i++){const lf=new THREE.Mesh(new THREE.SphereGeometry(1.4+Math.random()*1.0,7,6),new THREE.MeshLambertMaterial({color:new THREE.Color(0.04+Math.random()*0.04,0.32+Math.random()*0.18,0.04)}));lf.position.set((Math.random()-0.5)*2.0,h-1+Math.random()*1.5,(Math.random()-0.5)*2.0);lf.castShadow=true;g.add(lf);}
  const mossBall=new THREE.Mesh(new THREE.SphereGeometry(0.5,5,4),new THREE.MeshLambertMaterial({color:0x336622,transparent:true,opacity:0.6}));mossBall.position.set(0,h*0.4,0);g.add(mossBall);
  g.position.set(x,0,z);scene.add(g);return g;
}
function mkFern(x,z){
  const g=new THREE.Group();
  for(let i=0;i<5;i++){const f=new THREE.Mesh(new THREE.ConeGeometry(0.08,0.7+Math.random()*0.5,4),new THREE.MeshLambertMaterial({color:new THREE.Color(0.08,0.42+Math.random()*0.18,0.06)}));f.position.set((Math.random()-0.5)*0.5,0.35,(Math.random()-0.5)*0.5);f.rotation.set(-0.3+(Math.random()-0.5)*0.6,0,(Math.random()-0.5)*0.8);g.add(f);}
  g.position.set(x,0,z);scene.add(g);return g;
}
function mkPillar(x,z){
  const g=new THREE.Group();const h=2+Math.random()*4;
  const base=new THREE.Mesh(new THREE.CylinderGeometry(0.35,0.42,h,8),new THREE.MeshLambertMaterial({color:new THREE.Color(0.6+Math.random()*0.1,0.52+Math.random()*0.08,0.38)}));base.position.y=h/2;base.castShadow=true;g.add(base);
  if(Math.random()>0.4){const cap=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.2,0.9),new THREE.MeshLambertMaterial({color:0x998070}));cap.position.y=h+0.1;g.add(cap);}
  g.position.set(x,0,z);scene.add(g);return g;
}
function mkRuinWall(x,z){
  const g=new THREE.Group();const h=1.2+Math.random()*2.5;const w=1+Math.random()*1.8;
  const wall=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.3),new THREE.MeshLambertMaterial({color:new THREE.Color(0.55+Math.random()*0.1,0.46+Math.random()*0.08,0.32)}));wall.position.y=h/2;wall.rotation.set(0,(Math.random()-0.5)*0.3,0);wall.castShadow=true;g.add(wall);
  // crumbled top
  for(let i=0;i<3;i++){const brick=new THREE.Mesh(new THREE.BoxGeometry(0.25,0.22,0.32),new THREE.MeshLambertMaterial({color:0x998070}));brick.position.set((Math.random()-0.5)*w*0.7,h+(Math.random()-0.5)*0.15,(Math.random()-0.5)*0.2);brick.rotation.set(Math.random()*0.4,Math.random()*0.4,Math.random()*0.5);g.add(brick);}
  g.position.set(x,0,z);scene.add(g);return g;
}

const SCENERY_FNS={
  savanna:(x,z)=>{const r=Math.random();return r<0.35?mkAcacia(x,z):r<0.6?mkRock(x,z):mkGrass(x,z);},
  tundra: (x,z)=>{const r=Math.random();return r<0.4?mkPine(x,z):r<0.65?mkRock(x,z,0xaabbcc):mkSnow(x,z);},
  jungle: (x,z)=>{const r=Math.random();return r<0.5?mkJungleTree(x,z):r<0.7?mkPalm(x,z):mkBush(x,z);},
  city:   (x,z)=>{const r=Math.random();return r<0.55?mkBuilding(x,z):r<0.75?mkStreetLight(x,z):mkBarrier(x,z);},
  desert: (x,z)=>{const r=Math.random();return r<0.4?mkCactus(x,z):r<0.7?mkDune(x,z):mkRock(x,z,0xc8a050);},
  volcano:(x,z)=>{const r=Math.random();return r<0.55?mkVolcRock(x,z):mkLavaStream(x,z);},
  arctic: (x,z)=>{const r=Math.random();return r<0.45?mkIceberg(x,z):r<0.7?mkSnow(x,z):mkRock(x,z,0xaabbcc);},
  swamp:  (x,z)=>{const r=Math.random();return r<0.4?mkDeadTree(x,z):r<0.65?mkBush(x,z):mkGrass(x,z);},
  neon:   (x,z)=>{const r=Math.random();return r<0.5?mkNeonSign(x,z):r<0.75?mkNeonCube(x,z):mkBuilding(x,z);},
  canyon: (x,z)=>{const r=Math.random();return r<0.55?mkCanyonWall(x,z):mkCanyonBoulder(x,z);},
  ocean:  (x,z)=>{const r=Math.random();return r<0.45?mkCoralReef(x,z):r<0.7?mkBuoy(x,z):mkRock(x,z,0x4488aa);},
  lava:   (x,z)=>{const r=Math.random();return r<0.55?mkLavaRock(x,z):mkVolcRock(x,z);},
  forest: (x,z)=>{const r=Math.random();return r<0.5?mkBigTree(x,z):r<0.75?mkFern(x,z):mkBush(x,z);},
  ruins:  (x,z)=>{const r=Math.random();return r<0.45?mkRuinWall(x,z):r<0.7?mkPillar(x,z):mkRock(x,z,0xaa9080);},
};
function buildScenery(bk){
  const fn=SCENERY_FNS[bk];
  for(let i=0;i<28;i++){const z=-i*11+Math.random()*5;for(let s of[-1,1])sceneryPool.push(fn(s*(9+Math.random()*9),z));}
}
buildScenery('savanna');

// ════════════════════════════════════════════════════════
// PLAYER
// ════════════════════════════════════════════════════════
function buildPlayer(){
  const g=new THREE.Group();
  const fM=new THREE.MeshLambertMaterial({color:0x222222}),bM=new THREE.MeshLambertMaterial({color:0xcc2200}),
        crM=new THREE.MeshLambertMaterial({color:0xaaaaaa}),wM=new THREE.MeshLambertMaterial({color:0x111111}),
        glM=new THREE.MeshLambertMaterial({color:0x88ddff,transparent:true,opacity:0.12}),exM=new THREE.MeshLambertMaterial({color:0x888888});
  const tank=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.38,1.0),bM);tank.position.set(0,0.72,0);tank.castShadow=true;g.add(tank);
  const fair=new THREE.Mesh(new THREE.BoxGeometry(0.38,0.32,0.5),bM);fair.position.set(0,0.78,-0.62);fair.castShadow=true;g.add(fair);
  const sh=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.28,0.08),glM);sh.position.set(0,0.98,-0.75);sh.rotation.set(-0.25,0,0);g.add(sh);
  const seat=new THREE.Mesh(new THREE.BoxGeometry(0.36,0.1,0.55),fM);seat.position.set(0,0.93,0.22);g.add(seat);
  const fr=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,0.85,6),fM);fr.position.set(0,0.48,0);fr.rotation.set(0.15,0,0);g.add(fr);
  const hb=new THREE.Mesh(new THREE.BoxGeometry(0.55,0.06,0.06),crM);hb.position.set(0,1.08,-0.62);g.add(hb);
  for(let s of[-1,1]){const gp=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,0.12,6),new THREE.MeshLambertMaterial({color:0x111111}));gp.rotation.set(0,0,Math.PI/2);gp.position.set(s*0.3,1.08,-0.62);g.add(gp);}
  const fk=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,0.7,6),crM);fk.position.set(0,0.35,-0.65);fk.rotation.set(0.2,0,0);g.add(fk);
  const sw=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.07,0.6),fM);sw.position.set(0,0.32,0.5);g.add(sw);
  const ex=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.05,0.65,6),exM);ex.position.set(0.26,0.35,0.3);ex.rotation.set(0.15,0,0.08);g.add(ex);
  const tp=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.04,0.1,6),exM);tp.position.set(0.26,0.32,0.62);g.add(tp);
  const hl=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.12,0.07,8),new THREE.MeshLambertMaterial({color:0xffffcc,emissive:0xffff88,emissiveIntensity:0.5}));hl.rotation.set(Math.PI/2,0,0);hl.position.set(0,0.72,-0.88);g.add(hl);
  const headLight=new THREE.PointLight(0xffffff,0,55);headLight.position.set(0,0.72,-2.5);g.add(headLight);g.userData.headLight=headLight;
  const headLight2=new THREE.PointLight(0xffeedd,0,18);headLight2.position.set(0,0.72,-1.5);g.add(headLight2);g.userData.headLight2=headLight2;
  const fwG=new THREE.Group();fwG.position.set(0,0.32,-0.7);
  const fw=new THREE.Mesh(new THREE.TorusGeometry(0.32,0.1,8,16),wM);fw.rotation.set(Math.PI/2,0,0);fw.castShadow=true;fwG.add(fw);
  const fwS=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.02,0.6,4),crM);fwS.rotation.set(0,0,Math.PI/2);fwG.add(fwS);g.add(fwG);g.userData.fwG=fwG;
  const rwG=new THREE.Group();rwG.position.set(0,0.34,0.65);
  const rw=new THREE.Mesh(new THREE.TorusGeometry(0.34,0.11,8,16),wM);rw.rotation.set(Math.PI/2,0,0);rw.castShadow=true;rwG.add(rw);
  const rwS=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.02,0.64,4),crM);rwS.rotation.set(0,0,Math.PI/2);rwG.add(rwS);g.add(rwG);g.userData.rwG=rwG;
  const jM=new THREE.MeshLambertMaterial({color:0x111111}),hmM=new THREE.MeshLambertMaterial({color:0xcc2200}),
        viM=new THREE.MeshLambertMaterial({color:0x88ccff,transparent:true,opacity:0.7}),
        glvM=new THREE.MeshLambertMaterial({color:0x111111}),btM=new THREE.MeshLambertMaterial({color:0x221100});
  const to=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.62,0.32),jM);to.position.set(0,1.38,0.1);to.rotation.set(-0.22,0,0);to.castShadow=true;g.add(to);
  const hm=new THREE.Mesh(new THREE.SphereGeometry(0.24,10,8),hmM);hm.position.set(0,1.95,-0.05);hm.castShadow=true;g.add(hm);
  const vi=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.13,0.1),viM);vi.position.set(0,1.93,-0.27);g.add(vi);
  const la=new THREE.Mesh(new THREE.BoxGeometry(0.14,0.42,0.14),jM);la.position.set(-0.28,1.42,-0.28);la.rotation.set(-0.7,0,0.15);la.castShadow=true;g.add(la);
  const ra=new THREE.Mesh(new THREE.BoxGeometry(0.14,0.42,0.14),jM);ra.position.set(0.28,1.42,-0.28);ra.rotation.set(-0.7,0,-0.15);ra.castShadow=true;g.add(ra);
  for(let s of[-0.28,0.28]){const gl=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.1,0.12),glvM);gl.position.set(s,1.16,-0.56);g.add(gl);}
  const ll=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.44,0.16),jM);ll.position.set(-0.17,1.04,0.3);ll.rotation.set(1.1,0,0);ll.castShadow=true;g.add(ll);
  const rl=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.44,0.16),jM);rl.position.set(0.17,1.04,0.3);rl.rotation.set(1.1,0,0);rl.castShadow=true;g.add(rl);
  for(let s of[-0.17,0.17]){const bt=new THREE.Mesh(new THREE.BoxGeometry(0.18,0.14,0.28),btM);bt.position.set(s,0.62,0.52);g.add(bt);}
  const cockpit=new THREE.Group();
  cockpit.visible=false;
  const dash=new THREE.Mesh(new THREE.BoxGeometry(0.44,0.06,0.28),new THREE.MeshLambertMaterial({color:0x111111}));
  dash.position.set(0,-0.18,-0.55);cockpit.add(dash);
  const speedo=new THREE.Mesh(new THREE.CylinderGeometry(0.065,0.065,0.02,16),new THREE.MeshLambertMaterial({color:0x222222,emissive:0x002200,emissiveIntensity:0.4}));
  speedo.rotation.set(Math.PI/2,0,0);speedo.position.set(0,-0.14,-0.58);cockpit.add(speedo);
  const ws2=new THREE.Mesh(new THREE.BoxGeometry(0.4,0.22,0.04),new THREE.MeshLambertMaterial({color:0x4488cc,transparent:true,opacity:0.07}));
  ws2.position.set(0,-0.06,-0.72);ws2.rotation.set(-0.2,0,0);cockpit.add(ws2);
  const hb2=new THREE.Mesh(new THREE.BoxGeometry(0.54,0.055,0.055),new THREE.MeshLambertMaterial({color:0xaaaaaa}));
  hb2.position.set(0,-0.28,-0.5);cockpit.add(hb2);
  for(let s of[-1,1]){
    const grip=new THREE.Mesh(new THREE.CylinderGeometry(0.038,0.038,0.13,8),new THREE.MeshLambertMaterial({color:0x111111}));
    grip.rotation.set(0,0,Math.PI/2);grip.position.set(s*0.29,-0.28,-0.5);cockpit.add(grip);
    const mirStalk=new THREE.Mesh(new THREE.CylinderGeometry(0.01,0.01,0.1,5),new THREE.MeshLambertMaterial({color:0x888888}));
    mirStalk.position.set(s*0.32,-0.22,-0.5);mirStalk.rotation.set(0,0,0.4*s);cockpit.add(mirStalk);
    const mirror=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.04,0.01),new THREE.MeshLambertMaterial({color:0x88aacc,transparent:true,opacity:0.7}));
    mirror.position.set(s*0.35,-0.16,-0.5);cockpit.add(mirror);
  }
  const lHand=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.08,0.12),new THREE.MeshLambertMaterial({color:0x111111}));
  lHand.position.set(-0.28,-0.28,-0.44);lHand.rotation.set(0.3,0,0.15);cockpit.add(lHand);
  const rHand=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.08,0.12),new THREE.MeshLambertMaterial({color:0x111111}));
  rHand.position.set(0.28,-0.28,-0.44);rHand.rotation.set(0.3,0,-0.15);cockpit.add(rHand);
  for(let s of[-1,1]){
    const sleeveArm=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.22,0.1),new THREE.MeshLambertMaterial({color:0x111111}));
    sleeveArm.position.set(s*0.28,-0.44,-0.36);sleeveArm.rotation.set(0.6,0,s*-0.12);cockpit.add(sleeveArm);
  }
  const tankTop=new THREE.Mesh(new THREE.BoxGeometry(0.44,0.04,0.55),new THREE.MeshLambertMaterial({color:0xcc2200}));
  tankTop.position.set(0,-0.36,-0.25);cockpit.add(tankTop);
  cockpit.position.set(0,1.95,-0.05);
  g.add(cockpit);
  g.userData.cockpit=cockpit;
  g.position.set(0,0.5,2);scene.add(g);return g;
}

// ════════════════════════════════════════════════════════
// T-REX
// ════════════════════════════════════════════════════════
function buildTRex(){
  const g=new THREE.Group();
  const dm=new THREE.MeshLambertMaterial({color:0x1e5c1e});
  const lm=new THREE.MeshLambertMaterial({color:0x2e8a2e});
  const bm=new THREE.MeshLambertMaterial({color:0x4aaa4a});
  const belly=new THREE.MeshLambertMaterial({color:0x8ab87a});
  const em=new THREE.MeshBasicMaterial({color:0xff1100});
  const ep=new THREE.MeshBasicMaterial({color:0xffee00});
  const clawM=new THREE.MeshLambertMaterial({color:0x111100});
  const toothM=new THREE.MeshBasicMaterial({color:0xffffcc});
  const tongueM=new THREE.MeshLambertMaterial({color:0xff3355,emissive:0xff0022,emissiveIntensity:0.3});
  const torso=new THREE.Mesh(new THREE.BoxGeometry(2.4,2.0,2.2),dm);torso.position.set(0,2.0,0);torso.castShadow=true;g.add(torso);
  for(let s of[-0.72,0.72]){const pec=new THREE.Mesh(new THREE.BoxGeometry(0.88,0.55,0.38),lm);pec.position.set(s,2.6,-0.85);pec.rotation.set(-0.18,0,s>0?-0.12:0.12);pec.castShadow=true;g.add(pec);}
  const abdomen=new THREE.Mesh(new THREE.BoxGeometry(1.9,1.1,0.28),belly);abdomen.position.set(0,1.55,-1.0);g.add(abdomen);
  for(let row=0;row<3;row++){for(let col of[-0.38,0.38]){const ab=new THREE.Mesh(new THREE.BoxGeometry(0.32,0.22,0.06),new THREE.MeshLambertMaterial({color:0x6fa060}));ab.position.set(col,2.2-row*0.38,-1.14);g.add(ab);}}
  const traps=new THREE.Mesh(new THREE.BoxGeometry(2.5,0.6,0.7),lm);traps.position.set(0,2.95,0.15);traps.rotation.set(-0.15,0,0);g.add(traps);
  for(let s of[-1,1]){const delt=new THREE.Mesh(new THREE.SphereGeometry(0.52,10,8),bm);delt.scale.set(1,0.88,0.82);delt.position.set(s*1.42,2.75,-0.2);delt.castShadow=true;g.add(delt);}
  const neck=new THREE.Mesh(new THREE.BoxGeometry(1.0,1.0,0.9),lm);neck.position.set(0,3.2,-0.5);neck.castShadow=true;g.add(neck);
  const neckV=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.9,0.12),belly);neckV.position.set(0,3.2,-0.96);g.add(neckV);
  const head=new THREE.Mesh(new THREE.BoxGeometry(1.35,1.0,1.6),lm);head.position.set(0,3.55,-1.3);head.castShadow=true;g.add(head);
  const brow=new THREE.Mesh(new THREE.BoxGeometry(1.4,0.22,0.35),dm);brow.position.set(0,4.05,-1.55);brow.rotation.set(-0.2,0,0);g.add(brow);
  for(let s of[-0.45,0.45]){const bk=new THREE.Mesh(new THREE.BoxGeometry(0.28,0.12,0.18),dm);bk.position.set(s,4.1,-1.52);g.add(bk);}
  const snout=new THREE.Mesh(new THREE.BoxGeometry(1.1,0.65,1.0),lm);snout.position.set(0,3.3,-2.2);snout.castShadow=true;g.add(snout);
  const snoutTip=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.55,0.4),lm);snoutTip.position.set(0,3.28,-2.72);g.add(snoutTip);
  for(let s of[-0.22,0.22]){const nos=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.08,0.08),dm);nos.position.set(s,3.52,-2.9);g.add(nos);}
  for(let i=0;i<5;i++){const t=new THREE.Mesh(new THREE.ConeGeometry(0.09,0.28,4),toothM);t.position.set(-0.4+i*0.2,3.08,-2.05+i*0.05);t.rotation.set(Math.PI,0,0);g.add(t);const tb=new THREE.Mesh(new THREE.ConeGeometry(0.07,0.2,4),toothM);tb.position.set(-0.35+i*0.18,3.52,-2.08+i*0.05);g.add(tb);}
  const tongue=new THREE.Mesh(new THREE.BoxGeometry(0.35,0.08,0.5),tongueM);tongue.position.set(0,3.1,-2.3);tongue.rotation.set(-0.15,0,0);g.add(tongue);
  for(let s of[-0.38,0.38]){
    const eyeWhite=new THREE.Mesh(new THREE.SphereGeometry(0.18,10,8),new THREE.MeshLambertMaterial({color:0xffeeaa}));eyeWhite.position.set(s,3.85,-1.82);g.add(eyeWhite);
    const iris=new THREE.Mesh(new THREE.SphereGeometry(0.12,8,8),em);iris.position.set(s,3.85,-1.96);g.add(iris);
    const pupil=new THREE.Mesh(new THREE.SphereGeometry(0.06,6,6),ep);pupil.position.set(s,3.85,-2.04);g.add(pupil);
    const egl=new THREE.PointLight(0xff2200,0.8,2.5);egl.position.set(s,3.85,-1.9);g.add(egl);
  }
  for(let s of[-1,1]){
    const upperArm=new THREE.Mesh(new THREE.BoxGeometry(0.38,0.55,0.34),dm);upperArm.position.set(s*1.38,2.2,-0.6);upperArm.rotation.set(0.7,0,s*0.55);upperArm.castShadow=true;g.add(upperArm);
    const bicep=new THREE.Mesh(new THREE.SphereGeometry(0.22,8,6),bm);bicep.scale.set(1,1.3,0.9);bicep.position.set(s*1.52,2.15,-0.75);g.add(bicep);
    const forearm=new THREE.Mesh(new THREE.BoxGeometry(0.28,0.4,0.25),lm);forearm.position.set(s*1.55,1.82,-0.95);forearm.rotation.set(0.9,0,s*0.3);g.add(forearm);
    for(let c=0;c<3;c++){const claw=new THREE.Mesh(new THREE.ConeGeometry(0.045,0.18,4),clawM);claw.position.set(s*(1.52+c*0.04),1.55,-1.12+c*0.06);claw.rotation.set(0.6,0,s*0.2);g.add(claw);}
  }
  const llG=new THREE.Group();g.add(llG);g.userData.ll=llG;
  const rlG=new THREE.Group();g.add(rlG);g.userData.rl=rlG;
  for(let [grp,s] of[[llG,-1],[rlG,1]]){
    grp.position.set(s*0.7,1.6,0.55);
    const quad=new THREE.Mesh(new THREE.BoxGeometry(0.7,1.1,0.65),dm);quad.position.set(0,-0.55,0);quad.castShadow=true;grp.add(quad);
    const qb=new THREE.Mesh(new THREE.SphereGeometry(0.28,8,6),bm);qb.scale.set(1,1.4,0.85);qb.position.set(s*0.22,-0.35,0);grp.add(qb);
    const shin=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.85,0.5),lm);shin.position.set(0,-1.4,0.18);shin.castShadow=true;grp.add(shin);
    const calf=new THREE.Mesh(new THREE.SphereGeometry(0.22,8,6),bm);calf.scale.set(0.9,1.3,1);calf.position.set(s*0.1,-1.15,0.2);grp.add(calf);
    const foot=new THREE.Mesh(new THREE.BoxGeometry(0.62,0.22,0.88),dm);foot.position.set(0,-1.92,0.4);grp.add(foot);
    for(let c=0;c<3;c++){const tc=new THREE.Mesh(new THREE.ConeGeometry(0.06,0.3,4),clawM);tc.position.set(-0.18+c*0.18,-2.0,0.8);tc.rotation.set(-0.5,0,0);grp.add(tc);}
  }
  const tailBase=new THREE.Mesh(new THREE.BoxGeometry(0.85,0.8,1.1),dm);tailBase.position.set(0,1.55,1.0);tailBase.rotation.set(0.22,0,0);g.add(tailBase);
  const tailMid=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.58,1.1),lm);tailMid.position.set(0,1.2,1.9);tailMid.rotation.set(0.38,0,0);g.add(tailMid);
  const tailTip=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.28,0.9),dm);tailTip.position.set(0,0.75,2.65);tailTip.rotation.set(0.5,0,0);g.add(tailTip);
  g.scale.set(1.25,1.25,1.25);
  g.position.set(0,0,10);scene.add(g);return g;
}

// ════════════════════════════════════════════════════════
// ANIMALS
// ════════════════════════════════════════════════════════
function mkLegs(g,defs,lY,lW,lH,lCol){
  const legs=[];
  defs.forEach(ld=>{
    const pv=new THREE.Group();pv.position.set(ld.x,lY,ld.z);
    const lg=new THREE.Mesh(new THREE.BoxGeometry(lW,lH,lW),new THREE.MeshLambertMaterial({color:lCol}));lg.position.y=-lH/2;lg.castShadow=true;pv.add(lg);g.add(pv);legs.push({pivot:pv,phase:ld.ph});
  });
  g.userData.legs=legs;
}
function addEyes(g,positions,irisCol,pupilCol=0x000000,eyeSize=0.07,glowCol=null){
  // positions: array of {x,y,z} for each eye
  positions.forEach(p=>{
    // White sclera
    const sclera=new THREE.Mesh(new THREE.SphereGeometry(eyeSize,8,7),new THREE.MeshLambertMaterial({color:0xffeecc}));
    sclera.position.set(p.x,p.y,p.z);g.add(sclera);
    // Colored iris
    const iris=new THREE.Mesh(new THREE.SphereGeometry(eyeSize*0.68,7,6),new THREE.MeshBasicMaterial({color:irisCol}));
    iris.position.set(p.x,p.y,p.z-eyeSize*0.5);g.add(iris);
    // Dark pupil
    const pupil=new THREE.Mesh(new THREE.SphereGeometry(eyeSize*0.35,6,5),new THREE.MeshBasicMaterial({color:pupilCol}));
    pupil.position.set(p.x,p.y,p.z-eyeSize*0.75);g.add(pupil);
    // Glow light
    const gl=new THREE.PointLight(glowCol||irisCol,0.6,1.4);
    gl.position.set(p.x,p.y,p.z-eyeSize*0.5);g.add(gl);
  });
}
function buildCheetah(x,z){
  const g=new THREE.Group();const ym=new THREE.MeshLambertMaterial({color:0xe8b840}),bm=new THREE.MeshLambertMaterial({color:0x1a1200});
  const body=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.38,1.0),ym);body.position.y=0.52;body.castShadow=true;g.add(body);g.userData.bodyMesh=body;
  for(let i=0;i<5;i++){const sp=new THREE.Mesh(new THREE.BoxGeometry(0.11,0.05,0.11),bm);sp.position.set((Math.random()-0.5)*0.35,0.72,-0.3+i*0.19);g.add(sp);}
  const hd=new THREE.Mesh(new THREE.BoxGeometry(0.36,0.3,0.36),ym);hd.position.set(0,0.63,-0.6);hd.castShadow=true;g.add(hd);
  const ns=new THREE.Mesh(new THREE.BoxGeometry(0.18,0.13,0.1),new THREE.MeshLambertMaterial({color:0xffaa66}));ns.position.set(0,0.55,-0.8);g.add(ns);
  addEyes(g,[{x:-0.12,y:0.69,z:-0.78},{x:0.12,y:0.69,z:-0.78}],0x44ff00,0x001100,0.065);
  const tl=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.025,0.85,6),ym);tl.position.set(0,0.62,0.62);tl.rotation.set(0.55,0,0);g.add(tl);
  mkLegs(g,[{x:-0.18,z:-0.28,ph:0},{x:0.18,z:-0.28,ph:Math.PI},{x:-0.18,z:0.28,ph:Math.PI},{x:0.18,z:0.28,ph:0}],0.52,0.11,0.38,0xe8b840);
  g.userData.ampX=0.7;g.userData.freq=0.014;g.position.set(x,0,z);g.userData.w=0.5;g.userData.h=0.85;scene.add(g);return g;
}
function buildLion(x,z){
  const g=new THREE.Group();const gm=new THREE.MeshLambertMaterial({color:0xd4a030}),mm=new THREE.MeshLambertMaterial({color:0x7a3a10});
  const body=new THREE.Mesh(new THREE.BoxGeometry(0.7,0.65,1.1),gm);body.position.y=0.68;body.castShadow=true;g.add(body);g.userData.bodyMesh=body;
  const hd=new THREE.Mesh(new THREE.BoxGeometry(0.55,0.52,0.5),gm);hd.position.set(0,0.88,-0.72);hd.castShadow=true;g.add(hd);
  const mn=new THREE.Mesh(new THREE.SphereGeometry(0.42,8,6),mm);mn.position.set(0,0.88,-0.66);mn.scale.z=0.62;g.add(mn);
  addEyes(g,[{x:-0.16,y:0.96,z:-0.94},{x:0.16,y:0.96,z:-0.94}],0xffaa00,0x220000,0.075,0xff8800);
  const tl=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.04,0.9,6),gm);tl.position.set(0,0.72,0.65);tl.rotation.set(0.6,0,0);g.add(tl);
  const tf=new THREE.Mesh(new THREE.SphereGeometry(0.13,6,6),mm);tf.position.set(0,0.55,1.12);g.add(tf);
  mkLegs(g,[{x:-0.22,z:-0.3,ph:0},{x:0.22,z:-0.3,ph:Math.PI},{x:-0.22,z:0.3,ph:Math.PI},{x:0.22,z:0.3,ph:0}],0.68,0.17,0.5,0xd4a030);
  g.userData.ampX=0.65;g.userData.freq=0.011;g.position.set(x,0,z);g.userData.w=0.6;g.userData.h=1.15;scene.add(g);return g;
}
function buildRhino(x,z){
  const g=new THREE.Group();const gm=new THREE.MeshLambertMaterial({color:0x7a7a7a}),dm=new THREE.MeshLambertMaterial({color:0x5a5a5a});
  const body=new THREE.Mesh(new THREE.BoxGeometry(1.0,0.85,1.6),gm);body.position.y=0.78;body.castShadow=true;g.add(body);g.userData.bodyMesh=body;
  for(let i=0;i<3;i++){const fd=new THREE.Mesh(new THREE.BoxGeometry(1.02,0.12,0.08),dm);fd.position.set(0,0.75+i*0.12,-0.3+i*0.3);g.add(fd);}
  const hd=new THREE.Mesh(new THREE.BoxGeometry(0.75,0.6,0.9),gm);hd.position.set(0,0.75,-1.12);hd.castShadow=true;g.add(hd);
  const hn=new THREE.Mesh(new THREE.ConeGeometry(0.1,0.55,6),dm);hn.position.set(0,1.12,-1.42);g.add(hn);
  addEyes(g,[{x:-0.28,y:0.92,z:-1.5},{x:0.28,y:0.92,z:-1.5}],0xff4400,0x110000,0.07,0xff2200);
  const tl=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.03,0.4,5),gm);tl.position.set(0,0.92,0.9);tl.rotation.set(0.5,0,0);g.add(tl);
  mkLegs(g,[{x:-0.32,z:-0.45,ph:0},{x:0.32,z:-0.45,ph:Math.PI},{x:-0.32,z:0.45,ph:Math.PI},{x:0.32,z:0.45,ph:0}],0.78,0.27,0.55,0x5a5a5a);
  g.userData.ampX=0.45;g.userData.freq=0.008;g.position.set(x,0,z);g.userData.w=0.88;g.userData.h=1.3;scene.add(g);return g;
}
function buildOstrich(x,z){
  const g=new THREE.Group();const bk=new THREE.MeshLambertMaterial({color:0x111111}),wh=new THREE.MeshLambertMaterial({color:0xeeeeee}),pk=new THREE.MeshLambertMaterial({color:0xffaaaa});
  const body=new THREE.Mesh(new THREE.SphereGeometry(0.42,8,6),bk);body.scale.z=1.2;body.position.y=1.08;body.castShadow=true;g.add(body);g.userData.bodyMesh=body;
  for(let s of[-1,1]){const wg=new THREE.Mesh(new THREE.SphereGeometry(0.28,6,5),wh);wg.scale.set(0.6,0.7,1.1);wg.position.set(s*0.4,1.02,0.1);g.add(wg);}
  const nk=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.15,1.1,7),pk);nk.position.set(0,1.72,-0.28);nk.rotation.set(-0.3,0,0);g.add(nk);g.userData.neckMesh=nk;
  const hd=new THREE.Mesh(new THREE.SphereGeometry(0.2,7,6),pk);hd.position.set(0,2.42,-0.5);g.add(hd);
  const bk2=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.07,0.3),new THREE.MeshLambertMaterial({color:0xffcc66}));bk2.position.set(0,2.38,-0.7);g.add(bk2);
  addEyes(g,[{x:-0.1,y:2.48,z:-0.64},{x:0.1,y:2.48,z:-0.64}],0xff8800,0x110000,0.07,0xff6600);
  const legs=[];
  for(let s of[-0.16,0.16]){const pv=new THREE.Group();pv.position.set(s,1.08,0.05);const th=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.07,0.6,6),pk);th.position.y=-0.3;th.castShadow=true;pv.add(th);const sh=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.04,0.55,6),new THREE.MeshLambertMaterial({color:0xddbbaa}));sh.position.set(0,-0.72,0.1);th.add(sh);g.add(pv);legs.push({pivot:pv,phase:s<0?0:Math.PI});}
  g.userData.legs=legs;g.userData.ampX=0.85;g.userData.freq=0.013;g.position.set(x,0,z);g.userData.w=0.5;g.userData.h=2.3;scene.add(g);return g;
}
function buildKangaroo(x,z){
  const g=new THREE.Group();const bm=new THREE.MeshLambertMaterial({color:0xaa7744}),lm=new THREE.MeshLambertMaterial({color:0xcc9966});
  const body=new THREE.Mesh(new THREE.BoxGeometry(0.45,0.9,0.5),bm);body.position.y=1.05;body.castShadow=true;g.add(body);g.userData.bodyMesh=body;
  const po=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.28,0.14),lm);po.position.set(0,0.88,-0.28);g.add(po);
  const hd=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.36,0.36),bm);hd.position.set(0,1.68,-0.18);hd.castShadow=true;g.add(hd);
  for(let s of[-0.12,0.12]){const er=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.38,0.06),bm);er.position.set(s,2.02,-0.18);g.add(er);}
  addEyes(g,[{x:-0.09,y:1.72,z:-0.36},{x:0.09,y:1.72,z:-0.36}],0x993300,0x110000,0.065,0xff4400);
  const tl=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.06,1.1,6),bm);tl.position.set(0,0.35,0.5);tl.rotation.set(0.4,0,0);g.add(tl);
  for(let s of[-0.27,0.27]){const ar=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.32,0.1),bm);ar.position.set(s,1.12,-0.08);ar.rotation.set(0,0,s>0?0.5:-0.5);g.add(ar);}
  const legs=[];
  for(let s of[-0.16,0.16]){const pv=new THREE.Group();pv.position.set(s,1.05,0.1);const th=new THREE.Mesh(new THREE.BoxGeometry(0.17,0.45,0.17),bm);th.position.y=-0.22;th.castShadow=true;pv.add(th);const sh=new THREE.Mesh(new THREE.BoxGeometry(0.13,0.4,0.13),lm);sh.position.set(0,-0.6,0.12);th.add(sh);g.add(pv);legs.push({pivot:pv,phase:s<0?0:Math.PI*0.1});}
  g.userData.legs=legs;g.userData.ampX=0.9;g.userData.freq=0.007;g.userData.isKangaroo=true;
  g.position.set(x,0,z);g.userData.w=0.4;g.userData.h=1.9;scene.add(g);return g;
}
function buildWolf(x,z){
  const g=new THREE.Group();const wm=new THREE.MeshLambertMaterial({color:0xaaaaaa}),dm=new THREE.MeshLambertMaterial({color:0x666666});
  const body=new THREE.Mesh(new THREE.BoxGeometry(0.55,0.55,1.1),wm);body.position.y=0.62;body.castShadow=true;g.add(body);g.userData.bodyMesh=body;
  const hd=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.4,0.5),wm);hd.position.set(0,0.85,-0.7);hd.castShadow=true;g.add(hd);
  const sn=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.22,0.28),dm);sn.position.set(0,0.72,-0.95);g.add(sn);
  for(let s of[-0.15,0.15]){const er=new THREE.Mesh(new THREE.ConeGeometry(0.08,0.2,4),wm);er.position.set(s,1.08,-0.65);g.add(er);}
  addEyes(g,[{x:-0.13,y:0.94,z:-0.93},{x:0.13,y:0.94,z:-0.93}],0xffee00,0x001100,0.065,0xddcc00);
  const tl=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.03,0.75,5),wm);tl.position.set(0,0.72,0.65);tl.rotation.set(0.6,0,0);g.add(tl);
  mkLegs(g,[{x:-0.2,z:-0.28,ph:0},{x:0.2,z:-0.28,ph:Math.PI},{x:-0.2,z:0.28,ph:Math.PI},{x:0.2,z:0.28,ph:0}],0.62,0.13,0.45,0x666666);
  g.userData.ampX=0.7;g.userData.freq=0.013;g.position.set(x,0,z);g.userData.w=0.52;g.userData.h=1.0;scene.add(g);return g;
}
function buildBear(x,z){
  const g=new THREE.Group();const bm=new THREE.MeshLambertMaterial({color:0x8a6644}),dm=new THREE.MeshLambertMaterial({color:0x6a4a28});
  const body=new THREE.Mesh(new THREE.BoxGeometry(0.85,0.9,1.2),bm);body.position.y=0.82;body.castShadow=true;g.add(body);g.userData.bodyMesh=body;
  const hd=new THREE.Mesh(new THREE.SphereGeometry(0.38,8,7),bm);hd.position.set(0,1.55,-0.72);hd.castShadow=true;g.add(hd);
  const sn=new THREE.Mesh(new THREE.SphereGeometry(0.18,7,6),dm);sn.position.set(0,1.42,-0.95);g.add(sn);
  for(let s of[-0.2,0.2]){const er=new THREE.Mesh(new THREE.SphereGeometry(0.1,5,5),bm);er.position.set(s,1.85,-0.68);g.add(er);}
  addEyes(g,[{x:-0.16,y:1.64,z:-0.95},{x:0.16,y:1.64,z:-0.95}],0x884400,0x110000,0.075,0xff5500);
  mkLegs(g,[{x:-0.3,z:-0.35,ph:0},{x:0.3,z:-0.35,ph:Math.PI},{x:-0.3,z:0.35,ph:Math.PI},{x:0.3,z:0.35,ph:0}],0.82,0.24,0.6,0x6a4a28);
  g.userData.ampX=0.5;g.userData.freq=0.008;g.position.set(x,0,z);g.userData.w=0.75;g.userData.h=1.4;scene.add(g);return g;
}
function buildTiger(x,z){
  const g=new THREE.Group();const om=new THREE.MeshLambertMaterial({color:0xe06010}),sm=new THREE.MeshLambertMaterial({color:0x1a1a1a}),wm=new THREE.MeshLambertMaterial({color:0xffeecc});
  const body=new THREE.Mesh(new THREE.BoxGeometry(0.72,0.65,1.2),om);body.position.y=0.68;body.castShadow=true;g.add(body);g.userData.bodyMesh=body;
  for(let i=0;i<5;i++){const st=new THREE.Mesh(new THREE.BoxGeometry(0.74,0.08,0.1),sm);st.position.set(0,0.72,-0.4+i*0.22);g.add(st);}
  const hd=new THREE.Mesh(new THREE.BoxGeometry(0.58,0.5,0.52),om);hd.position.set(0,0.86,-0.77);hd.castShadow=true;g.add(hd);
  const sn=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.22,0.18),wm);sn.position.set(0,0.72,-0.98);g.add(sn);
  for(let s of[-0.2,0.2]){const er=new THREE.Mesh(new THREE.ConeGeometry(0.1,0.18,4),om);er.position.set(s,1.12,-0.72);g.add(er);}
  addEyes(g,[{x:-0.17,y:0.97,z:-0.98},{x:0.17,y:0.97,z:-0.98}],0x44ff00,0x001100,0.08,0x00cc00);
  const tl=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.04,1.0,6),om);tl.position.set(0,0.66,0.72);tl.rotation.set(0.55,0,0);g.add(tl);
  mkLegs(g,[{x:-0.24,z:-0.32,ph:0},{x:0.24,z:-0.32,ph:Math.PI},{x:-0.24,z:0.32,ph:Math.PI},{x:0.24,z:0.32,ph:0}],0.68,0.18,0.52,0xe06010);
  g.userData.ampX=0.65;g.userData.freq=0.011;g.position.set(x,0,z);g.userData.w=0.65;g.userData.h=1.1;scene.add(g);return g;
}
function buildMonkey(x,z){
  const g=new THREE.Group();const bm=new THREE.MeshLambertMaterial({color:0x8a6030}),fm=new THREE.MeshLambertMaterial({color:0xffbb88});
  const body=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.65,0.42),bm);body.position.y=0.85;body.castShadow=true;g.add(body);g.userData.bodyMesh=body;
  const hd=new THREE.Mesh(new THREE.SphereGeometry(0.25,8,7),bm);hd.position.set(0,1.45,0);hd.castShadow=true;g.add(hd);
  const fc=new THREE.Mesh(new THREE.SphereGeometry(0.18,7,6),fm);fc.position.set(0,1.42,-0.12);fc.scale.z=0.6;g.add(fc);
  for(let s of[-0.18,0.18]){const er=new THREE.Mesh(new THREE.SphereGeometry(0.08,5,5),fm);er.position.set(s,1.46,0.08);g.add(er);}
  addEyes(g,[{x:-0.12,y:1.50,z:-0.26},{x:0.12,y:1.50,z:-0.26}],0xcc6600,0x110000,0.065,0xff8800);
  const tl=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.03,1.0,6),bm);tl.position.set(0,0.6,0.3);tl.rotation.set(-0.8,0,0);g.add(tl);
  mkLegs(g,[{x:-0.15,z:-0.1,ph:0},{x:0.15,z:-0.1,ph:Math.PI},{x:-0.15,z:0.1,ph:Math.PI},{x:0.15,z:0.1,ph:0}],0.85,0.12,0.5,0x8a6030);
  g.userData.ampX=0.8;g.userData.freq=0.016;g.position.set(x,0,z);g.userData.w=0.4;g.userData.h=1.5;scene.add(g);return g;
}
function buildCroc(x,z){
  const g=new THREE.Group();const gm=new THREE.MeshLambertMaterial({color:0x3a6a2a}),dm=new THREE.MeshLambertMaterial({color:0x2a4a1a});
  const body=new THREE.Mesh(new THREE.BoxGeometry(0.65,0.3,1.6),gm);body.position.y=0.28;body.castShadow=true;g.add(body);g.userData.bodyMesh=body;
  for(let i=0;i<5;i++){const sp=new THREE.Mesh(new THREE.ConeGeometry(0.05,0.18,4),dm);sp.position.set(0,0.44,-0.5+i*0.28);g.add(sp);}
  const hd=new THREE.Mesh(new THREE.BoxGeometry(0.55,0.22,0.75),gm);hd.position.set(0,0.26,-1.15);hd.castShadow=true;g.add(hd);
  const jaw=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.1,0.7),dm);jaw.position.set(0,0.14,-1.15);g.add(jaw);
  addEyes(g,[{x:-0.2,y:0.42,z:-0.86},{x:0.2,y:0.42,z:-0.86}],0xaaff00,0x001100,0.08,0x88ff00);
  const tl=new THREE.Mesh(new THREE.BoxGeometry(0.35,0.22,1.0),gm);tl.position.set(0,0.28,0.95);tl.rotation.set(0.1,0,0);g.add(tl);
  mkLegs(g,[{x:-0.32,z:-0.4,ph:0},{x:0.32,z:-0.4,ph:Math.PI},{x:-0.32,z:0.5,ph:Math.PI},{x:0.32,z:0.5,ph:0}],0.28,0.14,0.25,0x2a4a1a);
  g.userData.ampX=0.4;g.userData.freq=0.010;g.position.set(x,0,z);g.userData.w=0.6;g.userData.h=0.55;scene.add(g);return g;
}
function buildCar(x,z){
  const g=new THREE.Group();const cols=[0xcc2200,0x2244cc,0x228822,0xccaa00,0x888888];
  const bm=new THREE.MeshLambertMaterial({color:cols[Math.floor(Math.random()*cols.length)]});
  const body=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.45,1.8),bm);body.position.y=0.55;body.castShadow=true;g.add(body);
  const roof=new THREE.Mesh(new THREE.BoxGeometry(0.75,0.38,1.0),bm);roof.position.y=0.98;roof.castShadow=true;g.add(roof);
  for(let s of[-1,1])for(let t of[-1,1]){const wh=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.22,0.15,10),new THREE.MeshLambertMaterial({color:0x111111}));wh.rotation.set(0,0,Math.PI/2);wh.position.set(s*0.52,0.22,t*0.6);g.add(wh);}
  const wd=new THREE.Mesh(new THREE.BoxGeometry(0.7,0.32,0.06),new THREE.MeshLambertMaterial({color:0x88ddff,transparent:true,opacity:0.5}));wd.position.set(0,0.95,-0.52);g.add(wd);
  // Headlights
  for(let s of[-0.28,0.28]){const hl=new THREE.Mesh(new THREE.BoxGeometry(0.18,0.12,0.05),new THREE.MeshBasicMaterial({color:0xffffcc}));hl.position.set(s,0.62,-0.91);g.add(hl);g.add(new THREE.PointLight(0xffffaa,1.2,5));};
  g.position.set(x,0,z);g.userData.w=0.7;g.userData.h=1.2;g.userData.legs=[];g.userData.freq=0;scene.add(g);return g;
}
function buildBus(x,z){
  const g=new THREE.Group();const bm=new THREE.MeshLambertMaterial({color:0xff8800});
  const body=new THREE.Mesh(new THREE.BoxGeometry(1.0,0.9,2.2),bm);body.position.y=0.75;body.castShadow=true;g.add(body);
  for(let i=0;i<3;i++){const wn=new THREE.Mesh(new THREE.BoxGeometry(0.25,0.28,0.05),new THREE.MeshLambertMaterial({color:0x88ddff,transparent:true,opacity:0.5}));wn.position.set(0.52,0.8,-0.5+i*0.5);g.add(wn);}
  for(let s of[-1,1])for(let t of[-1,1]){const wh=new THREE.Mesh(new THREE.CylinderGeometry(0.26,0.26,0.18,10),new THREE.MeshLambertMaterial({color:0x111111}));wh.rotation.set(0,0,Math.PI/2);wh.position.set(s*0.6,0.26,t*0.75);g.add(wh);}
  // Headlights
  for(let s of[-0.3,0.3]){const hl=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.16,0.05),new THREE.MeshBasicMaterial({color:0xffffcc}));hl.position.set(s,0.75,-1.12);g.add(hl);}
  g.add(new THREE.PointLight(0xffffaa,1.5,6));
  g.position.set(x,0,z);g.userData.w=0.88;g.userData.h=1.6;g.userData.legs=[];g.userData.freq=0;scene.add(g);return g;
}
function buildPod(x,z){
  const g=new THREE.Group();
  const podCol=new THREE.MeshLambertMaterial({color:0xff2200,emissive:0x880000,emissiveIntensity:0.35});
  const stripe=new THREE.MeshLambertMaterial({color:0xffee00,emissive:0x443300,emissiveIntensity:0.2});
  const dark=new THREE.MeshLambertMaterial({color:0x220000});
  const slab=new THREE.Mesh(new THREE.BoxGeometry(3.2,0.28,1.1),podCol);slab.position.set(0,0.14,0);slab.castShadow=true;slab.receiveShadow=true;g.add(slab);
  const ramp=new THREE.Mesh(new THREE.BoxGeometry(3.2,0.28,0.3),podCol);ramp.position.set(0,0.07,-0.65);ramp.rotation.set(0.45,0,0);g.add(ramp);
  for(let i=0;i<4;i++){const st=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.005,1.0),stripe);st.position.set(-1.35+i*0.9,0.28,0);g.add(st);}
  for(let s of[-1,1]){
    const side=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.2,1.0),dark);side.position.set(s*1.62,0.14,0);g.add(side);
    for(let b=0;b<3;b++){const bolt=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,0.04,6),new THREE.MeshLambertMaterial({color:0x888888}));bolt.position.set(s*1.64,0.28,-0.3+b*0.3);bolt.rotation.set(Math.PI/2,0,0);g.add(bolt);}
  }
  const lightHousing=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.12,0.12,8),new THREE.MeshLambertMaterial({color:0x333300}));lightHousing.position.set(0,0.34,0);g.add(lightHousing);
  const lightLens=new THREE.Mesh(new THREE.SphereGeometry(0.1,8,8),new THREE.MeshBasicMaterial({color:0xffee00}));lightLens.position.set(0,0.42,0);g.add(lightLens);
  const warnLight=new THREE.PointLight(0xffcc00,1.2,3.5);warnLight.position.set(0,0.55,0);g.add(warnLight);
  g.userData.warnLight=warnLight;g.userData.warnLens=lightLens;
  g.position.set(x,0,z);g.userData.w=1.55;g.userData.h=0.42;g.userData.legs=[];g.userData.runSpeed=0;g.userData.weaveAmp=0;
  scene.add(g);return g;
}

const BIOME_ANIMALS={
  savanna:[{n:'CHEETAH',b:buildCheetah},{n:'LION',b:buildLion},{n:'RHINO',b:buildRhino},{n:'OSTRICH',b:buildOstrich},{n:'KANGAROO',b:buildKangaroo},{n:'POD',b:buildPod}],
  tundra: [{n:'WOLF',b:buildWolf},{n:'BEAR',b:buildBear},{n:'WOLF',b:buildWolf},{n:'BEAR',b:buildBear},{n:'RHINO',b:buildRhino},{n:'POD',b:buildPod}],
  jungle: [{n:'TIGER',b:buildTiger},{n:'MONKEY',b:buildMonkey},{n:'CROC',b:buildCroc},{n:'MONKEY',b:buildMonkey},{n:'TIGER',b:buildTiger},{n:'POD',b:buildPod}],
  city:   [{n:'CAR',b:buildCar},{n:'BUS',b:buildBus},{n:'CAR',b:buildCar},{n:'CAR',b:buildCar},{n:'BUS',b:buildBus},{n:'POD',b:buildPod}],
};
function spawnAnimal(z){
  const pool=BIOME_ANIMALS[curBiome]||BIOME_ANIMALS.savanna;
  const t=pool[Math.floor(Math.random()*pool.length)];
  const lanes=[-2.5,0,2.5];const x=lanes[Math.floor(Math.random()*lanes.length)];
  const a=t.b(x,z);
  a.userData.animalName=t.n;
  a.userData.animOffset=Math.random()*Math.PI*2;
  a.rotation.set(0,Math.PI,0);
  const speeds={CHEETAH:6,LION:4,RHINO:2,OSTRICH:5,KANGAROO:4.5,WOLF:5,BEAR:2.5,TIGER:4.5,MONKEY:3.5,CROC:2,CAR:8,BUS:5,POD:0};
  a.userData.runSpeed=speeds[t.n]||3;
  a.userData.weaveAmp=(Math.random()*0.4+0.1)*(Math.random()<0.5?1:-1);
  a.userData.weaveFreq=0.5+Math.random()*0.5;
  a.userData.weavePhase=Math.random()*Math.PI*2;
  a.userData.baseX=x;
  return a;
}

// ════════════════════════════════════════════════════════
// COIN + PARTICLES
// ════════════════════════════════════════════════════════
function spawnCoin(z,x){
  if(x===undefined)x=(Math.random()-0.5)*5;
  const g=new THREE.Group();
  const cn=new THREE.Mesh(new THREE.CylinderGeometry(0.38,0.38,0.13,16),new THREE.MeshLambertMaterial({color:0x00ff78,emissive:0x00cc55,emissiveIntensity:0.4}));cn.castShadow=true;g.add(cn);
  const rng=new THREE.Mesh(new THREE.TorusGeometry(0.46,0.05,8,20),new THREE.MeshBasicMaterial({color:0x00ff78,transparent:true,opacity:0.35}));g.add(rng);
  g.add(new THREE.PointLight(0x00ff78,0.9,2.2));g.position.set(x,0.85,z);g.rotation.set(Math.PI/2,0,0);scene.add(g);return g;
}
const particles=[];
function burst(pos,col=0x00ff78){
  for(let i=0;i<10;i++){
    const p=new THREE.Mesh(new THREE.SphereGeometry(0.08,4,4),new THREE.MeshBasicMaterial({color:col,transparent:true}));
    p.position.copy(pos);p.userData.v=new THREE.Vector3((Math.random()-0.5)*5,Math.random()*5+1,(Math.random()-0.5)*5);p.userData.life=1;scene.add(p);particles.push(p);
  }
}

// ════════════════════════════════════════════════════════
// STATE
// ════════════════════════════════════════════════════════
let player,trex,coins=[],obstacles=[];
let score=0,running=false,velY=0,onGround=true,trexWaiting=true;
let trexZ=10,gameSpeed=10,hitFlash=0,hitCooldown=0,speedBoost=0,animalTagTimer=0;
let lives=3,distanceM=0;
let highscoreKm=parseFloat(localStorage.getItem('dc_hs')||'0');
let comboCount=0,comboTimer=0;
let paused=false;  // ← NEW

// ─── POWERUPS ───────────────────────────────────────────
const PU_DEFS={
  magnet:{dur:20,col:0x00aaff,emissive:0x0066ff,label:'MAG',name:'MAGNET'},
  speed: {dur:3, col:0xffcc00,emissive:0xff8800,label:'SPD',name:'SPEED BOOST'},
  shield:{dur:10,col:0x44ff88,emissive:0x00ff44,label:'SHD',name:'SHIELD'},
  dragon:{dur:10,col:0xff4400,emissive:0xff2200,label:'DRG',name:'DRAGON RIDE'},
};
let puMagnet=0,puSpeed=0,puShield=0,puDragon=0;
let dragonObj=null;
let powerups=[];

function spawnPowerup(z){
  const types=['magnet','speed','shield','dragon','dragon'];
  const type=types[Math.floor(Math.random()*types.length)];
  const def=PU_DEFS[type];
  const lanes=[-2.5,0,2.5];
  const x=lanes[Math.floor(Math.random()*lanes.length)];
  const g=new THREE.Group();
  const gem=new THREE.Mesh(new THREE.OctahedronGeometry(0.42,0),
    new THREE.MeshLambertMaterial({color:def.col,emissive:def.emissive,emissiveIntensity:0.7}));
  gem.castShadow=true;g.add(gem);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(0.6,0.045,8,24),
    new THREE.MeshBasicMaterial({color:def.col,transparent:true,opacity:0.5}));
  ring.rotation.set(Math.PI/2,0,0);g.add(ring);
  g.add(new THREE.PointLight(def.col,1.2,3.5));
  g.position.set(x,1.1,z);
  g.userData.puType=type;
  g.userData.gem=gem;g.userData.ring=ring;
  scene.add(g);
  return g;
}

// ════════════════════════════════════════════════════════
// DRAGON
// ════════════════════════════════════════════════════════
function buildDragon(){
  const g=new THREE.Group();
  const sc=new THREE.MeshLambertMaterial({color:0xcc2200,emissive:0x770000,emissiveIntensity:0.5});
  const sd=new THREE.MeshLambertMaterial({color:0x881100,emissive:0x330000,emissiveIntensity:0.3});
  const belly=new THREE.MeshLambertMaterial({color:0xff8844,emissive:0x882200,emissiveIntensity:0.4});
  const eyeM=new THREE.MeshBasicMaterial({color:0xffff00});
  const body=new THREE.Mesh(new THREE.BoxGeometry(1.4,1.0,2.2),sc);body.position.set(0,0,0);g.add(body);
  const bel=new THREE.Mesh(new THREE.BoxGeometry(1.0,0.3,1.8),belly);bel.position.set(0,-0.36,0);g.add(bel);
  const neck=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.7,0.6),sc);neck.position.set(0,0.4,-1.4);neck.rotation.set(-0.4,0,0);g.add(neck);
  const head=new THREE.Mesh(new THREE.BoxGeometry(0.8,0.6,1.0),sc);head.position.set(0,0.75,-2.1);g.add(head);
  const snout=new THREE.Mesh(new THREE.BoxGeometry(0.55,0.3,0.6),sc);snout.position.set(0,0.55,-2.65);g.add(snout);
  for(const s of[-1,1]){const horn=new THREE.Mesh(new THREE.ConeGeometry(0.07,0.45,5),sd);horn.position.set(s*0.28,1.12,-2.05);horn.rotation.set(0.2,0,s*0.25);g.add(horn);}
  for(const s of[-1,1]){
    const eye=new THREE.Mesh(new THREE.BoxGeometry(0.18,0.18,0.08),eyeM);eye.position.set(s*0.32,0.85,-2.55);g.add(eye);
    const el=new THREE.PointLight(0xffff00,2,3);el.position.set(s*0.32,0.85,-2.4);g.add(el);
  }
  for(let i=0;i<5;i++){const tooth=new THREE.Mesh(new THREE.ConeGeometry(0.06,0.22,4),new THREE.MeshLambertMaterial({color:0xffffcc}));tooth.rotation.set(Math.PI,0,0);tooth.position.set(-0.32+i*0.16,0.4,-2.65);g.add(tooth);}
  [[0.5,0.7,1.1,-0.1],[0.35,0.65,1.9,-0.3],[0.2,0.5,2.5,-0.55],[0.1,0.35,3.0,-0.8]].forEach(([r,l,z,y])=>{const ts=new THREE.Mesh(new THREE.CylinderGeometry(r*0.7,r,l,6),sc);ts.rotation.set(0.35,0,0);ts.position.set(0,y,z);g.add(ts);});
  for(const s of[-1,1]){
    const wg=new THREE.Group();
    const arm=new THREE.Mesh(new THREE.BoxGeometry(0.14,0.12,1.8),sd);arm.rotation.set(0,0,s*0.9);arm.position.set(s*1.1,0.55,0.3);wg.add(arm);
    const wMat=new THREE.MeshLambertMaterial({color:0xaa1100,emissive:0x440000,emissiveIntensity:0.3,side:THREE.DoubleSide,transparent:true,opacity:0.88});
    const w1=new THREE.Mesh(new THREE.BoxGeometry(1.6,0.06,1.1),wMat);w1.position.set(s*1.8,0.2,0.2);w1.rotation.set(0,0,s*0.18);wg.add(w1);
    const w2=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.06,0.9),wMat);w2.position.set(s*2.2,-0.2,1.0);w2.rotation.set(0.1,0,s*0.22);wg.add(w2);
    g.add(wg);
    if(s<0) g.userData.wingL=wg; else g.userData.wingR=wg;
  }
  for(const s of[-1,1]){
    const leg=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.1,0.6,5),sc);leg.rotation.set(0.2,0,s*0.35);leg.position.set(s*0.5,-0.7,0.2);g.add(leg);
    for(let i=0;i<3;i++){const cl=new THREE.Mesh(new THREE.ConeGeometry(0.06,0.25,4),sd);cl.rotation.set(-0.7,0,0);cl.position.set(s*0.5+s*(i-1)*0.12,-1.15,0.3+i*0.06);g.add(cl);}
  }
  const roarLight=new THREE.PointLight(0xff4400,0,6);roarLight.position.set(0,0.5,-2.5);g.add(roarLight);g.userData.roarLight=roarLight;
  g.scale.set(1.5,1.5,1.5);
  return g;
}

function spawnDragon(){
  if(dragonObj){scene.remove(dragonObj);dragonObj=null;}
  dragonObj=buildDragon();
  dragonObj.position.set(player.position.x, 8, player.position.z-5);
  dragonObj.rotation.set(0, 0, 0);
  dragonObj.userData.phase='swooping';
  dragonObj.userData.swoopT=0;
  scene.add(dragonObj);
}

function stopDragon(){
  if(dragonObj){velY=-2;scene.remove(dragonObj);dragonObj=null;}
  puDragon=0;
  if(player){player.userData.cockpit&&(player.userData.cockpit.visible=curPOV==='first');}
  updatePowerupHUD();
}

function collectPowerup(type){
  const def=PU_DEFS[type];
  if(type==='magnet') puMagnet=def.dur;
  if(type==='speed')  puSpeed=def.dur;
  if(type==='shield') puShield=def.dur;
  if(type==='dragon'){ puDragon=def.dur; spawnDragon(); }
  playTone(400,'sine',0.06,0.3,1200);
  setTimeout(()=>playTone(600,'sine',0.08,0.25,1600),60);
  setTimeout(()=>playTone(900,'sine',0.1,0.2,2000),130);
  burst(player.position.clone(),def.col);
  updatePowerupHUD();
}

function updatePowerupHUD(){
  const defs={magnet:{t:puMagnet,dur:PU_DEFS.magnet.dur},speed:{t:puSpeed,dur:PU_DEFS.speed.dur},shield:{t:puShield,dur:PU_DEFS.shield.dur},dragon:{t:puDragon,dur:PU_DEFS.dragon.dur}};
  for(const[k,v] of Object.entries(defs)){
    const pill=document.getElementById('pu-'+k);
    const bar=document.getElementById('pu-'+k+'-bar');
    if(pill){pill.style.opacity=v.t>0?'1':'0';}
    if(bar){bar.style.width=Math.max(0,(v.t/v.dur)*100)+'%';}
  }
  document.getElementById('shield-glow').style.opacity=puShield>0?'1':'0';
  document.getElementById('speed-lines').style.opacity=puSpeed>0||puDragon>0?'1':'0';
  document.getElementById('speed-tunnel').style.opacity=puSpeed>0||puDragon>0?'1':'0';
}

function updateLivesUI(){for(let i=1;i<=3;i++){const h=document.getElementById('h'+i);if(h)h.className='heart'+(i>lives?' lost':'');}}
const keys={};
addEventListener('keydown',e=>{
  if(e.code==='Escape'&&running)togglePause();
  keys[e.code]=true;
});
addEventListener('keyup',e=>keys[e.code]=false);

// ════════════════════════════════════════════════════════
// PAUSE SYSTEM
// ════════════════════════════════════════════════════════
function togglePause(){
  if(!running&&!paused)return;
  paused=!paused;
  const overlay=document.getElementById('pause-overlay');
  if(paused){
    overlay.classList.add('visible');
    // Update live stats in pause menu
    document.getElementById('pause-coins').textContent=score;
    document.getElementById('pause-km').textContent=(distanceM/1000).toFixed(2)+' km';
    document.getElementById('pause-best').textContent=highscoreKm.toFixed(2)+' km';
    document.getElementById('pause-biome').textContent=BIOMES[curBiome].name+' · '+WEATHERS[curWeather].name;
    // Pause audio
    try{if(audioCtx)audioCtx.suspend();}catch(e){}
    // Update button icon
    document.getElementById('pause-btn').textContent='▶ MENU';
    document.getElementById('pause-btn').title='Resume (ESC)';
  } else {
    overlay.classList.remove('visible');
    // Resume audio
    try{if(audioCtx)audioCtx.resume();}catch(e){}
    document.getElementById('pause-btn').textContent='⏸ MENU';
    document.getElementById('pause-btn').title='Pause (ESC)';
  }
}

function pauseRestart(){
  paused=false;
  document.getElementById('pause-overlay').classList.remove('visible');
  try{if(audioCtx)audioCtx.resume();}catch(e){}
  document.getElementById('pause-btn').textContent='⏸ MENU';
  stopEngine();stopRain();stopBGMusicFull();
  initGame();running=true;
  setTimeout(()=>{startEngine();bgStarted=false;startBGMusic();},80);
}

function pauseQuit(){
  paused=false;running=false;
  document.getElementById('pause-overlay').classList.remove('visible');
  document.getElementById('pause-btn').style.display='none';
  document.getElementById('mobile-controls').style.display='none';
  try{if(audioCtx)audioCtx.resume();}catch(e){}
  stopEngine();stopRain();stopBGMusicFull();
  // Go back to title/start screen
  document.getElementById('overlay').style.display='flex';
}

// ════════════════════════════════════════════════════════
// TOUCH CONTROLS — continuous swipe-to-steer
// ════════════════════════════════════════════════════════
const dot=document.getElementById('touch-dot');
let touchId=null,touchSX=0,touchSY=0,touchCX=0,touchCY=0,touchActive=false;
let touchLeft=false,touchRight=false,swipeHintTimer=3;

function showDot(x,y){
  dot.style.left=x+'px';dot.style.top=y+'px';dot.style.opacity='1';
}
function hideDot(){dot.style.opacity='0';}

canvas.addEventListener('touchstart',e=>{
  e.preventDefault();
  if(touchId!==null)return;
  const t=e.changedTouches[0];
  touchId=t.identifier;touchSX=t.clientX;touchSY=t.clientY;
  touchCX=t.clientX;touchCY=t.clientY;touchActive=true;
  showDot(t.clientX,t.clientY);
},{passive:false});

canvas.addEventListener('touchmove',e=>{
  e.preventDefault();
  for(let t of e.changedTouches){
    if(t.identifier!==touchId)continue;
    touchCX=t.clientX;touchCY=t.clientY;
    const dx=touchCX-touchSX;
    if(dx>10){touchLeft=false;touchRight=true;}
    else if(dx<-10){touchLeft=true;touchRight=false;}
    else{touchLeft=false;touchRight=false;}
    showDot(t.clientX,t.clientY);
  }
},{passive:false});

canvas.addEventListener('touchend',e=>{
  e.preventDefault();
  for(let t of e.changedTouches){
    if(t.identifier!==touchId)continue;
    const dx=t.clientX-touchSX,dy=t.clientY-touchSY;
    if(dy<-40&&Math.abs(dy)>Math.abs(dx)*0.8){
      keys['Space']=true;setTimeout(()=>keys['Space']=false,80);
    }
    touchId=null;touchActive=false;touchLeft=false;touchRight=false;
    hideDot();
  }
},{passive:false});

canvas.addEventListener('touchcancel',e=>{
  touchId=null;touchActive=false;touchLeft=false;touchRight=false;hideDot();
},{passive:false});

function applyTouchKeys(){
  if(touchLeft){keys['ArrowLeft']=true;keys['ArrowRight']=false;}
  else if(touchRight){keys['ArrowRight']=true;keys['ArrowLeft']=false;}
  else if(!touchActive){keys['ArrowLeft']=false;keys['ArrowRight']=false;}
}
function updateSwipeHint(dt){
  if(swipeHintTimer>0){
    swipeHintTimer-=dt;
    const el=document.getElementById('swipe-hint');
    if(el)el.style.opacity=Math.max(0,Math.min(0.5,swipeHintTimer*0.5));
  }
}

// ════════════════════════════════════════════════════════
// MOBILE SLIDE CONTROLS — dedicated left/right/jump buttons
// ════════════════════════════════════════════════════════
const mcLeft=document.getElementById('mc-left');
const mcRight=document.getElementById('mc-right');
const mcJump=document.getElementById('mc-jump');
const mcThumb=document.getElementById('mc-slider-thumb');

let mcLeftHeld=false,mcRightHeld=false;

function mcSetLeft(on){
  mcLeftHeld=on;
  mcLeft.classList.toggle('pressed',on);
  updateMCThumb();
}
function mcSetRight(on){
  mcRightHeld=on;
  mcRight.classList.toggle('pressed',on);
  updateMCThumb();
}
function updateMCThumb(){
  // Slide thumb: 50% = center, left = ~20%, right = ~80%
  if(mcLeftHeld) mcThumb.style.left='22%';
  else if(mcRightHeld) mcThumb.style.left='78%';
  else mcThumb.style.left='50%';
  mcThumb.style.background=mcLeftHeld||mcRightHeld?'rgba(255,200,80,0.9)':'rgba(255,200,80,0.7)';
}

// Touch-down / touch-up for left
mcLeft.addEventListener('touchstart',e=>{e.preventDefault();e.stopPropagation();mcSetLeft(true);},{passive:false});
mcLeft.addEventListener('touchend',e=>{e.preventDefault();e.stopPropagation();mcSetLeft(false);},{passive:false});
mcLeft.addEventListener('touchcancel',e=>{e.preventDefault();mcSetLeft(false);},{passive:false});
// Mouse fallback
mcLeft.addEventListener('mousedown',e=>{mcSetLeft(true);});
mcLeft.addEventListener('mouseup',e=>{mcSetLeft(false);});
mcLeft.addEventListener('mouseleave',e=>{mcSetLeft(false);});

// Touch-down / touch-up for right
mcRight.addEventListener('touchstart',e=>{e.preventDefault();e.stopPropagation();mcSetRight(true);},{passive:false});
mcRight.addEventListener('touchend',e=>{e.preventDefault();e.stopPropagation();mcSetRight(false);},{passive:false});
mcRight.addEventListener('touchcancel',e=>{e.preventDefault();mcSetRight(false);},{passive:false});
mcRight.addEventListener('mousedown',e=>{mcSetRight(true);});
mcRight.addEventListener('mouseup',e=>{mcSetRight(false);});
mcRight.addEventListener('mouseleave',e=>{mcSetRight(false);});

// Jump button
mcJump.addEventListener('touchstart',e=>{
  e.preventDefault();e.stopPropagation();
  mcJump.classList.add('pressed');
  keys['Space']=true;
},{passive:false});
mcJump.addEventListener('touchend',e=>{
  e.preventDefault();e.stopPropagation();
  mcJump.classList.remove('pressed');
  setTimeout(()=>keys['Space']=false,80);
},{passive:false});
mcJump.addEventListener('mousedown',e=>{mcJump.classList.add('pressed');keys['Space']=true;});
mcJump.addEventListener('mouseup',e=>{mcJump.classList.remove('pressed');setTimeout(()=>keys['Space']=false,80);});

function applyMCKeys(){
  if(mcLeftHeld){keys['ArrowLeft']=true;keys['ArrowRight']=false;}
  else if(mcRightHeld){keys['ArrowRight']=true;keys['ArrowLeft']=false;}
  else if(!touchActive&&!mcLeftHeld&&!mcRightHeld){
    // only clear if swipe also not active
    if(!touchLeft&&!touchRight){keys['ArrowLeft']=false;keys['ArrowRight']=false;}
  }
}

function initGame(){
  if(player)scene.remove(player);if(trex)scene.remove(trex);
  coins.forEach(c=>scene.remove(c));coins=[];obstacles.forEach(o=>scene.remove(o));obstacles=[];
  for(let i=particles.length-1;i>=0;i--){scene.remove(particles[i]);particles.splice(i,1);}
  for(let i=rainParts.length-1;i>=0;i--){scene.remove(rainParts[i]);rainParts.splice(i,1);}
  dustPool.forEach(d=>scene.remove(d));dustPool.length=0;
  score=0;velY=0;onGround=false;trexWaiting=true;trexZ=10;gameSpeed=10;hitFlash=0;hitCooldown=0;speedBoost=0;animalTagTimer=0;
  lives=3;distanceM=0;thunderTimer=4;updateLivesUI();
  puMagnet=0;puSpeed=0;puShield=0;puDragon=0;
  if(dragonObj){scene.remove(dragonObj);dragonObj=null;}
  powerups.forEach(p=>scene.remove(p));powerups=[];
  updatePowerupHUD();
  comboCount=0;comboTimer=0;
  document.getElementById('combo').style.opacity='0';
  biomeIdx=0;weatherIdx=0;nextBiomeKm=1;weatherTimer=20;
  applyBiome('savanna');applyWeather('day');
  document.getElementById('score').textContent='0';document.getElementById('km-val').textContent='0.0 km';
  document.getElementById('dbar').style.width='0%';document.getElementById('animal-tag').style.opacity='0';
  document.getElementById('env-notify').style.opacity='0';
  swipeHintTimer=3;
  paused=false;
  player=buildPlayer();trex=buildTRex();
  // Show pause button and mobile controls
  document.getElementById('pause-btn').style.display='flex';
  document.getElementById('pause-btn').textContent='⏸ MENU';
  document.getElementById('mobile-controls').style.display='block';
  curPOV='third';
  document.querySelectorAll('.pov-btn').forEach(b=>b.classList.remove('active'));
  document.getElementById('pov-third').classList.add('active');
  camera.fov=60;camera.updateProjectionMatrix();
  for(let i=1;i<=7;i++)coins.push(spawnCoin(-i*7));
  for(let i=0;i<4;i++)obstacles.push(spawnAnimal(-28-i*18));
}

// ════════════════════════════════════════════════════════
// RAIN PARTICLES
// ════════════════════════════════════════════════════════
function updateRain(dt){
  const raining=(curWeather==='rain'||curWeather==='thunder');
  const isThunder=(curWeather==='thunder');
  if(raining){
    const spawnCount=isThunder?28:18;
    for(let i=0;i<spawnCount;i++){
      const rx=camera.position.x+(Math.random()-0.5)*30;
      const ry=camera.position.y+3+Math.random()*10;
      const rz=camera.position.z-5+(Math.random()-0.5)*28;
      const len=isThunder?(0.55+Math.random()*0.35):(0.35+Math.random()*0.25);
      const dr=new THREE.Mesh(
        new THREE.CylinderGeometry(0.012,0.022,len,3),
        new THREE.MeshBasicMaterial({color:isThunder?0x99bbdd:0xaaccee,transparent:true,opacity:isThunder?0.55:0.45})
      );
      dr.rotation.set(0.18,0,0);
      dr.position.set(rx,ry,rz);
      const fallSpeed=-(22+Math.random()*10);
      dr.userData.v=new THREE.Vector3((Math.random()-0.5)*0.8, fallSpeed, fallSpeed*0.05);
      dr.userData.life=1.0;
      dr.userData.isSplash=false;
      scene.add(dr);rainParts.push(dr);
    }
    if(isThunder){
      thunderTimer-=dt;
      if(thunderTimer<=0){
        thunderTimer=4+Math.random()*9;
        const fl=document.getElementById('lightning-flash');
        fl.style.opacity='0.7';setTimeout(()=>fl.style.opacity='0',80);setTimeout(()=>fl.style.opacity='0.4',140);setTimeout(()=>fl.style.opacity='0',240);
        playThunder();
      }
    }
  }
  for(let i=rainParts.length-1;i>=0;i--){
    const r=rainParts[i];
    r.userData.life-=dt*(r.userData.isSplash?4:2.8);
    r.position.addScaledVector(r.userData.v,dt);
    if(!r.userData.isSplash && r.position.y<=0.05 && raining){
      r.position.y=0.02;
      r.geometry=new THREE.CylinderGeometry(0.18+Math.random()*0.12,0.02,0.02,6);
      r.rotation.set(0,0,0);
      r.userData.v.set((Math.random()-0.5)*0.5,0,(Math.random()-0.5)*0.5);
      r.userData.isSplash=true;
      r.userData.life=0.35;
    }
    r.material.opacity=r.userData.isSplash?r.userData.life*0.4:r.userData.life*0.5;
    if(r.userData.life<=0){scene.remove(r);rainParts.splice(i,1);}
  }
}

// ════════════════════════════════════════════════════════
// POV SYSTEM
// ════════════════════════════════════════════════════════
let curPOV='third';
function setPOV(pov){
  curPOV=pov;
  document.querySelectorAll('.pov-btn').forEach(b=>b.classList.remove('active'));
  const btn=document.getElementById('pov-'+pov);if(btn)btn.classList.add('active');
  camera.fov=60;
  if(pov==='first'){camera.fov=80;}
  else if(pov==='second'){camera.fov=75;}
  else if(pov==='top'){camera.fov=55;}
  else if(pov==='iso'){camera.fov=45;}
  camera.updateProjectionMatrix();
  if(player&&player.userData.cockpit){
    player.userData.cockpit.visible=(pov==='first');
  }
}

function updateCamera(player,dt,hitFlash){
  if(!player)return;
  const px=player.position.x,py=player.position.y,pz=player.position.z;
  const shake=hitFlash>0;
  const sx=shake?(Math.random()-0.5)*0.14:0;
  const sy=shake?(Math.random()-0.5)*0.09:0;
  if(curPOV==='third'&&trexZ<2.5){curPOV='_auto2nd';}
  else if(curPOV==='_auto2nd'&&trexZ>3.5){curPOV='third';}
  const activePOV=(curPOV==='_auto2nd')?'second':curPOV;
  if(activePOV==='third'){
    const isDragonRide=dragonObj&&dragonObj.userData.phase==='carrying';
    const danger=Math.max(0,1-(trexZ/8));
    const pullBack=isDragonRide?18:(7+danger*5);
    const pullUp=isDragonRide?14:(3.5+danger*2.5);
    const targetFov=isDragonRide?75:(60+danger*18);
    camera.fov+=(targetFov-camera.fov)*dt*4;
    camera.updateProjectionMatrix();
    camera.position.x+=(px+sx-camera.position.x)*dt*6;
    camera.position.y+=(py+pullUp+sy-camera.position.y)*dt*(isDragonRide?3:5);
    camera.position.z+=(pz+pullBack-camera.position.z)*dt*5;
    const lookY=isDragonRide?(dragonObj.position.y*0.5+py*0.5):(py+0.8);
    camera.lookAt(px, lookY, pz-4);
    if(trex){
      const targetOpacity=isDragonRide?1:(trexZ<8 ? Math.max(0.05,(trexZ/8)*0.7) : 1);
      trex.traverse(c=>{
        if(c.isMesh&&c.material){
          c.material.transparent=targetOpacity<1;
          c.material.depthWrite=targetOpacity>0.5;
          const cur=c.material.opacity!==undefined?c.material.opacity:1;
          c.material.opacity=cur+(targetOpacity-cur)*dt*10;
        }
      });
    }
  } else if(activePOV==='first'){
    if(trex) trex.traverse(c=>{if(c.isMesh&&c.material){c.material.transparent=false;c.material.opacity=1;c.material.depthWrite=true;}});
    const leanX=player.rotation.z*0.3;
    camera.fov=80;camera.updateProjectionMatrix();
    camera.position.set(px+sx, py+1.92+sy, pz-0.1);
    camera.lookAt(px+leanX*2, py+1.78, pz-20);
    if(player.userData.cockpit){
      const ck=player.userData.cockpit;
      ck.rotation.set(0, 0, player.rotation.z*0.35);
      ck.position.set(0, 1.95, -0.05);
    }
  } else if(activePOV==='second'){
    const tx=trex?trex.position.x:px;
    const tz=trex?trex.position.z:pz+trexZ;
    const midX=(tx+px)*0.5;
    const midZ=(tz+pz)*0.5;
    const camX=tx+(tx-px)*0.25;
    const camZ=tz+(tz-pz)*0.3+6;
    const camY=Math.max(8, (tz-pz)*0.6+9);
    camera.position.x+=(camX+sx-camera.position.x)*dt*5;
    camera.position.y+=(camY+sy-camera.position.y)*dt*4;
    camera.position.z+=(camZ-camera.position.z)*dt*5;
    camera.lookAt(midX, py+1.2, midZ-2);
  } else if(activePOV==='top'){
    camera.position.set(px+sx*0.3,py+22,pz+3);
    camera.lookAt(px,py,pz-8);
  } else if(activePOV==='iso'){
    const isoD=14;
    camera.position.set(px+isoD*0.7+sx,py+isoD*0.85,pz+isoD*0.7+sy);
    camera.lookAt(px,py,pz-2);
  }
}

// ════════════════════════════════════════════════════════
// GAME LOOP
// ════════════════════════════════════════════════════════
let last=performance.now();
function loop(){
  requestAnimationFrame(loop);const now=performance.now();const dt=Math.min((now-last)/1000,0.05);last=now;
  // PAUSED: just render the frozen scene
  if(!running||paused){renderer.render(scene,camera);return;}
  applyTouchKeys();
  applyMCKeys();  // ← apply mobile control keys
  gameSpeed=Math.min(10+score*0.2,28);
  const wScroll=puDragon>0&&dragonObj&&dragonObj.userData.phase==='carrying'?gameSpeed*23:puSpeed>0?gameSpeed*20:gameSpeed+(speedBoost>0?3:0);
  distanceM+=wScroll*dt;
  const kmNow=(distanceM/1000);
  document.getElementById('km-val').textContent=kmNow.toFixed(2)+' km';
  if(kmNow>highscoreKm){
    highscoreKm=kmNow;
    localStorage.setItem('dc_hs',highscoreKm.toFixed(2));
    document.getElementById('highscore-val').textContent=highscoreKm.toFixed(2)+' km';
  }
  updateEngine(gameSpeed);
  updateBGMusicIntensity(trexZ);
  if(kmNow>=nextBiomeKm){ autoRotateBiome(); }
  weatherTimer-=dt;
  if(weatherTimer<=0){ weatherTimer=20; autoRotateWeather(); }

  groundTiles.forEach(t=>{t.position.z+=wScroll*dt;if(t.position.z>TILE_LEN*1.5)t.position.z-=NUM_TILES*TILE_LEN;});
  sceneryPool.forEach(s=>{s.position.z+=wScroll*dt;if(s.position.z>15)s.position.z-=330;});
  coins.forEach(c=>{c.position.z+=wScroll*dt;c.rotation.z+=dt*2.5;});

  obstacles.forEach(o=>{
    if(o.userData.blasted){o.position.z+=wScroll*dt*0.1;return;}
    const spd=(o.userData.runSpeed||3);
    o.position.z+=(wScroll+spd)*dt;
    if(o.userData.weaveAmp&&o.userData.animalName!=='CAR'&&o.userData.animalName!=='BUS'){
      const wt=now/1000*o.userData.weaveFreq+o.userData.weavePhase;
      o.position.x=o.userData.baseX+Math.sin(wt)*o.userData.weaveAmp;
    }
  });

  obstacles=obstacles.filter(o=>{
    if(o.userData.blasted){
      if(o.position.z>18||o.position.y<-5||Math.abs(o.position.x)>25){scene.remove(o);return false;}
      return true;
    }
    if(o.position.z>10){scene.remove(o);return false;}
    return true;
  });
  const liveObstacles=obstacles.filter(o=>!o.userData.blasted);
  while(liveObstacles.length+obstacles.filter(o=>o.userData.blasted).length < 5 || liveObstacles.length<5){
    const front=liveObstacles.reduce((m,o)=>Math.min(m,o.position.z),-5);
    const newObs=spawnAnimal(front-22-Math.random()*14);
    obstacles.push(newObs);liveObstacles.push(newObs);
    if(liveObstacles.length>=5)break;
  }

  obstacles.forEach(o=>{
    const legs=o.userData.legs||[];
    const spd=(o.userData.runSpeed||3)+gameSpeed;
    const animT=now*0.001*(spd*0.22)+(o.userData.animOffset||0);
    const amp=o.userData.ampX||0.65;
    legs.forEach(({pivot,phase})=>pivot.rotation.set(Math.sin(animT+phase)*amp,0,0));
    const bobAmt=Math.min(0.12,spd*0.006);
    if(o.userData.bodyMesh)o.position.y=Math.abs(Math.sin(animT*2))*bobAmt;
    if(o.userData.isKangaroo)o.position.y=Math.abs(Math.sin(animT*2))*0.3;
    if(o.userData.neckMesh)o.userData.neckMesh.rotation.set(-0.3+Math.sin(animT)*0.2,0,0);
    const lean=Math.min(0.15,spd*0.007);
    if(!o.userData.isKangaroo&&o.userData.animalName!=='CAR'&&o.userData.animalName!=='BUS'&&o.userData.animalName!=='POD'){
      o.rotation.set(-lean,Math.PI,0);
    }
    if(o.userData.animalName==='POD'&&o.userData.warnLight){
      const flash=Math.sin(now*0.006)*0.5+0.5;
      o.userData.warnLight.intensity=0.5+flash*2.5;
      if(o.userData.warnLens) o.userData.warnLens.material.color.setHex(flash>0.5?0xffee00:0xff6600);
    }
  });

  while(coins.length<8){const front=coins.reduce((m,c)=>Math.min(m,c.position.z),0);coins.push(spawnCoin(front-7-Math.random()*5));}
  coins=coins.filter(c=>{if(c.position.z>6){scene.remove(c);return false;}return true;});

  const lat=7;
  const dragScale=touchActive?Math.min(1.5,0.5+Math.abs(touchCX-touchSX)/80):1;
  const mcDragScale=mcLeftHeld||mcRightHeld?1.0:1.0;
  if(keys['ArrowLeft']||keys['KeyA'])player.position.x=Math.max(player.position.x-lat*dragScale*dt,-3.5);
  if(keys['ArrowRight']||keys['KeyD'])player.position.x=Math.min(player.position.x+lat*dragScale*dt,3.5);
  if((keys['Space']||keys['ArrowUp']||keys['KeyW'])&&onGround){velY=10;onGround=false;playJump();}
  if(!dragonObj||dragonObj.userData.phase!=='carrying'){
    velY-=24*dt;player.position.y+=velY*dt;
    if(player.position.y<=0){player.position.y=0;velY=0;onGround=true;if(trexWaiting){trexWaiting=false;}}
  }

  const ws=wScroll*dt*1.8;
  if(player.userData.fwG)player.userData.fwG.rotation.z+=ws;
  if(player.userData.rwG)player.userData.rwG.rotation.z+=ws;

  const movingLeft=(keys['ArrowLeft']||keys['KeyA']);
  const movingRight=(keys['ArrowRight']||keys['KeyD']);
  const isDrifting=movingLeft||movingRight;
  const driftDir=movingLeft?1:movingRight?-1:0;
  const maxLeanZ=0.32;
  const maxYaw=0.28;
  if(movingLeft){
    player.rotation.set(0,Math.min(player.rotation.y+dt*4.5, maxYaw),Math.min(player.rotation.z+dt*5, maxLeanZ));
  } else if(movingRight){
    player.rotation.set(0,Math.max(player.rotation.y-dt*4.5,-maxYaw),Math.max(player.rotation.z-dt*5,-maxLeanZ));
  } else {
    player.rotation.set(0,player.rotation.y*Math.pow(0.04,dt),player.rotation.z*Math.pow(0.12,dt));
  }

  if(isDrifting&&onGround&&Math.random()<0.55){
    const rwPos=player.userData.rwG
      ? new THREE.Vector3().setFromMatrixPosition(player.userData.rwG.matrixWorld)
      : new THREE.Vector3(player.position.x, 0.3, player.position.z+0.65);
    for(let i=0;i<2;i++){
      const sm=new THREE.Mesh(new THREE.SphereGeometry(0.1+Math.random()*0.08,4,4),new THREE.MeshBasicMaterial({color:0xaaaaaa,transparent:true,opacity:0.55}));
      sm.position.set(rwPos.x+(Math.random()-0.5)*0.3,0.15+Math.random()*0.2,rwPos.z+(Math.random()-0.5)*0.2);
      sm.userData.v=new THREE.Vector3(driftDir*(1.5+Math.random()*2),Math.random()*1.5+0.5,Math.random()*0.8);
      sm.userData.life=0.7+Math.random()*0.3;
      scene.add(sm);particles.push(sm);
    }
  }
  if(isDrifting&&onGround&&Math.abs(player.rotation.z)>0.2&&Math.random()<0.25){
    spawnDust(player.position.x, player.position.z+0.6);
  }

  if(onGround&&Math.random()<0.3)spawnDust(player.position.x+(Math.random()-0.5)*0.3,player.position.z+0.6);
  const trexStride=Math.abs(Math.sin(now*0.009));
  if(trexStride<0.05&&Math.random()<0.5){
    for(let i=0;i<3;i++) spawnDust(trex.position.x+(Math.random()-0.5)*1.2, trex.position.z+(Math.random()-0.5)*0.8);
  }
  if(speedBoost>0)speedBoost-=dt;

  if(puMagnet>0){puMagnet=Math.max(0,puMagnet-dt);}
  if(puSpeed>0) {puSpeed =Math.max(0,puSpeed-dt);}
  if(puShield>0){puShield=Math.max(0,puShield-dt);}
  if(puDragon>0){
    puDragon=Math.max(0,puDragon-dt);
    if(puDragon<=0) stopDragon();
  }
  updatePowerupHUD();

  if(dragonObj&&player){
    const d=dragonObj;
    d.userData.swoopT=(d.userData.swoopT||0)+dt;
    const t=d.userData.swoopT;
    if(d.userData.wingL) d.userData.wingL.rotation.z= Math.sin(t*7)*0.55+0.3;
    if(d.userData.wingR) d.userData.wingR.rotation.z=-Math.sin(t*7)*0.55-0.3;
    if(d.userData.roarLight) d.userData.roarLight.intensity=Math.max(0,Math.sin(t*5)*0.8);
    if(d.userData.phase==='swooping'){
      d.position.x+=(player.position.x-d.position.x)*dt*5;
      d.position.y+=(2.5-d.position.y)*dt*5;
      d.position.z+=(player.position.z-d.position.z)*dt*5;
      if(d.position.y<4&&t>0.2){
        d.userData.phase='carrying';d.userData.swoopT=0;
        playTone(80,'sawtooth',0.5,0.4,55);playTone(160,'sawtooth',0.3,0.3,80);playNoise(0.4,0.25,60);
        if(trex) trex.traverse(c=>{if(c.isMesh&&c.material){c.material.transparent=false;c.material.opacity=1;c.material.depthWrite=true;}});
      }
    } else if(d.userData.phase==='carrying'){
      const swayX=player.position.x+Math.sin(t*0.8)*1.2;
      d.position.x+=(swayX-d.position.x)*dt*2;
      d.position.y+=(10+Math.sin(t*1.2)*0.6-d.position.y)*dt*2.5;
      d.position.z+=(player.position.z-d.position.z)*dt*3;
      d.rotation.x=Math.sin(t*1.5)*0.1;d.rotation.z=Math.sin(t*0.8)*0.06;
      player.position.x=d.position.x;player.position.y=d.position.y-2.6;
      velY=0;onGround=false;
      trexZ=Math.min(trexZ+dt*3,12);
      if(Math.floor(t*3)!==Math.floor((t-dt)*3)&&Math.random()<0.4){
        playTone(120,'sawtooth',0.2,0.15,80);
        for(let i=0;i<4;i++){
          const fb=new THREE.Mesh(new THREE.SphereGeometry(0.1+Math.random()*0.1,4,4),new THREE.MeshBasicMaterial({color:Math.random()<0.5?0xff4400:0xffcc00,transparent:true,opacity:0.9}));
          fb.position.set(d.position.x+(Math.random()-0.5)*0.4,d.position.y-1.2,d.position.z-2.5-i*0.3);
          fb.userData.v=new THREE.Vector3((Math.random()-0.5)*1.5,-(1+Math.random()),-(3+Math.random()*2));
          fb.userData.life=0.5+Math.random()*0.3;
          scene.add(fb);particles.push(fb);
        }
      }
      if(puDragon>0&&puDragon<=2) d.userData.phase='releasing';
    } else if(d.userData.phase==='releasing'){
      d.position.x+=(player.position.x-d.position.x)*dt*2;
      d.position.y+=(3-d.position.y)*dt*1.5;
      d.position.z+=(player.position.z-d.position.z)*dt*3;
      player.position.x=d.position.x;
      player.position.y=Math.max(0,d.position.y-2.3);
      velY=0;onGround=false;
      if(d.position.y<3.5){velY=1.5;onGround=false;}
    }
  }

  if(powerups.length<2&&Math.random()<0.004){
    const front=powerups.length?powerups.reduce((m,p)=>Math.min(m,p.position.z),0):-10;
    powerups.push(spawnPowerup(Math.min(front,-8)-18-Math.random()*12));
  }
  const puT=now/1000;
  powerups.forEach(p=>{
    p.position.z+=wScroll*dt;
    p.position.y=1.1+Math.sin(puT*2.5+p.position.x)*0.22;
    p.userData.gem.rotation.set(puT*1.4,puT*0.9,0);
    p.userData.ring.rotation.z+=dt*1.8;
  });
  powerups=powerups.filter(p=>{if(p.position.z>8){scene.remove(p);return false;}return true;});
  powerups=powerups.filter(p=>{
    const dx=p.position.x-player.position.x,dz=p.position.z-player.position.z,dy=p.position.y-player.position.y-0.85;
    if(Math.sqrt(dx*dx+dy*dy+dz*dz)<1.3){collectPowerup(p.userData.puType);scene.remove(p);return false;}
    return true;
  });

  const baseSpeed=gameSpeed;
  const effectiveSpeed=puSpeed>0 ? baseSpeed*20 : baseSpeed+(speedBoost>0?3:0);
  const cr=0.18+score*0.012;
  if(!trexWaiting){
    if(puSpeed>0){ trexZ=Math.min(trexZ+effectiveSpeed*0.022*dt,12); }
    else { trexZ-=cr*dt; }
    if(trexZ<0.3){endGame('caught');return;}
  }
  trex.position.z=player.position.z+trexZ;trex.position.x+=(player.position.x-trex.position.x)*dt*2;
  trex.position.y=Math.abs(Math.sin(now*0.008))*0.18;
  const ts=now*0.009;
  trex.userData.ll.rotation.set(Math.sin(ts)*0.75,0,0);
  trex.userData.rl.rotation.set(-Math.sin(ts)*0.75,0,0);
  trex.rotation.set(0, Math.sin(ts*0.5)*0.06, Math.sin(ts)*0.04);
  trex.position.y=Math.abs(Math.sin(ts*0.9))*0.22;

  if(hitCooldown>0)hitCooldown-=dt;
  if(animalTagTimer>0){animalTagTimer-=dt;document.getElementById('animal-tag').style.opacity=animalTagTimer>0?Math.min(animalTagTimer*4,1):0;}

  obstacles.forEach(o=>{
    const dx=Math.abs(o.position.x-player.position.x),dz=Math.abs(o.position.z-player.position.z);
    const hw=(o.userData.w||0.7)+0.38,oh=(o.userData.h||1.0);
    if(dx<hw&&dz<1.1&&player.position.y<oh&&hitCooldown<=0){
      if(puDragon>0){
        const blastDir=o.position.x>player.position.x?1:-1;
        if(!o.userData.blasted){
          o.userData.blasted=true;o.userData.blastVY=14+Math.random()*8;o.userData.blastVX=blastDir*(7+Math.random()*5);o.userData.blastVZ=-(10+Math.random()*6);o.userData.blastSpin=Math.PI*4*(Math.random()<0.5?1:-1);
          burst(o.position.clone(),0xff4400);burst(o.position.clone(),0xffcc00);
        }
        hitCooldown=0.3;
      } else if(puSpeed>0){
        const blastDir=o.position.x>player.position.x?1:-1;
        if(!o.userData.blasted){
          o.userData.blasted=true;o.userData.blastVY=12+Math.random()*8;o.userData.blastVX=blastDir*(6+Math.random()*4);o.userData.blastVZ=-(8+Math.random()*6);o.userData.blastSpin=Math.PI*3*(Math.random()<0.5?1:-1);
          burst(o.position.clone(),0xffcc00);burst(o.position.clone(),0xff8800);
        }
        hitCooldown=0.3;
      } else if(puShield>0){
        const blastDir=o.position.x>player.position.x?1:-1;
        if(!o.userData.blasted){
          o.userData.blasted=true;o.userData.blastVY=10+Math.random()*6;o.userData.blastVX=blastDir*(8+Math.random()*5);o.userData.blastVZ=-(6+Math.random()*5);o.userData.blastSpin=Math.PI*2.5*(Math.random()<0.5?1:-1);
          burst(o.position.clone(),0x44ff88);burst(player.position.clone(),0x44ff88);
        }
        hitCooldown=0.6;velY=2;hitFlash=0.12;
      } else {
        const nm=o.userData.animalName||'';flashHit(nm);
        if(running){velY=2.5;burst(player.position.clone(),0xff4400);document.getElementById('animal-tag').textContent=nm+'!';animalTagTimer=1.2;}
      }
    }
  });

  obstacles.forEach(o=>{
    if(o.userData.blasted){
      const bdt=dt;
      o.userData.blastVY-=22*bdt;
      o.position.x+=o.userData.blastVX*bdt;o.position.y+=o.userData.blastVY*bdt;o.position.z+=o.userData.blastVZ*bdt;
      o.rotation.set(o.rotation.x+o.userData.blastSpin*bdt*0.4,Math.PI,o.rotation.z+o.userData.blastSpin*bdt*0.3);
    }
  });

  if(hitFlash>0){hitFlash-=dt;}

  coins=coins.filter(c=>{
    if(puMagnet>0){
      const dx=c.position.x-player.position.x,dz=c.position.z-player.position.z,dy=c.position.y-player.position.y-0.85;
      const dist=Math.sqrt(dx*dx+dy*dy+dz*dz);
      if(dist<8){
        const pull=Math.min(1,20/Math.max(dist,0.5));
        c.position.x+=(player.position.x-c.position.x)*pull*dt*5;
        c.position.y+=(player.position.y+0.85-c.position.y)*pull*dt*5;
        c.position.z+=(player.position.z-c.position.z)*pull*dt*5;
      }
    }
    const dx=c.position.x-player.position.x,dz=c.position.z-player.position.z,dy=c.position.y-player.position.y-0.85;
    if(Math.sqrt(dx*dx+dy*dy+dz*dz)<1.1){
      comboCount++;comboTimer=2.2;
      const bonus=comboCount>=5?2:1;
      burst(c.position.clone(),comboCount>=5?0xffcc00:0x00ff78);
      playCoin();scene.remove(c);score+=bonus;
      document.getElementById('score').textContent=score;
      trexZ=Math.min(trexZ+1.5,12);speedBoost=0.4;
      if(comboCount>=2){document.getElementById('combo-val').textContent='x'+comboCount;document.getElementById('combo').style.opacity='1';}
      return false;
    }return true;
  });

  if(comboTimer>0){comboTimer-=dt;if(comboTimer<=0){comboCount=0;document.getElementById('combo').style.opacity='0';}}

  const dbarEl=document.querySelector('.bar-bg');
  if(dbarEl){
    const danger=(1-trexZ/10);
    if(!trexWaiting && danger>0.75) dbarEl.classList.add('danger-close');
    else dbarEl.classList.remove('danger-close');
  }

  if(puSpeed>0&&onGround&&Math.random()<0.6){
    const fireP=new THREE.Mesh(new THREE.SphereGeometry(0.12+Math.random()*0.1,4,4),new THREE.MeshBasicMaterial({color:Math.random()<0.5?0xff6600:0xffcc00,transparent:true}));
    fireP.position.set(player.position.x+(Math.random()-0.5)*0.3,player.position.y+0.3,player.position.z+0.8);
    fireP.userData.v=new THREE.Vector3((Math.random()-0.5)*1.5,Math.random()*3+1,(Math.random()*2+1));
    fireP.userData.life=0.6;scene.add(fireP);particles.push(fireP);
  }

  for(let i=dustPool.length-1;i>=0;i--){const d=dustPool[i];d.userData.life-=dt*1.8;d.position.addScaledVector(d.userData.v,dt);d.userData.v.y-=4*dt;d.material.opacity=d.userData.life*0.45;if(d.userData.life<=0){scene.remove(d);dustPool.splice(i,1);}}
  for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.userData.life-=dt*2;p.position.addScaledVector(p.userData.v,dt);p.userData.v.y-=10*dt;p.material.opacity=p.userData.life;if(p.userData.life<=0){scene.remove(p);particles.splice(i,1);}}

  updateRain(dt);
  updateHeadlight();
  updateSwipeHint(dt);

  document.getElementById('hit-flash').style.opacity=hitFlash>0?Math.min(hitFlash*2.5,1):0;
  document.getElementById('dbar').style.width=trexWaiting ? '0%' : Math.max(0,Math.min(100,(1-trexZ/10)*100))+'%';

  updateCamera(player,dt,hitFlash);
  renderer.render(scene,camera);
}

function endGame(reason='caught'){
  running=false;paused=false;
  document.getElementById('pause-btn').style.display='none';
  document.getElementById('mobile-controls').style.display='none';
  document.getElementById('pause-overlay').classList.remove('visible');
  stopEngine();stopRain();stopBGMusicFull();playTRexRoar();
  const km=(distanceM/1000).toFixed(2);
  const isNew=parseFloat(km)>=highscoreKm-0.001;
  const stats=`${isNew?'NEW BEST! ':''} Coins: ${score}  ·  ${km} km<br>${BIOMES[curBiome].name} · ${WEATHERS[curWeather].name}<br><span style="color:rgba(255,200,0,0.6);font-size:18px">BEST: ${highscoreKm.toFixed(2)} km</span>`;
  if(reason==='dead'){
    document.getElementById('final-dead').innerHTML=stats;
    document.getElementById('dead-overlay').style.display='flex';
  } else {
    document.getElementById('final-caught').innerHTML=stats;
    document.getElementById('caught-overlay').style.display='flex';
  }
}
function flashHit(nm){
  playHit();playAnimalSound(nm||'');hitFlash=0.5;hitCooldown=1.8;trexZ=Math.max(trexZ-4,1.5);lives--;updateLivesUI();
  if(lives<=0)endGame('dead');
}
document.getElementById('start-btn').addEventListener('click',()=>{
  document.getElementById('overlay').style.display='none';
  stopEngine();stopRain();stopBGMusicFull();
  initGame();running=true;
  setTimeout(()=>{startEngine();bgStarted=false;startBGMusic();},80);
});
document.getElementById('retry-caught').addEventListener('click',()=>{
  document.getElementById('caught-overlay').style.display='none';
  stopEngine();stopRain();stopBGMusicFull();
  initGame();running=true;
  setTimeout(()=>{startEngine();bgStarted=false;startBGMusic();},80);
});
document.getElementById('retry-dead').addEventListener('click',()=>{
  document.getElementById('dead-overlay').style.display='none';
  stopEngine();stopRain();stopBGMusicFull();
  initGame();running=true;
  setTimeout(()=>{startEngine();bgStarted=false;startBGMusic();},80);
});
applyWeather('day');
document.getElementById('highscore-val').textContent=highscoreKm.toFixed(2)+' km';

// ════════════════════════════════════════════════════════
// LOADING SCREEN ANIMATION
// ════════════════════════════════════════════════════════
(function(){
  const bar=document.getElementById('ld-bar');
  const status=document.getElementById('ld-status');
  const steps=[
    {pct:12, msg:'Ginagawa ang mundo...'},
    {pct:28, msg:'Sinisimulano ang T-Rex...'},
    {pct:46, msg:'Naglo-load ng mga hayop...'},
    {pct:63, msg:'Isinasaayos ang musika...'},
    {pct:79, msg:'Handa na ang motorsiklo...'},
    {pct:93, msg:'Huling handa...'},
    {pct:100,msg:'Handa na!...'},
  ];
  const delays=[280,320,350,300,260,280,500];
  let i=0;
  function nextStep(){
    if(i>=steps.length)return;
    bar.style.width=steps[i].pct+'%';
    status.textContent=steps[i].msg;
    i++;
    if(i<steps.length) setTimeout(nextStep,delays[i-1]||300);
    else setTimeout(()=>{
      const ld=document.getElementById('loading-screen');
      ld.style.opacity='0';
      setTimeout(()=>ld.style.display='none',800);
    },700);
  }
  setTimeout(nextStep,250);
})();

loop();

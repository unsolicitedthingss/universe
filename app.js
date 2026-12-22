const C=CONFIG,$=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Once-only store. Swap for a backend later.
const K='mu-letter',store={seen(){try{return localStorage.getItem(K)}catch{return 0}},mark(){try{localStorage.setItem(K,1)}catch{}},reset(){try{localStorage.removeItem(K)}catch{}}};
if(new URLSearchParams(location.search).has('reset'))store.reset(); // developer reset: ?reset

const B=C.birthday,now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
let next=new Date(now.getFullYear(),B.month-1,B.day);if(next<today)next.setFullYear(next.getFullYear()+1);
const left=Math.round((next-today)/864e5),dayName=next.toLocaleDateString('en-GB',{day:'numeric',month:'long'});
const sec=(id,t,s,h,c='')=>`<section id="${id}" class="${c}"><h2>${t}</h2><p class="sub">${s}</p>${h}</section>`;
const born=C.birthDate?new Date(C.birthDate+'T00:00'):null,days=born?Math.floor((Date.now()-born)/864e5):null,A=C.assume;
let mondays=0;if(born)for(let i=0;i<=days;i++)if(new Date(+born+i*864e5+432e5).getDay()==1)mondays++;
const n=v=>born?`<b data-n="${Math.floor(v)}">0</b>`:'<b>?</b>';
const stat=([v,l,e])=>`<div class="stat">${n(v)}${l}<br><small>${e}</small></div>`;
const need=born?'All figures are approximate.':'Add her birth date in config.js to calculate these. All figures are approximate.';
const phase=born?[...'🌑🌒🌓🌔🌕🌖🌗🌘'][Math.round((((born-Date.UTC(2000,0,6,18,14))/864e5/29.5306%1+1)%1)*8)%8]:'🌙';
const M=[[12,82],[22,18],[40,48],[50,66],[60,48],[78,18],[88,82]];

$('#app').innerHTML=`<section id="home">${C.birthday.enabled?`<h1>Happy Birthday ${C.name}!</h1><p class="serif" style="font-size:1.8rem">${born?`Turning ${next.getFullYear()-born.getFullYear()} on `:''}${dayName}${left?`, ${left} day${left>1?'s':''} to go`:', that is today!'}</p><img class="photo" src="${C.birthday.photo}" width="1100" height="880" alt="${C.name} as a child in a maroon and cream outfit, surrounded by stickers"><p id="tag" class="serif" style="font-size:1.6rem"></p>`:`<h1>${C.name}'s Universe</h1>`}<p><a class="btn main" href="#lexicon">Scroll into your universe ↓</a></p></section>`
+sec('lexicon','The Meghna Lexicon','An unofficial collection of words, expressions and linguistic mysteries.',`<input id="q" type="search" placeholder="Search a word" aria-label="Search words" style="width:100%"><div class="row" id="az">${['All',...new Set(C.words.map(w=>w[0][0]).sort())].map(l=>`<button>${l}</button>`).join('')}</div><button class="main" id="rand">Random word</button><div id="words" aria-live="polite"></div>`)
+sec('stats',"The Numbers Don't Lie.",'An entirely unofficial scientific investigation into the phenomenon known as Meghna.',`<div class="grid">${[[days,'Days alive','Counted from birth.'],[days*1440*A.breathsPerMin,'Breaths',A.breathsPerMin+' a minute.'],[days*1440*A.bpm,'Heartbeats',A.bpm+' a minute.'],[days/365.25,'Trips around the Sun','Completed orbits.'],[days*A.sleepHours,'Hours asleep','Superpower training.'],[mondays,'Mondays survived','Heroic.'],[days/7*A.maggiPerWeek,'Bowls of Maggi',A.maggiPerWeek+' a week, generously assumed.']].map(stat).join('')}</div><p><small>${need}</small></p>`)
+sec('universe','Meanwhile, Somewhere in the Universe...','Tap an exhibit. Since you arrived, the sky has been busy.',`<div class="orbit" aria-hidden="true"><div class="sun"></div><div class="spin"><div class="earth"><div class="spin"><i></i></div></div></div></div><div class="row">${[['Moon orbits',days/27.32,'The Moon circles Earth about every 27.32 days.'],['Full moons',days/29.53,'Full moons recur about every 29.53 days.'],['Sunrises',days,'About one a day, whether or not you were awake.'],['Million km travelled',days*2.57,'Earth covers about 2.57 million km a day around the Sun.'],['Jupiter years',days/4332.6,'One Jupiter year is about 11.86 Earth years.']].map(f=>`<button data-fact="${born?f[1].toFixed(f[0][0]=='J'?2:0):'?'}|${f[0]}|${f[2]}">${f[0]}</button>`).join('')}</div><h3 id="fact" aria-live="polite"></h3><p style="font-size:4rem">${phase}</p><small>${born?'Approximate moon phase on the day you were born.':need}</small>`,'night')
+sec('born',`Breaking News: ${C.name} Arrives.`,'The world had absolutely no idea what was coming.',`<p>${born?born.toLocaleDateString('en-IN',{dateStyle:'full'}):dayName+', year to be confirmed'}</p>${Object.entries(C.capsule).map(([k,v])=>`<div class="news"><h3>${k}</h3>${v}</div>`).join('')}`,'paper')
+sec('quiz','Meghna vs. Meghna.',"Let's see how well you actually know yourself.",'<div id="qz" aria-live="polite"></div>')
+sec('fortune','Your Future Looks Interesting.','The crystal ball has been briefed.',`<div class="orb" id="orb"></div><p id="said" class="serif" style="font-size:1.8rem;min-height:4em;text-align:center" aria-live="polite"></p><button class="main" id="reveal" style="width:100%">REVEAL MY FUTURE</button>`,'night')
+sec('museum','Some Things Deserve Their Own Museum.','Tap an exhibit to look closer.',`<div class="grid">${C.memories.map((m,i)=>`<button class="pola" data-mem="${i}">${m[2]?`<img loading="lazy" src="${m[2]}" alt="">`:'<span class="ph"></span>'}<small>Exhibit ${i+1}</small><br>${m[0]}</button>`).join('')}</div>`)
+sec('letters','Letters for Different Versions of You.','Open when...',`<div class="grid">${C.letters.map((l,i)=>`<button class="env" data-let="${i}">Open when ${l[0]}</button>`).join('')}</div>`,'paper')
+sec('sky',`A Constellation Named ${C.name}`,'Some stars have stories. Tap one.',`<svg viewBox="0 0 100 100"><polyline points="${M.join(' ')}"/>${M.map((p,i)=>`<g class="star" tabindex="0" role="button" aria-label="Star ${i+1}" data-star="${i}"><circle cx="${p[0]}" cy="${p[1]}" r="7" fill="transparent"/><text x="${p[0]}" y="${p[1]+2}">✦</text></g>`).join('')}</svg><h3 id="msg" aria-live="polite" style="text-align:center;min-height:3em"></h3>`,'night')
+sec('music','If Your Life Had a Soundtrack.','Pick a mood, then a song.',`<div class="row">${Object.keys(C.music).map(k=>`<button data-list="${k}">${k}</button>`).join('')}</div><div class="disc" id="disc"></div><div id="songs"></div>`);

const dlg=$('dialog'),open=h=>{dlg.innerHTML=h+'<form method="dialog"><p><button class="main">Close</button></p></form>';dlg.showModal()};
dlg.onclick=e=>{if(e.target==dlg)dlg.close()};
$('nav').innerHTML='<a href="#home">Home</a><a href="#lexicon">Explore</a><a href="#museum">Memories</a><a href="#music">Music</a><button id="menu">Menu</button>';
$('#menu').onclick=()=>{open([...all('section')].map(s=>`<p><a class="btn" href="#${s.id}">${s.querySelector('h1,h2')?.textContent}</a></p>`).join(''));dlg.querySelectorAll('a').forEach(a=>a.onclick=()=>dlg.close())};

const show=list=>$('#words').innerHTML=list.map(w=>`<div class="word"><h3>${w[0]}</h3><small>/${w[1]}/ <i>${w[2]}</i></small><p>${w[3]}</p><p class="serif">“${w[4]}”</p><small>Synonyms: ${w[5]}</small></div>`).join('')||'<p>No such word yet. Add it in config.js.</p>';
show(C.words);$('#q').oninput=e=>show(C.words.filter(w=>(w[0]+w[3]).toLowerCase().includes(e.target.value.toLowerCase())));
$('#az').onclick=e=>{const l=e.target.textContent;if(e.target.tagName=='BUTTON')show(l=='All'?C.words:C.words.filter(w=>w[0][0]==l))};
let last;const pick=a=>{let v;do v=a[Math.random()*a.length|0];while(a.length>1&&v===last);return last=v};
$('#rand').onclick=()=>show([pick(C.words)]);
$('#reveal').onclick=()=>{const o=$('#orb');o.classList.remove('go');o.offsetWidth;o.classList.add('go');$('#said').textContent=pick(C.fortunes);navigator.vibrate?.(30)};

let qi=0,score=0;const qz=$('#qz');
function ask(){const q=C.quiz[qi];if(!q)return finish();qz.innerHTML=`<progress max="${C.quiz.length}" value="${qi}" style="width:100%;accent-color:#e58fb4"></progress><h3>${q[0]}</h3>${q[1].map((a,i)=>`<p><button data-a="${i}" style="width:100%">${a[0]}</button></p>`).join('')}`}
function finish(){const r=C.results[score%C.results.length];qz.innerHTML=`<h3>100% ${C.name.toUpperCase()}.</h3><h3>${r}</h3><p>Officially certified as a unique combination of kindness, unpredictability and unnecessary overthinking.</p><p><button class="main" id="cert">Download certificate</button> <button id="again">Play again</button></p>`;
$('#again').onclick=()=>{qi=score=0;ask()};
$('#cert').onclick=()=>{const c=document.createElement('canvas');c.width=1080;c.height=1350;const x=c.getContext('2d');x.fillStyle='#F6EAF1';x.fillRect(0,0,1080,1350);x.strokeStyle='#e58fb4';x.lineWidth=6;x.strokeRect(50,50,980,1250);x.fillStyle='#35313A';x.textAlign='center';[['Certificate of being',60,360],['100% '+C.name.toUpperCase(),110,560],[r,75,730],['Kindness, unpredictability and',40,930],['unnecessary overthinking.',40,990]].forEach(([t,s,y])=>{x.font=s+'px "Instrument Serif",serif';x.fillText(t,540,y)});const a=document.createElement('a');a.download='certificate.png';a.href=c.toDataURL();a.click()}}
qz.onclick=e=>{const i=e.target.dataset.a;if(i==null)return;score+=+i;qz.innerHTML=`<h3>${C.quiz[qi][1][i][1]}</h3><button class="main" id="next">Next</button>`;$('#next').onclick=()=>{qi++;ask()}};ask();

function songs(k){$('#disc').classList.remove('play');$('#songs').innerHTML=C.music[k].map(s=>`<div class="word"><h3>${s[0]}</h3><small>${s[1]}</small><p>${s[2]}</p><a class="btn" data-play target="_blank" rel="noopener" href="https://open.spotify.com/search/${encodeURIComponent(s[0]+' '+s[1])}">Find on Spotify</a></div>`).join('')}
songs(Object.keys(C.music)[0]);
const star=g=>{all('.star').forEach(s=>s.classList.toggle('on',s==g));$('#msg').textContent=C.stars[g.dataset.star]};
all('.star').forEach(g=>g.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();star(g)}});
document.addEventListener('click',e=>{const t=e.target.closest('[data-fact],[data-mem],[data-let],[data-star],[data-list],[data-play]');if(!t)return;const d=t.dataset;
if(d.fact){const[v,l,x]=d.fact.split('|');$('#fact').innerHTML=`${v} ${l}<br><small>${x}</small>`}
if(d.mem){const m=C.memories[d.mem];open(`${m[2]?`<img src="${m[2]}" alt="" style="width:100%">`:''}<h3>${m[0]}</h3><small>${m[1]}</small><p>${m[3]}</p>`)}
if(d.let){const l=C.letters[d.let];open(`<h3>Open when ${l[0]}</h3><p>${l[1]}</p>`)}
if(d.star)star(t);if(d.list)songs(d.list);if('play'in d)$('#disc').classList.add('play')});

const io=new IntersectionObserver(es=>es.forEach(({target:t,isIntersecting:v})=>{if(!v)return;io.unobserve(t);if(!t.dataset.n){t.classList.add('seen');return}let s;const f=now=>{s??=now;const p=calm?1:Math.min((now-s)/1600,1);t.textContent=Math.floor(t.dataset.n*(1-(1-p)**3)).toLocaleString('en-IN');if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}),{threshold:.3});
all('[data-n],svg').forEach(e=>io.observe(e));
addEventListener('scroll',()=>$('#bar').style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%',{passive:true});
let t=0;if($('#tag')){const T=C.birthday.taglines,f=()=>$('#tag').textContent=T[t++%T.length];f();setInterval(f,4000)}

function enter(){const e=$('#enter');document.body.style.overflow='hidden';e.innerHTML='<h2 aria-label="Entering Meghna\'s universe">'+[..."Entering Meghna's universe"].map((c,i)=>`<span aria-hidden="true" style="animation-delay:${i*.08}s">${c}</span>`).join('')+'</h2>'+Array.from({length:30},()=>`<span aria-hidden="true" style="position:absolute;left:${Math.random()*100}%;top:${Math.random()*100}%;color:#fff;animation:tw ${2+Math.random()*3}s infinite">✦</span>`).join('');
setTimeout(()=>{e.style.opacity=0;document.body.style.overflow='';setTimeout(()=>e.remove(),1000)},calm?1800:4200)}

async function burn(){const c=$('#letter'),x=c.getContext('2d'),dpr=Math.min(devicePixelRatio,2),vw=innerWidth,vh=innerHeight;document.body.style.overflow='hidden';
const make=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});c.width=vw*dpr;c.height=vh*dpr;
await Promise.race([document.fonts.load('40px "Instrument Serif"'),new Promise(r=>setTimeout(r,1500))]);
const paper=make(c.width,c.height),p=paper.getContext('2d');p.scale(dpr,dpr);p.fillStyle='#fff';p.fillRect(0,0,vw,vh);
for(let i=0;i<vw*vh/90;i++){p.fillStyle='rgba(150,125,100,.05)';p.fillRect(Math.random()*vw,Math.random()*vh,1,1)}
p.fillStyle='#35313A';p.textAlign='center';const fs=Math.min(vw*.14,72);p.font=fs+'px "Instrument Serif",serif';p.fillText('Meghna',vw/2,vh/2-fs*.6);p.font=fs*.7+'px "Instrument Serif",serif';p.fillText("You're the best.",vw/2,vh/2+fs*.8);
x.drawImage(paper,0,0);
const w=Math.ceil(vw/2),h=Math.ceil(vh/2),F=new Float32Array(w*h),R=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5;return s-Math.floor(s)},N=(a,b)=>{const i=Math.floor(a),j=Math.floor(b),u=(a-i)**2*(3-2*(a-i)),v=(b-j)**2*(3-2*(b-j)),m=(p,q)=>p+(q-p)*u;return m(R(i,j),R(i+1,j))*(1-v)+m(R(i,j+1),R(i+1,j+1))*v},seed=Math.random()*99;
let lo=9,hi=-9;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const a=i+seed,v=Math.min(i,w-i,j,h-j)/(Math.min(w,h)/2)+(N(a/45,j/45)-.5)*.8+(N(a/13,j/13)-.5)*.3+(N(a/4,j/4)-.5)*.07;F[j*w+i]=v;lo=Math.min(lo,v);hi=Math.max(hi,v)}
const col=make(w,h),hole=make(w,h),cx=col.getContext('2d'),hx=hole.getContext('2d'),I=cx.createImageData(w,h),H=hx.createImageData(w,h);let parts=[],time=0,prev;
await new Promise(r=>setTimeout(r,4000));store.mark();
if(calm){c.style.transition='opacity 2s';c.style.opacity=0;setTimeout(()=>{c.remove();enter()},2000);return}
const frame=now=>{const dt=Math.min((now-(prev??now))/1000,.05);prev=now;time+=dt;const q=Math.min(time/11,1),T=lo-.02+(hi-lo+.04)*q**1.35;
for(let i=0;i<F.length;i++){const e=F[i]-T,k=i*4;let r=0,g=0,b=0,a=0;
if(e<0){}else if(e<.014){const f=R(i,time*8|0);r=255;g=90+f*110;b=80+f*60;a=255;if(f>.997&&parts.length<160)parts.push({x:i%w*2,y:(i/w|0)*2,l:1,s:Math.random()<.35})}else if(e<.05){r=38;g=22;b=18;a=250}else if(e<.15){r=140;g=88;b=48;a=(.15-e)*2200}
I.data[k]=r;I.data[k+1]=g;I.data[k+2]=b;I.data[k+3]=a;H.data[k+3]=e<0?255:0}
cx.putImageData(I,0,0);hx.putImageData(H,0,0);x.globalCompositeOperation='copy';x.drawImage(paper,0,0);
x.globalCompositeOperation='source-atop';x.drawImage(col,0,0,c.width,c.height);x.globalCompositeOperation='destination-out';x.drawImage(hole,0,0,c.width,c.height);x.globalCompositeOperation='source-over';
parts=parts.filter(o=>(o.l-=dt*(o.s?.4:.8))>0);for(const o of parts){o.y-=dt*(o.s?35:55);o.x+=Math.sin(o.l*9+o.y/30)*.5;x.fillStyle=o.s?`rgba(110,100,105,${o.l*.07})`:`rgba(255,${120+o.l*80},140,${o.l})`;x.beginPath();x.arc(o.x*dpr,o.y*dpr,(o.s?6+(1-o.l)*22:1.6)*dpr,0,7);x.fill()}
if(q<1||parts.length)requestAnimationFrame(frame);else{c.remove();enter()}};requestAnimationFrame(frame)}
if(store.seen()){$('#letter').remove();enter()}else burn();

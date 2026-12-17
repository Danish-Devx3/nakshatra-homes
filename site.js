{
const sl=document.getElementById('slides'),slides=[...sl.children],dots=document.getElementById('dots'),cap=document.getElementById('cap');
const names=['Facade','Living Room','Dining','Master Bedroom','Modular Kitchen'];
dots.innerHTML=slides.map((_,i)=>`<button aria-label="Go to slide ${i+1}"></button>`).join('');
const db=[...dots.children];let cur=0,timer;
const go=i=>{cur=(i+slides.length)%slides.length;sl.scrollTo({left:cur*sl.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
const mark=()=>{cur=Math.round(sl.scrollLeft/sl.clientWidth);db.forEach((d,i)=>d.classList.toggle('on',i===cur));cap.textContent=names[cur]||''};
sl.addEventListener('scroll',()=>{clearTimeout(sl._t);sl._t=setTimeout(mark,60)});
db.forEach((d,i)=>d.onclick=()=>{go(i);restart()});
document.getElementById('prev').onclick=()=>{go(cur-1);restart()};
document.getElementById('next').onclick=()=>{go(cur+1);restart()};
sl.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(cur+1);restart()}if(e.key==='ArrowLeft'){e.preventDefault();go(cur-1);restart()}});
const restart=()=>{clearInterval(timer);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)timer=setInterval(()=>go(cur+1),4500)};
document.querySelector('.hero').addEventListener('mouseenter',()=>clearInterval(timer));
document.querySelector('.hero').addEventListener('mouseleave',restart);
mark();restart();
const bg=document.getElementById('burger'),lk=document.getElementById('links');
bg.onclick=()=>{const o=lk.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
lk.querySelectorAll('a').forEach(a=>a.onclick=()=>lk.classList.remove('open'));
document.getElementById('enq').addEventListener('submit',e=>{e.preventDefault();document.getElementById('ok').style.display='block';e.target.reset()});
const CF=[['living1','LIVING','The Grand Living'],['bed3','ROOMS','The Master Suite'],['dining','DINING','Dining Under Gold Lights'],['ts1','TERRACE','Pergola Lounge'],['kitchen1','KITCHEN','Modular Kitchen'],['hero-wide','FACADE','The Facade'],['ts2','TERRACE','Rooftop Garden'],['ts3','TERRACE','Kids\' Play Zone'],['ts4','TERRACE','Sunset Deck']];
const stage=document.getElementById('stage');
stage.insertAdjacentHTML('beforeend',CF.map(([f,t,n],i)=>`<button class="card" data-i="${i}" aria-label="${n}"><span class="tag">${t}</span><img src="img/${f}.avif" alt="${n}" loading="lazy" draggable="false"><span class="ttl">${n}</span><span class="view">VIEW</span></button>`).join(''));
const cards=[...stage.querySelectorAll('.card')];let gc=0;
const lay=()=>{const n=CF.length,W=cards[0].offsetWidth,X=[0,.6,.92,1.14,1.3],S=[1,.78,.64,.54,.46];
cards.forEach((c,i)=>{let o=((i-gc)%n+n)%n;if(o>n/2)o-=n;const a=Math.abs(o),sg=Math.sign(o);
c.classList.toggle('on',o===0);c.style.zIndex=10-a;c.style.opacity=a>4?0:1;c.style.pointerEvents=a>4?'none':'';c.style.filter=o?`brightness(${.5-.05*a})`:'none';
c.style.transform=`translate(-50%,-50%) translateX(${sg*X[Math.min(a,4)]*W}px) rotateY(${-sg*Math.min(a,1)*14}deg) scale(${S[Math.min(a,4)]})`})};
const cgo=i=>{gc=(i+CF.length)%CF.length;lay()};
cards.forEach((c,i)=>c.onclick=()=>{if(drag)return;i===gc?(L=CF.map(([f,,n])=>['img/'+f+'.avif',n]),show(i),lb.classList.add('on'),document.getElementById('lbx').focus()):cgo(i)});
document.getElementById('cfp').onclick=()=>cgo(gc-1);document.getElementById('cfn').onclick=()=>cgo(gc+1);
let sx=null,drag=false;stage.addEventListener('pointerdown',e=>{sx=e.clientX;drag=false});
stage.addEventListener('pointermove',e=>{if(sx!==null&&Math.abs(e.clientX-sx)>40){cgo(gc+(e.clientX<sx?1:-1));sx=null;drag=true}});
addEventListener('pointerup',()=>{sx=null;setTimeout(()=>drag=false,0)});
addEventListener('resize',lay);lay();
const lb=document.getElementById('lb'),lbi=document.getElementById('lbi');let li=0,L=[];
const show=i=>{li=(i+L.length)%L.length;lbi.src=L[li][0];lbi.alt=L[li][1]};
const GI=[['living1','Living room'],['dining','Dining'],['kitchen2','Kitchen'],['bed1','Bedroom'],['bed3','Master bedroom'],['bath1','Bathroom'],['living3','Living & TV wall'],['pooja','Pooja unit'],['bed4','Guest bedroom']];
const gal=document.getElementById('gal');
gal.innerHTML=GI.map(([f,a],i)=>`<button data-i="${i}" aria-label="Open ${a}"><img src="img/${f}.webp" alt="${a}" loading="lazy"></button>`).join('');
gal.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;L=GI.map(([f,a])=>['img/'+f+'.webp',a]);show(+b.dataset.i);lb.classList.add('on');document.getElementById('lbx').focus()});
const close=()=>lb.classList.remove('on');
document.getElementById('lbx').onclick=close;
document.getElementById('lbp').onclick=()=>show(li-1);
document.getElementById('lbn').onclick=()=>show(li+1);
lb.addEventListener('click',e=>{if(e.target===lb)close()});
document.addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight')show(li+1);if(e.key==='ArrowLeft')show(li-1)});
let m='<rect width="400" height="160" fill="#f5efe6"/>';
for(let i=0;i<9;i++)m+=`<path d="M${i*50-20} 0 L${i*50+30} 160" stroke="#e5d6c1" stroke-width="${i%3?4:8}"/>`;
for(let i=0;i<5;i++)m+=`<path d="M0 ${i*38+10} L400 ${i*38-10}" stroke="#e5d6c1" stroke-width="${i%2?4:7}"/>`;
m+='<rect x="210" y="70" width="40" height="26" fill="#cfe0b8" transform="rotate(-25 230 83)"/><rect x="250" y="40" width="30" height="20" fill="#cfe0b8"/>';
m+='<path d="M200 50c-10 0-16 7-16 16 0 12 16 28 16 28s16-16 16-28c0-9-6-16-16-16z" fill="#6b4a30"/><circle cx="200" cy="66" r="6" fill="#f5efe6"/>';
const mapEl=document.getElementById('map');if(mapEl)mapEl.innerHTML=m;
{
let t='<rect width="520" height="330" fill="#f6f1e8"/>';
t+='<rect x="0" y="282" width="520" height="48" fill="#8a8580"/>';
for(let i=0;i<13;i++)t+=`<rect x="${10+i*40}" y="304" width="22" height="4" fill="#f4f1ea"/>`;
t+='<text x="260" y="326" text-anchor="middle" font-size="11" fill="#fff" font-family="Poppins">60′-0″ WIDE FRONT ROAD</text>';
t+='<rect x="70" y="20" width="380" height="250" fill="#dfe8cf" stroke="#9fb488" stroke-width="2"/>';
t+='<rect x="70" y="250" width="380" height="20" fill="#d9cfc0"/>';
for(let i=0;i<9;i++){t+=`<circle cx="${84+i*44}" cy="34" r="9" fill="#6f9a52"/><circle cx="${84+i*44}" cy="31" r="5" fill="#8cb56a"/>`}
for(let j=0;j<4;j++){t+=`<circle cx="84" cy="${80+j*42}" r="9" fill="#6f9a52"/><circle cx="436" cy="${80+j*42}" r="9" fill="#6f9a52"/>`}
t+='<rect x="120" y="58" width="280" height="172" fill="#fbf8f2" stroke="#5b4334" stroke-width="2.5"/>';
t+='<rect x="120" y="58" width="140" height="172" fill="#f3ebdf" stroke="#c4b5a2"/><rect x="260" y="58" width="140" height="172" fill="#efe5d6" stroke="#c4b5a2"/>';
t+='<rect x="240" y="58" width="40" height="44" fill="#c9b79f" stroke="#8a7560"/>';
t+='<text x="190" y="140" text-anchor="middle" font-size="12" fill="#5b4334" font-family="Poppins" font-weight="600">UNIT A</text><text x="190" y="156" text-anchor="middle" font-size="10" fill="#6b5c50" font-family="Poppins">3 BHK</text>';
t+='<text x="330" y="140" text-anchor="middle" font-size="12" fill="#5b4334" font-family="Poppins" font-weight="600">UNIT B</text><text x="330" y="156" text-anchor="middle" font-size="10" fill="#6b5c50" font-family="Poppins">3 BHK</text>';
t+='<text x="260" y="84" text-anchor="middle" font-size="8" fill="#3b2c20" font-family="Poppins">LIFT</text>';
for(let i=0;i<6;i++)t+=`<rect x="${132+i*44}" y="196" width="34" height="26" rx="3" fill="none" stroke="#a8763e" stroke-dasharray="3 2"/>`;
t+='<text x="260" y="188" text-anchor="middle" font-size="9" fill="#a8763e" font-family="Poppins">STILT PARKING</text>';
t+='<rect x="236" y="250" width="48" height="20" fill="#a8763e"/><text x="260" y="263" text-anchor="middle" font-size="8.5" fill="#fff" font-family="Poppins">ENTRY</text>';
t+='<rect x="100" y="246" width="26" height="20" fill="#5b4334"/><text x="113" y="244" text-anchor="middle" font-size="8" fill="#5b4334" font-family="Poppins">GUARD</text>';
t+='<g transform="translate(478 52)"><circle r="18" fill="#fff" stroke="#5b4334"/><path d="M0-14 6 4 0 0-6 4z" fill="#5b4334"/><text y="-21" text-anchor="middle" font-size="10" fill="#5b4334" font-family="Poppins">N</text></g>';
t+='<text x="260" y="14" text-anchor="middle" font-size="10" fill="#6b5c50" font-family="Poppins">41′-5½″</text>';
document.getElementById('siteplan').innerHTML=t;
}
document.querySelectorAll('.tph').forEach(t=>t.onclick=()=>{lbi.src=t.dataset.src;lbi.alt=t.querySelector('img').alt;L=[[lbi.src,lbi.alt]];li=0;lb.classList.add('on');document.getElementById('lbx').focus()});
document.getElementById('fpopen').onclick=()=>{lbi.src='img/floorplan.webp';lbi.alt='Typical floor plan';L=[[lbi.src,lbi.alt]];li=0;lb.classList.add('on');document.getElementById('lbx').focus()};
{
const A=document.getElementById('eA'),R=document.getElementById('eR'),T=document.getElementById('eT');
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const lak=n=>n>=1e7?'₹'+(n/1e7).toFixed(2)+' Cr':'₹'+(n/1e5).toFixed(1)+' L';
const calc=()=>{const p=+A.value,r=+R.value/1200,n=+T.value*12,e=p*r*(1+r)**n/((1+r)**n-1);
document.getElementById('oA').textContent=lak(p);document.getElementById('oR').textContent=(+R.value).toFixed(2)+'%';document.getElementById('oT').textContent=T.value+' yrs';
document.getElementById('emiV').textContent=inr(e);document.getElementById('emiI').textContent=lak(e*n-p);document.getElementById('emiP').textContent=lak(e*n)};
[A,R,T].forEach(x=>x.addEventListener('input',calc));calc();
}
{
const md=document.getElementById('modal'),mf=document.getElementById('mform'),tp=document.getElementById('mtopic'),mok=document.getElementById('mok');
let opener=null;const open=t=>{opener=document.activeElement;tp.textContent=t?('Request: '+t):'Share your details and our team will call you.';mok.style.display='none';md.classList.add('on');setTimeout(()=>mf.querySelector('input').focus(),50)};
const shut=()=>{if(!md.classList.contains('on'))return;md.classList.remove('on');if(opener&&opener.focus)opener.focus();};
md.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const f=[...md.querySelectorAll('a[href],button,input,select,textarea')].filter(x=>!x.disabled&&x.offsetParent&&x.tabIndex>=0);if(!f.length)return;const first=f[0],last=f[f.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}});
document.querySelectorAll('.enq').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();open(b.dataset.t||'')}));
document.getElementById('mx').onclick=shut;
md.addEventListener('click',e=>{if(e.target===md)shut()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')shut()});
mf.addEventListener('submit',e=>{e.preventDefault();mok.style.display='block';mf.reset();setTimeout(shut,1800)});
}
document.getElementById('tourplay').onclick=function(){const f=document.createElement('iframe');f.src='https://www.coohom.com/pub/tool/panorama/show?obsPlanId=3FO3ET1UJMPB&locale=en_US';f.title='360 degree home tour';f.allow='fullscreen; gyroscope; accelerometer; xr-spatial-tracking';f.allowFullscreen=true;this.replaceWith(f)};
{const ls=[...document.querySelectorAll('#links a')],hs=new Set(ls.map(a=>a.getAttribute('href'))),set=h=>ls.forEach(a=>a.classList.toggle('on',a.getAttribute('href')===h));
const so=new IntersectionObserver(es=>es.forEach(e=>{const h='#'+e.target.id;if(e.isIntersecting&&hs.has(h))set(h)}),{rootMargin:'-40% 0px -55% 0px'});document.querySelectorAll('section[id],footer[id]').forEach(x=>so.observe(x));
addEventListener('scroll',()=>{if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)set('#contact');else if(scrollY<200)set('')},{passive:true});ls.forEach(a=>a.addEventListener('click',()=>set(a.getAttribute('href'))));}
{const sp=document.getElementById('spopen');const z=()=>{const sv=document.getElementById('siteplan').outerHTML.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg" width="1040" height="660"');lbi.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(sv);lbi.alt='Site plan (illustrative)';L=[[lbi.src,lbi.alt]];li=0;lb.classList.add('on');document.getElementById('lbx').focus()};sp.onclick=z;sp.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();z()}};}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
}

/* Desktop: centre the hero card in the beige area of the facade photo (equal beige gap left and right) */
(()=>{const w=document.querySelector('.hero-copy .wrap'),b=document.querySelector('.hero-box'),h=document.querySelector('.hero');if(!w||!b||!h)return;
const IW=1671,IH=861,BEIGE_END=680,POS=.72;
const fit=()=>{if(innerWidth<1001){w.style.paddingLeft='';return}const W=h.clientWidth,H=h.clientHeight,k=Math.max(W/IW,H/IH),off=(IW*k-W)*POS,edge=BEIGE_END*k-off;w.style.paddingLeft=Math.max(16,Math.round((edge-b.offsetWidth)/2*1.3))+'px'};
fit();addEventListener('resize',fit);addEventListener('load',fit)})();

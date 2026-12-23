{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const WA='https://wa.me/6282262881118?text=';
const swipe=(el,go)=>{let x=null;el.addEventListener('pointerdown',e=>x=e.clientX);
  addEventListener('pointerup',e=>{if(x===null)return;const d=e.clientX-x;x=null;if(Math.abs(d)>45){el.dataset.swiped=1;setTimeout(()=>delete el.dataset.swiped,60);go(d<0?1:-1)}});
  addEventListener('pointercancel',()=>x=null)};

// Header: bayangan saat scroll, menu HP, penanda bagian aktif
const head=$('.head'),burger=$('.burger'),nav=$('.nav'),links=$$('a',nav);
const menu=o=>{nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)};
burger.addEventListener('click',()=>menu(!nav.classList.contains('open')));
nav.addEventListener('click',e=>e.target.closest('a')&&menu(false));
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);burger.focus()}});
document.addEventListener('click',e=>{if(!head.contains(e.target))menu(false)});
const marks=links.map(a=>[a,$(a.getAttribute('href'))]).sort((a,b)=>a[1].compareDocumentPosition(b[1])&4?-1:1);
const shot=$('.shot'),pic=$('img',shot);let tick=0;
const onScroll=()=>{tick=0;head.classList.toggle('stuck',scrollY>8);
  let cur=null;for(const m of marks)if(m[1].getBoundingClientRect().top<innerHeight*.4)cur=m[0];
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)cur=links.find(a=>a.hash==='#kontak');
  links.forEach(a=>a.classList.toggle('on',a===cur));
  const r=shot.getBoundingClientRect();   // parallax halus pada foto toko
  if(!calm.matches&&r.bottom>0&&r.top<innerHeight)pic.style.transform=`translateY(${-10.7*Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight+r.height)))}%)`};
addEventListener('scroll',()=>{tick||=requestAnimationFrame(onScroll)},{passive:true});onScroll();

// Hero slider
const hero=$('.hero'),slides=$$('.slide'),dots=$$('.dots button'),tri=$('.tri');let at=0,timer;
const show=n=>{at=(n+slides.length)%slides.length;slides.forEach((s,i)=>{s.classList.toggle('on',i===at);s.inert=i!==at});
  dots.forEach((d,i)=>d.setAttribute('aria-current',i===at));tri.style.fill=slides[at].style.getPropertyValue('--fg')};
const play=()=>{clearInterval(timer);if(!calm.matches)timer=setInterval(()=>show(at+1),6000)};
dots.forEach((d,i)=>d.addEventListener('click',()=>{show(i);play()}));
swipe(hero,d=>{show(at+d);play()});
hero.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&clearInterval(timer));
hero.addEventListener('pointerleave',play);
hero.addEventListener('focusin',()=>clearInterval(timer));hero.addEventListener('focusout',play);
document.addEventListener('visibilitychange',()=>document.hidden?clearInterval(timer):play());
calm.addEventListener('change',play);show(0);play();

// Animasi muncul saat di-scroll
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');seen.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -5% 0px'});
$$('[data-r],.rule,.rev').forEach(e=>seen.observe(e));

// Carousel resep: data-p 0 = tengah, 1 = kanan, 2 = kiri
const stage=$('.stage'),recs=$$('button',stage);
const turn=d=>recs.forEach(b=>{b.dataset.p=(+b.dataset.p-d+3)%3});
const [prev,next]=$$('.rec .arrows button');
prev.addEventListener('click',()=>turn(-1));next.addEventListener('click',()=>turn(1));swipe(stage,turn);
$('.rec').addEventListener('keydown',e=>{if(e.key==='ArrowLeft')turn(-1);if(e.key==='ArrowRight')turn(1)});

// Dialog
const zoom=$('#zoom');
$('.close',zoom).addEventListener('click',()=>zoom.close());zoom.addEventListener('click',e=>e.target===zoom&&zoom.close());
$$('[data-zoom]').forEach(b=>b.addEventListener('click',()=>{
  if(stage.dataset.swiped)return;
  if(b.dataset.p==='1')return turn(1);if(b.dataset.p==='2')return turn(-1);
  const i=$('img',zoom);i.src=$('img',b).src;i.alt=b.getAttribute('aria-label');zoom.showModal()}));

// Slider kartu produk (satu per baris), berputar tanpa ujung. Tambah <li> baru di HTML, slider ikut menyesuaikan.
$$('.slider').forEach(box=>{
  const track=$('.track',box),own=[...track.children],[prev,next]=$$('.nudge',box);
  // Salinan di kiri dan kanan supaya putarannya menyambung; disembunyikan dari pembaca layar.
  const copy=()=>own.map(c=>{const k=c.cloneNode(true);k.setAttribute('aria-hidden','true');return k});
  track.prepend(...copy());track.append(...copy());
  const cells=[...track.children],n=own.length,pos=c=>c.offsetLeft-cells[0].offsetLeft,lap=()=>pos(cells[n]);
  const jump=x=>track.scrollTo({left:x,behavior:'instant'});
  const near=()=>{const x=track.scrollLeft;return cells.reduce((b,c,i)=>Math.abs(pos(c)-x)<Math.abs(pos(cells[b])-x)?i:b,0)};
  const wrap=()=>{const i=near();if(i<n)jump(track.scrollLeft+lap());else if(i>=2*n)jump(track.scrollLeft-lap())};
  const glide=i=>track.scrollTo({left:pos(cells[i]),behavior:calm.matches?'auto':'smooth'});
  const step=d=>{wrap();glide(near()+d)};
  let idle,grab=null,w=0;
  track.addEventListener('scroll',()=>{clearTimeout(idle);idle=setTimeout(()=>grab||touching||wrap(),140)},{passive:true});
  let touching=false;
  track.addEventListener('touchstart',()=>{touching=true;clearTimeout(idle)},{passive:true});
  for(const t of ['touchend','touchcancel'])track.addEventListener(t,()=>{touching=false;clearTimeout(idle);idle=setTimeout(wrap,300)},{passive:true});
  new ResizeObserver(()=>{if(track.clientWidth!==w){const i=w?n+near()%n:n;w=track.clientWidth;jump(pos(cells[i]))}}).observe(track);
  prev.addEventListener('click',()=>step(-1));next.addEventListener('click',()=>step(1));
  track.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();step(d)}});
  // Geser dengan mouse
  track.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0){wrap();grab={x:e.clientX,l:track.scrollLeft}}});
  addEventListener('pointermove',e=>{if(!grab)return;const d=e.clientX-grab.x;if(Math.abs(d)>4)track.classList.add('drag');track.scrollLeft=grab.l-d});
  const drop=()=>{if(!grab)return;const from=grab.l,x=track.scrollLeft;grab=null;if(!track.classList.contains('drag'))return;
    let i=near();if(Math.abs(x-from)>50&&Math.abs(pos(cells[i])-from)<2)i+=x>from?1:-1;
    glide(Math.max(0,Math.min(cells.length-1,i)));setTimeout(()=>track.classList.remove('drag'),450)};
  addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
});

// Form konsultasi: belum ada server, jadi pesan diteruskan ke WhatsApp
const form=$('#form'),done=$('#done');
form.addEventListener('submit',e=>{e.preventDefault();const n=form.nama.value.trim(),m=form.email.value.trim();
  $('p',done).textContent=`Terima kasih, ${n}! Satu langkah lagi: kirim data ini ke tim Boduo lewat WhatsApp.`;
  $('a',done).href=WA+encodeURIComponent(`Halo Boduo Indonesia, saya ingin konsultasi bisnis.\nNama: ${n}\nEmail: ${m}`);
  form.hidden=true;done.hidden=false;done.focus({preventScroll:true})});
$('#again').addEventListener('click',()=>{done.hidden=true;form.hidden=false;form.nama.focus()});
const hot=window.claude?.hot;
hot?.snapshot?.(()=>({n:form.nama.value,m:form.email.value}));
hot?.ready?.(d=>{if(d?.n)form.nama.value=d.n;if(d?.m)form.email.value=d.m});

// Tutup kartu ulasan
const rev=$('.rev');$('.x',rev).addEventListener('click',()=>{rev.classList.add('bye');setTimeout(()=>{rev.hidden=true;$('.foot .wrap').classList.add('gone')},420)});
}

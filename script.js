const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* menu */
const nav=$('#nav');
$('#menuBtn').onclick=()=>nav.classList.toggle('open');
$$('#nav a').forEach(a=>a.onclick=()=>nav.classList.remove('open'));

/* lightbox */
const box=$('#box'),big=$('#big');
$$('.zb').forEach(b=>b.onclick=()=>{const i=b.querySelector('img');big.src=i.src;big.alt=i.alt;box.showModal()});
box.onclick=()=>box.close();

/* scroll reveal with stagger */
$$('.g3,.g2,.tiles,.meta,.l').forEach(g=>[...g.children].forEach((c,i)=>c.style.setProperty('--d',(i*.09)+'s')));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');setTimeout(()=>e.target.classList.add('done'),1200);io.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(el=>io.observe(el));

/* progress bar, header shadow, back-to-top, active link */
const bar=$('#bar'),upBtn=$('#toTop'),hd=$('header.top');
const secs=[...$$('main section[id]')],links=[...$$('#nav a')];
function onScroll(){
  const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;
  bar.style.width=(max>0?y/max*100:0)+'%';
  hd.classList.toggle('sc',y>10);upBtn.classList.toggle('show',y>500);
  let cur='';secs.forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.35)cur=s.id});
  links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+cur));
}
addEventListener('scroll',onScroll,{passive:true});onScroll();
upBtn.onclick=()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'});

/* typing effect */
const words=['Web Development','UI/UX Design','IoT Projects','Cybersecurity','GeoGene'],el=$('#typed');
if(reduce){el.textContent=words[0]}else{let w=0,c=0,del=false;
  (function tick(){const t=words[w];el.textContent=t.slice(0,c);
    if(!del&&c===t.length){del=true;return setTimeout(tick,1500)}
    if(del&&c===0){del=false;w=(w+1)%words.length}
    c+=del?-1:1;setTimeout(tick,del?40:85)})();}

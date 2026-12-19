const nav=document.getElementById('nav');
document.getElementById('menuBtn').onclick=()=>nav.classList.toggle('open');
nav.querySelectorAll('a').forEach(a=>a.onclick=()=>nav.classList.remove('open'));
const box=document.getElementById('box'),big=document.getElementById('big');
document.querySelectorAll('.zb').forEach(b=>b.onclick=()=>{const i=b.querySelector('img');big.src=i.src;big.alt=i.alt;box.showModal()});
box.onclick=()=>box.close();

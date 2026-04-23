// Header scroll
const header=document.getElementById('header');
window.addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>60));

// Mobile menu
const toggle=document.getElementById('menuToggle');
const nav=document.getElementById('headerNav');
toggle.addEventListener('click',()=>{toggle.classList.toggle('open');nav.classList.toggle('open')});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{toggle.classList.remove('open');nav.classList.remove('open')}));

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{const t=document.querySelector(a.getAttribute('href'));if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth'})}});
});

// Reveal on scroll
const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');obs.unobserve(e.target)}});
},{threshold:.1});
document.querySelectorAll('.eyebrow,h2,.about-media,.about-text p,.about-tags,.gallery-card,.svc-card,.step,.contact-info,.contact-form,blockquote,.hero-content>*').forEach(el=>{el.classList.add('reveal');obs.observe(el)});

// Hero parallax
const heroImg=document.querySelector('.hero-media img');
if(heroImg){
  window.addEventListener('scroll',()=>{if(scrollY<window.innerHeight)heroImg.style.transform=`scale(1.02) translateY(${scrollY*.15}px)`});
}

// Gallery horizontal drag scroll
const gs=document.getElementById('galleryScroll');
if(gs){
  let isDown=false,startX,scrollLeft;
  gs.addEventListener('mousedown',e=>{isDown=true;gs.style.cursor='grabbing';startX=e.pageX-gs.offsetLeft;scrollLeft=gs.scrollLeft});
  gs.addEventListener('mouseleave',()=>{isDown=false;gs.style.cursor=''});
  gs.addEventListener('mouseup',()=>{isDown=false;gs.style.cursor=''});
  gs.addEventListener('mousemove',e=>{if(!isDown)return;e.preventDefault();gs.scrollLeft=scrollLeft-(e.pageX-gs.offsetLeft-startX)*1.5});
}

// Form submit
const form=document.getElementById('contactForm');
const btn=document.getElementById('btnSubmit');
if(form)form.addEventListener('submit',async e=>{
  e.preventDefault();btn.textContent='Đang Gửi...';btn.disabled=true;
  try{
    const r=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{'Accept':'application/json'}});
    if(r.ok){btn.textContent='Gửi Thành Công ✓';btn.style.background='#2A7A4A';form.reset();setTimeout(()=>{btn.textContent='Gửi Yêu Cầu';btn.style.background='';btn.disabled=false},4000)}
    else throw 0;
  }catch{btn.textContent='Lỗi — Thử Lại';btn.disabled=false;setTimeout(()=>{btn.textContent='Gửi Yêu Cầu'},3000)}
});

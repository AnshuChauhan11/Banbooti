(() => {
'use strict';
const $ = s => document.querySelector(s);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if ($('#year')) $('#year').textContent = new Date().getFullYear();
const header = $('#siteHeader'); const top = $('#toTop');
function scrollState(){header?.classList.toggle('scrolled',scrollY>40);top?.classList.toggle('show',scrollY>500)}
scrollState();addEventListener('scroll',scrollState,{passive:true});
top?.addEventListener('click',()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'}));
const nav=$('#mainNav');nav?.querySelectorAll('a:not(.dropdown-toggle)').forEach(a=>a.addEventListener('click',()=>{if(nav.classList.contains('show')&&window.bootstrap)bootstrap.Collapse.getOrCreateInstance(nav,{toggle:false}).hide()}));
const hero=$('#heroCarousel');if(hero&&window.bootstrap)new bootstrap.Carousel(hero,{interval:reduce?false:5500,ride:reduce?false:'carousel',pause:'hover',touch:true});
document.querySelectorAll('img[data-fallback]').forEach(img=>{const fail=()=>{const wrap=img.closest('.media,.media-product');if(wrap){wrap.classList.add('img-missing');wrap.dataset.label=img.dataset.fallback;}};img.addEventListener('error',fail);if(img.complete&&!img.naturalWidth&&img.loading!=='lazy')fail()});
const rs=$('#rangeScroller');for(const [id,dir] of [['#rangePrev',-1],['#rangeNext',1]])$(id)?.addEventListener('click',()=>rs?.scrollBy({left:dir*2*((rs.querySelector('.range-card')?.offsetWidth||240)+16),behavior:reduce?'auto':'smooth'}));
const cards=[...document.querySelectorAll('.product-card')];document.querySelectorAll('[data-category]').forEach(a=>a.addEventListener('click',()=>{cards.forEach(c=>{const target=c.classList.contains('range-card')?c:c.parentElement;target.hidden=c.querySelector('.tag')?.textContent.trim()!==a.dataset.category});$('#resetProducts').hidden=false;}));
$('#resetProducts')?.addEventListener('click',()=>{cards.forEach(c=>{(c.classList.contains('range-card')?c:c.parentElement).hidden=false});$('#resetProducts').hidden=true});
if(!reduce&&window.gsap&&window.ScrollTrigger){gsap.registerPlugin(ScrollTrigger);gsap.from('.hero-anim',{y:24,opacity:0,duration:.8,stagger:.1,clearProps:'all'});gsap.utils.toArray('.reveal,.reveal-img,.cat-card,.product-card').forEach(el=>gsap.from(el,{y:24,opacity:0,duration:.7,clearProps:'all',scrollTrigger:{trigger:el,start:'top 92%',once:true}}));}
})();
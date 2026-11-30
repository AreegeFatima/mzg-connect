'use strict';
const WHATSAPP = '923026473236';
const one = (s, root=document) => root.querySelector(s);
const all = (s, root=document) => Array.from(root.querySelectorAll(s));

const menuBtn = one('.menu-toggle');
const nav = one('#main-nav');
function closeMenu(){nav?.classList.remove('open');menuBtn?.setAttribute('aria-expanded','false');menuBtn?.setAttribute('aria-label','Open menu');}
menuBtn?.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(opened));menuBtn.setAttribute('aria-label',opened?'Close menu':'Open menu');});
all('#main-nav a').forEach(a=>a.addEventListener('click',closeMenu));

// Service shortcuts set the form selection and scroll to the booking area.
all('[data-service]').forEach(btn=>btn.addEventListener('click',()=>{
  const serviceSelect=one('#client-service');
  if(serviceSelect){serviceSelect.value=btn.dataset.service;serviceSelect.dispatchEvent(new Event('change',{bubbles:true}));}
  one('#booking')?.scrollIntoView({behavior:'smooth'});
}));
all('[data-prefill]').forEach(btn=>btn.addEventListener('click',()=>{
  const select=one('#client-service'); if(select){select.value=btn.dataset.prefill;select.dispatchEvent(new Event('change',{bubbles:true}));}
}));
// Date picker never allows past dates.
const dateInput=one('#client-date');
if(dateInput){const today=new Date();const localToday=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);dateInput.min=localToday;}
// WhatsApp appointment request (the salon confirms bookings manually).
one('#booking-form')?.addEventListener('submit',event=>{
  event.preventDefault();const form=event.currentTarget;if(!form.reportValidity())return;
  const name=one('#client-name').value.trim();const phone=one('#client-phone').value.trim();
  if(!/^03\d{9}$/.test(phone.replace(/[\s-]/g,''))){one('#client-phone').setCustomValidity('Please enter a Pakistani mobile number starting with 03.');one('#client-phone').reportValidity();one('#client-phone').setCustomValidity('');return;}
  const service=one('#client-service').value;const date=one('#client-date').value||'Flexible';const time=one('#client-time').value||'Flexible';const details=one('#client-message').value.trim()||'None';
  const msg=`Assalam-o-Alaikum Makeup by Miss Khan! I would like to request an appointment.\n\nName: ${name}\nPhone: ${phone}\nService: ${service}\nPreferred date: ${date}\nPreferred time: ${time}\nDetails: ${details}\n\nPlease let me know availability. Thank you!`;
  const url=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;window.open(url,'_blank','noopener,noreferrer');
});
// Inspiration gallery opens a simple accessible image lightbox.
const galleryURLs=[
 'eastern-bridal-hero.png',
 'https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=1600&q=90',
 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1600&q=90',
 'https://images.unsplash.com/photo-1522337360788-8b13d7a0a0d?auto=format&fit=crop&w=1600&q=90'
];
const box=one('.lightbox');const lightboxInner=one('.lightbox-inner');const caption=one('.lightbox-inner p');
all('.gallery-item').forEach((item,index)=>item.addEventListener('click',()=>{lightboxInner.style.backgroundImage=`url("${galleryURLs[index]}")`;caption.textContent=item.dataset.caption||'Beauty inspiration';box.classList.add('open');box.setAttribute('aria-hidden','false');one('.lightbox-close').focus();}));
function closeLightbox(){box?.classList.remove('open');box?.setAttribute('aria-hidden','true');}
one('.lightbox-close')?.addEventListener('click',closeLightbox);box?.addEventListener('click',e=>{if(e.target===box)closeLightbox();});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox();});
// Scroll reveal; gracefully show content when observers are unavailable.
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});all('.reveal').forEach(el=>observer.observe(el));}else all('.reveal').forEach(el=>el.classList.add('visible'));
const backTop=one('.back-top');window.addEventListener('scroll',()=>backTop?.classList.toggle('show',window.scrollY>420),{passive:true});backTop?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
one('#year').textContent=new Date().getFullYear();
// Placeholder social links are intentionally not clickable until official handles are supplied.

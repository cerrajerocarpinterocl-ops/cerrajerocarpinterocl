'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const menu=$('#menuToggle'), nav=$('#navLinks');
function closeMenu(){nav.classList.remove('active');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('active');menu.setAttribute('aria-expanded',String(open));});
nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('active')){closeMenu();menu.focus();}});
document.addEventListener('click',e=>{if(!e.target.closest('.navbar'))closeMenu();});
$('#year').textContent=new Date().getFullYear();
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
if('IntersectionObserver' in window&&!reduced.matches){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:0.08});$$('.reveal').forEach(el=>observer.observe(el));document.body.classList.add('motion');}
const sections=$$('main section[id]');let pending=false;
function update(){const max=document.documentElement.scrollHeight-innerHeight;$('.progress').style.transform=`scaleX(${max>0?Math.min(1,scrollY/max):0})`;let current=sections[0];for(const section of sections){if(section.getBoundingClientRect().top<=150)current=section;}$$('.nav-links a').forEach(a=>{if(a.hash==='#'+current.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});pending=false;}
addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(update);}},{passive:true});addEventListener('resize',update);update();
const hero=$('.hero'),art=$('.hero-art');hero.addEventListener('pointermove',e=>{if(reduced.matches||e.pointerType!=='mouse')return;const r=hero.getBoundingClientRect();art.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5)*24+'px');art.style.setProperty('--my',((e.clientY-r.top)/r.height-.5)*24+'px');});hero.addEventListener('pointerleave',()=>{art.style.setProperty('--mx','0px');art.style.setProperty('--my','0px');});
$$('[data-service]').forEach(a=>a.addEventListener('click',()=>{$('#service').value=a.dataset.service;}));
$$('[data-commune]').forEach(a=>a.addEventListener('click',()=>{$('#commune').value=a.dataset.commune==='Otra comuna'?'':a.dataset.commune;}));
$('#quoteForm').addEventListener('submit',e=>{e.preventDefault();const fields=['name','phone','service','commune','urgency','message'];const v=Object.fromEntries(fields.map(k=>[k,$('#'+k).value.trim()]));for(const k of fields.slice(0,4)){if(!v[k]){$('#'+k).focus();return;}}const msg=`Hola, quisiera cotizar un servicio con Cerrajero Carpintero.\nNombre: ${v.name}\nTeléfono: ${v.phone}\nServicio: ${v.service}\nComuna: ${v.commune}\nUrgencia: ${v.urgency}\nDetalle: ${v.message||'Sin detalle adicional'}`;location.href='https://wa.me/56935285965?text='+encodeURIComponent(msg);});

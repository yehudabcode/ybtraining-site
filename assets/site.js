
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.navlinks');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
document.querySelectorAll('.navlinks a').forEach(a=>a.addEventListener('click',()=>nav?.classList.remove('open')));
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
const form=document.querySelector('#enquiry-form');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent('Website enquiry – YB Training');const body=encodeURIComponent(`Name: ${d.get('name')}\nBusiness: ${d.get('business')}\nEmail: ${d.get('email')}\nWhat would you like help with?\n${d.get('message')}`);window.location.href=`mailto:yehuda@ybtraining.co.uk?subject=${subject}&body=${body}`;});}

// Update these two settings after adding your own photo and professional email.
const PROFILE_PHOTO = ''; // Example: 'images/priyadharshini.jpg'
const PROFESSIONAL_EMAIL = ''; // Example: 'yourname@example.com'
const contributions = [["01 / POETRY", "Daughters of Earth", "Women’s Day Anthology", "Published a poem in the Women’s Day anthology, demonstrating my passion for literature, creative expression and meaningful storytelling.", "Poetry · Literary contribution"], ["02 / MAGAZINE", "U Talk Magazine — 2025", "Creative literary contribution", "Contributed a creative literary piece to U Talk Magazine, reflecting my interest in writing, creative communication and artistic expression.", "Writing · Publication"], ["03 / EXAMINATION", "TNPSC Examination Preparation", "Competitive examination journey", "Appeared for the Tamil Nadu Public Service Commission examinations twice and scored above the qualifying marks, demonstrating dedication, self-discipline and commitment to continuous learning.", "Public service · Continuous learning"]];
const $ = id => document.getElementById(id);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const burger = $('navBurger'), menu = $('mobileMenu');
function setMenu(open){menu.classList.toggle('open',open);burger.setAttribute('aria-expanded',String(open));burger.setAttribute('aria-label',open?'Close menu':'Open menu');}
burger.addEventListener('click',()=>setMenu(burger.getAttribute('aria-expanded')!=='true'));
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&burger.getAttribute('aria-expanded')==='true'){setMenu(false);burger.focus();}});
document.addEventListener('click',e=>{if(!menu.contains(e.target)&&!burger.contains(e.target))setMenu(false);});
function progress(){const max=document.documentElement.scrollHeight-innerHeight;$('navProgress').style.width=(max>0?Math.min(100,scrollY/max*100):0)+'%';}
window.addEventListener('scroll',progress,{passive:true});window.addEventListener('resize',progress);progress();
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){document.querySelectorAll('.nav-link').forEach(a=>{if(a.hash==='#'+entry.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}}),{rootMargin:'-25% 0px -55% 0px'});
 document.querySelectorAll('main section[id]').forEach(s=>observer.observe(s));
 if(!reduce){const reveal=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');reveal.unobserve(entry.target);}}),{threshold:.08});document.querySelectorAll('.dash-card,.stack-cat,.repo-card,.commit-node,.award-card,.edu-card').forEach(el=>{el.classList.add('reveal');reveal.observe(el);});
 const count=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;const el=entry.target,target=Number(el.dataset.target),start=performance.now();function tick(t){const f=Math.min(1,(t-start)/850);el.textContent=Math.round(target*(1-(1-f)**3));if(f<1)requestAnimationFrame(tick);}requestAnimationFrame(tick);count.unobserve(el);}),{threshold:.5});document.querySelectorAll('.stat-num').forEach(el=>count.observe(el));}
}
const dialog=$('detailDialog');let lastTrigger;
document.querySelectorAll('[data-detail]').forEach(btn=>btn.addEventListener('click',()=>{const [label,title,sub,desc,tag]=contributions[Number(btn.dataset.detail)];$('detailLabel').textContent=label;$('detailTitle').textContent=title;$('detailSub').textContent=sub;$('detailText').textContent=desc;$('detailTag').textContent=tag;lastTrigger=btn;dialog.showModal();}));
[$('closeDetail'),$('closeDetailBottom')].forEach(btn=>btn.addEventListener('click',()=>dialog.close()));dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});dialog.addEventListener('close',()=>lastTrigger?.focus());
if(PROFILE_PHOTO){const photo=$('profilePhoto');photo.addEventListener('load',()=>{photo.hidden=false;photo.style.display='block';$('portraitFallback').style.display='none';});photo.src=PROFILE_PHOTO;}
if(PROFESSIONAL_EMAIL){const link=document.createElement('a');link.href='mailto:'+PROFESSIONAL_EMAIL;link.textContent=PROFESSIONAL_EMAIL;$('emailContact').replaceChildren(link);}
if(!reduce&&matchMedia('(hover:hover) and (pointer:fine)').matches){const frame=$('heroPhotoFrame');frame.addEventListener('pointermove',e=>{const r=frame.getBoundingClientRect();frame.style.transform=`perspective(900px) rotateY(${(e.clientX-r.left-r.width/2)/r.width*7}deg) rotateX(${-(e.clientY-r.top-r.height/2)/r.height*7}deg)`;});frame.addEventListener('pointerleave',()=>frame.style.transform='');}

const menu=document.querySelector('.menu'),nav=document.querySelector('.nav');
if(menu&&nav){menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open);menu.textContent=open?'Menu':'Close';});nav.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open');menu.textContent='Menu';});}

// Portfolio content and optional project evidence.
const base=new URL(document.currentScript?.dataset.root || './', location.href);
const url=p=>new URL(p,base).href;
const blogCards=document.querySelectorAll('.blog-card');
if(blogCards.length){
 Promise.all(Array.from(blogCards).map(async(card,i)=>{
  try{
   const response=await fetch(url('blog-'+(i+1)+'.txt'),{cache:'no-cache'});
   if(!response.ok)return false;
   const lines=(await response.text()).replace(/\r/g,'').split('\n');
   const title=lines.shift()?.trim(), date=lines.shift()?.trim(), body=lines.join('\n').trim();
   if(!body)return false;
   card.querySelector('h2').textContent=title||'Passion Blog '+(i+1);
   card.querySelector('.status').textContent=date||'Fall 2026';
   const details=document.createElement('details');details.className='blog-details';
   const summary=document.createElement('summary');summary.textContent='Read post';details.append(summary);
   for(const para of body.split(/\n\s*\n/)){
    const p=document.createElement('p');p.textContent=para.trim();details.append(p);
   }
   const existing=card.querySelector('.blog-details');if(existing){details.open=existing.open;existing.replaceWith(details);}else card.append(details);return true;
  }catch{return false}
 })).then(results=>{
  const count=results.filter(Boolean).length;
  const notice=document.querySelector('.notice');
  if(count===results.length)notice?.remove();
  else if(count&&notice)notice.textContent=count+' original posts added; '+(results.length-count)+' spaces remain.';
 });
}
const alt={portrait:'Portrait of Aarav Upadhyay',campus:'Personal photo from the first semester', 'electronic-load':'Programmable electronic load project evidence','rtml-pcb':'Rear lighting PCB design evidence','stm32-controller':'STM32 embedded controller project evidence'};
for(const container of document.querySelectorAll('[data-image]')){
 const key=container.dataset.image;const image=new Image();image.alt=alt[key]||'Project evidence';image.className='uploaded-image';
 image.onload=()=>{container.replaceChildren(image);container.classList.add('has-image');if(key==='portrait')document.getElementById('photo-status')?.remove();};
 image.src=url(''+key+'.jpg');
}
for(const container of document.querySelectorAll('[data-resume]')){
 fetch(url('resume.pdf'),{method:'HEAD'}).then(response=>{
  if(!response.ok||!response.headers.get('content-type')?.includes('pdf'))return;
  const a=document.createElement('a');a.href=url('resume.pdf');a.className='btn primary';a.target='_blank';a.rel='noopener';a.textContent='View résumé (PDF)';container.replaceChildren(a);
 }).catch(()=>{});
}
const portfolioUrl=document.getElementById('portfolio-url');
if(portfolioUrl){portfolioUrl.href=base.href;portfolioUrl.textContent=base.href;}

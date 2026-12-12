'use strict';
(() => {
  const slides = window.SLIDES;
  if (!Array.isArray(slides) || !slides.length) return;
  const $ = id => document.getElementById(id);
  const stage=$('stage'), image=$('slide-image'), dialog=$('overview-dialog');
  let current=0, request=0, thumbsBuilt=false, printBuilt=false, hideTimer, touchStart;
  const clamp = n => Math.max(0, Math.min(slides.length-1,n));
  const numberFromHash = () => {const m=location.hash.match(/^#slide=(\d+)$/);return m?clamp(Number(m[1])-1):0;};
  $('total').textContent=slides.length;
  $('page-number').max=slides.length;
  function notesContent(){
    const slide=slides[current], body=$('notes-content');body.replaceChildren();
    const origin=document.createElement('p');origin.className='page-origin';origin.textContent=`第 ${current+1}／${slides.length} 頁 · ${slide.sourcePage ? `原簡報第 ${slide.sourcePage} 頁`:'新增研習封面'}`;body.append(origin);
    const h=document.createElement('h3');h.textContent=slide.title;body.append(h);
    let sources=false;
    for(const line of slide.notes){
      if(!line.trim() || line==='Notes') continue;
      if(line==='Sources'){sources=true;const h=document.createElement('h3');h.textContent='資料來源';body.append(h);continue;}
      const p=document.createElement('p');if(sources)p.className='source-line';
      const re=/https?:\/\/[^\s（）()；，。]+/g;let pos=0;
      for(const match of line.matchAll(re)){p.append(document.createTextNode(line.slice(pos,match.index)));const a=document.createElement('a');a.href=match[0];a.textContent=match[0];a.target='_blank';a.rel='noopener noreferrer';p.append(a);pos=match.index+match[0].length;}
      p.append(document.createTextNode(line.slice(pos)));body.append(p);
    }
  }
  function showControls(){document.body.classList.add('controls-visible');clearTimeout(hideTimer);if(document.body.classList.contains('is-presenting'))hideTimer=setTimeout(()=>document.body.classList.remove('controls-visible'),2600);}
  async function go(n,updateHash=true){
    current=clamp(n);const id=++request,s=slides[current];
    $('prev').disabled=current===0;$('next').disabled=current===slides.length-1;
    $('page-number').value=current+1;$('current-title').textContent=s.title;
    $('slide-title').textContent=s.title;$('slide-subtitle').textContent=s.subtitle;
    $('announcement').textContent=`第 ${current+1} 頁，共 ${slides.length} 頁，${s.title}`;
    stage.setAttribute('aria-label',`第 ${current+1} 頁：${s.title}`);stage.setAttribute('aria-busy','true');
    $('load-error').hidden=true;
    if(updateHash)history.replaceState(null,'',`#slide=${current+1}`);
    if(!$('notes-panel').hidden)notesContent();
    if(thumbsBuilt)document.querySelectorAll('.thumbnail').forEach((b,i)=>{if(i===current)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
    const candidate=new Image();candidate.src=s.src;
    try{await candidate.decode();if(id!==request)return;image.src=s.src;$('cover-copy').hidden=current!==0;$('slide-text').hidden=current===0;$('loading').hidden=true;stage.setAttribute('aria-busy','false');
      for(const i of [current-1,current+1])if(slides[i]){const near=new Image();near.src=slides[i].src;}
    }catch{if(id!==request)return;$('loading').hidden=true;$('cover-copy').hidden=true;$('load-error').hidden=false;stage.setAttribute('aria-busy','false');}
  }
  $('prev').addEventListener('click',()=>go(current-1));$('next').addEventListener('click',()=>go(current+1));$('retry').addEventListener('click',()=>go(current));
  $('page-number').addEventListener('change',e=>{const n=Number(e.target.value);go(Number.isFinite(n)&&n>=1?Math.round(n)-1:current);});
  $('page-number').addEventListener('keydown',e=>{if(e.key==='Enter'){e.target.blur();e.preventDefault();}});
  function closeNotes(){ $('notes-panel').hidden=true;$('notes').setAttribute('aria-expanded','false');$('notes').focus(); }
  function toggleNotes(){if(!$('notes-panel').hidden){closeNotes();return;}$('notes-panel').hidden=false;$('notes').setAttribute('aria-expanded','true');notesContent();$('close-notes').focus();}
  $('notes').addEventListener('click',toggleNotes);$('close-notes').addEventListener('click',closeNotes);
  function buildThumbnails(){if(thumbsBuilt)return;thumbsBuilt=true;
    slides.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.className='thumbnail';b.setAttribute('aria-label',`前往第 ${i+1} 頁：${s.title}`);
      const frame=document.createElement('div');if(i===0)frame.className='thumbnail-cover';const img=document.createElement('img');img.src=s.src;img.alt='';img.loading='lazy';img.decoding='async';frame.append(img);
      if(i===0){const copy=$('cover-copy').cloneNode(true);copy.removeAttribute('id');copy.hidden=false;copy.querySelector('h1').setAttribute('role','presentation');frame.append(copy);}
      b.append(frame);const cap=document.createElement('span');cap.className='thumbnail-caption';const num=document.createElement('span');num.className='thumbnail-number';num.textContent=String(i+1).padStart(2,'0');const title=document.createElement('span');title.textContent=s.title;cap.append(num,title);b.append(cap);b.addEventListener('click',()=>{go(i);dialog.close();});$('thumbnail-grid').append(b);
    });
  }
  function openOverview(){buildThumbnails();$('search').value='';filter();go(current,false);dialog.showModal();$('search').focus();}
  function filter(){let count=0;const q=$('search').value.trim().toLocaleLowerCase();document.querySelectorAll('.thumbnail').forEach((b,i)=>{const s=slides[i];b.hidden=!(s.title+s.subtitle).toLocaleLowerCase().includes(q);if(!b.hidden)count++;});$('no-results').hidden=count!==0;}
  $('overview').addEventListener('click',openOverview);$('close-overview').addEventListener('click',()=>dialog.close());$('search').addEventListener('input',filter);
  dialog.addEventListener('close',()=>{$('overview').focus();});
  dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
  async function fullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else togglePresent();}catch{togglePresent();}}
  $('fullscreen').addEventListener('click',fullscreen);document.addEventListener('fullscreenchange',()=>{$('fullscreen').setAttribute('aria-pressed',String(!!document.fullscreenElement));});
  function togglePresent(){const on=document.body.classList.toggle('is-presenting');$('present').setAttribute('aria-pressed',String(on));showControls();}
  $('present').addEventListener('click',togglePresent);document.addEventListener('pointermove',showControls,{passive:true});document.addEventListener('focusin',showControls);
  document.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.key==='Escape'&&dialog.open){dialog.close();e.preventDefault();return;}
    if(e.key==='Escape'&&!$('notes-panel').hidden){closeNotes();return;}
    if(dialog.open || e.target.closest('input,textarea,select,[contenteditable=true]')?.getClientRects().length)return;
    const key=e.key.toLowerCase();let handled=true;
    if(['arrowright','arrowdown','pagedown'].includes(key))go(current+1);
    else if(['arrowleft','arrowup','pageup'].includes(key))go(current-1);
    else if(key===' '&&!e.target.closest('button'))go(current+(e.shiftKey?-1:1));
    else if(key==='home')go(0);else if(key==='end')go(slides.length-1);
    else if(key==='g')openOverview();else if(key==='n')toggleNotes();else if(key==='f')fullscreen();else if(key==='p')togglePresent();
    else if(key==='escape'&&document.body.classList.contains('is-presenting'))togglePresent();else handled=false;
    if(handled)e.preventDefault();
  });
  stage.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')touchStart={x:e.clientX,y:e.clientY};});
  stage.addEventListener('pointerup',e=>{if(!touchStart||e.pointerType!=='touch')return;const dx=e.clientX-touchStart.x,dy=e.clientY-touchStart.y;touchStart=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4)go(current+(dx<0?1:-1));});
  stage.addEventListener('pointercancel',()=>{touchStart=null;});
  function preparePrint(){if(printBuilt)return;printBuilt=true;slides.forEach((s,i)=>{const page=document.createElement('article');page.className='print-slide';const img=document.createElement('img');img.src=s.src;img.alt=s.title;page.append(img);if(i===0){const copy=$('cover-copy').cloneNode(true);copy.removeAttribute('id');copy.hidden=false;page.append(copy);}$('print-deck').append(page);});}
  window.addEventListener('beforeprint',preparePrint);$('print').addEventListener('click',async()=>{preparePrint();await Promise.all([...$('print-deck').querySelectorAll('img')].map(i=>i.decode().catch(()=>{})));window.print();});
  window.addEventListener('hashchange',()=>go(numberFromHash(),false));
  go(numberFromHash());
})();

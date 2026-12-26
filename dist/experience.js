(()=>{
  const $=id=>document.getElementById(id);
  const main=document.querySelector('main');
  const layout=document.querySelector('.layout');
  const editorCard=document.querySelector('aside .card');
  if(!main||!layout||!editorCard)return;

  const nav=document.createElement('nav');
  nav.className='experience-nav';
  nav.setAttribute('aria-label','Main navigation');
  nav.innerHTML='<div class="experience-brand"><span class="brand-mark" aria-hidden="true">K</span><span><b>Knit Studio</b><small>Fabric design workspace</small></span></div><div class="experience-links"><button type="button" data-go="design" class="active" aria-current="page">Design</button><button type="button" data-go="preview">Preview</button><button type="button" data-go="learn">Learn</button></div><div class="experience-mode" role="group" aria-label="Workspace mode"><button type="button" data-mode="simple">Simple</button><button type="button" data-mode="pro">Professional</button></div>';
  main.insertBefore(nav,main.firstChild);

  const intro=document.createElement('section');
  intro.className='welcome-panel';
  intro.setAttribute('aria-labelledby','welcomeTitle');
  intro.innerHTML='<div class="welcome-copy"><span class="eyebrow">YOUR KNITTING WORKSPACE</span><h2 id="welcomeTitle">Turn stitch ideas into fabric designs.</h2><p>Start with a sample, paint your repeat, then explore the fabric and garment preview. Your work stays on this device.</p></div><div class="quick-start"><span class="quick-label">START WITH A SAMPLE</span><div class="quick-actions"><button type="button" data-preset="jersey"><span class="sample-mark jersey-mark">V V</span><b>Plain jersey</b><small>All-knit repeat</small></button><button type="button" data-preset="tuck"><span class="sample-mark tuck-mark">V ∩</span><b>Tuck sample</b><small>Knit + tuck</small></button><button type="button" data-preset="pique"><span class="sample-mark pique-mark">V ∩ V</span><b>Single-tuck piqué</b><small>Four-feeder repeat</small></button><button type="button" data-preset="miss"><span class="sample-mark miss-mark">V —</span><b>Miss sample</b><small>Knit + miss</small></button></div></div><div class="welcome-footer"><span><i class="status-dot"></i> Works offline after first load</span><button type="button" class="text-button" id="dismissWelcome">Hide introduction</button></div>';
  main.insertBefore(intro,layout);

  const learn=document.createElement('section');
  learn.className='learning-panel';
  learn.hidden=true;
  learn.innerHTML='<div><span class="eyebrow">KNITTING BASICS</span><h2>Three actions create your repeat</h2><p>Each row represents a feeder. Each column represents a needle. Choose a stitch action, then tap or drag across the grid.</p></div><div class="learning-terms"><article><b class="term-symbol knit-symbol">V</b><div><strong>Knit (K)</strong><p>Forms a new loop through the held loop.</p></div></article><article><b class="term-symbol tuck-symbol">∩</b><div><strong>Tuck (T)</strong><p>Holds the old loop and collects tuck yarn.</p></div></article><article><b class="term-symbol miss-symbol">—</b><div><strong>Miss (M)</strong><p>Holds the old loop while yarn passes the needle.</p></div></article></div><p class="learning-note">These are design actions, not a guarantee that a repeat is safe or compatible with a particular knitting machine.</p>';
  main.insertBefore(learn,layout);

  const appBar=document.querySelector('.app-bar');
  const statusNote=document.createElement('span');
  statusNote.className='experience-hint';
  statusNote.textContent='Tip: choose a sample above or start painting your own repeat.';
  if(appBar)appBar.appendChild(statusNote);

  const advancedCards=[...document.querySelectorAll('aside .card')].slice(1,4);
  const machineLabel=document.querySelector('label[for="machineTracks"]');
  const machineControls=[$('trackMap'),machineLabel,$('machineTracks'),$('compatibility')].filter(Boolean);
  const modeKey='knit-studio-experience-mode';
  let storedMode='simple',welcomeHidden=false;
  try{storedMode=localStorage.getItem(modeKey)==='pro'?'pro':'simple';welcomeHidden=localStorage.getItem('knit-studio-welcome-hidden')==='1'}catch{}
  let mode=storedMode;

  function setMode(next){
    mode=next==='pro'?'pro':'simple';
    try{localStorage.setItem(modeKey,mode)}catch{}
    nav.querySelectorAll('[data-mode]').forEach(button=>{
      const active=button.dataset.mode===mode;
      button.classList.toggle('active',active);
      button.setAttribute('aria-pressed',String(active));
    });
    advancedCards.forEach(card=>card.hidden=mode!=='pro');
    machineControls.forEach(node=>node.hidden=mode!=='pro');
    document.body.classList.toggle('professional-mode',mode==='pro');
    statusNote.textContent=mode==='pro'?'Professional tools are enabled.':'Simple mode keeps the essential design tools in focus.';
  }
  function showSection(section){
    const targets={design:editorCard,preview:document.querySelector('.layout>div .card'),learn};
    const target=targets[section]||editorCard;
    if(section==='learn'){learn.hidden=false;intro.hidden=true}
    else{learn.hidden=true;intro.hidden=welcomeHidden}
    nav.querySelectorAll('[data-go]').forEach(button=>{
      const active=button.dataset.go===section;
      button.classList.toggle('active',active);
      if(active)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');
    });
    target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
  }
  nav.querySelectorAll('[data-go]').forEach(button=>button.addEventListener('click',()=>showSection(button.dataset.go)));
  nav.querySelectorAll('[data-mode]').forEach(button=>button.addEventListener('click',()=>setMode(button.dataset.mode)));
  intro.querySelectorAll('[data-preset]').forEach(button=>button.addEventListener('click',()=>{
    const preset=$('preset');
    if(preset){preset.value=button.dataset.preset;preset.dispatchEvent(new Event('change',{bubbles:true}))}
    showSection('design');
    $('brushes')?.scrollIntoView({behavior:'smooth',block:'center'});
  }));
  $('dismissWelcome').addEventListener('click',()=>{
    welcomeHidden=true;intro.hidden=true;
    try{localStorage.setItem('knit-studio-welcome-hidden','1')}catch{}
  });
  setMode(mode);
  intro.hidden=welcomeHidden;
  if(!welcomeHidden)statusNote.textContent='New here? Start with a sample, then paint and preview your fabric.';
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&!learn.hidden){learn.hidden=true;intro.hidden=welcomeHidden}
  });
})();
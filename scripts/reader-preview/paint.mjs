import {openSheet, sheets} from './coloring/engine.mjs';
import {icon} from './icons.mjs';

const colors = {Red:'#E13239',Orange:'#FF8B35',Yellow:'#FFDF51',Green:'#55B64D',
  Sky:'#64C8F3',Blue:'#2467D5',Purple:'#A36AE2',Pink:'#F2A9CA',Brown:'#A36C43',
  Tan:'#F2C693',Silver:'#C7C7D1',White:'#FFFFFF'};

export async function paint({main,user,screen,id,confirmAction,showError}) {
  const key='dc:color:v1:'+user.id+':'+id;
  const signal=screen('coloring',`
    <button class="back" data-nav="coloring">All coloring pages</button>
    <h2>${sheets[id-1].title}</h2>
    <div class="studio paper">
      <div class="palette">
        ${Object.entries(colors).map(([name,value])=>`<button aria-label="${name}" title="${name}" data-color="${value}" style="background:${value}" aria-pressed="${name==='Red'}">${icon('check')}</button>`).join('')}
      </div>
      <div class="tools">
        <button data-undo disabled>${icon('undo')}Undo</button>
        <button data-redo disabled>${icon('redo')}Redo</button>
        <button data-zoom>${icon('expand')}<span>Enlarge</span></button>
        <button data-clear disabled>Clear</button>
      </div>
      <div class="drawing"><canvas tabindex="0" aria-label="Coloring page. Use arrow keys to move and Space to fill."></canvas><span class="cursor" hidden></span></div>
      <small role="status">Opening the coloring page…</small><p role="alert" hidden></p>
    </div>`);
  const $=s=>main.querySelector(s);
  const canvas=$('canvas'),cursor=$('.cursor'),status=$('[role=status]');
  let saved=[],color=colors.Red,x=50,y=50,sheet;
  try { saved=JSON.parse(localStorage.getItem(key)||'[]'); } catch {}
  try { sheet=await openSheet(canvas,id,saved); }
  catch {if (!signal.aborted) showError({code:'paint',message:'Please reopen the coloring page.'});return;}
  if (signal.aborted) return;
  function refresh(changed=false) {
    $('[data-undo]').disabled=!sheet.canUndo;
    $('[data-redo]').disabled=!sheet.canRedo;
    $('[data-clear]').disabled=!sheet.save().length;
    status.textContent='Choose a color, then tap inside a shape. White erases a fill.';
    if(changed) {
      try {localStorage.setItem(key,JSON.stringify(sheet.save()));status.textContent='Saved in this browser.';}
      catch {status.textContent='Browser storage is off. Colors will reset when you leave.';}
    }
  }
  for(const b of main.querySelectorAll('[data-color]')) b.onclick=()=>{
    $('[data-color][aria-pressed=true]').setAttribute('aria-pressed','false');
    color=b.dataset.color;
    b.setAttribute('aria-pressed','true');
  };
  $('[data-clear]').onclick=()=>confirmAction('Start over?', 'Clear the colors on this page?', 'Clear', ()=>refresh(sheet.clear()));
  $('[data-undo]').onclick=()=>refresh(sheet.undo());
  $('[data-redo]').onclick=()=>refresh(sheet.redo());
  $('[data-zoom]').onclick=()=>{
    const enlarged=$('.drawing').classList.toggle('enlarged');
    $('[data-zoom] span').textContent=enlarged?'Fit page':'Enlarge';
  };
  canvas.onclick=e=>refresh(sheet.fill(e.clientX,e.clientY,color));
  canvas.onblur=()=>cursor.hidden=true;
  canvas.onkeydown=e=>{
    if(!['ArrowRight','ArrowLeft','ArrowDown','ArrowUp',' ','Enter'].includes(e.key))return;
    e.preventDefault();
    const r=canvas.getBoundingClientRect();
    const step=e.shiftKey?4:.4;
    x=Math.min(99.9,Math.max(0,x+step*((e.key==='ArrowRight')-(e.key==='ArrowLeft'))));
    y=Math.min(99.9,Math.max(0,y+step*((e.key==='ArrowDown')-(e.key==='ArrowUp'))));
    cursor.hidden=false;
    cursor.style.left=canvas.offsetLeft+r.width*x/100+'px';
    cursor.style.top=canvas.offsetTop+r.height*y/100+'px';
    cursor.scrollIntoView({block:'nearest',inline:'nearest'});
    if (e.key===' '||e.key==='Enter')refresh(sheet.fill(r.left+r.width*x/100,r.top+r.height*y/100,color));
  };
  refresh();
}

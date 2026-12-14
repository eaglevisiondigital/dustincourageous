import {mountPartnerBookStudy} from './reader.mjs';
import {icon} from './icons.mjs';
import {sheets} from './coloring/engine.mjs';
import {paint} from './paint.mjs';

const main = document.querySelector('main');
const nav = document.querySelector('nav');
const $ = selector => main.querySelector(selector);
const escape = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fields = form => Object.fromEntries(new FormData(form));
const message = '<p role="alert" hidden></p>';
const listing = "E-reader edition: Your e-reader book is read inside your Dustin Courageous account. One account works on up to 3 devices (for example, a parent's phone, a parent's tablet, and your child's tablet). Logins cannot be shared beyond those 3 devices.";
const sections = {library:'My books',coloring:'Coloring',club:'Club',account:'Account'};
let user, controller, section, pending;

async function api(action, data={}, signal) {
  const reply = await fetch('/api/reader', {
    method:'POST', cache:'no-store', credentials:'same-origin', signal,
    headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,action})
  });
  if (reply.ok && action==='page') return reply.blob();
  const result = await reply.json().catch(()=>({}));
  if (!reply.ok) {
    if (result.code==='login_required' && user) auth(false,'Your session ended. Please sign in again.');
    throw Object.assign(new Error(result.error || 'The Club could not connect. Please try again.'),{code:result.code});
  }
  return result;
}
function screen(name, html) {
  controller?.abort();
  controller = new AbortController();
  section = name;
  main.className='container '+name;
  nav.innerHTML = user ? Object.entries(sections).map(([id,label])=>
    '<button data-nav="'+id+'" '+(name===id || (name==='reading'&&id==='library') ? 'aria-current="page"':'')+'>'+icon(id)+label+'</button>').join('') : '';
  main.innerHTML=html;
  document.title=(sections[name] || (name==='reading'?'My reader':'Dustin Courageous'))+' · Adventure Club';
  main.focus({preventScroll:true});
  window.scrollTo(0,0);
  return controller.signal;
}
function showError(e) {
  const alert = $('[role=alert]');
  if (alert) {
    alert.textContent=e.code ? e.message : 'We couldn’t connect. Check your connection and try again.';
    alert.hidden=false;
    alert.scrollIntoView({block:'nearest'});
  }
}
async function busy(button,task) {
  if (pending) return;
  const state = controller;
  const operation={};
  pending=operation;
  // A slow bookshelf refresh used to leave the previous buttons actionable.
  // Disable that old view until the response replaces it, or restore on failure.
  const controls = [...document.querySelectorAll('nav button:enabled, main button:enabled')];
  for (const control of controls) control.disabled=true;
  main.setAttribute('aria-busy','true');
  button?.setAttribute('aria-busy','true');
  try { await task(); }
  catch(e) { if (state===controller) showError(e); }
  finally {
    for (const control of controls) if (control.isConnected) control.disabled=false;
    main.removeAttribute('aria-busy');
    button?.removeAttribute('aria-busy');
    if (pending===operation) pending=null;
  }
}
function auth(signup=false,notice='') {
  user=null;
  const device = /iPad|Tablet/.test(navigator.userAgent) ? 'Tablet' : /Mobi/.test(navigator.userAgent) ? 'Phone' : 'Computer';
  screen('gate',`
    <div class="welcome">
      <div class="intro">
        <img class="scene" src="./adventure.webp" alt="Dustin and his friends racing along the mountain trail.">
        <div class="intro-type"><p class="kicker">Dustin Courageous</p>
          <h1>Adventure <em>Club!</em></h1>
          <p>Read with Dustin. Color the adventure.</p>
        </div>
      </div>
      <div class="paper login">
        <h2>${signup?'Create an account':'Welcome back!'}</h2>
        <p>${signup?'Grown-ups, use a test address and a new password.':'Sign in to open your bookshelf.'}</p>
        <form data-auth>
          <label>Parent email<input name="email" type="email" maxlength="77" placeholder="explorer@example.test" required autocomplete="username"></label>
          <label>Password<input name="password" type="password" minlength="10" maxlength="128" autocomplete="${signup?'new-password':'current-password'}" placeholder="At least 10 characters" required></label>
          <label>Device name<input name="deviceName" autocomplete="off" maxlength="40" value="${device}" required></label>
          ${signup?'<label>King’s Kids code <small>(optional)</small><input name="code" autocomplete="off" maxlength="256" placeholder="Preview code only"></label>':''}
          ${message}
          <button type="submit" class="primary">${signup?'Create test account':'Sign in'}</button>
        </form>
        <div class="switch">${signup?'Have an account?':'New here?'} <button class="link" ${signup?'data-login':'data-signup'}>${signup?'Sign in':'Create a test account'}</button></div>
        <p class="fine">Preview only · Use an address ending in <strong>@example.test</strong> and a test password.</p>
      </div>
    </div>
    <div class="stipulation">${icon('lock')}<p>${listing}</p></div>
  `);
  if (notice) showError({code:'notice',message:notice});
  $('[data-auth]').onsubmit=e=>{
    e.preventDefault();
    const values=fields(e.currentTarget);
    busy(e.submitter,async()=>{
      user=await api(signup?'signup':'login',values);
      library();
    });
  };
}
function library() {
  const [first]=user.books;
  const status = first.owned?'Book One on your shelf':first.entitled?'Club member':'Welcome, explorer!';
  screen('library',`
    <section class="banner">
      <img src="./adventure.webp" alt="Dustin and friends on a mountain trail">
      <div><p class="kicker">${icon('star')} ${status}</p><h1>Ready for an <em>adventure?</em></h1></div>
    </section>
    <div class="row"><h2>My bookshelf</h2><span class="note">${user.sampleMode?'Selected pages · Test purchases only':'E-reader editions'}</span></div>
    ${message}
    <div class="books">${user.books.map((book,index)=>{
      const enabled=book.available && book.entitled;
      const text=book.owned?'Purchased':book.entitled?'Included with Club':'Locked';
      const sample=book.available && user.sampleMode;
      const title=book.title.replace(/^Dustin Courageous and the /,'The ');
      return `<article class="book ${enabled?'available':''}">
        <img src="./${escape(book.cover)}" alt="${escape(book.title)} cover">
        <div><p class="eyebrow">Book ${index+1} · ${text}</p><h3>${escape(title)}</h3>
        <p>${sample ? 'Book One sample · 8 selections' : !book.available?'Digital edition coming soon.':''}</p>
        ${enabled ? `<button class="primary" data-open="${book.id}">${icon(book.progress?'bookmark':'library')}${book.progress?'Keep reading':'Start reading'}</button>`
         : sample && index===0?'<button class="primary" data-purchase>Try a Book One purchase</button>':
         '<span class="muted">'+icon(book.entitled?'library':'lock')+(book.entitled?'Awaiting pages':'Not in your library')+'</span>'}
        </div>
      </article>`;
    }).join('')}</div>
    <button class="activity" data-nav="coloring"><img src="./paint.webp" alt=""><span><strong>Color with Dustin</strong>Choose from four Book One coloring pages.</span>${icon('coloring')}</button>
    <p class="stipulation">${listing}</p>
  `);
}
function club() {
  const price=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'});
  screen('club',`
    <p class="kicker">Adventure Club</p><h1>My membership</h1>
    <div class="split">
      <section class="paper">
        <span class="badge" ${user.lifetime?'data-lifetime':''}>${icon('club')}${escape(user.club)}</span>
        ${user.lifetime?`<h2>Welcome to the Club!</h2><p>Your King’s Kids code gives you lifetime Adventure Club access. There’s nothing to renew.</p>
          <button class="primary" data-nav="library">Visit my bookshelf</button>`:`
          <h2>King’s Kids</h2><p>Redeem a code for free lifetime Adventure Club access.</p>
          <form data-redeem><label>Lifetime code<input name="code" autocomplete="off" maxlength="256" required placeholder="Enter your code"></label>${message}
          <button class="primary" type="submit">Redeem code</button></form>
          ${user.sampleMode?`<div class="test"><strong>Test codes only</strong><p>Use a new preview code here or on the signup form. Keep real codes private.</p>
            <button class="link" data-issue>Create a test code</button><output data-code></output></div>`:''}
        `}
      </section>
      <section class="paper plans"><h2>Club plans</h2><p>Book purchases include the free tier ${user.freeTierLive?'now':'when it launches'}.</p>
        ${user.tiers.map(t=>`<div class="plan"><strong>${escape(t.option)}</strong><span>${price.format(t.cents/100)} / ${escape(t.interval)}</span></div>`).join('')}
        <p>Monthly plans include eligible e-reader books. A year commitment includes every e-reader book.</p>
        <p class="fine">No charges or subscriptions in this preview.</p>
      </section>
    </div>`);
  const form=$('[data-redeem]');
  if(form) form.onsubmit=e=>{
    e.preventDefault();
    busy(e.submitter,async()=>{user=await api('redeem',fields(form));club()});
  };
}
function confirmAction(title,message,label,fn) {
  const dialog=document.querySelector('dialog');
  dialog.querySelector('h2').textContent=title;
  dialog.querySelector('p').textContent=message;
  const ok=dialog.querySelector('[data-confirm]');
  ok.textContent=label;
  ok.onclick=()=>{dialog.close();fn()};
  dialog.querySelector('[data-cancel]').onclick=()=>dialog.close();
  dialog.showModal();
}
function account() {
  screen('account',`
    <p class="kicker">My account</p><h1>My devices</h1>
    <div class="split">
      <section class="paper"><div class="row"><h2>Registered devices</h2><span class="badge">${user.devices.length} of 3</span></div>
        <p>Each browser profile counts as one device. Removing one signs it out and frees its spot.</p>
        ${user.devices.map(d=>`<div class="device" data-device>${icon('device')}<div><strong>${escape(d.name)}</strong>
          <small>${d.current?'This device · ':''}Added ${new Date(d.createdAt).toLocaleDateString('en-US',{month:'short',day:'numeric'})}</small></div>
          <button data-remove="${escape(d.id)}" class="link">Remove</button></div>`).join('')}${message}
      </section>
      <section class="paper"><span class="badge">${icon('account')} Signed in</span><h3>${escape(user.email)}</h3><p>${listing}</p>
      <p>Signing out keeps this device registered.</p><button data-logout>Sign out</button></section>
    </div>`);
}
function coloring() {
  screen('coloring',`<p class="kicker">Book One</p><h1>Color with Dustin</h1><p>Pick a page. Your colors are saved in this browser.</p>
    <div class="sheets">${sheets.map(s=>`<button data-sheet="${s.id}"><img src="${s.src}" alt=""><strong>${escape(s.title)}</strong></button>`).join('')}</div>`);
}
async function open(bookId) {
  const {study,progress}=await api('open',{bookId});
  const signal=screen('reading',`<button class="back" data-nav="library">${icon('library')} My bookshelf</button>
    ${study.sample?'<span class="badge">Selected pages</span>':''}<div id="reader"></div>${message}`);
  mountPartnerBookStudy($('#reader'),{
    study,progress,signal,
    saveProgress:position=>api('progress',{bookId,revision:study.revision,...position}),
    renderPage:async(body,current,position)=>{
      const blob=await api('page',{bookId,revision:study.revision,...position},signal);
      if(signal.aborted)return;
      const url=URL.createObjectURL(blob);
      const img=new Image();
      img.draggable=false;
      img.oncontextmenu=e=>e.preventDefault();
      img.alt=current.alt;
      img.src=url;
      try {
        await img.decode();
        img.dataset.ready='true';
        if(!signal.aborted) body.append(img);
      } finally { URL.revokeObjectURL(url); }
    }
  });
}
async function refresh(page) {
  user=await api('me');
  ({library,club,account,coloring})[page]();
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b || b.disabled) return;
  const d=b.dataset;
  if ('signup' in d || 'login' in d) return auth('signup' in d);
  if ('nav' in d) return busy(b,()=>refresh(d.nav));
  if ('purchase' in d) return busy(b,async()=>{user=await api('purchase');library()});
  if ('open' in d) return busy(b,()=>open(d.open));
  if ('issue' in d) return busy(b,async()=>{
    const {code}=await api('issue');
    $('[data-code]').textContent=code;
    $('[name=code]').value=code;
    b.hidden=true;
  });
  if ('remove' in d) {
    const device=user.devices.find(device=>device.id===d.remove);
    confirmAction('Remove '+device.name+'?', 'This signs out the device and frees its spot on your account.', 'Remove', ()=>
      busy(b,async()=>{user=await api('remove',{deviceId:d.remove});user.signedOut?auth():account()}));
  }
  if ('logout' in d) return busy(b,async()=>{await api('logout');auth()});
  if ('sheet' in d) return paint({main,user,screen,id:Number(d.sheet),confirmAction,showError});
});
window.addEventListener('pageshow',e=>{ if(e.persisted) location.reload(); });
document.addEventListener('visibilitychange',()=>{
  if (!document.hidden && user && section==='reading') api('me').catch(showError);
});
try { await refresh('library'); }
catch(e) { auth(false,e.code==='login_required'?'':'Could not check this session. Please sign in again.'); }

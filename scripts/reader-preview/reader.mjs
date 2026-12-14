// Adapted from eaglevisiondigital/championlife@a75ca6f4f66b1f98ebfa4c362de164ce057e1aa2,
// assets/js/partner-book-study.js. Reader-only path with a private page renderer.
function element(tag, text = '', attributes = {}) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  return node;
}

export function mountPartnerBookStudy(root, {
  study, progress, saveProgress, renderPage, signal
}) {
  if (signal?.aborted) return;
  const { title, chapters } = study;
  const heading = element('h2', title);
  root.append(heading);
  if (study.description) root.append(element('p', study.description, { class: 'study-description' }));
  if (!chapters.length) {
    root.append(element('p', 'The book is currently unavailable.'));
    return;
  }

  let chapterIndex = chapters.findIndex(chapter => chapter.id === progress?.chapterId);
  chapterIndex = Math.max(0, chapterIndex);
  let page = progress?.chapterId === chapters[chapterIndex].id && Number.isInteger(progress.page) &&
    progress.page >= 0 && progress.page < chapters[chapterIndex].pages.length ? progress.page : 0;
  let positionQueue = Promise.resolve();
  let positionRevision = 0;
  const layout = element('div', '', { class: 'study-layout study-layout-reader-only' });
  const reader = element('section', '', { class: 'study-reader', 'aria-label': 'Digital book reader' });
  const readerHeader = element('header', '', { class: 'study-reader-header' });
  const select = element('select', '', { 'data-study-chapter': '' });
  const label = element('label', 'Contents');
  select.setAttribute('aria-label', 'Table of contents');
  label.append(select);
  const zoom = element('button', 'Enlarge', {type:'button','aria-pressed':'false'});
  function resize(enlarge) {
    body.classList.toggle('enlarged',enlarge);
    zoom.setAttribute('aria-pressed',String(enlarge));
    zoom.textContent=enlarge?'Fit page':'Enlarge';
  }
  zoom.onclick=()=>resize(!body.classList.contains('enlarged'));
  readerHeader.append(label,zoom);
  for (const [index, chapter] of chapters.entries()) {
    select.append(element('option', chapter.title, { value: String(index) }));
  }
  const body = element('div', '', {
    class: 'study-reader-page', tabindex: '0', 'data-study-page': ''
  });
  const footer = element('footer', '', { class: 'study-reader-footer' });
  const previous = element('button', 'Previous', { type: 'button', 'data-study-previous': '' });
  const next = element('button', 'Next', { type: 'button', 'data-study-next': '' });
  const pageNumber = element('span', '', { 'aria-live': 'polite', 'data-study-page-number': '' });
  const positionStatus = element('p', '', { class: 'study-status', role: 'status' });
  footer.append(previous, pageNumber, next);
  reader.append(readerHeader, body, footer, positionStatus);
  layout.append(reader);
  root.append(layout);

  let loading=false;
  async function showReader(save=false) {
    const chapter = chapters[chapterIndex];
    const current = chapter.pages[page];
    select.value = String(chapterIndex);
    body.replaceChildren(element('h3', chapter.title));
    resize(false);
    loading=true;
    select.disabled=previous.disabled=next.disabled=true;
    positionStatus.removeAttribute('data-saved');
    positionStatus.textContent='Loading page…';
    body.scrollTop = body.scrollLeft = 0;
    try {
      await renderPage(body, current, { chapterId: chapter.id, page });
      if(signal.aborted) return;
      if(save) await savePosition(chapter,page);
      else positionStatus.textContent=progress?'Welcome back!':'';
    } catch {
      if(signal.aborted) return;
      positionStatus.textContent='Page unavailable. ';
      const retry=element('button','Try again');
      retry.onclick=()=>showReader(save);
      positionStatus.append(retry);
    }
    loading=false;
    select.disabled=false;
    pageNumber.textContent = chapter.pages.length ? `Page ${page + 1} of ${chapter.pages.length}` : '';
    previous.disabled = chapterIndex === 0 && page === 0;
    next.disabled = chapterIndex === chapters.length - 1 && page + 1 >= chapter.pages.length;
    previous.setAttribute('aria-label', page > 0 ? 'Previous page' : 'Previous chapter');
    next.setAttribute('aria-label', page + 1 < chapter.pages.length ? 'Next page' : 'Next chapter');
  }

  function savePosition(chapter, currentPage) {
    if (!saveProgress || !chapter.pages.length) return;
    const revision = ++positionRevision;
    positionStatus.textContent = 'Saving…';
    positionQueue = positionQueue.then(async () => {
      if (signal?.aborted || revision !== positionRevision) return;
      try {
        await saveProgress({ chapterId: chapter.id, page: currentPage });
        if (!signal.aborted && revision === positionRevision) {
          positionStatus.textContent='Saved';
          positionStatus.setAttribute('data-saved','');
        }
      } catch {
        if (signal?.aborted || revision !== positionRevision) return;
        const retry = element('button', 'Retry saving position', { type: 'button' });
        retry.addEventListener('click', () => savePosition(chapter, currentPage));
        positionStatus.replaceChildren(retry);
      }
    });
    return positionQueue;
  }

  function goTo(index, newPage = 0) {
    chapterIndex = index;
    page = newPage;
    showReader(true);
  }

  select.addEventListener('change', () => goTo(Number(select.value)));
  previous.addEventListener('click', () => {
    if (page > 0) return goTo(chapterIndex, page - 1);
    const previousChapter = chapters[chapterIndex - 1];
    if (previousChapter) goTo(chapterIndex - 1, Math.max(0, previousChapter.pages.length - 1));
  });
  next.addEventListener('click', () => {
    if (page + 1 < chapters[chapterIndex].pages.length) return goTo(chapterIndex, page + 1);
    if (chapterIndex + 1 < chapters.length) goTo(chapterIndex + 1);
  });
  let touch;
  body.ontouchstart=e=>{
    touch=e.touches.length===1 ? e.touches[0] : null;
  };
  body.ontouchend=e=>{
    if (!touch || loading || body.classList.contains('enlarged')) return;
    const dx=e.changedTouches[0].clientX-touch.clientX;
    const dy=e.changedTouches[0].clientY-touch.clientY;
    if(Math.abs(dx)>60 && Math.abs(dx)>Math.abs(dy)*2) (dx>0?previous:next).click();
    touch=null;
  };
  document.addEventListener('keydown',e=>{
    if(loading || e.target===select || e.altKey || e.ctrlKey || e.metaKey || body.classList.contains('enlarged'))return;
    if(e.key==='ArrowRight') next.click();
    if(e.key==='ArrowLeft') previous.click();
  },{signal});
  showReader();
}

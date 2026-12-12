(() => {
  const dialog = document.getElementById('order-notify');
  if (!dialog || !dialog.showModal || !window.fetch) return;

  const form = dialog.querySelector('form');
  const submit = form.querySelector('button[type=submit]');
  const skip = dialog.querySelector('[data-skip]');
  const status = dialog.querySelector('[role=status]');
  let pending = null;

  function reset() {
    pending = null;
    form.reset();
    submit.disabled = false;
    submit.textContent = 'Notify Me';
    status.textContent = '';
  }

  document.querySelectorAll('a[data-order]').forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.button || event.ctrlKey || event.metaKey ||
          event.shiftKey || event.altKey || dialog.open) return;
      reset();
      skip.href = link.href;
      form.elements['source-page'].value = location.origin + location.pathname;
      dialog.showModal();
      event.preventDefault();
    });
  });

  // Leave arrow keys and Escape inside the dialog, even over the book reader.
  dialog.addEventListener('keydown', event => event.stopPropagation());
  dialog.querySelector('.order-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (!dialog.open) reset();
  });
  // A real link bypasses validation, including while a previous request is in flight.
  skip.addEventListener('click', () => dialog.close());

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (pending || !dialog.open) return;
    const attempt = {};
    pending = attempt;
    const destination = skip.href;
    submit.disabled = true;
    submit.textContent = 'Saving…';
    let timer;
    try {
      const data = new FormData(form);
      data.set('first-name', data.get('first-name').trim());
      const response = await Promise.race([
        fetch(form.action, {
          method: 'POST',
          body: new URLSearchParams(data),
          keepalive: true,
          referrerPolicy: 'origin'
        }),
        new Promise(resolve => { timer = setTimeout(resolve, 2200); })
      ]);
      if (!response?.ok) throw new Error('Unconfirmed signup');
    } catch {
      if (!dialog.open || pending !== attempt) return;
      submit.textContent = 'Opening store…';
      status.textContent = 'We couldn’t confirm your signup. You can still buy the book.';
      await new Promise(resolve => setTimeout(resolve, 1200));
    } finally {
      clearTimeout(timer);
    }
    if (!dialog.open || pending !== attempt) return;
    dialog.close();
    location.assign(destination);
  });
})();

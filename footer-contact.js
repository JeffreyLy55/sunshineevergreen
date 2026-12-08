(() => {
  document.querySelectorAll('footer .footer-contact-copy').forEach((button) => {
    const row = button.closest('.footer-contact-row');
    const link = row?.querySelector('a');
    if (!link || !navigator.clipboard?.writeText) return;

    const status = document.createElement('span');
    status.className = 'footer-contact-status';
    status.setAttribute('role', 'status');
    row.append(status);
    button.hidden = false;

    let resetTimer;
    button.addEventListener('click', async () => {
      clearTimeout(resetTimer);
      status.textContent = '';
      try {
        await navigator.clipboard.writeText(link.textContent.trim());
        button.textContent = 'Copied';
        status.textContent = 'Copied to clipboard.';
        // Announce screen-reader feedback without adding duplicate visible text.
        status.style.position = 'absolute';
        status.style.clipPath = 'inset(50%)';
        status.style.width = '1px';
        status.style.height = '1px';
        status.style.overflow = 'hidden';
      } catch {
        button.textContent = 'Copy';
        status.removeAttribute('style');
        status.textContent = 'Select and copy the contact manually.';
      }
      resetTimer = setTimeout(() => {
        button.textContent = 'Copy';
        status.textContent = '';
      }, 2600);
    });
  });
})();

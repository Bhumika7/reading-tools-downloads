const address = document.querySelector('#extensions-address');
const copyButton = document.querySelector('#copy-address');
const copyStatus = document.querySelector('#copy-status');

if (navigator.clipboard?.writeText) {
  copyButton.hidden = false;

  copyButton.addEventListener('click', async () => {
    copyStatus.textContent = '';

    try {
      await navigator.clipboard.writeText(address.textContent);
      copyStatus.textContent = 'Chrome extensions address copied.';
    } catch {
      copyStatus.textContent = 'Could not copy the address. Select and copy the address above, or type it into Chrome’s address bar.';
    }
  });
}

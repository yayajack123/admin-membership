// Temporary destination; replace with the dynamic APK URL when available.
const APK_URL = 'https://gardanasdemhub.id/';
const apkLink = document.getElementById('download-apk');
const apkStatus = document.getElementById('apk-status');
const installDialog = document.getElementById('install-dialog');
document.querySelector('.guide-trigger').addEventListener('click', event => {
  installDialog.toggleAttribute('data-instant', event.detail === 0);
  if (!installDialog.open) installDialog.showModal();
});
document.querySelectorAll('.close-dialog').forEach(button => {
  button.addEventListener('click', event => {
    installDialog.toggleAttribute('data-instant', event.detail === 0);
    installDialog.close();
  });
});
installDialog.addEventListener('cancel', () => installDialog.setAttribute('data-instant', ''));
installDialog.addEventListener('click', event => {
  if (event.target !== installDialog) return;
  const bounds = installDialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) {
    installDialog.removeAttribute('data-instant');
    installDialog.close();
  }
});

if (APK_URL) {
  apkLink.href = APK_URL;
  apkLink.removeAttribute('aria-disabled');
  apkStatus.textContent = 'Saat ini tombol mengarah ke situs Garda NasDem Hub.';
}

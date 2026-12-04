if (location.protocol === 'file:') {
  const notice = document.createElement('div');
  notice.style.cssText = 'padding:16px;background:#fef3c7;color:#78350f;font:16px sans-serif';
  notice.textContent = 'Abre index.html con Live Server en VS Code. Los modulos JavaScript necesitan HTTP; no abras el HTML con doble clic.';
  document.body.prepend(notice);
}

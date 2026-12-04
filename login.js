import { auth } from './auth.js';
const go = () => window.location.assign('./dashboard.html');
if (auth.current()) go();
document.querySelector('form').addEventListener('submit', event => {
  event.preventDefault();
  if (auth.login(document.querySelector('#login-correo').value, document.querySelector('#login-pass').value)) go();
  else document.querySelector('#login-error').classList.remove('hidden');
});
document.querySelectorAll('[data-role]').forEach(button => button.addEventListener('click', () => { if (auth.demo(button.dataset.role)) go(); }));

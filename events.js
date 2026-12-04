export function bindDashboardEvents(actions) {
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const action = actions[button.dataset.action];
    if (!action) return;
    const arg = button.dataset.arg;
    if (arg === undefined) action();
    else action(/^\d+$/.test(arg) ? Number(arg) : arg);
  });
  document.addEventListener('submit', event => {
    const action = actions[event.target.dataset.submit];
    if (action) { event.preventDefault(); action(event); }
  });
  for (const type of ['input', 'change']) document.addEventListener(type, event => {
    if (event.target.matches('[data-filter]')) actions.renderizarTodo();
  });
}

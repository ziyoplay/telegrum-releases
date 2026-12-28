// The page takes the chosen design. The new one opens as a circle from the picked card, as themes do in Telegram.
const root = document.documentElement;
const isCalm = matchMedia('(prefers-reduced-motion: reduce)');

document.querySelector('.picker').addEventListener('change', ({ target }) => {
  const apply = () => { root.dataset.design = target.value; };
  if (!document.startViewTransition || isCalm.matches) return apply();
  const { left, top, width, height } = target.parentElement.getBoundingClientRect();
  root.style.setProperty('--x', `${left + width / 2}px`);
  root.style.setProperty('--y', `${top + height / 2}px`);
  document.startViewTransition(apply);
});

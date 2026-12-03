/**
 * Light/dark toggle. The inline script in index.html applies the saved (or system) theme
 * before first paint; this wires the header button and keeps the browser chrome color in step.
 */
const KEY = 'theme';

function apply(light: boolean, button: HTMLButtonElement) {
  document.documentElement.classList.toggle('light', light);
  button.textContent = light ? '☾' : '☀';
  button.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
  button.title = button.getAttribute('aria-label')!;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#f6f4ee' : '#0b1220');
}

export function installThemeToggle(button: HTMLButtonElement) {
  apply(document.documentElement.classList.contains('light'), button);
  button.addEventListener('click', () => {
    const light = !document.documentElement.classList.contains('light');
    apply(light, button);
    try {
      localStorage.setItem(KEY, light ? 'light' : 'dark');
    } catch {
      /* storage blocked: the choice lasts for this page only */
    }
  });
}

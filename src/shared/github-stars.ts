/**
 * Fills in the GitHub star count on `.gh-stars` links. The count is cached for an hour per
 * browser to stay well under GitHub's unauthenticated API limit (60 requests/hour per IP).
 * If the request fails, the link just says "GitHub".
 */
const REPO = 'clarkngo/wild-rift-tactics';
const KEY = 'wrt-stars';
const MAX_AGE = 60 * 60 * 1000;

export function formatStars(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, '')}k`;
  return String(n);
}

function show(n: number) {
  for (const a of document.querySelectorAll<HTMLAnchorElement>('.gh-stars')) {
    const count = a.querySelector<HTMLElement>('.gh-count');
    const num = a.querySelector('.gh-n');
    if (!count || !num) continue;
    num.textContent = formatStars(n);
    count.hidden = false;
    a.setAttribute('aria-label', `Wild Rift Tactics on GitHub, ${n} ${n === 1 ? 'star' : 'stars'}`);
  }
}

export async function installGithubStars() {
  let cached: { n?: unknown; t?: unknown } | null = null;
  try {
    cached = JSON.parse(localStorage.getItem(KEY) ?? 'null');
  } catch {
    /* ignore bad cache */
  }
  if (cached && typeof cached.n === 'number') {
    show(cached.n);
    if (typeof cached.t === 'number' && Date.now() - cached.t < MAX_AGE) return;
  }
  try {
    const r = await fetch(`https://api.github.com/repos/${REPO}`, { headers: { Accept: 'application/vnd.github+json' } });
    if (!r.ok) return;
    const n = (await r.json()).stargazers_count;
    if (typeof n !== 'number') return;
    show(n);
    try {
      localStorage.setItem(KEY, JSON.stringify({ n, t: Date.now() }));
    } catch {
      /* storage full or blocked */
    }
  } catch {
    /* offline: keep the plain "GitHub" label */
  }
}

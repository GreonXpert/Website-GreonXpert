// fetch() for admin-managed content. With { live: true } (page renders on the server) it
// always asks the backend, so an admin change is never hidden behind an older saved copy:
//   - requests for the same address within 5 s share one answer (one page asks several times)
//   - if the backend is slow or down, the last good answer is used
// Anything else is a plain fetch.
const SHARE_MS = 5000;
const TIMEOUT_MS = 8000; // nothing to fall back on yet
const TIMEOUT_WITH_COPY_MS = 3000;
const recent = new Map(); // url → { at, text: Promise<string> }
const good = new Map(); // url → last good body

async function load(url, init) {
  try {
    const res = await fetch(url, { ...init, cache: 'no-store', signal: AbortSignal.timeout(good.has(url) ? TIMEOUT_WITH_COPY_MS : TIMEOUT_MS) });
    if (res.status === 404) good.delete(url); // removed on purpose: don't keep showing it
    if (!res.ok) throw new Error(`${res.status}`);
    const text = await res.text();
    JSON.parse(text); // a broken answer must not replace a good one
    good.set(url, text);
    return text;
  } catch (e) {
    if (!good.has(url)) throw e;
    console.warn('[content] using the last good copy:', url, e.message);
    return good.get(url);
  }
}

export async function liveFetch(url, { live, ...init } = {}) {
  if (!live || typeof window !== 'undefined') return fetch(url, init);
  let hit = recent.get(url);
  if (!hit || Date.now() - hit.at > SHARE_MS) {
    hit = { at: Date.now(), text: load(url, init) };
    recent.set(url, hit);
  }
  return new Response(await hit.text, { headers: { 'Content-Type': 'application/json' } });
}

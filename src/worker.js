// thomos.co.uk: static site plus one tiny endpoint, /api/status.
// It asks GitHub for a few public-safe numbers about the (private) ThomOS
// repo, at most once every 30 minutes, and returns only those numbers.
// No PR titles, no code, no visitor data is stored or logged here.

const REPO = "elcapitantommy/ThomOS";
const TTL = 1800; // seconds

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/api/status") return status(request, env, ctx);
    return env.ASSETS.fetch(request);
  },
};

async function status(request, env, ctx) {
  const cache = caches.default;
  const key = new Request(new URL("/api/status", request.url).toString());
  const hit = await cache.match(key);
  if (hit) return hit;

  let body = { ok: false };
  if (env.GITHUB_TOKEN) {
    try {
      body = await collect(env.GITHUB_TOKEN);
    } catch (e) {
      body = { ok: false };
    }
  }
  const res = new Response(JSON.stringify(body), {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": `public, max-age=${body.ok ? TTL : 300}`,
      "x-content-type-options": "nosniff",
    },
  });
  ctx.waitUntil(cache.put(key, res.clone()));
  return res;
}

async function gh(path, token) {
  const r = await fetch("https://api.github.com" + path, {
    headers: {
      authorization: `Bearer ${token}`,
      accept: "application/vnd.github+json",
      "x-github-api-version": "2022-11-28",
      "user-agent": "thomos-site-status",
    },
  });
  if (!r.ok) throw new Error(`GitHub ${r.status}`);
  return r.json();
}

async function count(query, token) {
  const q = encodeURIComponent(`repo:${REPO} is:pr is:merged ${query}`.trim());
  const j = await gh(`/search/issues?q=${q}&per_page=1`, token);
  return j.total_count;
}

async function collect(token) {
  const since = new Date(Date.now() - 7 * 864e5).toISOString().slice(0, 10);
  const [week, total, recent] = await Promise.all([
    count(`merged:>=${since}`, token),
    count("", token),
    gh(`/repos/${REPO}/pulls?state=closed&sort=updated&direction=desc&per_page=30`, token),
  ]);
  const last = recent
    .map((p) => p.merged_at)
    .filter(Boolean)
    .sort()
    .pop() || null;
  return { ok: true, week, total, last_merge: last, updated: new Date().toISOString() };
}

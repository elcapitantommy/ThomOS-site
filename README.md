# thomos.co.uk

The ThomOS website and blog, built with [Zola](https://www.getzola.org/) and hosted on Cloudflare Workers.

- `content/blog/` — posts, one Markdown file each. A post with `draft = true` isn't published.
- `templates/` — page layouts.
- `static/style.css` — the only stylesheet. No scripts, no trackers.

Build locally: `zola serve`, then open http://127.0.0.1:1111.

Hosted on Cloudflare Workers (static assets). Build command: `./build.sh` (downloads a pinned Zola and runs `zola build`). Deploy command: `npx wrangler deploy`. Config: `wrangler.jsonc`.

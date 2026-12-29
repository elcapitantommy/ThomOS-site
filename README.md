# thomos.co.uk

The ThomOS website and blog, built with [Zola](https://www.getzola.org/) and hosted on Cloudflare Pages.

- `content/blog/` — posts, one Markdown file each. A post with `draft = true` isn't published.
- `templates/` — page layouts.
- `static/style.css` — the only stylesheet. No scripts, no trackers.

Build locally: `zola serve`, then open http://127.0.0.1:1111.

Cloudflare Pages settings: build command `zola build`, output directory `public`, environment variable `ZOLA_VERSION` set to a current release (e.g. `0.19.2`).

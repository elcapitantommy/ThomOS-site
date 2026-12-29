#!/usr/bin/env bash
# Build the site with a pinned Zola release (used by Cloudflare Workers Builds).
set -euo pipefail
ZOLA_VERSION="${ZOLA_VERSION:-0.19.2}"
curl -fsSL "https://github.com/getzola/zola/releases/download/v${ZOLA_VERSION}/zola-v${ZOLA_VERSION}-x86_64-unknown-linux-gnu.tar.gz" | tar xz
./zola build

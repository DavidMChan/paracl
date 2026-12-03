#!/usr/bin/env sh
# Deploy the site to Vercel production (https://paracl.org).
# Needs `vercel login` with access to the Veridian team. .vercelignore limits the upload to index.html and assets/.
set -eu
cd "$(dirname "$0")"
vercel deploy --prod --yes --scope veridian-8482a4f5

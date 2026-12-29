#!/bin/sh
# Optional rebuild after editing liquid.ts. The distributed kit is precompiled.
set -eu
cd "$(dirname "$0")"
tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT
esbuild liquid.ts --bundle --target=es2020 --minify --outfile="$tmp"
python3 - "$tmp" <<'PY'
import sys
from pathlib import Path
p=Path("glass.js")
mark=";\n// Liquid Glass UI bundle"
p.write_text(p.read_text().split(mark)[0].rstrip()+"\n"+mark+" (MIT, see components/liquid-glass/LICENSE)\n"+Path(sys.argv[1]).read_text())
PY

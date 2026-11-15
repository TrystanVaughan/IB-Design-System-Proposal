#!/bin/sh
# Builds app.js (concatenated modules) and app.css (Tailwind v4 with the system theme).
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
{ echo "/* Northlight Learning prototype. Built from src/*.js by build.sh. */"; echo "(function () {"; echo "'use strict';"; cat "$DIR"/src/*.js; echo "})();"; } > "$DIR/app.js"
cd "${TAILWIND_DIR:-/tmp/cold/out/build}" && npx tailwindcss -i "$DIR/input.css" -o "$DIR/app.css"

#!/bin/bash
# Build the static site into dist/ and deploy it, with functions/, to Cloudflare Pages.
set -euo pipefail
cd "$(dirname "$0")"
rm -rf dist && mkdir -p dist/assets
cp index.html free.html newsletter.html login.html app.html course.html lesson.html world.html certificate.html privacy.html 404.html llms.txt a308caa95b5a8b455b72611e49f43079.txt robots.txt site.webmanifest \
   favicon.ico favicon.svg favicon-32.png apple-touch-icon.png icon-192.png icon-512.png og-image.png og-free.png dist/
cp assets/*.css assets/*.js dist/assets/
mkdir -p dist/assets/courses && cp assets/courses/*.js dist/assets/courses/
mkdir -p dist/assets/world && cp assets/world/*.js dist/assets/world/
# 3D lessons: checked in Node, which needs three.js locally (the browser loads it from a CDN)
[ -d node_modules/three ] || npm i --no-save --silent three@0.160.0
node tools/validate-worlds.mjs > /dev/null || { echo "3D lesson validation failed: run node tools/validate-worlds.mjs"; exit 1; }
node tools/gen-exam-keys.js > /dev/null
node tools/validate-courses.js > /dev/null || { echo "Course validation failed: run node tools/validate-courses.js"; exit 1; }
# lastmod for the sitemap: the date of the file's last commit
# uncommitted edits count as today; otherwise the date of the last commit touching the file
lastmod() { if [ -n "$(git status --porcelain -- "$1")" ]; then date +%F; else d=$(git log -1 --format=%cs -- "$1"); echo "${d:-$(date +%F)}"; fi; }
# Public course pages (/courses/...), the course hub and sitemap.xml, generated from the course data
node tools/build-course-pages.js dist "$(lastmod index.html)"
[ "${1:-}" = "--build" ] && exit 0
# DEPLOY_BRANCH is set by the GitHub workflow; local runs deploy main (live)
npx --yes wrangler@3 pages deploy dist --project-name gambit --branch "${DEPLOY_BRANCH:-main}" --commit-dirty=true

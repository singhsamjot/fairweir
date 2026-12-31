#!/usr/bin/env bash
# Copies a built lab into a checkout of the gh-pages branch and pushes it when something changed.
#
#   scripts/publish-lab.sh <site folder> <gh-pages checkout> <source commit>
set -euo pipefail

site=$1
pages=$2
source=$3

# An incomplete build must not replace the page that is live.
for file in index.html main.js style.css .nojekyll; do
  [ -e "$site/$file" ] || { echo "$site/$file is missing" >&2; exit 1; }
done
[ -s "$site/index.html" ] && [ -s "$site/main.js" ] || { echo "the lab is empty" >&2; exit 1; }

git -C "$pages" rm -rq .
cp -R "$site/." "$pages/"
git -C "$pages" add --all
if git -C "$pages" diff --cached --quiet; then
  echo "The published lab is already up to date."
  exit 0
fi
git -C "$pages" commit --message "Publish the lab from ${source:0:7}"
git -C "$pages" push origin HEAD:gh-pages

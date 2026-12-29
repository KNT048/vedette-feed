#!/usr/bin/env bash
# Takes a ledger of paid answers (the CVE readings' or the program names') from the newest release that has it.
# A release may have gone out without it, so the releases are looked at from the newest back.
#
#   take-ledger.sh <file> <directory>      (GITHUB_REPOSITORY, and GH_TOKEN for gh)
#
# Exit 0: taken, or no release has one (the directory then has no such file). Any other exit: one is there and could not be had, or the
# releases could not be listed. The caller then asks nothing, since an older ledger or the seed would have answers paid for twice.
set -euo pipefail
file=$1 dir=$2
retry() {
  local wait
  for wait in ${TAKE_LEDGER_WAITS:-5 15 45 0}; do
    if "$@"; then return 0; fi
    sleep "$wait"
  done
  return 1
}
tags="$(retry gh release list --repo "$GITHUB_REPOSITORY" --limit 30 --exclude-drafts --exclude-pre-releases --json tagName --jq '.[].tagName')"
while IFS= read -r tag; do
  assets="$(retry gh release view "$tag" --repo "$GITHUB_REPOSITORY" --json assets --jq '.assets[].name')"
  if grep -qxF "$file" <<< "$assets"; then
    mkdir -p "$dir"
    retry gh release download "$tag" --repo "$GITHUB_REPOSITORY" --dir "$dir" --pattern "$file" --clobber
    echo "$file: taken from $tag"
    exit 0
  fi
done < <(sort -rV <<< "$tags")
echo "$file: no release has one"

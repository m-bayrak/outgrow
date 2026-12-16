#!/usr/bin/env bash
# Is this branch safe to push? This repository is public, and the branch's whole history is published with it.
# Usage: scripts/check-branch.sh [branch]   (default: the current one; compares with origin/main)
set -uo pipefail
export LC_ALL=C
branch=${1:-HEAD}
main=origin/main
bad=0
fail() { echo "✗ $1"; bad=1; }

git rev-parse -q --verify "${branch}^{commit}" >/dev/null || { echo "✗ no such branch: ${branch}"; exit 2; }
git fetch -q origin main || { echo "✗ cannot fetch origin/main"; exit 2; }
base=$(git merge-base "$main" "$branch") || { echo "✗ no history in common with ${main}"; exit 1; }
git merge-tree --write-tree "$main" "$branch" >/dev/null 2>&1 || fail "conflicts with ${main}"

# added lines and messages of every unpublished commit, not only the final files
added=$(mktemp)
trap 'rm -f "$added"' EXIT
git log -p --format='+%h %B' "${main}..${branch}" | grep -a '^+' >"$added"
hits=$(grep -aoE '(/Users|/home)/[A-Za-z0-9_.-]*[A-Za-z0-9][A-Za-z0-9_.-]*/' "$added" | grep -v '^/Users/owner/$' | sort | uniq -c)
[ -z "$hits" ] || fail "local paths in the history:"$'\n'"$hits"
hits=$(grep -aoE '[A-Za-z0-9._+-]+@[A-Za-z0-9-]+\.(com|net|org|io|ua|me)\b' "$added" | grep -vE 'noreply|@example\.|^git@' | sort | uniq -c)
[ -z "$hits" ] || fail "e-mail addresses in the history:"$'\n'"$hits"

hits=$(git diff --no-renames --diff-filter=MDT --name-only "$base" "$branch" -- docs/media)
[ -z "$hits" ] || fail "published media changed or deleted (make a new file or study id instead):"$'\n'"$hits"
hits=$(git log --diff-filter=A --name-only --format= "${main}..${branch}" | grep -iE '\.(wav|mp3|m4a|aiff?|ttf|otf|woff2?)$' | sort -u)
[ -z "$hits" ] || echo "? audio or fonts in the history, check that they are ours to publish:"$'\n'"$hits"
hits=$(git rev-list --objects "${main}..${branch}" | git cat-file --batch-check='%(objecttype) %(objectsize) %(rest)' | awk '$1 == "blob" && $2 > 25000000 { print $2, $3 }')
[ -z "$hits" ] || fail "files over 25 MB:"$'\n'"$hits"

[ "$bad" = 0 ] && echo "✓ ${branch}: $(git rev-list --count "${main}..${branch}") commit(s), nothing found"
exit "$bad"

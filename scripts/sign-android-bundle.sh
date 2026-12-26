#!/usr/bin/env bash
set -euo pipefail

: "${WS_UNSIGNED_AAB:?Set WS_UNSIGNED_AAB to the unsigned app-release.aab path}"
: "${WS_SIGNED_AAB:?Set WS_SIGNED_AAB to the signed output path}"
: "${WS_KEYSTORE_PATH:?Set WS_KEYSTORE_PATH to your Play upload keystore path}"
: "${WS_KEY_ALIAS:?Set WS_KEY_ALIAS to the upload key alias}"
: "${WS_STORE_PASS:?Set WS_STORE_PASS in your shell, not in a file}"
: "${WS_KEY_PASS:?Set WS_KEY_PASS in your shell, not in a file}"

command -v jarsigner >/dev/null || { echo "Install JDK 21 (jarsigner missing)" >&2; exit 1; }
[[ -f "$WS_UNSIGNED_AAB" && -f "$WS_KEYSTORE_PATH" ]] || { echo "AAB or keystore not found" >&2; exit 1; }
[[ "$WS_UNSIGNED_AAB" != "$WS_SIGNED_AAB" ]] || { echo "Output must differ from input" >&2; exit 1; }
[[ ! -e "$WS_SIGNED_AAB" ]] || { echo "Output already exists: $WS_SIGNED_AAB" >&2; exit 1; }

jarsigner -keystore "$WS_KEYSTORE_PATH" -storepass:env WS_STORE_PASS -keypass:env WS_KEY_PASS \
  -signedjar "$WS_SIGNED_AAB" "$WS_UNSIGNED_AAB" "$WS_KEY_ALIAS"

verification=$(mktemp)
trap 'rm -f "$verification"' EXIT
jarsigner -verify -verbose "$WS_SIGNED_AAB" >"$verification"
grep -q 'jar verified.' "$verification" || { echo "Bundle signature verification failed" >&2; exit 1; }
echo "Signed bundle verified: $WS_SIGNED_AAB"
sha256sum "$WS_SIGNED_AAB"

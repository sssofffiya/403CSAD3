#!/usr/bin/env bash
set -euo pipefail

npm ci
npm test
npm run build

output=$(node build/hello.js)
if [ "$output" != "Hello World" ]; then
  printf 'Unexpected output: %s\n' "$output" >&2
  exit 1
fi

printf '%s\n' "$output"

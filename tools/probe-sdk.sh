#!/usr/bin/env bash
F=/root/immich/packages/sdk/build/fetch-client.js
grep -E "^export function " "$F" | sed -E 's/export function ([a-zA-Z]+).*/\1/' | grep -Ei "signup|sign-up|login|admin|upload|album|timeline|thumbnail|playback|original|createuser|createUser|asset" | sort -u
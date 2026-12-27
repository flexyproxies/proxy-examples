#!/usr/bin/env bash
# Usage: PROXY='HOST:PORT:USERNAME:PASSWORD' ./request.sh
set -euo pipefail

: "${PROXY:?Set PROXY to HOST:PORT:USERNAME:PASSWORD}"
IFS=: read -r host port user pass <<< "$PROXY"

scheme="${PROXY_SCHEME:-}"
if [ -z "$scheme" ]; then
  [ "$port" = "1080" ] && scheme=socks5 || scheme=http
fi
# socks5h: the proxy resolves the hostname, not your computer
[ "$scheme" = "socks5" ] && scheme=socks5h

curl --silent --show-error --fail --max-time 30 \
  --proxy "$scheme://$host:$port" --proxy-user "$user:$pass" \
  https://ipinfo.io/json
echo

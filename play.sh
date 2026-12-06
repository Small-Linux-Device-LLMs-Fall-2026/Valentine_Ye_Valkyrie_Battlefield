#!/bin/bash
# Valkyrie Battlefield launcher for the Raspberry Pi. The game starts at once from the copy on the Pi and needs no internet.
cd "$(dirname "$(readlink -f "$0")")" || exit 1
# If the Pi happens to be online, a newer version is fetched quietly in the background. It is used from the next start on.
( timeout 20 git pull --ff-only --quiet >/dev/null 2>&1 & )
browser="$(command -v chromium-browser || command -v chromium)"
exec "$browser" --kiosk --app="file://$PWD/valkyrie-battlefield.html" \
  --user-data-dir="$HOME/.valkyrie-battlefield" --no-first-run --password-store=basic \
  --noerrdialogs --disable-infobars --disable-pinch --overscroll-history-navigation=0 --disable-session-crashed-bubble

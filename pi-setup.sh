#!/bin/bash
# Run this once on the Raspberry Pi, inside the game folder:  bash pi-setup.sh
# It needs internet this one time. After that the game runs fully offline.
set -e
game_folder="$(dirname "$(readlink -f "$0")")"
cd "$game_folder"
chmod +x play.sh
echo "Downloading three.js so the game can start without internet..."
curl -fsSL --max-time 60 -o three.min.js https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js
# Put the game into the Raspberry Pi menu, under Games.
mkdir -p "$HOME/.local/share/applications"
cat > "$HOME/.local/share/applications/valkyrie-battlefield.desktop" <<SHORTCUT
[Desktop Entry]
Type=Application
Name=Valkyrie Battlefield
Comment=Space trading and combat game
Exec="$game_folder/play.sh"
Icon=applications-games
Terminal=false
Categories=Game;
SHORTCUT
rm -f "$HOME/Desktop/valkyrie-battlefield.desktop"
update-desktop-database "$HOME/.local/share/applications" >/dev/null 2>&1 || true
echo "Done. Open the Raspberry Pi menu, then Games, then Valkyrie Battlefield."
echo "To leave the game, use Quit Game in its main menu."

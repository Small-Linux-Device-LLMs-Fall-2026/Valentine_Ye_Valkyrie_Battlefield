# Valkyrie Battlefield v0.9.0

**Raspberry Pi 5 Prototype · Fall 2026**

Fly Sunlance through five star systems. Trade goods, carry freight, drill asteroids, take bounty contracts and decide whether a fight is worth the cost of replacing your missiles. Four factions track your actions. Inside a station you can upgrade the ship or walk into the lounge to meet pilots.

The included hardware guide follows the Golden Bald Eagle Spaceship from Blender to a working touchscreen enclosure. The game also runs on a desktop computer.

## How to Play

Download the source ZIP for this release and extract it. On a computer, open `Valkyrie_Battlefield.html` in a WebGL browser while online. On Raspberry Pi OS with a desktop, Chromium, Bash and curl, open a terminal inside the extracted folder and run the following while connected.

```bash
bash pi-setup.sh
./play.sh
```

After setup, play offline from the Games menu. Choose **Start new game** to begin at Aurel Prime. For the first trade route, open `software/GUIDE.md` in the archive.

## Known Limitations

- The add-ons listed on the main menu are unavailable.
- Different browser profiles have separate saves. Album pictures can disappear after exit if browser database access fails.
- A Git clone may update in the background on launch. Use the extracted release archive for a fixed version.
- The hardware documentation includes photographs and Blender views. Printable models files are not included.

## Verification

The game logic checks cover trade, upgrades, courier delivery, reputation and save slots. Both shell scripts pass Bash syntax checks. Those checks do not measure frame rate, cooling or offline relaunch on the physical device.

**Valentine Ye** · Game and enclosure design, fabrication and assembly. Development tools included Claude Fable 5.2 and the Claude Blender MCP Plugin. I used Codex Astra 6 series AI models to review the game mechanics and the structure of the documentation. GPT-6 via Codex assisted with tests and documentation. See `ATTRIBUTION.md` for the full record.

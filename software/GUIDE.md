# Game Guide

[Project Home](../README.md) · [Software](../software/README.md) · [Hardware](../hardware/README.md) · [AI Disclosure](../README.md#ai-disclosure)

You start at Aurel Prime with a light fighter called **Sunlance**. Its cargo hold, weapons and engines all draw on the same budget. A trade run gives you enough money to improve the ship, but a fight on the way can use up most of the profit.

[Install and Launch](../README.md#quick-start) · [First Trade Route](#first-trade-route) · [Controls](#controls) · [Verification](#verification)

## First Trade Route

1. Start a new game at **Aurel Prime**. You have 8,000 credits, four missiles and a 40-ton hold. In **Garage → Store**, buy 10 tons of Electronics at 605 credits each. That leaves you with 1,950 credits.
2. Open **Map**, select **Tallow**, choose **Set course** and exit the map. Press **Launch** and fly toward the jumpgate marker. The gate takes you to Tallow when you get close.
3. On arrival, pirates demand **1,500 credits**. Pay and they leave you alone for this visit. Refuse and you can fight or try to outrun them.
4. Fly to **Tallow Yard** and press **F** when the docking prompt appears. Sell the Electronics in the Store for 814 credits per ton.

| Choice at the gate | Balance after the sale | Profit before other expenses |
| --- | ---: | ---: |
| Pay the pirates | 8,590 | 590 |
| Refuse and reach the station | 10,090 | 2,090 |

A replacement missile costs 400 credits. If you fire all four and replace them at the station, the fight costs you 100 credits more than the toll, even if the hull is untouched.

## Combat, Mining and Upgrades

Press **T** to cycle targets. Hold **Space** for lasers or press **R** to launch a missile that tracks a targeted hostile ship. Boosting with **Shift** spends energy. Stay out of fire for four seconds and your shield starts recharging.

Aurel starts with four patrols. The Cinder Belt has none. If you would rather mine there, slow down near an asteroid and press **F** to drill. Steer against the drift to keep the drill centered. On a class A asteroid, finish successfully with the drill inside the blue ring for more than 70% of the run. Leave one extra ton free after loading the ore to collect an Ember Core.

Back in the garage, the first cargo upgrade costs 4,000 credits and expands the hold from 40 to 70 tons. The first laser upgrade costs 6,000 and raises damage from 12 to 18 per shot. Which one pays off depends on how you plan to spend the next flight.

## Contracts and the Space Lounge

At **The Splice** in Tallow Yard, walk up to the people in the lounge and select a name. If you have already taken a job, the conversation can send you back to finish it. The station generates a new set of offers each time you dock.

A courier job from Tallow Yard to Aurel Prime, for example, can reserve 10 of your 40 tons and pay 3,900 credits on arrival. That leaves room for 30 tons of goods you buy yourself. On a Mido contract, completing the delivery raises Mido standing by six points and lowers Nivelian standing by six. A hostile faction can refuse docking.

## Controls

| Action | Keyboard and mouse | Gamepad |
| --- | --- | --- |
| Steer | WASD or arrow keys | Left stick |
| Lasers / missile | Space / R | A / RB |
| Boost / brake | Shift / X | B / LB |
| Dock or drill | F when prompted | X |
| Next target | T | Y |
| Pause | Esc | On-screen menu |

On the touchscreen, use the virtual stick and action buttons. In the Space Lounge, drag to look around, walk with WASD or the on-screen arrows, and select a name to talk.

## Game Architecture

The game keeps the interface, procedural models and flight simulation together in [Valkyrie_Battlefield.html](../Valkyrie_Battlefield.html). Three.js r128 handles WebGL rendering. The star map and drill use 2D canvases.

| In the game | Where to look in the source |
| --- | --- |
| The ship and the sky change as you travel. | `buildFighter` constructs the ship. `loadSystem` creates the local station, enemies and asteroids. |
| Markets differ between stations. | `priceOf` combines the local technology level and the commodity type. The store rounds resale to 90% of the local price. |
| The ship banks as it turns. | `updateSpace` combines input, speed, orientation, shield recovery and weapons. |
| The stars stay visible through the lounge windows. | `renderWithOutside` draws space, clears the depth buffer, then draws the room. The asteroids belong to the same scene you fly through. |
| A delivery pays when you dock. | `openStation` calls `settleMission` before making new offers and saving the result. |

### Saves and Screenshots

The autosave, 12 manual slots and settings use browser local storage. **Screenshot** captures a frame without the instruments. **Album** stores the image in IndexedDB. If the database is unavailable, new photos can disappear when you close the game.

The Pi launcher uses a separate profile at `~/.valkyrie-battlefield`. Opening the HTML in an ordinary browser can show different saves. Clearing the profile can erase them.

### Launch Troubleshooting

- **Blank screen on first launch.** Check that WebGL is enabled and that the local `three.min.js` is present or the CDN is reachable. On the Pi, rerun `bash pi-setup.sh` online from the game folder.
- **Desktop shortcut stopped working.** The shortcut stores the absolute path. Run setup again after moving the folder.
- **Want a fixed build for testing?** Extract a tagged source archive into a fresh folder outside a Git checkout. In a clone, the launcher attempts a background fast-forward pull.

## Verification

Run these checks in the repository root with Node.js 18 or newer and Bash. They need no npm packages.

```bash
node tests/gameplay.cjs
bash -n pi-setup.sh
bash -n play.sh
```

The [gameplay test](../tests/gameplay.cjs) loads logic from the HTML and supplies stand-ins for the store buttons and browser storage. It checks the route above, upgrades, mission settlement and saves. The two Bash commands check syntax only.

For a device test, launch from the desktop menu, start a game and dock after a jump. Save in a free slot, quit and reopen from the same shortcut. Verify that the slot restores the ship at the expected station. Repeat offline after setup. These steps check the display, browser profile and local library together.

[Project Home](../README.md) · [Hardware Guide](../hardware/README.md)

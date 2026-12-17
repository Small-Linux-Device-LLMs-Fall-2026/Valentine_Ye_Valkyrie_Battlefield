# Valkyrie Battlefield

**Valentine Ye** · Parsons School of Design · MFA Design and Technology · Fall 2026<br>
*Small Linux Devices, Large Language Models* · Playable prototype · v0.9.0

I built a single-player space combat and trading game for the Raspberry Pi 5. The ship you fly was inspired by my favorite ship in Galaxy on Fire 2, called **Kinzer RS**. I referenced its gold wings, black panels and red markings into the **Golden Bald Eagle Spaceship**, a 3D-printed protective case kits for the Raspberry Pi 5 and its DFRobot 7 inch capacitive touchscreen.

**[Software: Game](software/README.md)** · **[Hardware: 3D Printing Design & Production](hardware/README.md)** · [Quick Start](#quick-start) · [AI Disclosure](#ai-disclosure) · [License](#license)

![Rear view of the Golden Bald Eagle Spaceship with both wings and the raised cover over the Pi](images/hardware/rear-detail.jpg)

![Valkyrie Battlefield running on the touchscreen with the title menu over a blue planet](images/hardware/title-screen.jpg)

## Why I Built It

I started playing *Galaxy on Fire 2* in 2019. Seven years later, the part I still think about is the trip between buying cargo and selling it. An empty ship can afford to chase pirates. With most of my money in the hold, I just want to make it to the station.

I built a smaller universe around that decision. At the Tallow jumpgate, pirates ask for 1,500 credits. Replacing all four of your starting missiles costs 1,600. The fight can cost you more than the toll even if you win.

## Explore the Project

### [Software](software/README.md)

[Main Menu](software/README.md#main-menu-introduction) · [Garage](software/README.md#introduction-to-the-garage) · [Map](software/README.md#map) · [Space Lounge](software/README.md#space-lounge) · [Flight Status](software/README.md#flight-status)

[First Trade Route](software/GUIDE.md#first-trade-route) · [Controls](software/GUIDE.md#controls) · [Game Architecture](software/GUIDE.md#game-architecture)

### [Hardware](hardware/README.md)

[Blender and Prototype](hardware/README.md#blender-model-and-printed-prototype) · [Fabrication](hardware/README.md#printing-the-wings) · [Prototype Demonstration](hardware/README.md#prototype-demonstration)

## Quick Start

**Mac or PC.** Download the [source ZIP](https://github.com/Small-Linux-Device-LLMs-Fall-2026/Valentine-Ye-Game-Pocket-Arcade-Lab/archive/refs/heads/main.zip), extract it and open [Valkyrie_Battlefield.html](Valkyrie_Battlefield.html) from the extracted folder in a WebGL browser. Stay online for Three.js unless `three.min.js` is already beside the HTML file. Select **Start new game**. The first station is **Aurel Prime**.

**Raspberry Pi 5.** Use Raspberry Pi OS with a desktop, Chromium, Git, Bash and curl. From a terminal on the desktop, run the following as your usual user while online.

```bash
git clone https://github.com/Small-Linux-Device-LLMs-Fall-2026/Valentine-Ye-Game-Pocket-Arcade-Lab.git
cd Valentine-Ye-Game-Pocket-Arcade-Lab
bash pi-setup.sh
./play.sh
```

If you downloaded the ZIP, open a terminal in the extracted folder and run only the last two commands. [Setup](pi-setup.sh) downloads Three.js r128 and adds **Games → Valkyrie Battlefield** to the desktop menu. The [launcher](play.sh) runs the local game in Chromium kiosk mode. Select **Quit Game** to leave.

**First Flight.** Choose **Launch**. Steer with the on-screen stick or WASD. Press **T** to cycle targets, **Space** to fire, and **F** to dock when prompted. The [flight guide](software/GUIDE.md#first-trade-route) walks through a complete sale.

## Status and Limitations

- The game supports keyboard, touchscreen and gamepad input. The prototype uses a 16 GB Pi 5 and a DFRobot 7-inch DSI capacitive touchscreen. You can play without the custom shell.
- The two add-ons in the menu are unavailable in this build. Saves and screenshots stay in the browser profile. Use the same launcher to find them again.
- After setup the Pi can load the game offline. Web fonts may fall back to system fonts. In a Git clone the launcher also attempts a background update, so a later launch may use newer code.
- The hardware guide includes prototype photos and Blender views. It does not include printable model files.

[Run the Checks](software/GUIDE.md#verification) · [Report a Problem](https://github.com/Small-Linux-Device-LLMs-Fall-2026/Valentine-Ye-Game-Pocket-Arcade-Lab/issues) · [Release Notes](RELEASE_NOTES.md)

## AI Disclosure

I used Anthropic’s **Claude Fable 5.2** to build the core structure of *Valkyrie Battlefield*. The trading and combat mechanics in *Galaxy on Fire 2* served as my starting point.

I designed a modular protective case for the Raspberry Pi 5 and the DFRobot 7-inch capacitive touchscreen. With the **Claude Blender MCP Plugin**, I used parametric modeling in Blender to create five parts.

- **1 ×** protective frame for the touchscreen
- **2 ×** decorative Golden Bald Eagle wings
- **2 ×** stand bases, one for each wing

I used **Codex Astra 6 series AI models** to check the game mechanics and review the documentation hierarchy. The [AI and Project Credits](ATTRIBUTION.md) describe each tool’s role in more detail.

*Valkyrie Battlefield* is a single-player game that runs without an AI account or a model server. For instructions on how to launch the game, see [Quick Start](#quick-start).

## Credits

- **Valentine Ye** · Game and hardware design, visual direction, fabrication and assembly.
- **Blender Render by Claude & Blender MCP** · [Model and Prototype Comparisons](hardware/README.md#blender-model-and-printed-prototype).
- **Fishlabs** · *Galaxy on Fire 2* inspired the trading and combat structure and the faction names. This is an independent student project.
- **[Three.js r128](https://github.com/mrdoob/three.js/tree/r128)** · WebGL rendering. **[Chakra Petch](https://fonts.google.com/specimen/Chakra+Petch)** and **[Inter](https://fonts.google.com/specimen/Inter)** · Interface typography.

## License

I retain the rights to my original code, documentation, photographs, artwork, Blender renders and enclosure design. Please contact me before reusing them. See the [rights notice](LICENSE) and [third-party credits](ATTRIBUTION.md#third-party-materials).

[Contributing](CONTRIBUTING.md) · [Code of Conduct](CODE_OF_CONDUCT.md) · [Course Project Card](https://github.com/mfadt/sld-fall-2026/blob/main/projects/yeeeruiy7724-cmyk.md)

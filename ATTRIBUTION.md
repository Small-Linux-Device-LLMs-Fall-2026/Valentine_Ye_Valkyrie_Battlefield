# AI and Project Credits

[Project Home](README.md) · [Software](software/README.md) · [Hardware](hardware/README.md)

## Responsibilities

| Contributor or tool | Work on Valkyrie Battlefield |
| --- | --- |
| Valentine Ye | Chose the game structure, designed the fighter and enclosure, directed the visual work, printed and finished the parts, assembled the Pi prototype and demonstrated it in class. |
| Claude Fable 5.2 · Anthropic | Helped me build the core game structure using the trading and combat mechanics of *Galaxy on Fire 2* as a starting point. |
| Claude Blender MCP Plugin | Connected Claude to Blender for parametric modeling and rendering of my modular case, including the touchscreen frame, two wings and two stand bases. The [side and rear comparisons](hardware/README.md#blender-model-and-printed-prototype) show the Blender views alongside my prints. |
| Codex Astra 6 series AI models | Helped me check the game mechanics and review the structure of the documentation. |
| GPT-6 · OpenAI Codex | Wrote the gameplay checks and helped organize the screenshots, translate the faction descriptions and revise the documentation. |

**Blender Render by Claude & Blender MCP**<br>
**Physical design, fabrication and assembly by Valentine Ye**

The game runs in a browser. During play, JavaScript computes prices, handles combat, generates offers and selects dialogue. These features run without a live model.

## Development Record

**December 2, 2026 · Flight and photography.** The screenshot function draws the WebGL scene before it copies the frame. The result includes the ship and the station while leaving the instruments out of the picture.

**December 6 · Running the build on Linux.** The [first upload](https://github.com/Small-Linux-Device-LLMs-Fall-2026/Valentine-Ye-Game-Pocket-Arcade-Lab/commit/edb5455410f19b82862d57e351e659ad9b716f55) added the game and both shell scripts. The launcher originally requested a different filename. The [next change](https://github.com/Small-Linux-Device-LLMs-Fall-2026/Valentine-Ye-Game-Pocket-Arcade-Lab/commit/c94a40a166a6a85e3025d3613df481d26933c56d) fixed the case and punctuation so Chromium opens `Valkyrie_Battlefield.html`. The two commits have generic upload messages. Their diffs show which files changed.

**December 6 · Enclosure geometry.** The side model shows the angle of the display and the black foot under each wing. The rear model shows how the wing bases fit on either side of the Pi. The [fabrication photographs](hardware/README.md#printing-the-wings) show the extra support material under the feather tips and the gaps after cleanup.

**December 9 · Class demonstration.** The [prototype photographs](hardware/README.md#prototype-demonstration) show the game on the physical screen and prints from the demonstration.

**December 17 · Documentation and testing.** I specified the cover photographs and the two model comparisons. I took the [game screenshots](software/README.md) and wrote the [faction descriptions](software/README.md#map). The [test script](tests/gameplay.cjs) exercises the store and mission handlers from the HTML. Checking the toll exposed a cost missing from the original trade example. The [game guide](software/GUIDE.md#first-trade-route) now gives separate balances for paying and refusing.

## What Can Be Verified

The original Claude conversations are unavailable. The entries above summarize the work from my recollection, the repository history and the photographed prototype. The December uploads have no model trailers. Their messages cannot establish line-by-line authorship. The model identification above reflects my account of the tools I used. No transcript has been reconstructed.

## Third-Party Materials

- *Galaxy on Fire 2* by Fishlabs inspired the game structure and the Terran, Vossk, Nivelian and Mido faction names. This project is independent of Fishlabs.
- [Three.js r128](https://github.com/mrdoob/three.js/blob/r128/LICENSE) provides WebGL rendering under its own MIT license. Setup downloads the library separately.
- The game requests [Chakra Petch](https://github.com/google/fonts/tree/main/ofl/chakrapetch) and [Inter](https://github.com/google/fonts/tree/main/ofl/inter) through Google Fonts. Each font has its own license.
- See the [rights notice](LICENSE) for my code, documentation, photographs, illustrations, renders and enclosure design.

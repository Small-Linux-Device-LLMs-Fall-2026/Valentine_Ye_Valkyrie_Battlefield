# Hardware: 3D Printing Design & Production

[Project Home](../README.md) · [Software: Game](../software/README.md) · [Hardware: 3D Printing Design & Production](../hardware/README.md) · [AI Disclosure](../README.md#ai-disclosure)

## Golden Bald Eagle Spaceship

I wanted the device to have a recognizable silhouette even with the screen turned off. The long feathers sit behind the touchscreen. From the front, you see the gold frame, four pointed corners and a row of chevrons on each side. From the side, you see how far the wings sweep back.

## Blender Model and Printed Prototype

**Blender Render by Claude & Blender MCP**<br>
I used **Claude Fable 5.2** and the **Claude Blender MCP Plugin** to model the case in Blender. I designed the protective frame, two decorative wings and two stand bases as separate parts using parametric modeling. The left column shows the model in the Blender viewport. The right column shows my printed parts.

<p align="center">
  <img src="../images/modeling/blender-profile.jpg" width="41%" alt="Blender side view of the tilted screen and wing base">
  <img src="../images/hardware/wing-profile.jpg" width="56%" alt="Printed wing in profile with layered feathers and a black triangular foot">
</p>

*Side view. The black base beneath each wing holds the screen at an angle on a desk.*

<p align="center">
  <img src="../images/modeling/blender-rear.jpg" width="44%" alt="Blender rear view with mirrored wings flanking a central cover">
  <img src="../images/hardware/wing-layout.jpg" width="53%" alt="Overhead view of the two printed wings beside the frame and rear guard on a cutting mat">
</p>

*Rear view. The printed wings are laid beside their mounting channels. The five red accents mark the center of the slatted cover.*

## Parts and Tools

| Part | Role in the prototype |
| --- | --- |
| Raspberry Pi 5, 16 GB | Runs the game in Chromium behind the screen |
| DFRobot 7-inch DSI capacitive touchscreen and ribbon cable | Displays the game and receives touch input |
| Fan and heatsink | Sit over the Pi, under the raised guard |
| Printed frame, rear guard, two wings, two stand bases and screws | Hold the display and board together and support the screen on a desk |
| Blender, Claude Blender MCP Plugin, FDM printer and Bambu Lab AMS 2 Pro | Model the enclosure and print the color details |
| Flush cutters and scissors | Separate the supports from the frame and feathers |

## Display and Board Assembly

I fitted the screen into the front frame first. The Pi sits on the back of the display, with a short ribbon cable connecting the two. The cooler adds depth at the center, so I raised the black guard above the board and left the connector edge open.

<p align="center">
  <img src="../images/hardware/board-and-display.jpg" width="29%" alt="Raspberry Pi 5, cooler and ribbon cable on the back of the display before the cover goes on">
  <img src="../images/hardware/screen.jpg" width="68%" alt="Front of the touchscreen fitted inside the gold frame before the wings were added">
</p>

*The Pi mounts behind the screen. The display ribbon folds into the space between the board and the frame.*

<p align="center">
  <img src="../images/fabrication/bezel-print.jpg" width="29%" alt="Gold bezel on the printer bed with raised red and gold chevrons">
  <img src="../images/hardware/ports.jpg" width="68%" alt="Open USB and Ethernet ports below the raised black guard">
</p>

*The frame on the print bed and a view under the rear cover. The raised slats leave space over the cooler and keep the USB and Ethernet ports accessible.*

<details>
<summary>Frame Fabrication · Filament, Rear Cover and Mounting Points</summary>

<p align="center">
  <img src="../images/fabrication/filaments.jpg" width="49%" alt="Orange, gold, red and black filament in the Bambu Lab AMS 2 Pro">
  <img src="../images/fabrication/rear-in-progress.jpg" width="49%" alt="Print head laying black ribs over the supported gold structure">
</p>

<p align="center">
  <img src="../images/fabrication/rear-print.jpg" width="56%" alt="Finished red accents on the cover while the print is still on the bed">
  <img src="../images/fabrication/rear-panel.jpg" width="42%" alt="Rear panel lifted off the print bed with supports still in place">
</p>

<p align="center">
  <img src="../images/fabrication/chevrons.jpg" width="49%" alt="Five raised red accents along the center strip">
  <img src="../images/fabrication/workbench.jpg" width="49%" alt="Cutters, scissors and removed supports next to the cleaned rear panel">
</p>

<p align="center">
  <img src="../images/hardware/mount.jpg" width="49%" alt="Two recessed screws along the gold mounting strip">
  <img src="../images/hardware/mount-profile.jpg" width="49%" alt="The raised edge of the mounting strip viewed from one end">
</p>

<p align="center">
  <img src="../images/hardware/side-ports.jpg" width="32%" alt="Side view along the edge of the board">
  <img src="../images/hardware/board.jpg" width="32%" alt="Clearance above the board under the cover">
  <img src="../images/hardware/case-depth.jpg" width="32%" alt="Angled close-up of the frame and the exposed edge of the board">
</p>

</details>

## Printing the Wings

The longest feathers taper to narrow points. Branching supports held the tips in place during printing. I broke away the large branches by hand, then cleared the small gaps between the overlapping feathers. The shorter gold feathers at the base overlap the longer black ones.

<p align="center">
  <img src="../images/fabrication/branching-supports.jpg" width="25%" alt="Branching gold supports underneath the wing">
  <img src="../images/fabrication/support-removal.jpg" width="46%" alt="Breaking the supports away by hand between the long feathers">
  <img src="../images/fabrication/wing-silhouette.jpg" width="25%" alt="A single wing held upright after cleanup">
</p>

*From left to right, the underside of the print, support removal and the finished silhouette.*

<details>
<summary>Wing Studies · Single-Wing Model, Supports and Both Faces of the Print</summary>

<p align="center">
  <img src="../images/modeling/wing.png" width="32%" alt="Digital study of a single gold and black wing">
  <img src="../images/fabrication/wing-before-cleanup.jpg" width="32%" alt="Front of the print with supports behind the tips">
  <img src="../images/fabrication/wing-underside.jpg" width="32%" alt="Circular support bases underneath the wing">
</p>

<p align="center">
  <img src="../images/fabrication/wing-scaffolding.jpg" width="32%" alt="Side view of tree supports under the feathers">
  <img src="../images/fabrication/tree-bases.jpg" width="32%" alt="Round bases along the back of the print">
  <img src="../images/fabrication/support-profile.jpg" width="32%" alt="Profile showing the height of the supports">
</p>

<p align="center">
  <img src="../images/fabrication/left-wing.jpg" width="24%" alt="First printed wing with material still behind the feathers">
  <img src="../images/fabrication/right-wing.jpg" width="24%" alt="Opposite wing with a triangular foot">
  <img src="../images/fabrication/wing-inset.jpg" width="24%" alt="Close view of the red part at the base">
  <img src="../images/fabrication/wing-reverse.jpg" width="24%" alt="Gold reverse face of the wing">
</p>

<p align="center">
  <img src="../images/fabrication/wing-print.jpg" width="35%" alt="Cleaned wing with the red strip visible at the base">
  <img src="../images/hardware/golden-bald-eagle.jpg" width="62%" alt="Pair of wings laid beside the back of the enclosure on a cutting mat">
</p>

</details>

## Prototype Demonstration

<p align="center">
  <img src="../images/hardware/desktop-demo.jpg" width="49%" alt="Valkyrie Battlefield running on the tabletop prototype with a wired mouse">
  <img src="../images/hardware/demo-prints.jpg" width="49%" alt="Two wings framing three printed photographs of the December 9 demonstration">
</p>

*The prototype on the table and the two wings laid around photographs from the December 9, 2026 class demonstration.*

<details>
<summary>More Views of the Working Prototype</summary>

<p align="center">
  <img src="../images/hardware/desk-setup.jpg" width="32%" alt="Two wing pieces on the desk next to the display and mouse">
  <img src="../images/hardware/handheld.jpg" width="32%" alt="The title menu on the assembled device held in one hand">
  <img src="../images/hardware/display-angle.jpg" width="32%" alt="Angled close-up of the title screen and wing on the tabletop">
</p>

</details>

## What the Prototype Shows

The front view shows how much of the frame stays clear for touch input. The side view shows the depth of the cooler and stand. The rear view shows the open ports and the mounting channels. These photographs document the fit of the parts. They do not establish cooling performance or the long-term strength of the feather tips.

For another print, I would test a short section of overlapping feathers first and compare the cleanup time and surface finish at different support settings. This build record includes the photographs and model views only.

[Run the Game on the Pi](../README.md#quick-start) · [Software Guide](../software/README.md)

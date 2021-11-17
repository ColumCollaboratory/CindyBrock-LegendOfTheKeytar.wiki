# About
The surface design tools consist of a handful of scripts that incorporate gizmos and meshes to assist designers in laying out actors and static colliders on the game's various 2D surfaces. It contains a solver that automatically orients surfaces and actors on the surface. These tools are meant to be used in conjunction with normal Unity transforms. The magenta preview mesh rendered to assist designers will not be visible at runtime.

## Surface Workflow
The following sections describe the general workflow for designing surfaces.

### Getting Started with Surfaces in a New Scene
1. Add an empty GameObject and attach the `Grid World` MonoBehaviour
2. Add a child under the grid world and attach a _surface_ behaviour (ie `Flat Surface`, `Cylinder Surface`)
3. Inside the `Grid World` inspector set the root surface to the child surface

[[/Developer Docs/Editor Tools/resources/SurfacesGettingStarted.gif|Shows getting started instructions in Unity Editor]]

### Adding and Editing Static Colliders on a Surface
1. On a GameObject containing a surface behaviour, attach the additional `Static Block Layout` MonoBehaviour
2. Inside the `Static Block Layout` inspector set the target surface to the surface behaviour

[[/Developer Docs/Editor Tools/resources/AddingStaticColliders.gif|Shows adding collider instructions in Unity Editor]]

3. To edit the layout check Enable Editing in the `Static Block Layout` inspector
4. In the scene view looking from the front side of the surface;
   - click `LMB` to fill a targeted tile
   - hold `LMB`, drag and release to fill a rectangular region
5. Inversely, to clear tiles hold `LSHIFT` while performing the above operations
6. After completing edits on the layout, uncheck Enable Editing in the `Static Block Layout` inspector

[[/Developer Docs/Editor Tools/resources/EditingStaticColliders.gif|Shows editing collider instructions in Unity Editor]]

### Editing Surface Dimensions
1. When editing surface dimensions, **DO NOT** type the number directly in the field. Instead use `+` and `-` to modify the length. This minimizes the amount of static layout data that is lost on resize (Unity will process as you type by digit, making Unity briefly see a value such as '15' as '1')
2. The surface changes can be viewed in the scene, and the parent `Grid World` will fix up issues causes by changed dimensions

[[/Developer Docs/Editor Tools/resources/EditingSurfaceDimensions.gif|Shows editing dimensions instructions in Unity Editor]]

### Adding Surface Links
1. Inside the inspector for a surface add a new Surface Link
2. Fill in the field other with the surface that should be linked to
3. Select one of six Link Directions
   - Right: for traveling to the other surface in the right direction
   - Left: similar to right, but for traveling to the other surface in the left direction
   - Entrance Right Facing: for doorways where an actor moves *forwards*
   - Entrance Left Facing: similar to entrance right facing, but the other surface is facing the opposite direction
   - Exit Right: the inverse of entrance, for an automatic exit to the right out of an entrance
   - Exit Left: similar to exit right, but for an automatic exit to the left
4. Adjust the seam location values
   - From Tile: the x tile on this surface that the link is at (1 is the first tile from the left, -1 is the first tile from the right)
   - To Tile: the x tile on the other surface that the link is at (1 is the first tile from the left, -1 is the first tile from the right)
   - Y Step: adds a shift between the two surface from the base along the y axis
5. Adjust the seam angle so the other surface is facing in the desired direction

[[/Developer Docs/Editor Tools/resources/AddingSurfaceLinks.gif|Shows adding surface link instructions in Unity Editor]]

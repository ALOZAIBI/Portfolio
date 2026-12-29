## Displaying the geometry

OpenCascade describes shapes with exact mathematical curves and surfaces, but a game engine draws points, lines and triangles. The geometry is therefore converted first:

- **Surfaces** are cut into triangles by OpenCascade.
- **Curves** are split into 32 straight lines each.
- **Points** are passed as they are, without the duplicates.

## Highlighting the selection with shaders

A model is made of many elements. Each individual point, curve or surface is one element: a cube, for example, has 26 of them (8 points, 12 curves and 6 surfaces).

Drawing every element as a separate object can be slow, so I group them by type into three meshes. For the cube, that means 3 objects to draw instead of 26:

- **The point mesh** contains all 8 points.
- **The curve mesh** contains all 12 curves.
- **The surface mesh** contains all 6 surfaces.

This creates a problem: Godot now sees the whole curve mesh as a single object, so I can't simply change the color of one curve inside it. The same goes for points and surfaces. I solved this with shaders, small programs that run on the graphics card and decide how each vertex and pixel is drawn.

1. **Each vertex stores an ID**, which says which element it belongs to.
2. **When the user clicks**, my C# code sends the shader a list saying which elements are selected.
3. **The shader looks up each vertex's ID** in that list, and picks its color.

```glsl
void vertex() {
	// CUSTOM0.r holds this element's ID
	if (selectedElements[int(CUSTOM0.r)]) {
		col = selected;
	} else {
		col = unSelected;
	}
}
```

Changing the selection only updates the list, so the mesh never needs to be rebuilt.

## Results

- Geometry can be imported, displayed, selected and edited, with OpenCascade and Godot working together in one application.
- The prototype, built in two weeks, showed that Godot is a promising alternative for the visualization. No decision had been made about using it in magix3D.

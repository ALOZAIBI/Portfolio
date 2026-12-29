## Overview

Magix3D is a meshing software created and used by CEA, and its visualization is based on Qt. During my internship at CEA, I built a prototype to evaluate an alternative: OpenCascade handles the geometry data, and the Godot game engine displays it.

Qt is hard to get into and slow to develop with, which can make development costly. CEA wanted to see if an alternative was doable.

I finished my main project, the [plugin system](/projects/magix3d-plugins), earlier than expected, so I was given this one for the last two weeks of my internship. With so little time, I focused on the features and on how the geometry is displayed, rather than on the design of the buttons and menus.

## Selecting and viewing

The application imports STEP files, a common format for exchanging 3D models. The user can then:

- Rotate, pan and zoom the camera.
- Select points, curves or surfaces, one at a time or several with Ctrl.
- Show or hide the points, curves, surfaces and triangles separately.

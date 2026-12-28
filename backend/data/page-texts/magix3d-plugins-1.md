## Overview

During my internship at CEA, I designed and implemented a plugin system prototype for magix3D. Magix3D is a meshing software created and used by CEA. With magix3D if any new functionality needs to be added a long compilation process is required. With the plugin system that I implemented, each plugin can be compiled independently and added to magix3D without recompilation (dynamic linking). The design can be adapted to other software: I used it in a small terminal program made to test it, in GMSH (an open source meshing software), and in magix3D.

Plugins can be written in C++ or in Rust.

## Architecture

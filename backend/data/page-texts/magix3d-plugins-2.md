Users interact with the system through a menu in the terminal, where they can import a plugin or run one already imported.

The system has four main parts:

- **PluginCore** runs this menu and gives plugins simple functions to ask the user for input.
- **PluginManager** finds, loads and calls the plugins.
- **Plugins** are compiled separately as shared libraries (`.so` files).
- **The facade** wraps the host software's API in simple functions, such as `addBox`.

Every plugin exposes the same two functions:

- `initializePlugin()` is called once, when the plugin is imported. The plugin uses it to set itself up, for example to subscribe to events.
- `execute()` is called each time the user runs the plugin from the menu. A plugin with several functions can then ask the user which one to use.

When the user imports a plugin, the manager opens the file and finds these two functions by name, since their names and signatures are agreed upon in advance. It needs to know nothing else about the plugin, so a new one can be added without recompiling the host.

## Supporting C++ and Rust

A Rust plugin exposes the same two functions as a C++ one, using the C calling convention. The manager loads both in the same way and doesn't need to know which language was used.

A Rust plugin calling C++ code, to ask for input or call functions from the Host program, was a bit more complex to implement. For this I used the `cxx` crate, with one file that exposes the signatures of every C++ function available to Rust.

Not everything in C++ could be passed directly to Rust. To use the host's features, Rust plugins therefore go through the facade, which exposes a select few functions.

## Adapting it to other software

I ported the system from a custom program, to GMSH, then finally to magix3D. The way plugins are loaded stayed the same, but some adaptations had to be done.

To add the system to another application, a developer has to:

1. Create a facade: an interface with the application's features that plugins can use.
2. List the facade's functions in the bridge file to make them available in Rust.
3. Give plugins access to the application's data, if they need it.
4. Connect the plugin system to the application's startup.


## Results

- The design worked in GMSH and was then ported to magix3D.
- Plugins can be developed in both C++ and Rust.
- The prototype showed that a plugin system is feasible in magix3D.

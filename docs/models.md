# Atlas model pipeline

The 226 cards use 15 procedural geometries, 169 packed Bob schematic meshes, and 42 inline analytical meshes. The inline geometry is embedded in object JSON and does not require Bob. These are educational models with approximate proportions and simplified surroundings, not surveyed or photogrammetric reconstructions. A city, ensemble, building type or technique may be represented by a clearly identified fragment.

For full modeling rules, see [3D model recipes](model-recipes.md); for sending work to the owner, see [Contributing](../CONTRIBUTING.md).

## Local generation

Use official Bob 1.3.2. Set BOB_BIN to the verified executable path; the default Windows location is qa/bob/bob-windows-x86_64.exe. Find the permanent ID in src/bob/ids.json; it maps to ancient.cjs (0–54 and 160), middle.cjs (55–106), and modern.cjs (107–159; see the generator for new IDs). Append IDs, never reorder them. Z is vertical and the main front faces negative Y. Use multiple photographs, plans, sections and reliable publications.

Run node src/bob/generate.cjs <id> from the project root, replacing <id> with the selected ID. The generator compiles Bob Pipe, exports STL, packs assets/models/<id>.mesh, and maps geometry bob:<id> to the card. Intermediate work stays under qa/bob/work. Run npm test; optionally run the browser checks described in the recipe guide.

Submit the finished object JSON, recipe as inert TXT, annotated PNG/JPEG previews and source/licensing information. Do not send executable scripts, archives or binary meshes. The owner regenerates accepted models in a controlled environment.

## Delivery and rendering

Each mesh has two little-endian uint16 counts, three uint16 coordinates per vertex, three encoded indices per triangle; the high index bit marks edge visibility. Flat triangulation diagonals are hidden. Normalization preserves relative proportions but not physical dimensions. WebGL uses Y-up.

The builder verifies lengths and indices and includes one shared geometry archive in models.js. WebGL buffers are created when needed and evicted as required. Camera/view selection is handled in src/graph.js, lighting/materials in src/hologram.js. A wireframe fallback is available for Bob models when WebGL is unavailable; older procedural objects can show the photograph.

# Machu Picchu terrain postprocessor

The unchanged native urban/terrace recipe remains in `../americas.cjs`. The
previously published packed baseline is retained here so that the deterministic
terrain-only correction can be reproduced without the Bob executable.

Prerequisites: Python 3 and NumPy. Work on a **copy** of this directory because
the script writes `inca.mesh` and separate QA outputs in its own directory.
Run `python correct_terrain.py`, verify the output SHA-256 below, and copy only
`inca.mesh` into `assets/models/` before running the normal atlas build.
A direct Bob rebuild of the Inca model must be followed by this postprocess.

Baseline SHA-256:
`88e4242cf5243ef08996e2599412ccfb1f4be0926e14e621ba9b2fe9528799fb`

Corrected SHA-256:
`0cc560ffe31c38cd585db14fcf8fa7bdbb93647c047104f40e59def21945f69a`

The correction preserves the earlier architectural and terrace geometry;
only the nonarchitectural ground apron and schematic cutaway hillside are
changed. It is not surveyed terrain or a DEM. Educational mesh content and
software retain the project's existing separate licenses.

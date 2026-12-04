# Higher-detail bones and intervertebral discs (v84)

Rebuilds the bone parts of `anatomy.bin` / `anatomy.json` and re-bakes the bone AO in `ao.bin`.
Run from a folder with `npm i three@0.170.0 three-mesh-bvh@0.8.3 meshoptimizer` and the
BodyParts3D 3.0 STL files (github.com/Kevin-Mattheus-Moerman/BodyParts3D, assets/BodyParts3D_data).
Paths inside the scripts point to where they were run; adjust them.

1. `node match.mjs` – pairs app bone names with STL files (match.json).
2. `node hd2.mjs 4 0.15` – weld, simplify (0.15 mm error), affine-ICP align each bone to the
   current coarse bone (RMS ~1 mm). Writes hd.bin (JSON).
3. `node rebuild.mjs <dir>` – first without discs.json (discs kept), writes anatomy.* to <dir>.
4. `node discgen.mjs <dir>` – builds clean discs between the vertebral endplates (discs.json).
5. `node rebuild.mjs <out>` then `node ao.mjs <out>` – final files; AO bake takes ~2.5 min.
Muscle/skin vertices and their AO bytes are copied unchanged.

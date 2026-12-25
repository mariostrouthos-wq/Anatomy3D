# Higher-detail muscles (v122)

Replaces the coarse muscle meshes with BodyParts3D 3.0 ones fitted to the same place, and adds
real meshes for muscles that were drawn as schematic sheets. Output: `anatomy2.bin`, `anatomy2.json`, `ao2.bin`.

Run from an empty work folder that holds these scripts, after
`npm i three@0.170.0 three-mesh-bvh@0.8.3 meshoptimizer`, with

- `base/`: a checkout of the app before the change (commit dbab0dc, files `anatomy.*`, `ao.bin`)
- `BP3D`: a clone of github.com/Kevin-Mattheus-Moerman/BodyParts3D
- `APP`: the app folder that receives the result

1. `node mm.mjs`: pairs app muscle names with STL files (`mm.json`).
2. `mkdir reg; node reg.mjs <i> 4` for i = 0..3: weld, clean, affine ICP, then a smooth non-rigid fit to the
   old muscle (median distance about 1 mm). A third argument `1` redoes the sets that hold both sides.
3. `node extra.mjs`: muscles that had no mesh (latissimus dorsi, internal oblique, transversus abdominis, ...).
4. `bash bake.sh`: writes the files, the tendon mask (`tend.mjs`) and the ambient occlusion (`ao.mjs`).
   `ao2.bin` has 3 bytes per vertex: whole-body occlusion, bone-only occlusion, tendon.

When the data changes, change the file names too (anatomy2 → anatomy3): the old service worker ignores `?v=`
on data files and would serve old data to new code.

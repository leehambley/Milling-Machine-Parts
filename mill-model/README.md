# Mill model

Reference model of the whole mill: stand, base, column, saddle, table, head,
ATC spindle, screws and the X, Y and Z motors. 32 bodies, about 515 kg as modelled.

![Four views of the mill](preview.png)

- `mill.step`: the full assembly with part names and colours, in mm. Open or
  import this in FreeCAD. It is exported with every axis at its zero position.
- `project/`: the editable source, in Partdown (a text CAD language). `main.asm.txt`
  places the parts and defines the slides; each `*.part.txt` is one part, with its
  main sizes as `param` lines at the top.

Imported on 2026-12-26 from the
["Mill base and table" 3D Builds artifact](https://claude.ai/artifact/GZDvMb8nrjsXPUic2RTVpe)
(private to its owner). The copies do not sync: after changing the source, export
`mill.step` again.

## Coordinates

Z is up, and Z = 0 is the table top. X runs along the table. Y = 0 is the front
edge of the table, with +Y towards the column.

## Accuracy

The model was built from photos and some measurements, so measure the real machine
before making a part to fit it. The source marks these axis travels as guesses:

| Axis | Modelled travel |
| --- | --- |
| X | -200 to 200 mm |
| Y | -100 to 40 mm |
| Z | -90 to 200 mm |

The motors here are direct drive, on welded standoffs. The belt-drive motor mounts in
`Milling Machine Parts.FCStd` are not in this model.

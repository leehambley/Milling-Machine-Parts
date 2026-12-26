# Mill model

Reference model of the whole mill: stand, base, column, saddle, table, head,
ATC spindle, screws and the X, Y and Z motors.

![Four views of the mill](preview.png)

- `mill.step`: the full assembly with part names and colours, in mm. Open or
  import this in FreeCAD. It is exported with every axis at its zero position.
- `project/`: the editable source, in Partdown (a text CAD language). `main.asm.txt`
  places the parts and defines the slides; each `*.part.txt` is one part, with its
  main sizes as `param` lines at the top.

Imported on 2026-12-26 from the
["Mill base and table" 3D Builds artifact](https://claude.ai/artifact/GZDvMb8nrjsXPUic2RTVpe)
(private to its owner). The copies do not sync, and the belt drives below
are also in a second artifact,
["Mill with belt drives"](https://claude.ai/artifact/XNLRNK1Qkbb8RbPC9iCKER). After changing the source, export `mill.step` again.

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

## Belt drives (first pass)

![X and Y belt drives with the covers and castings hidden](belt-drives.png)

The X and Y motors hang on belt-drive plates in place of the welded standoffs. The bolt
patterns, bearing seats and 10 mm + 10 mm plates follow `Milling Machine Parts.FCStd`.

| | X | Y |
| --- | --- | --- |
| Motor position | behind the table, left end | beside the bed, under the right of the table |
| Belt (HTD 5M, 15 mm, 24T to 24T) | 425 mm | 525 mm |
| Centre distance | 152.5 mm | 202.5 mm |

Differences from the FreeCAD parts:

- The FreeCAD parts use a 350 mm belt at 115 mm centres. That is too short for the motors
  to clear the table (X) and saddle (Y).
- The doublers run out along the arms, to stiffen the longer reach.
- The Y arm points the other way, to the right.
- Each drive has a printed belt cover.

## Limit sensors

The motor plates hold a hall sensor each, in place of the sheet-metal bracket. Each
sensor faces a 10 x 3 mm magnet, on the saddle for Y and on a post for X.

- **X:** in a lug on the plate, facing a magnet on a 20 mm post on the saddle. It trips at
  about X = +208 mm. The post length (`length` in `project/magnet_post.part.txt`) sets this.
  It does not protect against the column foot clash below.
- **Y:** in a lug on the plate, facing the saddle front. It trips at about Y = -95 mm.

The sensors are NJK-5002C: 12 x 32 mm body, 0 to 10 mm range, 5 to 30 V DC, NPN, normally
open, 110 cm cable. The magnet size is a guess. Check which face of the magnet trips the
sensor before gluing it. There is one sensor per axis, so the other end of each travel has none.

Known limits:

- **X travel:** the X motor meets the column foot at about X = +147 mm unless the table is
  forward of about Y = -34 mm. The model's X slide still allows +200 mm.
- **Not checked:** plate stiffness, belt tension, and the real lengths of the motor shafts
  and screw ends. The pulley on the motor has 18 mm of shaft in it as modelled.

`x_belt` and `y_belt` at the top of `project/main.asm.txt` set the belt lengths, and the
plates, covers and motor positions follow.

# Mill model

Reference model of the whole mill: stand, base, column, saddle, table,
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

## Spindle mount (first pass)

The gear head is gone. A solid aluminium block and a plate hang the ATC spindle off the Z carriage:

- **Spindle block** (200 x 170 mm, 88 mm deep with its round face): carries the round tramming
  face from the photo-based model (156 mm across, 8 mm thick). The original leaves with the gear
  head casting. Side notches, 30 mm deep, leave room for a spanner on the tramming bolts.
- **Spindle plate** (200 x 253 x 20 mm): held to the block by four M10 x 45 screws beside the
  spindle housing.

`block_depth` in `project/main.asm.txt` sets how far forward the spindle sits. The bolts follow.

To tram left to right, loosen the two M12 bolts at 3 and 9 o'clock and turn the whole mount on
the round face, about 3 degrees each way.

Guesses to measure before cutting: the round face (156 mm across, centred at X = -11 mm,
Z = 415 mm), the tramming bolts (M12, 125 mm apart, with 58 mm of block to go through) and the spindle's own bolt pattern (four
M8, 100 x 200 mm). The drive and valves, which sat on the gear head, are shown on the side of
the column as a placeholder.

The spindle axis is at Y = 73 mm, 157 mm in front of the carriage face. With the modelled Y
travel it reaches from 33 mm to 173 mm behind the front edge of the 200 mm deep table.

## Belt drives (first pass)

![X and Y belt drives with the covers and castings hidden](belt-drives.png)

The X and Y motors hang on belt-drive plates in place of the welded standoffs. The bolt
patterns and bearing seats follow `Milling Machine Parts.FCStd`. Each plate is one piece of
20 mm aluminium (drawn as EN AW-5754, AlMg3), milled down to 10 mm at the motor. One
350 x 350 x 20 mm piece makes both.

**Do not cut the bearing seats yet.** The X seat (32 mm, 13 mm deep, from the front) and Y seat
(35 mm, 16 mm deep, from the machine side) are copied from the FreeCAD file, which says to
measure them first. The owner kept the original bearings, so these pockets should suit them: the Y
bearing is a 5202RS (15 x 35 x 15.9 mm). Its bore does not match the 17 mm seat on the ball screw
drawing, so check the fit on the screw first. See [`MILL-FACTS.md`](../MILL-FACTS.md)
for the screw sizes. The 14 mm pulley bore and 25 mm screws in the model do match the drawing.

| | X | Y |
| --- | --- | --- |
| Motor position | in front of the table, left end | beside the bed, under the right of the table |
| Belt (HTD 5M, 15 mm, 24T to 24T) | 450 mm | 525 mm |
| Centre distance | 165 mm | 202.5 mm |

Differences from the FreeCAD parts:

- The FreeCAD parts use a 350 mm belt at 115 mm centres. That is too short for the motors
  to clear the table (X) and saddle (Y).
- Each plate is one piece, in place of a plate and a separate bearing doubler.
- The Y arm points the other way, to the right.
- The Y sensor sits on the right of the Y screw, so the X motor can pass over the left of the
  Y plate.
- Each drive has a printed belt cover.

## Limit sensors

The motor plates hold a sensor each, in place of the sheet-metal bracket. The sensors read
the cast iron saddle directly, with no magnets. The gap closes to zero at these positions,
and each sensor trips a few millimetres earlier, depending on its real range on iron:

| | Sensor tip meets the saddle at | Modelled end of travel |
| --- | --- | --- |
| X | +238 mm | +200 mm |
| Y | -108 mm | -100 mm |

So neither may trip within the modelled travel, which is a guess. Measure the range on
iron and the real travel, then set the tips to suit.

The sensors are NJK-5002C: 12 x 32 mm body, 5 to 30 V DC, NPN, normally open, 110 cm cable.
The listing gives a 0 to 10 mm range for magnetic material. There is one sensor per axis,
so the other end of each travel has none.

Known limits:

- **X motor over the Y plate:** with the table forward and near +X, the motor passes about
  8 mm above the Y plate. Measure this on the machine before cutting.
- **Why not behind the table:** there the motor meets the column foot at about X = +147 mm
  unless the table is forward of about Y = -34 mm.
- **Pulley position on the screw:** on the drawing the 14 mm end starts 59 mm (X) or 58 mm (Y) out from
  the screw's shoulder and is 20 mm long. The modelled pulley sits 22 to 52.5 mm in front of the
  plate's back face and is 30.5 mm long with its hub. Measure from the shoulder to the plate's mounting
  face to see if it lands on the 14 mm end. Its clamping hub may need to face the machine.
- **Not checked:** plate stiffness, belt tension, and the real lengths of the motor shafts. The pulley on the motor has 18 mm of shaft in it as modelled.

`x_belt` and `y_belt` at the top of `project/main.asm.txt` set the belt lengths, and the
plates, covers and motor positions follow.

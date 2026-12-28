# Backlash test with the touch probe

Each program touches a fixed block, presses on by 0.05 mm, then backs off until the probe releases, ten
times. When the motor reverses, the table does not move until the slack is taken up, so the difference
between the touch and release positions is the backlash.

The result also includes the probe's own switching gap (it releases slightly later than it trips) and any
give in the belts and slides. Check one axis once with a dial indicator: jog 1 mm one way, then back in
0.01 mm steps, and count how far you command before the needle moves. Subtract the difference from the
probe results.

## Run it

1. Test the probe by hand first: `P` must appear after `Pn:` in the `?` reply when you push the tip.
2. Lock out the spindle at the inverter. The `M5` in the program is not a lockout.
3. Clamp a block with a clean, flat face. Turn off backlash compensation if your firmware has it.
4. Jog the tip to 1 to 3 mm from the face, moving towards it last:
   - `backlash-x.nc`: the block is on the **+X** side of the tip
   - `backlash-y.nc`: the block is on the **+Y** side of the tip
   - `backlash-z.nc`: the block is **below** the tip
5. Run the file with a hand on the stop. If the probe never trips, the first move stops after 4 mm with an
   alarm. If it is unplugged, that move still pushes the tip up to 3 mm past the face.
6. Save the console text. It must contain 22 lines like `[PRB:2.080,0.000,0.000:1]`. Then run:

```bash
node read-results.js console.txt
```

Repeat at the middle and both ends of travel. Screws usually wear most in the middle.
On Z, the weight of the head or knee can hold the slack closed, so the probe may show less than you
get when cutting.

## Tested

Run through the grblHAL simulator with 0, 0.08 and 0.25 mm of backlash added, on all three axes. The
results matched to within one motor step. **It has not been run on the mill.**

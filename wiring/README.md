# Mill wiring

Open `index.html` in a browser for the interactive diagram. The parts, wires and checklist
are in `data.js`. Dashed wires are not yet checked on the machine.

This is a working plan, not a certified drawing. Have a qualified electrician do or check the
mains, transformer, contactor and emergency stop wiring.

## Touch probe

Use the FlexiHAL **PROBE** terminal, the right-hand one of the two 3-pin terminals in the middle of
the board. TOOL is on its left.

| Probe wire (RATTMMOTOR V5) | Terminal | Carries |
| --- | --- | --- |
| black | G | 0 V |
| yellow | S | signal, pulled to 0 V when touched |
| red | V | 12 V out from the board |

- The colours come from sellers of the same type of probe. One lists a white signal wire. Check the
  leaflet.
- Home sensors usually use black for the *signal*. On the probe, black is 0 V.
- The same signal is on the LIMIT RJ45: pin 1 is 12 V, 2 is 0 V, 7 is TOOL and 8 is PROBE.
- PROBE and TOOL share one controller input. Leave the unused one empty.
- The probe is described as normally open, so an unplugged or broken cable looks like "not touched".
  Push the tip and look for `P` after `Pn:` in the `?` reply before every probing run.
- `$6` inverts the probe input. `$5` inverts the limit inputs, by axis.
- grblHAL refuses to start a probing move, with an alarm, if the probe already reads as touched.
- Never start the spindle with the probe fitted.

## Emergency stop (to be added)

1. 24 V control fuse to the e-stop NC contact, to the machine-on button (NO), to contactor coil A1.
2. Contactor contact 13-14 across the machine-on button, so the contactor holds itself in.
3. The transformer and the motor supply both behind the contactor.
4. A separate NO e-stop contact to the FlexiHAL HALT terminal. This only informs the controller. Expatria
   says HALT is not a safety feature.

This assumes a 24 V DC coil. If the coil is 230 V, the same wires carry mains.

## Pneumatics

8 mm push-fit feed, ball valve, then a four-station manifold for mist, labyrinth seal and tool changer. The
fourth station is spare or a taper blow: check. The solenoid valves are assumed to sit on the manifold.

- The feed is probably unregulated. A filter-regulator after the ball valve is suggested, plus a separate
  low-pressure regulator for the seal. No pressure figures were found for this spindle, so get them from
  the manual or G-Penny.
- On a 5/2 valve, port A has air with the coil on and port B with it off. **Never put tool release on
  port B**: it would release the tool on every power cut.
- Seal air on port B, with the coil unwired, flows whenever the ball valve is open.
- A plain ball valve traps pressure downstream. Vent it before working on the tool changer.

## Spindle encoder

The order and the listing found for the spindle mention no encoder.

- **Thread milling** does not need one. It is a normal helical move.
- **Rigid tapping** (G33.1) and lathe threading (G33, G76) need spindle position.
- **Modbus** gives speed only, and too slowly to work out position.
- The FlexiHAL has a 5 V differential A/B/Z encoder socket, but grblHAL's public board file for it
  defines no spindle encoder. It uses those three pins as spare inputs, so this would need custom firmware.

## Pendant (later)

A DSUB screw-terminal breakout and an ESP32 board can read the switches and wheel, then talk to the
FlexiHAL's Jog2K port over I2C. Expatria's Jog2K firmware shows the protocol for the buttons, but it runs on
a Raspberry Pi Pico, so it needs porting. I found no handwheel code in it, so that part would be new. The
ESP32 takes 3.3 V inputs, and these wheels are usually 5 V. Turn off Wi-Fi, and check what the Jog2K port
can supply before powering the ESP32 from it.

## Sources

- [Flexi-HAL documentation and schematics](https://github.com/Expatria-Technologies/Flexi-HAL), commit `f9156c4`
- [grblHAL core](https://github.com/grblHAL/core) and the
  [FlexiHAL board file](https://github.com/grblHAL/STM32F4xx/blob/master/boards/flexi_hal_map.h), read 2026-12-28
- [Jog2K controller](https://github.com/Expatria-Technologies/RT_Jog_Controller)

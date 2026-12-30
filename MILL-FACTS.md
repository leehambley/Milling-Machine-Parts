# What we know about the mill

Collected on 2026-12-28 from earlier chats, order emails and the owner. The 3D model is in
[`mill-model/`](mill-model/README.md) and the wiring in [`wiring/`](wiring/README.md).

## Known

| Item | Detail | From |
| --- | --- | --- |
| Controller | FlexiHAL revision A7, grblHAL, with ncSender | order, owner |
| Spindle | G-Penny 4.5 kW, ISO30, automatic tool change, air cooled | order |
| Inverter | BD612, 5.5 kW, controlled by Modbus | order, owner |
| Spindle supply | 400 V to 220 V three-phase transformer, in the blue box | owner |
| Home sensors | TZT NJK-5002C: NPN, normally open, 5 to 30 V, 110 cm cable. They trip on bare cast iron | owner |
| Touch probe | RATTMMOTOR V5, 5 to 24 V, 6 mm shank, 2 m cable. Not fitted yet | order |
| Emergency stop | none fitted | owner |
| Pendant | XYZ switches and a handwheel, DSUB plug. Not connected | owner |
| Homing | Z homes at the top, about 600 mm above the table | owner |
| Air | 8 mm push-fit feed, ball valve, four-way manifold: mist, labyrinth seal, tool changer. Probably unregulated | owner |
| Y screw bearing | marked 5202RS: double row, 15 x 35 x 15.9 mm, so a 15 mm screw seat | scan of the original Y plate, stored in the FreeCAD file |
| Spindle seal | needs air while the spindle runs, through a solenoid and relay | owner |

## Bought, but not confirmed as fitted to the mill

- 24 V supplies: Mean Well HDR-30-24, and two 24 V 6 A units
- Two slim 24 V relays (6 A) and one HF115F 24 V relay (8 A)
- 4V210-08 24 V solenoid valve set
- Two 24 V submersible pumps, one of them 18 W
- CILIA 4-pole DIN isolator
- DIN-rail USB-C supply, 9 to 30 V in
- Three-pin magnetic connectors, shielded 8-core cable, 12-core control cable

## Still open

- Ball screws: thread diameter, X bearing seat, pulley ends and locknut threads. The X pocket (32 x 13 mm)
  would suit a 3002 bearing with a 15 mm bore, but nobody has read its number
- Which sensor is on which plug, and the sensor wire colours
- Maximum spindle speed: the owner says 30,000 rpm, a G-Penny listing says 24,000 rpm at 800 Hz
- Type of the spindle's tool sensors: the listing says PNP, which the FlexiHAL cannot take directly
- Air pressures for tool release and seal, and what the manifold's fourth way does
- Transformer kVA, fuses, and whether its output is tied to earth
- Contactor type, coil voltage, and what it switches
- Stepper drivers and their supply
- Where the seal air relay is connected
- Soft limits stopping Z from moving down after homing: `$$`, `$I` and `$pins` are needed
